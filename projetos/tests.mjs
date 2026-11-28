import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

function browser(project, saved = new Map()) {
  const nodes = new Map();
  function element() {
    return {
      textContent: "", value: "", children: [], handlers: {},
      addEventListener(type, handler) { this.handlers[type] = handler; },
      append(...children) { this.children.push(...children); },
      replaceChildren() { this.children = []; },
      setAttribute() {}, focus() {}, reset() {},
      click() { this.handlers.click?.(); }
    };
  }
  function get(id) {
    if (!nodes.has(id)) nodes.set(id, element());
    return nodes.get(id);
  }
  get("portion").value = "50";
  const document = { getElementById: get, createElement: element };
  const localStorage = { getItem: k => saved.get(k) ?? null, setItem: (k,v) => saved.set(k,v) };
  vm.runInNewContext(readFileSync(new URL("./" + project + "/app.js", import.meta.url), "utf8"), {
    document, localStorage, confirm: () => true, alert: () => assert.fail("Unexpected storage error")
  });
  return {
    get, saved,
    submit(title, detail, status) {
      get("title").value = title;
      get("detail").value = detail;
      get("status").value = status;
      get("form").handlers.submit({ preventDefault() {} });
    },
    rowAction(index, action) { get("list").children[index].children[1].children[action].click(); },
    summary: () => get("summary").textContent
  };
}

const finance = browser("financeflow");
finance.submit("Receita", "100", "Receita");
finance.submit("Despesa", "30", "Despesa");
finance.submit("Inválido", "-1", "Despesa");
assert.equal(finance.get("list").children.length, 2);
assert.match(finance.summary(), /70,00/);
const restored = browser("financeflow", finance.saved);
assert.equal(restored.get("list").children.length, 2);
restored.rowAction(1, 0);
assert.match(restored.summary(), /100,00/);
restored.get("clear").click();
assert.equal(restored.get("list").children.length, 0);

const nutrition = browser("nutricalc");
nutrition.submit("Proteína", "10", "g");
assert.match(nutrition.summary(), /Proteína: 5 g/);
nutrition.get("portion").value = "0";
nutrition.get("portion").handlers.input();
assert.match(nutrition.summary(), /porção válida/);

const study = browser("studyhub");
study.submit("Revisar", "Matemática", "Pendente");
study.rowAction(0, 0);
assert.match(study.summary(), /1 de 1/);

const tasks = browser("taskboard");
tasks.submit("Revisar código", "Equipe", "A fazer");
tasks.rowAction(0, 0);
assert.match(tasks.summary(), /Em andamento: 1/);
tasks.rowAction(0, 0);
assert.match(tasks.summary(), /Concluído: 1/);
console.log("Laboratório web: regras de negócio, validação, persistência e eventos verificados.");
