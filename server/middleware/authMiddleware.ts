import { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken';
import { AppDataSource } from "../config/data-source.js";
import { User } from "../entities/User.js";

interface DecodedToken {
    id: string;
    email: string;
}


export interface AuthRequest extends Request {
    user?: DecodedToken;
}

export const protect = async (req: AuthRequest, res: Response, next: NextFunction) => {
    let token: string | undefined;

    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
        
        try{
            token = req.headers.authorization.split(' ')[1];
            
            const decoded = jwt.verify(token!, process.env.JWT_SECRET!) as unknown as DecodedToken;

            const userRepository = AppDataSource.getRepository(User);
            const user = await userRepository.findOneBy({id: decoded.id});

            if (!user) {
                return res.status(401).json({ message: 'User no longer exists' });
            }
            
            req.user = user as any;
            return next();
        }catch (error) {
            console.error("Token verification failed:", error);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
        
    }
    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token provided' });
    }
}

