/*
Passo 2: O Cérebro (Service)
Crie o arquivo src/services/ProductService.ts. É aqui que a mágica do banco acontece.
Implemente dois métodos usando o getRepository(Product):
create(): Deve receber os dados, preparar o objeto e salvar no banco.
listAll(): Deve buscar e retornar todos os produtos cadastrados.
update
delete

id, name, quantity, price
*/

import { validate } from "class-validator";
import { AppDataSource } from "../data-source";
import { Product } from "../entities/Products";
import { BadRequestError, NotFoundError } from "../helpers/apiError";
import { formatErrors } from "../helpers/formatErrors";

export class ProductService {
    private productRepository = AppDataSource.getRepository(Product);

    validateSchema = async(data:Partial<Product>, partial = false) => {
        const temp = this.productRepository.create(data);
        const errors = await validate(temp, {skipMissingProperties: partial});
        if(errors.length > 0) {
            const formattedErrors = formatErrors(errors);
            //console.log(formattedErrors);
            throw new BadRequestError("Falha de validação", formattedErrors);
        }
    };

    //name:string, quantity:number, price:number
    create = async(productData: Partial<Product>) => {
        const exists = await this.productRepository.findOneBy({
            name: productData.name
        });
        if(exists){throw new Error("Esse produto já está no banco.")}
        return await this.productRepository.save({...productData})
    }

    listAll = async() => {
        return await this.productRepository.find();
    }

    update = async(id: number, data: Partial<Product>) => {
        const product = await this.productRepository.findOneBy({id});
        if(!product){throw new NotFoundError("Produto não encontrado.")};
        this.productRepository.merge(product, data);
        return await this.productRepository.save(product);
    }

    delete = async(id: number) => {
        const product = await this.productRepository.findOneBy({id});
        if(!product){throw new NotFoundError("Produto não encontrado.")};
        return await this.productRepository.delete(id);
    }
}