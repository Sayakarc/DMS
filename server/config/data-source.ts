import dotenv from 'dotenv';
import { User } from "../entities/User.js";
import { Item } from "../entities/Item.js";
import { DataSource } from "typeorm";

dotenv.config()

export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "5432"),
    username: process.env.DB_USER || "USER",
    password: process.env.DB_PASSWORD || "PASSWORD",
    database: process.env.DB_NAME || "DB",
    synchronize: true,
    logging: false,
    entities: [User, Item],
    migrations: [],
    subscribers: [],
})