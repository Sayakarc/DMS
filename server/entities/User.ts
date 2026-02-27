import { BeforeInsert, BeforeUpdate, Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import bcrypt from "bcryptjs";
import type { Item } from "./Item.js";


@Entity("Users")
export class User{
    @PrimaryGeneratedColumn("uuid")
    id: string;
    
    @Column({ unique: true})
    email: string;

    @Column({select:false})
    password: string;

    @OneToMany("Item",(item: any)=>item.user)
    items: Item[];

    @BeforeInsert()
    @BeforeUpdate()
    async hashPassword() {
        if (this.password) {
            this.password = await bcrypt.hash(this.password, 10);
        }
    }

    
    async comparePassword(password: string): Promise<boolean> {
        return await bcrypt.compare(password, this.password);
    }
}