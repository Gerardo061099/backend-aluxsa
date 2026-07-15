import { pool } from "../../db.js";

export const getUsersData = async (req, res) => {
  try {
    const query =
      "SELECT id,CONCAT(Nombre,' ', Apellidos) AS nombre,user AS email,pass,numero_empleado FROM usuarios";
    const [dataEmployed] = await pool.query(query);
    console.log(dataEmployed);
    return dataEmployed;
  } catch (error) {
    res.status(500).json({ error: "Error en el servidor" });
  }
};

export const addUserData = async (
  nombre,
  apellidos,
  email,
  pass,
  numero_empleado,
) => {
  try {
    const query =
      "INSERT INTO usuarios (Nombre, Apellidos, user, pass, numero_empleado,create_at) VALUES (?, ?, ?, ?, ?,now())";
    const [result] = await pool.query(query, [
      nombre,
      apellidos,
      email,
      pass,
      numero_empleado,
    ]);
    console.log(`Resultado de usersData: ${result}`);
    return result;
  } catch (error) {
    console.error("Error al agregar el usuario:", error);
    throw error;
  }
};

export const updateUserData = async (id, data) => {
  try {
    const query =
      "UPDATE usuarios SET Nombre = ?,Apellidos = ?, user = ?, pass = ?, Numero_empleado = ?, Update_at = now() WHERE id = ?";
    const [result] = await pool.query(query, [
      data.nombre,
      data.apellidos,
      data.email,
      data.pass,
      data.numero_empleado,
      id,
    ]);
    console.log(`Resultado de updateUserData: ${result}`);
    return result;
  } catch (error) {
    console.error("Error al actualizar el usuario:", error);
    throw error;
  }
};

export const deleteUserData = async (id) => {
  try {
    const query = "DELETE FROM usuarios WHERE id = ?";
    const [result] = await pool.query(query, [id]);
    console.log(`Resultado de deleteUserData: ${result}`);
    return result;
  } catch (error) {
    console.error("Error al eliminar el usuario:", error);
    throw error;
  }
};

export const getDataUsers = async (email) => {
  try {
    const query =
      "SELECT id,Nombre,Apellidos,user AS mail,pass AS password FROM usuarios WHERE user = ?";
    const [result] = await pool.query(query, [email]);
    console.log("Resultado de la consulta:", result[0]);
    return result[0];
  } catch (error) {
    return console.log(`Error en getDataUsers: ${error}`);
  }
};
