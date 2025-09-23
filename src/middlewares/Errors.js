const validatorEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // no se asusten si no conocen las expresiones regulares , es un tema aparte :)
  if (!!email) {
    throw new Error("El email es requerido");
  }
  if (!regex.test(email)) {
    throw new Error("El email no es válido");
  }
};

const errorHandler = (err, req, res, next) => {
  if (err.name == "ValidationError" && err.mensage.includes("email")) {
    return res.status(400).json({
      status: "error",
      name: err.name,
      message: err.name,
      path: err.path,
    });
  } else if (err.name == "ValidationError" && err.message.includes("email")) {
    return res.status(400).json({
      status: "error",
      name: "ValidationError",
      message: err.message,
    });
  } else {
    return res.status(500).json({
      status: "error",
      name: "UnknowError",
      message: "el correo y el nombre no pueden ser iguales",
    });
  }
};

export default errorHandler;
export { validatorEmail };
