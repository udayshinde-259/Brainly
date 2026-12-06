import { Router } from "express";
import z, { string } from "zod";
import { authMidlleware } from "../middleware.js";
import { prisma } from "../db.js";



export const addContentRouter = Router();

let contentSchema = z.object({
    link: z.string(),
    type: z.string(),
    title: z.string(),
    tags: z.array(z.string())
})

addContentRouter.post("/content",authMidlleware, async function (req, res) {
    let safeParsed = contentSchema.safeParse(req.body);

    if(!safeParsed.success){
        return res.status(400).json({
            msg: "Enter all the fields correctly"
        })
    }

    const {link, type, title, tags} = safeParsed.data;
    const userId = req.user!.id;

    try {
        await prisma.content.create({
            data: {
                link: link,
                type: type,
                title: title,
                tags: tags, 
                userId: userId
            },
        }) 

        res.json({
            msg: "content added sucessfully"
        })
    } catch (error) {
        res.status(500).json({
            msg: " Internal server error"
        })
    }

})