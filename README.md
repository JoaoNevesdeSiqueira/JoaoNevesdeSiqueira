<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 600px), (prefers-reduced-motion: reduce) and (min-width: 768px) and (max-width: 1011px)" srcset="docs/img/joao-mobile-still.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/img/joao-still.svg">
  <source media="(max-width: 600px), (min-width: 768px) and (max-width: 1011px)" srcset="docs/img/joao-mobile.svg">
  <img width="100%" src="docs/img/joao.svg" alt="João Pedro Neves de Siqueira, Curitiba. Ciência da Computação, Universidade Tuiuti do Paraná. Desenvolvimento web, análise de dados e segurança de software. Java, Spring Boot, TypeScript, React, Python, SQL, PostgreSQL, DuckDB, JUnit, pytest, Playwright, Docker, GitHub Actions.">
</picture>

<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 600px), (prefers-reduced-motion: reduce) and (min-width: 768px) and (max-width: 1011px)" srcset="docs/img/bits-mobile-still.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/img/bits-still.svg">
  <source media="(max-width: 600px), (min-width: 768px) and (max-width: 1011px)" srcset="docs/img/bits-mobile.svg">
  <img width="100%" src="docs/img/bits.svg" alt="Assinatura em ASCII. 01001010 representa J e 01001110 representa N.">
</picture>

<details>
<summary>Como dois bytes formam minhas iniciais?</summary>

Cada quadrado guarda um bit. Da esquerda para a direita, os pesos são 128, 64, 32, 16, 8, 4, 2 e 1. Somando os pesos dos bits acesos, você encontra o código ASCII de cada letra.

- **J** → 64 + 8 + 2 = **74**
- **N** → 64 + 8 + 4 + 2 = **78**

A única diferença é o bit de valor 4. Experimente ativá-lo em Python.

~~~python
print(chr(ord("J") | 4))  # N
~~~

</details>

<p align="center"><a href="mailto:jpedro.nsk@gmail.com">jpedro.nsk@gmail.com</a> &nbsp; · &nbsp; <a href="README.en.md">English</a></p>
