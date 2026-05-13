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

import { AppDataSource } from "../data-source";
import { Product } from "../entities/Products";

export class ProductService {
    private productRepository = AppDataSource.getRepository(Product);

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
        if(!product){throw new Error("Produto não encontrado.")};
        this.productRepository.merge(product, data);
        return await this.productRepository.save(product);
    }

    delete = async(id: number) => {
        const product = await this.productRepository.findOneBy({id});
        if(!product){throw new Error("Produto não encontrado.")};
        return await this.productRepository.delete(id);
    }
}