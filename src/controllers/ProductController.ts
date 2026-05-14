/*
Passo 3: O Mensageiro (Controller)
Crie o arquivo src/controllers/ProductController.ts. Ele é a ponte entre a internet e o seu Service.
Implemente:
create: Captura o req.body, chama o service e responde com status 201.
list: Chama o service e responde com a lista de produtos e status 200.
update
delete
*/

import { Request,  Response, NextFunction } from "express";
import { ProductService } from "../services/ProductService";

export class ProductController{
    private productService = new ProductService;

    list = async (req:Request, res: Response, next: NextFunction) => {
        try {
            const products = await this.productService.listAll();
            return res.status(200).json(products);
        } catch (error:unknown) {
            next(error)
        }
    }

    create = async (req:Request, res:Response, next: NextFunction) => {
        try {
            const {name, quantity, price} = req.body;
            await this.productService.validateSchema(req.body);
            const newProduct = await this.productService.create({name, quantity, price});
            return res.status(201).json(newProduct);
        } catch (error:unknown) {
            next(error)
        }
    }

    update = async (req:Request, res:Response, next: NextFunction) => {
        try {
            const id = Number(req.params.id);
            if(isNaN(id)){throw new Error("Id inválido")};

            await this.productService.validateSchema(req.body, true);
            const productUpdated = await this.productService.update(id, req.body);
            return res.status(200).json(productUpdated);
        } catch (error: unknown) {
            next(error)
        }
    }

    delete = async (req:Request, res:Response, next:NextFunction) => {
        try {
            const id = Number(req.params.id);
            if(isNaN(id)){throw new Error("Id inválido.")};

            await this.productService.delete(id);
            return res.status(204).send();
        } catch (error:unknown) {
            next(error);
        }
    }
}