# João Pedro Neves de Siqueira

Curitiba, PR &nbsp; [English](README.en.md)

Sou bacharel em Ciência da Computação pela Universidade Tuiuti do Paraná. Desenvolvi um sistema de agendamento com **Java, Spring Boot, React e PostgreSQL**, automatizei a coleta de indicadores do Banco Central e criei um painel para explorar dados da PRF.

Também estudei concorrência em bancos de dados, comparei modelos de detecção de phishing e desenvolvi uma extensão para Chromium no meu TCC em dupla.

## [Agendaí](https://github.com/JoaoNevesdeSiqueira/agendai)

O que acontece quando duas pessoas tentam reservar o mesmo horário? No Agendaí, o PostgreSQL impede a sobreposição de reservas e a interface mostra os horários disponíveis para uma nova escolha.

[**Experimentar no navegador**](https://joaonevesdesiqueira.github.io/agendai/) &nbsp; [Abrir a agenda da equipe](https://joaonevesdesiqueira.github.io/agendai/#/painel/barbearia-demo) &nbsp; [Ver os testes](https://github.com/JoaoNevesdeSiqueira/agendai/blob/main/docs/VALIDACAO.md)

A demonstração abre com dados fictícios no navegador. Para testar a integração com a API Java, selecione **Usar API Java**. O servidor gratuito pode levar mais de um minuto para iniciar.

## Banco de dados e automação

- **[Marketplace SQL](https://github.com/JoaoNevesdeSiqueira/marketplace-sql)** — Testei a disputa pela última unidade de estoque no PostgreSQL e escrevi 20 consultas para analisar 100 mil pedidos fictícios. [Explorar o relatório de vendas](https://joaonevesdesiqueira.github.io/marketplace-sql/img/marketplace.html)
- **[Robô de Indicadores](https://github.com/JoaoNevesdeSiqueira/bot-indicadores)** — Automatizei a coleta de dólar, Selic e IPCA no Banco Central com Python, SQLite e GitHub Actions. [Ver gráficos](https://github.com/JoaoNevesdeSiqueira/bot-indicadores/blob/main/docs/img/indicadores-2026-12-14.png) ou [baixar a planilha](https://github.com/JoaoNevesdeSiqueira/bot-indicadores/raw/main/docs/indicadores-2026-12-14.xlsx)
- **[Acidentes nas rodovias federais](https://github.com/JoaoNevesdeSiqueira/painel-acidentes-rodovias)** — Usei DuckDB e Python para explorar 213.497 ocorrências da PRF entre 2023 e 2025. [Filtrar por rodovia e horário](https://joaonevesdesiqueira.github.io/painel-acidentes-rodovias/)

## Segurança e pesquisa

No meu TCC, desenvolvi o **[Guardião Web](https://github.com/PatryckFdias/extensao-phishing-guard)** com Patryck Fragoso Dias. A extensão para Chromium verifica a reputação da página e bloqueia formulários com destino HTTP. [Assistir à demonstração](docs/img/bloqueio-http.gif)

Em um projeto independente, comparei dois modelos de **[triagem de URLs](https://github.com/JoaoNevesdeSiqueira/phishing-url-detector)** usando apenas o texto do endereço. A API em FastAPI explica os três fatores que mais influenciaram cada resultado. [Ver exemplo](https://github.com/JoaoNevesdeSiqueira/phishing-url-detector/blob/main/docs/img/demo.png) e [limitações do modelo](https://github.com/JoaoNevesdeSiqueira/phishing-url-detector/blob/main/MODEL_CARD.md)

[Entrar em contato por e-mail](mailto:jpedro.nsk@gmail.com)
