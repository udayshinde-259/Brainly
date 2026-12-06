import {Router} from 'express';
import { prisma } from '../db.js';
import { z} from 'zod'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { JWT_SECRET } from '../config.js';


export const userRouter = Router();

let userSchema = z.object({
    username: z.string(),
    password: z.string().min(8).max(20)
})

userRouter.post("/signup", async (req, res)=>{
    let safeParsed = userSchema.safeParse(req.body);

    if(!safeParsed.success){
        return res.status(411).json({
            msg: "Incorrect format"
        })
    }

    const {username, password } = safeParsed.data;
    const hashedPassword = await bcrypt.hash(password, 10);

    
    try{    
        await prisma.users.create({
            data:{
                username: username,
                password: hashedPassword,
            },
        })
        res.json({
            msg: "Signed up sucessfully"
        })
    }catch(e){
        return res.status(403).json({
            msg: "User already exists"
        })
    }
})

userRouter.post("/signin", async (req, res)=>{
    let safeParsed = userSchema.safeParse(req.body);

    if(!safeParsed.success){
        return res.status(411).json({
            msg: "Incorrect format"
        })
    }

    const {username, password } = safeParsed.data;
    
    const foundUser = await prisma.users.findUnique({
        where:{
            username: username
        }
    })

    if(!foundUser){
        return res.status(403).json({
            msg: "Invalid credentials"
        })
    }

    const correctPassword = await bcrypt.compare(password, foundUser.password)

    if(!correctPassword){
        return res.status(403).json({
            msg: "Invalid credentials"
        })
    }

    const token = jwt.sign({
        id: foundUser.id,
        username: foundUser.username
    }, JWT_SECRET);
    res.json({
        token: token
    })
})