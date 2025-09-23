import { Router } from "express";

import {
  CreateUser,
  DeleteUser,
  GetAllUsers,
  GetUserById,
  UpdateUser,
} from "../controllers/UserController.js";
import errorHandler from "../middlewares/Errors.js";

const UserRouter = Router(); // Example route

UserRouter.get("/", GetAllUsers);
UserRouter.get("/:id", GetUserById);
UserRouter.post("/", errorHandler, CreateUser);
UserRouter.put("/:id", UpdateUser);
UserRouter.delete("/:id", DeleteUser);

export default UserRouter;
