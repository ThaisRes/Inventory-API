/*
Passo 4: Roteamento (Routes)
Crie o arquivo src/controllers/ProductRoutes.ts. Ele é a ponte entre o controller e o cliente.
Implemente:
get: Lista todos os produtos.
post: Cria um produto com base nos dados do body.
*/

import { Router } from "express";
import { ProductController } from "../controllers/ProductController";

const router = Router();
const productController = new ProductController();

router.get("/", productController.list);
router.post("/", productController.create);
router.patch("/:id", productController.update);
router.delete("/:id",productController.delete)

export const productRoutes = router;