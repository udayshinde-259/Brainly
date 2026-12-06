import { Router } from "express";
import { prisma } from "../db.js";
import { authMidlleware } from "../middleware.js";


export const deleteContentRoute = Router();

deleteContentRoute.delete("/content", authMidlleware, async (req, res)=>{
    let contentID = req.body.contentID
    let userId = req.user!.id;

    try {
        await prisma.content.deleteMany({
            where:{
                id: contentID,
                userId: userId
            }
        })
        
        res.json({
            msg:"Deleted sucessfully"
        })
    } catch (error) {
        res.status(400).json({
            msg: "Enter valid content id"
        })
    }
})