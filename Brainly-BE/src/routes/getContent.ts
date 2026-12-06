import { Router } from "express";
import { authMidlleware } from "../middleware.js";
import { prisma } from "../db.js";

export const getContentRoute = Router();


getContentRoute.get("/content",authMidlleware, async (req, res)=>{
    let userId = req.user!.id;

    try{
        let content = await prisma.content.findMany({
            where:{
                userId: userId
            }
        })

        res.json(content)
    }catch(e){
        res.status(400).json({
            msg:"error while fetching data try again"
        })
    }
})