# Mapa técnico

## Organização

Este é um monorepo: aplicações independentes no mesmo repositório. Cada serviço Python tem dependências, testes e Dockerfile próprios. O laboratório web funciona sem servidor de aplicação. Os diretórios existentes foram preservados para manter referências e caminhos relativos.

## Aplicações

| Projeto | Fluxo de dados | Arquivo central | Limitação |
| --- | --- | --- | --- |
| VIGIA | Lotes de referência e candidatos → padronização → Isolation Forest → alertas | `vigia-quality/app/main.py` | Alerta estatístico, não laudo sanitário |
| FARO | Vendas históricas → atributos temporais → Random Forest → previsão → reposição | `faro-ops/app/forecast.py` | Validação de um passo, previsão futura recursiva; faixas heurísticas |
| ORION | Texto → trechos → SQLite → TF-IDF → fontes → resposta opcional | `orion-knowledge/app/knowledge.py`, `app/main.py` | Busca lexical; sem autenticação ou isolamento |
| NEXUS | Campanha → estado do jogo → validação de resposta → desbloqueio | `nexus-047/campaign.js`, `app.js` | Respostas inspecionáveis no cliente |

## Verificação local

Em cada serviço Python, crie um ambiente virtual, instale `requirements.txt` e rode `python -m pytest -q`. Para a interface, execute `uvicorn app.main:app --reload` dentro do diretório do serviço e abra localhost:8000. Execute apenas um serviço por vez nessa porta.

No NEXUS, dentro de `nexus-047`, execute `node --check app.js` e `node tests.mjs`. Para os projetos web, abra a página, insira um registro, recarregue e confirme a persistência; teste exclusão, limpeza e valores inválidos. Testes de sintaxe não substituem testes no navegador.

## Perguntas para estudar

- FARO: por que dividir a série cronologicamente? O que mede MAE? Por que comparar com a última venda? Por que erros podem acumular na previsão recursiva?
- VIGIA: o que diferencia anomalia de não conformidade? Como funcionam a referência, a sensibilidade e a mediana do desvio absoluto?
- ORION: o que é TF-IDF? Por que dividir documentos em trechos sobrepostos? O que acontece quando não há chave de API ou evidência?
- NEXUS: como funciona a persistência em localStorage? Por que um hash no navegador não protege segredos de um jogador que inspeciona o código?
- Laboratório: como eventos, estado, renderização e armazenamento local interagem? O que mudaria para permitir usuários e sincronização?

## Evolução

Antes de publicar como produto: executar testes de ponta a ponta; medir desempenho com dados reais autorizados; avaliar segurança e acessibilidade; implementar autenticação e persistência quando necessárias. Não divulgar chaves nem dados sensíveis.
