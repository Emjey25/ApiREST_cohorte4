import express from "express";
import Routes from "./src/routes/index.js";
import connectDB from "./src/db/mongoose.js";
import { ShowErrorMessage } from "./src/config/envs.js";
import errorMiddleware from "./src/middlewares/Errors.js";
import logger from "./src/utils/logger.js";

//Routes

(() => {
  connectDB();
  ServerApp();
})();

function ServerApp() {
  const app = express();

  // Public folder -> se considera un magic string
  app.use(express.static("public"));

  // Middlewares y rutas
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(errorMiddleware);

  // manejo de errores o validar las variables de entorno
  ShowErrorMessage();

  // Routes
  app.use("/api", Routes);

  app.listen(3000, () => {
    logger.info("Server started on port 3000 http://localhost:3000/api/users"); // http://localhost:3000/api/user  o /api/posts
    console.log("Server started on port 3000 http://localhost:3000/api/users"); // http://localhost:3000/api/user  o /api/posts
  });

  //TODO: por la direccion ip en mi mongo atlas no me conecta a la base de datos
  //TODO: me faltaba una s en las importaciones de los controladores , ejemplo : POSTcontrollers.js
  //TODO: y listo
}
