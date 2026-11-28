# NutriCalc

Cálculo proporcional de nutrientes por porção.

## Executar

Abra `index.html` no navegador ou sirva o diretório com `python -m http.server 8000`.

## Código

- `index.html`: estrutura e formulários.
- `styles.css`: apresentação responsiva.
- `app.js`: validação, regras de negócio, eventos e persistência com localStorage.

## Teste manual

Cadastre 10 g de proteína por 100 g e informe uma porção de 50 g. O resultado deve ser 5 g. Recarregue a página e confirme a persistência. Teste exclusão e limpeza dos registros.

## Limites

Não valida composição de alimentos nem produz rótulo regulamentar. Consulte o [escopo do portfólio](../../README.md#escopo-e-autoria).
