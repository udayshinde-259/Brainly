import express from "express";
import { userRouter } from "./routes/userRoutes.js";
import { addContentRouter } from "./routes/addContent.js";
import { getContentRoute } from "./routes/getContent.js";
import { deleteContentRoute } from "./routes/deleteContent.js";
import { shareLinkRouter } from "./routes/shareLink.js";
import cors from "cors"

const app = express();
app.use(express.json());
app.use(cors())

app.use("/api/v1", userRouter);
app.use("/api/v1", addContentRouter);
app.use("/api/v1", getContentRoute);
app.use("/api/v1", deleteContentRoute);
app.use("/api/v1", shareLinkRouter);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});