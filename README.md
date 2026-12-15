<a href="https://joaonevesdesiqueira.github.io/painel-acidentes-rodovias/"><img src="docs/img/perfil.svg" width="100%" alt="João Neves — Curvas mensais de acidentes por hora no Paraná em 2025"></a>

<p align="center"><a href="https://joaonevesdesiqueira.github.io/agendai/"><b>Testar o Agendaí</b></a> &nbsp; · &nbsp; <a href="mailto:jpedro.nsk@gmail.com">E-mail</a> &nbsp; · &nbsp; <a href="README.en.md">English</a></p>

Sou **João Pedro Neves de Siqueira**, bacharel em Ciência da Computação pela Universidade Tuiuti do Paraná. Desenvolvo aplicações web com Java e TypeScript e uso Python e SQL para explorar dados públicos.

A capa mostra a distribuição de **7.630 acidentes** registrados pela PRF nas rodovias federais do Paraná em 2025. Cada curva representa um mês, de janeiro ao fundo a dezembro na frente. Ao somar os doze meses, o pico das 7h supera o das 18h por apenas 11 ocorrências. [Explorar o painel](https://joaonevesdesiqueira.github.io/painel-acidentes-rodovias/) ou [ver a análise em SQL](https://github.com/JoaoNevesdeSiqueira/painel-acidentes-rodovias/blob/main/notebooks/parana.ipynb).

## Concorrência e desempenho no PostgreSQL

<p align="center">
  <a href="https://github.com/JoaoNevesdeSiqueira/agendai"><img src="docs/img/reserva.svg" width="404" alt="Agendaí — HTTP 201 / HTTP 409"></a>
  <a href="https://github.com/JoaoNevesdeSiqueira/marketplace-sql/"><img src="docs/img/indice.svg" width="404" alt="Marketplace SQL — 12.215 ms → 0.027 ms"></a>
</p>

**Duas pessoas conseguem reservar o mesmo horário?** No [Agendaí](https://github.com/JoaoNevesdeSiqueira/agendai), uma restrição no PostgreSQL impede reservas sobrepostas para o mesmo profissional. O teste simula duas tentativas simultâneas e exige uma única reserva ativa. [Abrir a agenda da equipe](https://joaonevesdesiqueira.github.io/agendai/#/painel/barbearia-demo) ou [ver os testes](https://github.com/JoaoNevesdeSiqueira/agendai/blob/main/docs/VALIDACAO.md). A demo roda no navegador. A API Java opcional pode levar mais de um minuto para iniciar.

**Quanto um índice muda o tempo de uma consulta?** No [Marketplace SQL](https://github.com/JoaoNevesdeSiqueira/marketplace-sql/), medi a busca pelos pedidos do produto 42 em uma base de 100 mil pedidos fictícios. A mediana de sete execuções locais caiu de 12,215 ms para 0,027 ms. [Comparar os planos de execução](https://github.com/JoaoNevesdeSiqueira/marketplace-sql/blob/main/docs/performance.md) ou [explorar as vendas](https://joaonevesdesiqueira.github.io/marketplace-sql/img/marketplace.html).

## Automação e segurança

**[Robô de Indicadores](https://github.com/JoaoNevesdeSiqueira/bot-indicadores/)** — Automatizei em Python a coleta de dólar, Selic e IPCA no Banco Central. O GitHub Actions gera o boletim com dados históricos. [Ver gráficos](https://github.com/JoaoNevesdeSiqueira/bot-indicadores/blob/main/docs/img/indicadores-2026-12-14.png) ou [baixar o Excel](https://github.com/JoaoNevesdeSiqueira/bot-indicadores/raw/main/docs/indicadores-2026-12-14.xlsx).

**[Guardião Web](https://github.com/PatryckFdias/extensao-phishing-guard)** — No TCC, desenvolvi com **Patryck Fragoso Dias** uma extensão para Chromium que verifica a reputação da página e bloqueia formulários com destino HTTP. [Assistir à demonstração](docs/img/bloqueio-http.gif).

**[Triagem de URLs](https://github.com/JoaoNevesdeSiqueira/phishing-url-detector/)** — Comparei dois modelos em domínios que ficaram fora do treino. A floresta aleatória atingiu 91% de precisão, mas detectou apenas 62% dos casos de phishing. [Ver uma previsão](https://github.com/JoaoNevesdeSiqueira/phishing-url-detector/blob/main/docs/img/demo.png) e [entender as limitações](https://github.com/JoaoNevesdeSiqueira/phishing-url-detector/blob/main/MODEL_CARD.md).
