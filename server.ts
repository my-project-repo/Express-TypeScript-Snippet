import express from "express";
import { config } from "dotenv";
config();
const app = express();
const PORT = process.env.PORT || 3002;
// middlewares
app.use(express.json());

// routes

// listening
app.listen(PORT, () => {
  console.log(`LISTENING AT PORT ${PORT}`);
});
