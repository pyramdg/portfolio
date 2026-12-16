# Portfólio / Portfolio — Gilson Lourenço da Silva

Código-fonte do meu portfólio técnico bilíngue (**PT-BR / EN**), estruturado em arquitetura estática modular (HTML5 semântico, CSS modular com design tokens, JavaScript vanilla e catálogo em JSON), com deploy direto no GitHub Pages.

🔗 **Acesse online (PT-BR):** [pyramdg.github.io/portfolio](https://pyramdg.github.io/portfolio/)  
🌐 **English version:** [pyramdg.github.io/portfolio/?lang=en](https://pyramdg.github.io/portfolio/?lang=en)

## Estrutura do Projeto

```text
portfolio/
├── index.html
├── README.md
├── LICENSE
├── assets/
│   ├── pmca-dashboard.png
│   └── cadastro-usuarios.png
├── data/
│   └── portfolio.json
├── scripts/
│   ├── i18n.js
│   └── main.js
└── styles/
    ├── tokens.css
    ├── layout.css
    └── components.css
```

## Destaques Técnicos

- **Bilíngue (PT-BR / EN):** alternância instantânea via botão `PT | EN` (com persistência em `localStorage` e suporte a `?lang=en`).
- **Acessibilidade (WCAG AA):** contraste corrigido em temas claro e escuro, navegação por teclado (`ArrowUp`/`ArrowDown`/`Home`/`End`) no explorador de camadas, `aria-pressed` nos filtros e `aria-live` para leitores de tela.
- **Zero Base64 inline:** imagens otimizadas em `assets/` com `width`/`height` explícitos, `loading="lazy"` e `decoding="async"`.
- **SEO & Metadados:** `canonical`, `Person` JSON-LD, Open Graph, Twitter Cards e favicon SVG inline.

## Contato

- **LinkedIn:** [linkedin.com/in/gilson-l-619692320](https://www.linkedin.com/in/gilson-l-619692320/)
- **GitHub:** [github.com/pyramdg](https://github.com/pyramdg)
- **Credly:** [credly.com/users/gilson-lourenco-da-silva](https://www.credly.com/users/gilson-lourenco-da-silva)

## Licença

Este projeto está licenciado sob a licença MIT — veja [LICENSE](LICENSE).
