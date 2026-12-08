# Frontend Angular da Finora

Aplicação frontend Angular independente da API ASP.NET Core e do painel HTML
existente em `../Admin/Faturacao/`.

## Requisitos

- Node.js 20.19 ou superior
- npm

## Instalar e executar

Na pasta `Frontend`, instale as dependências e inicie o servidor de desenvolvimento:

```powershell
npm ci
npm start
```

Abra `http://localhost:4200/`. As alterações aos ficheiros da aplicação são
actualizadas automaticamente.

## Verificação

```powershell
npm run build
npm test
```

O build de produção é escrito em `dist/Frontend/browser/`.
