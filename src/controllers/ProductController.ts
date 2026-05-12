/*
Passo 3: O Mensageiro (Controller)
Crie o arquivo src/controllers/ProductController.ts. Ele é a ponte entre a internet e o seu Service.
Implemente:
create: Captura o req.body, chama o service e responde com status 201.
list: Chama o service e responde com a lista de produtos e status 200.
*/

import { Request,  Response, NextFunction } from "express";
import { ProductService } from "../services/ProductService";

export class ProductController{
    private productService = new ProductService;

    list = async (req:Request, res: Response, next: NextFunction) => {
        
    }
}