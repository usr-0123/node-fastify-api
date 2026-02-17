Initialize the project

```bash
npm init -y
```

Install dependancies

```bash
npm install fastify mongoose @fastify/cors dotenv
npm install -D typescript ts-node-dev @types/node
```

Initialize typescript
```bash
npx tsc --init
```

Folder structure
```text
src/
│
├── app.ts
├── server.ts
│
├── config/
│   └── db.ts
│
├── models/
│   └── user.model.ts
│
├── routes/
│   └── user.routes.ts
│
├── controllers/
│   └── user.controller.ts
│
└── schemas/
    └── user.schema.ts

```