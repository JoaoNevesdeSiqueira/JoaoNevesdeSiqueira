<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 600px), (prefers-reduced-motion: reduce) and (min-width: 768px) and (max-width: 1011px)" srcset="docs/img/joao-en-mobile-still.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/img/joao-en-still.svg">
  <source media="(max-width: 600px), (min-width: 768px) and (max-width: 1011px)" srcset="docs/img/joao-en-mobile.svg">
  <img width="100%" src="docs/img/joao-en.svg" alt="João Pedro Neves de Siqueira, Curitiba. Computer Science, Universidade Tuiuti do Paraná. Web development, data analysis and software security. Java, Spring Boot, TypeScript, React, Python, SQL, PostgreSQL, DuckDB, JUnit, pytest, Playwright, Docker, GitHub Actions.">
</picture>

<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 600px), (prefers-reduced-motion: reduce) and (min-width: 768px) and (max-width: 1011px)" srcset="docs/img/bits-mobile-still.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/img/bits-still.svg">
  <source media="(max-width: 600px), (min-width: 768px) and (max-width: 1011px)" srcset="docs/img/bits-mobile.svg">
  <img width="100%" src="docs/img/bits.svg" alt="ASCII signature. 01001010 is J and 01001110 is N.">
</picture>

<details>
<summary>How do two bytes spell my initials?</summary>

Each square holds one bit. From left to right, the bits have weights of 128, 64, 32, 16, 8, 4, 2 and 1. Add the weights of the lit bits to get the ASCII code of each letter.

- **J** → 64 + 8 + 2 = **74**
- **N** → 64 + 8 + 4 + 2 = **78**

The only difference is the bit worth 4. Try switching it on in Python.

~~~python
print(chr(ord("J") | 4))  # N
~~~

</details>

<p align="center"><a href="mailto:jpedro.nsk@gmail.com">jpedro.nsk@gmail.com</a> &nbsp; · &nbsp; <a href="README.md">Português</a></p>
