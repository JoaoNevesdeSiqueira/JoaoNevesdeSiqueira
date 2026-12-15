<a href="https://joaonevesdesiqueira.github.io/painel-acidentes-rodovias/"><img src="docs/img/perfil-en.svg" width="100%" alt="João Neves — Monthly curves of crashes by hour in Paraná, 2025"></a>

<p align="center"><a href="https://joaonevesdesiqueira.github.io/agendai/"><b>Try Agendaí</b></a> &nbsp; · &nbsp; <a href="mailto:jpedro.nsk@gmail.com">E-mail</a> &nbsp; · &nbsp; <a href="README.md">Português</a></p>

I’m **João Pedro Neves de Siqueira**, a computer science graduate from Universidade Tuiuti do Paraná. I build web applications with Java and TypeScript and use Python and SQL to explore public data.

The illustration above is a chart of **7,630 crashes** recorded on federal roads in Paraná in 2025. Each line shows one month, January at the back and December at the front. The highest annual count was at 7 a.m. [Explore the map and hourly data](https://joaonevesdesiqueira.github.io/painel-acidentes-rodovias/).

## Two problems I tested

<p align="center">
  <a href="https://github.com/JoaoNevesdeSiqueira/agendai"><img src="docs/img/reserva-en.svg" width="404" alt="Agendaí — HTTP 201 / HTTP 409"></a>
  <a href="https://github.com/JoaoNevesdeSiqueira/marketplace-sql/"><img src="docs/img/indice-en.svg" width="404" alt="Marketplace SQL — 12.215 ms → 0.027 ms"></a>
</p>

**Can two people book the same slot?** In [Agendaí](https://github.com/JoaoNevesdeSiqueira/agendai), a PostgreSQL exclusion constraint prevents overlapping appointments. A concurrency test checks for one successful booking and one conflict. [View the staff calendar](https://joaonevesdesiqueira.github.io/agendai/#/painel/barbearia-demo) or [read the tests](https://github.com/JoaoNevesdeSiqueira/agendai/blob/main/docs/VALIDACAO.md). The demo runs in your browser. The optional shared Java API can take over a minute to start.

**How much does an index change one query?** In [Marketplace SQL](https://github.com/JoaoNevesdeSiqueira/marketplace-sql/), I measured the median of seven local runs on 100,000 synthetic orders. Looking up orders for product 42 took 12.215 ms without the index and 0.027 ms with it. [See the query plans](https://github.com/JoaoNevesdeSiqueira/marketplace-sql/blob/main/docs/performance.md) or [explore the sales report](https://joaonevesdesiqueira.github.io/marketplace-sql/img/marketplace.html).

## Automation and security

**[Economic indicators](https://github.com/JoaoNevesdeSiqueira/bot-indicadores/)** — A Python workflow collects exchange rates, the Selic target and inflation from Brazil’s central bank. [View charts](https://github.com/JoaoNevesdeSiqueira/bot-indicadores/blob/main/docs/img/indicadores-2026-12-14.png) or [download the Excel report](https://github.com/JoaoNevesdeSiqueira/bot-indicadores/raw/main/docs/indicadores-2026-12-14.xlsx).

**[Guardião Web](https://github.com/PatryckFdias/extensao-phishing-guard)** — For our final university project, **Patryck Fragoso Dias** and I built a Chromium extension that checks page reputation and blocks form submissions over HTTP. [Watch the demo](docs/img/bloqueio-http.gif).

**[URL triage](https://github.com/JoaoNevesdeSiqueira/phishing-url-detector/)** — I compared two classifiers on domains excluded from training. The forest reached 91% precision but detected only 62% of phishing cases. [Sample prediction](https://github.com/JoaoNevesdeSiqueira/phishing-url-detector/blob/main/docs/img/demo.png) and [model limitations](https://github.com/JoaoNevesdeSiqueira/phishing-url-detector/blob/main/MODEL_CARD.md).
