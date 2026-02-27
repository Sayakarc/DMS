import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  ManyToOne, 
  OneToMany, 
  CreateDateColumn,
  JoinColumn 
} from "typeorm";
import { User } from "./User.js";

@Entity("items")
export class Item {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    name: string;

    @Column({ type: "enum", enum: ["file", "folder"] })
    type: "file" | "folder";

    @Column({ nullable: true })
    url: string; 

    @Column({ nullable: true })
    cloudinaryId: string;

    @ManyToOne(() => User, (user: any) => user.items)
    @JoinColumn({name: "user_id"})
    user: User;


    @ManyToOne(() => Item, (item) => item.children, { onDelete: "CASCADE", nullable: true })
    @JoinColumn({ name: "parent_id" })
    parent: Item | null;

    @OneToMany(() => Item, (item) => item.parent)
    children: Item[];

    @CreateDateColumn()
    createdAt: Date;
}