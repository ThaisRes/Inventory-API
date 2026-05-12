/*
Passo 2: O Cérebro (Service)
Crie o arquivo src/services/ProductService.ts. É aqui que a mágica do banco acontece.
Implemente dois métodos usando o getRepository(Product):
create(): Deve receber os dados, preparar o objeto e salvar no banco.
listAll(): Deve buscar e retornar todos os produtos cadastrados.
*/

import { AppDataSource } from "../data-source";
import { Product } from "../entities/Products";

export class ProductService {
    private productRepository = AppDataSource.getRepository(Product);

    //name:string, quantity:number, price:number
    create = async(productData: Partial<Product>) => {
        const exists = await this.productRepository.findOneBy({
            name: productData.name
        });
        if(exists){
            throw new Error("Esse produto já está no banco.")
        }
        return await this.productRepository.save({...productData})
    }

    listAll = async() => {
        return await this.productRepository.find();
    }
}