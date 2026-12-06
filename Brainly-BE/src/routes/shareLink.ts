import { Router } from "express";
import { authMidlleware } from "../middleware.js";
import { prisma } from "../db.js";
import { generateHash } from "../generateHash.js";

export const shareLinkRouter = Router();

shareLinkRouter.post("/share", authMidlleware, async (req, res) => {
  const share = req.body.share;
  let userId = req.user!.id;
  
  if (share) {

    const existingLink = await prisma.link.findFirst({
      where: {
        userId: userId,
      }
      });

    if (existingLink) {
      res.json({
        hash: existingLink.hash,
      });
      return;
    }

    const hash = generateHash(10);
    await prisma.link.create({
      data: {
        hash: hash,
        userId: userId,
      },
    });

    res.json({
      hash: hash,
    });
  }else{
    await prisma.link.deleteMany({
        where:{
            userId: userId
        }
    })

    res.json({
        msg: "Link deleted"
    })
  }
});

shareLinkRouter.get("/brain/:sharelink", async (req, res)=>{
    const shareLink = req.params.sharelink;
    
    console.log(shareLink);

    const link = await prisma.link.findFirst({
        where:{
            hash: shareLink  as string
        }
    })

    if(!link) {
        return res.status(401).json({
            msg: "Incorrect link"
        })
    }

    const content = await prisma.content.findMany({
        where:{
            userId : link.userId
        }
    })

    const user = await prisma.users.findUnique({
        where:{
            id: link.userId
        }
    })


    res.json({
        username: user!.username,
        content: content
    })

})
