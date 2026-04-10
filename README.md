# Projeto QA - Cypress + JavaScript | Argenta Portal

Projeto base de automação para o portal da Argenta, estruturado para aplicações com muitos menus, submenus e módulos.

## O que este projeto já traz

- Page Object Model
- selectors separados
- componente global de menu superior
- mapa centralizado de menus e submenus
- specs separadas por módulo
- comandos reutilizáveis para login e navegação
- exemplos de smoke test e testes por área
- relatório com mochawesome
- estrutura pronta para crescer sem virar bagunça

## Estrutura

```bash
argenta-cypress-project-v2/
├── cypress/
│   ├── data/
│   │   └── menuMap.js
│   ├── e2e/
│   │   ├── auth/
│   │   ├── smoke/
│   │   └── modules/
│   │       ├── dashboard/
│   │       ├── financeiro/
│   │       ├── relatorios/
│   │       ├── frota/
│   │       ├── administrativo/
│   │       ├── gestaoUsuarios/
│   │       └── gestao/
│   ├── fixtures/
│   ├── pages/
│   │   ├── auth/
│   │   ├── components/
│   │   └── modules/
│   ├── selectors/
│   │   ├── auth/
│   │   ├── components/
│   │   └── modules/
│   ├── support/
│   └── utils/
├── cypress.config.js
├── cypress.env.example.json
└── package.json
```

## Mapa do sistema modelado neste projeto

### Dashboard
- sem submenu mapeado no momento

### Financeiro
- Depósito antecipado
- Faturamento

### Relatórios
- Depósito antecipado
- Minhas compras

### Frota
- Placas

### Administrativo
- Consulta
  - Grupo
  - Unidade
- Agrupamento restrição
- Segmento de crédito
- Marketing
  - Carrossel
  - Notícias
- Recado PDV
- Parâmetros
- Gerenciamento de unidades

### Gestão de Usuários
- Usuários
- Roles
- Perfil
- Agrupamento

### Gestão
- Mandantes
- Empresa
- Centro/filial
- Cliente
- Cliente configuração
- Assessor
- Carteira
- Termo-aceite
- Auditoria
- Inativação de rota
- Monitoramento de integrações

## Como instalar

```bash
npm install
cp cypress.env.example.json cypress.env.json
```

Depois, preencha seu `cypress.env.json` com as credenciais reais.

## Como executar

```bash
npm run cy:open
npm run cy:run
npm run cy:smoke
```

## Como a navegação foi estruturada

A navegação do sistema fica centralizada em dois pontos:

- `cypress/data/menuMap.js`
- `cypress/pages/components/TopMenuPage.js`

### Exemplo

```js
import { menuMap } from '../../data/menuMap';

cy.navigateByMenu(menuMap.gestaoUsuarios.main, menuMap.gestaoUsuarios.submenus.usuarios);
```

### Para submenus de segundo nível

```js
cy.navigateByPath([
  menuMap.administrativo.main,
  menuMap.administrativo.submenus.consulta.main,
  menuMap.administrativo.submenus.consulta.children.grupo,
]);
```

## Estratégia recomendada para crescer

1. menu global em `pages/components`
2. regra de cada módulo em `pages/modules/<modulo>`
3. selectors separados em `selectors/modules/<modulo>`
4. specs pequenas por funcionalidade
5. textos de menu centralizados em `menuMap.js`

## Observações importantes

- As rotas e os seletores foram preparados de forma sustentável, mas alguns podem precisar de ajuste fino no HTML real.
- Sempre que possível, peça para o time de desenvolvimento adicionar `data-cy` ou `data-testid`.
- Eu não gravei credenciais reais dentro do projeto.

## Extensões recomendadas para VS Code

- Cypress Snippets
- ESLint
- Prettier - Code formatter
- Error Lens
- GitLens
- Path Intellisense
- npm Intellisense
- Material Icon Theme
- Auto Rename Tag
- Thunder Client
- DotENV

## Próximos passos sugeridos

- mapear seletores reais por módulo
- criar testes CRUD por funcionalidade
- adicionar intercepts de API
- separar suíte smoke, regressão e crítica
- integrar com pipeline CI/CD
