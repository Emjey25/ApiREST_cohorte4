//los controller tiene el fin de manejar la logica de las rutas
import UserModel from "../models/UserModel.js";
import errorHandler from "../middlewares/Errors.js";
import logger from "../utils/logger.js";

export const CreateUser = async (req, res) => {
  try {
    const user = await UserModel.create(req.body);
    res.status(201).send(user);
    logger.info("Usuario creado con éxito:", user);
  } catch (error) {
    logger.error("Error al crear un usuario:", error);
    errorHandler(error, req, res);
  }
};

export const GetAllUsers = async (req, res) => {
  try {
    const users = await UserModel.find();
    res.status(200).send(users);
  } catch (error) {
    res.status(500).send({ error: "Error al obtener los usuarios" });
  }
};

export const GetUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const UserId = await UserModel.findById(id);
    res.status(200).send(UserId);
  } catch (error) {
    res.status(500).send({ error: "Error Usuario No valido" });
  }
};

export const UpdateUser = async (req, res) => {
  const { id } = req.params;
  const userUpdate = await UserModel.findById(id);

  if (!UpdateUser) {
    res.status(404).send({ error: "Usuario no funciona" });
  }
  try {
    const Update_User = await UserModel.findById(id, req.body, {
      new: true,
      runValidator: true,
    });
    res.status(200).send(Update_User);
  } catch (error) {
    res.status(500).send({ error: "Error al actualizar un usuario" });
  }
};

export const DeleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    await UserModel.findByIdAndDelete(id);
    res.status(200).send({ message: "Usuario eliminado" });
  } catch (error) {
    res.status(500).send({ error: "Error al eliminar un usuario" });
  }
};
