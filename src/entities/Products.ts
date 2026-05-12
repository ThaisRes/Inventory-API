/*
Passo 1: A Planta (Entidade)
Crie o arquivo src/entities/Product.ts. O banco de dados precisa conhecer seu produto.
Implemente uma classe com os seguintes campos usando os decorators do TypeORM:
id: Chave primária autoincrementada.
name: Nome do produto (Ex: "Teclado Mecânico").
quantity: Quantidade em estoque (Ex: 15).
price: Valor unitário (Ex: 250.00).
*/

import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { IsNotEmpty, IsString} from "class-validator";

@Entity()
export class Product{
    @PrimaryGeneratedColumn()
    id!: number;

    @Column("varchar", {unique: true})
    @IsNotEmpty({message: "O nome do produto é obrigatório."})
    @IsString({message:"O nome deve ser um texto"})
    name!: string;

    @Column({type:"int", default: 0})
    @IsNotEmpty({message: "A quantidade do produto é obrigatória"})
    quantity!:number;

    @Column("decimal", { precision: 10, scale: 2 })
    price!:number;

}