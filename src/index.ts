import express from "express";
import type { Application } from "express";
import { AppDataSource } from "./data-source";
import { productRoutes } from "./routes/ProductRoutes";
import { errorMiddleware } from "./middleware/errorMiddleware";

const app: Application = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use("/api/products", productRoutes);
app.use(errorMiddleware);

AppDataSource.initialize().then(() => {
  console.log("Banco conectado");
  app.listen(port, () => {
      console.log(`Servidor rodando em http://localhost:${port}`);
  });
}).catch((error) => console.log(error))
