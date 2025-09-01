# Habit Tracker Backend - Setup

## Instalação das dependências

```sh
npm install express cors prisma @prisma/client pg bcryptjs jsonwebtoken
npm install --save-dev typescript ts-node @types/express @types/cors @types/bcryptjs @types/jsonwebtoken @types/node
```

## Inicialização do Prisma

```sh
npx prisma init
```

## Configuração do banco de dados

- Edite o arquivo `.env` com sua string de conexão PostgreSQL:

```env
DATABASE_URL="postgres://usuario:senha@localhost:5432/nome_do_banco"
JWT_SECRET="sua_chave_secreta_jwt"
```

## Gerar client do Prisma

```sh
npx prisma generate
```

## Rodar as migrations

```sh
npx prisma migrate dev --name init
```

## Rodar o seed manualmente

```sh
npx ts-node prisma/seed.ts
```

## Rodar o servidor Express

```sh
npx ts-node src/app.ts
```

## Abrir Prisma Studio (opcional)

```sh
npx prisma studio
```

---
```# Habit Tracker Backend - Setup

## Instalação das dependências

```sh
npm install express cors prisma @prisma/client pg bcryptjs jsonwebtoken
npm install --save-dev typescript ts-node @types/express @types/cors @types/bcryptjs @types/jsonwebtoken @types/node
```

## Inicialização do Prisma

```sh
npx prisma init
```

## Configuração do banco de dados

- Edite o arquivo `.env` com sua string de conexão PostgreSQL:

```env
DATABASE_URL="postgres://usuario:senha@localhost:5432/nome_do_banco"
JWT_SECRET="sua_chave_secreta_jwt"
```

## Gerar client do Prisma

```sh
npx prisma generate
```

## Rodar as migrations

```sh
npx prisma migrate dev --name init
```

## Rodar o seed manualmente

```sh
npx ts-node prisma/seed.ts
```

## Rodar o servidor Express

```sh
npx ts-node src/app.ts
```

## Abrir Prisma Studio (opcional)

```sh
npx prisma