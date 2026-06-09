# TypeScript + Express Setup Guide (Using TSX)

## Create a New Project

```bash
npm init -y
```

---

## Install Runtime Dependencies

```bash
npm install express dotenv
```

---

## Install Development Dependencies

```bash
npm install -D typescript tsx @types/node @types/express
```

### Package Overview

| Package        | Purpose                       |
| -------------- | ----------------------------- |
| typescript     | TypeScript compiler           |
| tsx            | Run TypeScript files directly |
| @types/node    | Node.js type definitions      |
| @types/express | Express type definitions      |

---

## Initialize TypeScript

```bash
npx tsc --init
```

---

## Configure TypeScript

Update your `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",

    "rootDir": "./src",
    "outDir": "./dist",

    "strict": true,

    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true
  },
  "include": ["src"]
}
```

---

## Project Structure

```text
src/
├── controllers/
├── middleware/
├── routes/
├── services/
├── app.ts
└── server.ts
```

---

## Create the Express App

### `src/app.ts`

```ts
import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Server is running 🚀",
  });
});

export { app };
```

---

## Create the Server

### `src/server.ts`

```ts
import "dotenv/config";
import { app } from "./app.js";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

---

## Environment Variables

Create a `.env` file:

```env
PORT=3000
```

---

## Configure Scripts

Update `package.json`:

```json
{
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js"
  }
}
```

### Script Explanation

```bash
npm run dev
```

Runs the server with hot reloading.

```bash
npm run build
```

Compiles TypeScript into JavaScript.

```bash
npm start
```

Runs the compiled application from the `dist` folder.

---

## Start the Development Server

```bash
npm run dev
```

You should see:

```text
Server running on port 3000
```

Visit:

```text
http://localhost:3000
```

Response:

```json
{
  "message": "Server is running 🚀"
}
```

---
