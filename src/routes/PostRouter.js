import { Router } from "express";

import {
  CreatePost,
  DeletePost,
  GetAllPosts,
  GetPostById,
  UpdatePost,
} from "../controllers/PostControllers.js"; //TODO: el problema es por la s al final

const PostRouter = Router();

PostRouter.get("/", GetAllPosts);
PostRouter.get("/:id", GetPostById);
PostRouter.post("/", CreatePost);
PostRouter.put("/:id", UpdatePost);
PostRouter.delete("/:id", DeletePost);

export default PostRouter;
