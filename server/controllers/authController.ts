import { Request, Response } from "express";
import jwt from "jsonwebtoken"
import {User} from "../entities/User.js";
import bcrypt from 'bcryptjs';
import { AppDataSource } from "../config/data-source.js";

const userRepository = AppDataSource.getRepository(User);

export const register = async(req: Request, res: Response) => {
    const { email, password} = req.body;
    // console.log(email, password);
    
    try {
        const userExists = await userRepository.findOneBy({email});
        if(userExists) return res.status(400).json({message: ' User already exists '});

        const user = userRepository.create({email, password});
        await userRepository.save(user);

        const token = jwt.sign({id: user.id}, process.env.JWT_SECRET!, {expiresIn: '30d'});
        res.status(201).json({token, user: {id: user.id, email: user.email}});
    } catch (error) {
        res.status(500).json({message: 'server error', error});
    }
}

export const login = async (req: Request, res: Response) => {
    const {email, password} = req.body;

    try {
        const user = await userRepository.createQueryBuilder("user")
        .addSelect("user.password")
        .where("user.email = :email", {email}).getOne();
        

        if(!user) return res.status(401).json({message: 'Invalid credentials'});

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.status(401).json({message: "Invalid Credentials"});
        const token = jwt.sign({id: user.id}, process.env.JWT_SECRET!, {expiresIn: '30d'});
        res.json({token, user: {id: user.id, email: user.email}});
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};






