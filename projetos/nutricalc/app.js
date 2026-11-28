"use strict";

const KEY = "nc-v1";
const statuses = ["g","mg"];
const $ = id => document.getElementById(id);

function isValid(row) {
  return row && typeof row.id === "string" && typeof row.title === "string" &&
    typeof row.detail === "string" && row.detail.trim() !== "" &&
    statuses.includes(row.status) && Number.isFinite(Number(row.detail)) && Number(row.detail) >= 0;
}

function loadRecords() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(saved) ? saved.filter(isValid) : [];
  } catch {
    return [];
  }
}

let records = loadRecords();

function saveAndRender() {
  try {
    localStorage.setItem(KEY, JSON.stringify(records));
  } catch {
    alert("Não foi possível salvar no armazenamento local.");
  }
  render();
}

function updateSummary() {
  const portion = Number($("portion").value);
  if (!Number.isFinite(portion) || portion <= 0) {
    $("summary").textContent = "Informe uma porção válida.";
    return;
  }
  $("summary").textContent = records.length ? records.map(row =>
    row.title + ": " + (Number(row.detail) * portion / 100).toLocaleString("pt-BR", {maximumFractionDigits: 2}) + " " + row.status
  ).join(" | ") : "Adicione nutrientes para calcular.";
}

function render() {
  const list = $("list");
  list.replaceChildren();
  $("empty").hidden = records.length > 0;
  for (const row of records) {
    const li = document.createElement("li");
    li.className = "item";
    const info = document.createElement("div");
    const title = document.createElement("strong");
    const detail = document.createElement("small");
    title.textContent = row.title;
    detail.textContent = row.detail + " · " + row.status;
    info.append(title, detail);
    const actions = document.createElement("div");
    actions.className = "actions";
    const remove = document.createElement("button");
    remove.className = "danger";
    remove.textContent = "Excluir";
    remove.setAttribute("aria-label", "Excluir " + row.title);
    remove.addEventListener("click", () => {
      records = records.filter(item => item.id !== row.id);
      saveAndRender();
    });
    actions.append(remove);
    li.append(info, actions);
    list.append(li);
  }
  updateSummary();
}

$("form").addEventListener("submit", event => {
  event.preventDefault();
  const row = {
    id: globalThis.crypto?.randomUUID?.() || String(Date.now()) + Math.random(),
    title: $("title").value.trim(),
    detail: $("detail").value.trim(),
    status: $("status").value
  };
  if (!row.title || !isValid(row)) return;
  records.push(row);
  saveAndRender();
  $("form").reset();
  $("title").focus();
});

$("clear").addEventListener("click", () => {
  if (records.length && confirm("Excluir todos os registros deste projeto?")) {
    records = [];
    saveAndRender();
  }
});

$("calculate").addEventListener("click", updateSummary);
$("portion").addEventListener("input", updateSummary);

render();
