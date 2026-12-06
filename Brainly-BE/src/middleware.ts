import type {Request, Response, NextFunction} from 'express'
import jwt from 'jsonwebtoken'
import { JWT_SECRET } from './config.js';

interface Jwt_payload{
    id: string;
    username: string;
}

export const authMidlleware = (
    req: Request,
    res: Response, 
    next: NextFunction
)=>{
    const authHeader = req.headers.authorization;

    if(!authHeader){
        res.status(401).json({
            msg: "Token Missing"
        })
    }

    try {
        const decoded = jwt.verify(authHeader!, JWT_SECRET) as Jwt_payload;
        req.user = {
            id: decoded.id,
            username: decoded.username,
        };
        
        next();

    } catch (e) {
        return res.status(401).json({
            msg: "Invalid token"
        })
    }
}