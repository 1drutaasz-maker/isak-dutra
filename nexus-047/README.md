# NEXUS — Operação 047

> A guerra terminou. A operação, não.

Uma experiência de investigação histórica e criptográfica ambientada em um universo fictício da Segunda Guerra Mundial e da Guerra Fria. Criação e direção: Isak Dutra.

## Executar

Não há dependências, cadastro, chave de API ou instalação de pacotes. Para jogar, baixe a pasta `nexus-047` e abra `index.html` em um navegador moderno. Para uma experiência mais próxima da hospedagem real, execute a partir da pasta:

```sh
python -m http.server 8000
```

Abra http://localhost:8000. Em um servidor web, publique esta pasta inteira, preservando as subpastas e os caminhos relativos.

## Experiência

- Abertura cinematográfica sem áudio e menu com jogo, contexto histórico, manual e créditos.
- 15 arquivos conectados e um protocolo secreto com duas escolhas finais.
- Três dicas persistentes por arquivo, tentativas livres.
- Criptografia, pesquisa histórica, QR Code reconstruível, fita perfurada, PNG com metadados e canais RGB, código-fonte e pistas cruzadas.
- Diário, mesa de investigação com cartões arrastáveis e conexões, fragmentos da transmissão.
- Progresso local automático, layout responsivo e documentos imprimíveis em PDF pelo navegador.
- Sem ranking, conquistas, pontuação, cronômetro ou efeitos sonoros.

## Estrutura

```
nexus-047/
  index.html               Interface
  style.css                Sistema visual responsivo
  campaign.js              Documentos, pistas e dados da campanha
  app.js                   Estado, validação e ferramentas de investigação
  arquivo/047/index.html   Registro digital oculto
  terminal/index.html      Terminal danificado
  terminal/origem.txt      Alternativa acessível de código-fonte
  tests.mjs                Verificações da campanha
```

## Testes

Com Node.js instalado:

```sh
node --check app.js
node tests.mjs
```

## Limitações da versão 1.0

Esta é uma aplicação estática. O progresso é salvo no localStorage do navegador, não sincronizado entre aparelhos. Os hashes usados na validação impedem spoilers acidentais, mas não constituem segurança: o código e os dados podem ser inspecionados. Uma futura arquitetura de servidor seria necessária para proteger efetivamente respostas e arquivos bloqueados.

A matriz QR contém texto e pode ser exportada como PNG após a reconstrução. A leitura integrada valida a montagem exata. A evidência visual do laboratório é uma ilustração produzida por Canvas, não fotografia histórica. O PNG baixado contém um campo de texto real no formato PNG. Os PDFs são gerados pelo comando de impressão do navegador.

A hospedagem pública, a revisão visual em dispositivos reais e o painel administrativo não fazem parte desta entrega.

## Contexto e responsabilidade

Todos os documentos operacionais, personagens, transmissões e alegações de viagem temporal são fictícios. Eventos e referências científicas públicas servem de contexto. Não há necessidade de invadir sistemas, contactar pessoas reais ou acessar áreas restritas.

Fontes de pesquisa: [NASA](https://www.nasa.gov/), [National Archives](https://www.archives.gov/), [artigo de Alan Turing de 1936](https://www.verostko.com/turing/1936-paper.html).
