import { config } from "dotenv"; // Load environment variables from .env file.
import express from "express"; // Import the Express framework.
import cors from "cors";
import emailRoute from "./routes/email.routes.js";
import jwt from "jsonwebtoken";
import recibosRoute from "./routes/recibos.routes.js";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import path, { dirname, parse } from "path";
import { fileURLToPath } from "url";
import bcrypt from "bcrypt";
import {
  getFolderRaiz,
  addFolderRaiz,
} from "./controllers/getFolderRaiz.controller.js";
import { getFolderEmployes } from "./controllers/getFolderEmployes.controller.js";
import { getRecibosNomina } from "./controllers/getRecibosNomina.controller.js";
import {
  getUsersData,
  addUserData,
  updateUserData,
  deleteUserData,
  getDataUsers,
} from "./controllers/users/usersData.controller.js";
import {
  getDataEmployes,
  addEmployes,
  bajaEmpleado,
} from "./controllers/employes/getDataEmployes.controller.js";
import { getAreas } from "./controllers/areas/areas.controller.js";
import {
  getExEmployees,
  updateEmployeeStatus,
} from "./controllers/ex-employes/ex-employees.controller.js";
import {
  getVacationsEmployees,
  getVacationsEmployeeById,
  verifyVacation,
  registerVacation,
} from "./controllers/vacaciones/vacacionesEmployees.controller.js";
import { message } from "../public/assets/swt2.js";
import { verify } from "crypto";
config(); // Initialize dotenv to use environment variables.

const app = express();
// Reconstruir __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const PORT = process.env.PORT || 3000; // Set the server port from environment variable or default to 3000.
// Apply JSON parsing and CORS with configured options as global middleware.
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
//Middlewares
app.use(express.static("public"));
app.use(
  cors({
    origin: ["http://localhost", "http://localhost:4000"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use((req, res, next) => {
  const token = req.cookies.access_token;
  req.session = { user: null };
  try {
    const data = jwt.verify(token, process.env.JWT_SECRET);
    req.session.user = data;
  } catch {}
  console.log("Token from cookies:", token);
  next();
});

//? Rutas inicio de sesion y cierre de sesion
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(`Login attempt with email: ${email} and password: ${password}`);
    // Aquí deberías validar el usuario y la contraseña con tu base de datos.
    if (email === "" || password === "") {
      return res
        .status(400)
        .json({ success: false, message: "Email and password are required" });
    }
    const user = await getDataUsers(email);
    //user.password = await bcrypt.hash(user.password, 10);

    // Verificar contraseña
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        message: "Credenciales inválidas",
      });
    }
    console.log(`usuario: ${user}`);
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        nombre: user.Nombre,
        apellidos: user.Apellidos,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );
    res
      .cookie("access_token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 3600000, // 1 hora
      })
      .status(200)
      .json({ success: true });
  } catch (error) {
    res.sendStatus(500).json({ error: "Error en el servidor" });
  }
});

app.get("/logout", (req, res) => {
  res.clearCookie("access_token").render("login");
});

//? Rutas de navegacion
app.get("/", (req, res) => {
  res.render("login");
});

app.get("/index", (req, res) => {
  const { user } = req.session;
  if (!user) res.render("login");
  console.log("Session data:", user);
  res.render("index", { user });
});

app.get("/gestion_archivos", (req, res) => {
  const { user } = req.session;
  if (!user) res.render("login");
  console.log("Session data:", user);
  res.render("gestion_archivos", { user });
});

app.get("/recibos_nomina", (req, res) => {
  const { user } = req.session;
  if (!user) res.render("login");
  const { employeDir, mesDir } = req.query;
  res.render("recibos_nomina", { user, employeDir, mesDir });
});

app.get("/admin_vacaciones", (req, res) => {
  const { user } = req.session;
  if (!user) res.render("login");
  console.log("Session data:", user);
  res.render("admin_vacaciones", { user });
});

app.get("/carpetas_empleados", (req, res) => {
  const { carpeta } = req.query;
  const { user } = req.session;
  if (!user) res.render("login");
  res.render("carpetas_empleados", { user, carpeta });
});

//? Rutas para la gestion de archivos
app.get("/gestion_archivos/:option", async (req, res) => {
  const { option } = req.params;
  let dataEmployed;
  switch (parseInt(option)) {
    case 1:
      dataEmployed = await getFolderRaiz();
      dataEmployed.map((item) => {
        item.create_at = new Date(item.create_at).toLocaleDateString("es-ES");
      });
      res.status(200).json(dataEmployed);
      break;
    default:
      res.status(400).send({ error: "Opción no válida" });
      break;
  }
});

app.post("/gestion_archivos", async (req, res) => {
  const { inputFolder } = req.body;
  console.log(`Data recibida: ${JSON.stringify(req.body)}`);
  const result = await addFolderRaiz(inputFolder);
  if (result.affectedRows === 0) {
    res.status(400).json({ error: "Error al crear la carpeta" });
  }

  // insertamos la carpeta en la base de datos
  // Si se inserto correctamente, la creamos en el sistema de archivos dentro del servidor
  // Si se creo correctamente, mandamos un mensaje de éxito al cliente
  // si no se inserto mandamos un error al cliente

  res.status(200).json({
    status: "ok",
    message: `La carpeta ${inputFolder} se creo correctamente`,
  });
});

app.post("/carpetas_empleados", async (req, res) => {
  const { dirMes, option } = req.body;
  let dataEmployed;
  console.log(`Data received: ${req.body}`);
  switch (parseInt(option)) {
    case 1:
      dataEmployed = await getFolderEmployes(dirMes);
      dataEmployed.map((item) => {
        item.create_at = new Date(item.create_at).toLocaleDateString("es-ES");
      });
      res.status(200).json(dataEmployed);
      break;
    default:
      res.status(400).send({ error: "Opción no válida" });
      break;
  }
});

app.post("/recibos_nomina", async (req, res) => {
  const { dirMes, dirEmpleado, option } = req.body;
  let dataRecibos;
  switch (parseInt(option)) {
    case 1:
      dataRecibos = await getRecibosNomina(dirMes, dirEmpleado);
      dataRecibos.map((item) => {
        item.create_at = new Date(item.create_at).toLocaleDateString("es-ES");
      });
      res.status(200).json(dataRecibos);
      break;
    default:
      res.status(400).send({ error: "Opción no válida" });
      break;
  }
});

//? Ruta de navegacion
app.get("/gestion_empleados", (req, res) => {
  const { user } = req.session;
  if (!user) res.render("login");
  console.log("Session data:", user);
  res.render("empleados", { user });
});
//? rutas de navegacion
//? Rutas empleados
app.get("/empleados", async (req, res) => {
  const employes = await getDataEmployes();
  employes.map((item) => {
    let newDate = new Date(item.fecha_ingreso).toLocaleDateString("es-ES");
    newDate = newDate
      .split("/")
      .map((part) => part.padStart(2, "0"))
      .join("/");
    item.fecha_ingreso = newDate;
  });
  res.status(200).json(employes);
});

app.post("/empleados", async (req, res) => {
  const data = req.body;
  const result = await addEmployes(data);
  console.log(`Data received: ${JSON.stringify(data)}`);

  if (result.affectedRows === 0) {
    return res.status(400).json({ error: "Error al agregar el empleado" });
  }
  res.status(200).json({
    status: "ok",
    message: `El empleado ${data.nombre} ${data.apellidos} se agrego correctamente`,
  });
});

app.put("/empleados", async (req, res) => {
  const data = req.body;
  console.log(`Data received for update: ${JSON.stringify(data)}`);
});

app.put("/empleados/status", async (req, res) => {
  const { id, status_e, dateBaja } = req.body;
  console.log(`Id employe: ${id}`);
  console.log(`Data received for update: ${JSON.stringify(req.body)}`);
  const result = await bajaEmpleado(id, status_e, dateBaja);
  if (result.affectedRows === 0) {
    return res.status(400).json({ error: "Error al actualizar el empleado" });
  }
  res.status(200).json({
    status: "ok",
    message: `El empleado con id ${id} se actualizo correctamente como inactivo`,
  });
});

app.get("/areas", async (req, res) => {
  const areas = await getAreas();
  res.status(200).json(areas);
});

app.get("/empleados-baja", async (req, res) => {
  const empleadosBaja = await getExEmployees();
  empleadosBaja.map((item) => {
    if (item.fecha_ingreso !== null) {
      let fechaIngreso = new Date(item.fecha_ingreso).toLocaleDateString(
        "es-ES",
      );
      fechaIngreso = fechaIngreso
        .split("/")
        .map((part) => part.padStart(2, "0"))
        .join("/");
      item.fecha_ingreso = fechaIngreso;
    }
    if (item.fecha_baja !== null) {
      let fechaBaja = new Date(item.fecha_baja).toLocaleDateString("es-ES");
      fechaBaja = fechaBaja
        .split("/")
        .map((part) => part.padStart(2, "0"))
        .join("/");
      item.fecha_baja = fechaBaja;
    }
  });
  res.status(200).json(empleadosBaja);
});

app.put("/empleados-baja", async (req, res) => {
  const { id, status_e } = req.body;
  const verifyquery = updateEmployeeStatus(id, status_e);
  if (!verifyquery) {
    res.status(400).json({ message: "Error al actualizar el ex-empleado" });
  }
  console.log(`Id employe: ${id}`);
});

//? Rutas usuarios del sistema CRUD
//usuarios
app.get("/gestion_usuarios", (req, res) => {
  const { user } = req.session;
  if (!user) res.redirect("/");
  console.log("Session data:", user);
  res.render("usuarios", { user });
});

app.get("/usuarios/:option", async (req, res) => {
  //TODO:obtencion de todos los uusarios
  const { option } = req.params;
  switch (parseInt(option)) {
    case 1:
      const dataUsers = await getUsersData();
      res.status(200).json(dataUsers);
      break;
    default:
      res.status(400).send({ error: "Opción no válida" });
      break;
  }
});
app.post("/usuarios/:id", async (req, res) => {
  //Todo: agregar un nuevo usuario
  const { nombre, apellidos, email, pass, numero_empleado } = req.body;
  console.log(`Data received: ${JSON.stringify(req.body)}`);
  if (!nombre || !email || !pass || !numero_empleado) {
    return res.status(400).json({ status: "error", message: "Faltan datos" });
  }
  if (!pass) {
    return res
      .status(400)
      .json({ status: "error", message: "La contraseña es requerida" });
  }
  const passCrypted = await bcrypt.hash(pass, 10);
  const result = await addUserData(
    nombre,
    apellidos,
    email,
    passCrypted,
    numero_empleado,
  );
  if (result.affectedRows === 1) {
    res
      .status(200)
      .json({ status: "added", message: "Usuario agregado correctamente" });
  } else {
    res
      .status(500)
      .json({ status: "error", message: "Error al agregar el usuario" });
  }
});

app.put("/usuarios/:id", async (req, res) => {
  //TODO: actualizar un usuario existente
  const { id } = req.params;
  const dataReq = req.body;
  if (!req.body.pass) {
    return res.status(400).json({
      status: "error",
      message: "La contraseña es requerida",
    });
  }
  const passCrypted = await bcrypt.hash(req.body.pass, 10);
  dataReq.pass = passCrypted;
  console.log(
    `Data received for update: id: ${parseInt(id)}, data: ${JSON.stringify(dataReq)}`,
  );
  const result = await updateUserData(id, dataReq);
  if (result.affectedRows > 0) {
    return res
      .status(200)
      .json({ status: "updating", message: "Usuario actualizado" });
  }
  res
    .status(500)
    .json({ status: "error", message: "Error al actualizar el usuario" });
});

app.delete("/usuarios/:id", async (req, res) => {
  //TODO: borrar un usuario
  const { id } = req.params;
  const result = await deleteUserData(parseInt(id));
  if (result.affectedRows > 0) {
    return res
      .status(200)
      .json({ status: "deleted", message: "Usuario eliminado" });
  }
  res
    .status(500)
    .json({ status: "error", message: "Error al eliminar el usuario" });
});

//? Ruta para vacaciones de los empleados
app.get("/vacaciones", async (req, res) => {
  const vacaciones = await getVacationsEmployees();
  res.status(200).json(vacaciones);
});

app.get("/vacaciones/:id/:year", async (req, res) => {
  const { id, year } = req.params;
  let employeeId = parseInt(id);
  console.log(`Id: ${id}, Year: ${year}`);
  const result = await getVacationsEmployeeById(year, employeeId);
  res.status(200).json(result);
});

app.post("/vacaciones", async (req, res) => {
  try {
    const { fecha, dias, semana, id, ajustarVacaciones } = req.body;
    let verifyV = await verifyVacation(dias, parseInt(id), ajustarVacaciones);
    console.log("Restul to verifyV: " + verifyV);
    if (!verifyV) {
      return res.status(400).json({
        status: 0,
        message: "No tienes suficientes dias vacacionales para tomar",
      });
    }
    let registerResult = await registerVacation(
      fecha,
      dias,
      semana,
      parseInt(id),
      ajustarVacaciones,
    );
    if (!registerResult) {
      return res.status(500).json({
        status: 0,
        message:
          "Error al registrar las vacaciones, por favor intenta de nuevo",
      });
    }
    res
      .status(200)
      .json({ status: 1, message: "Vacaciones registradas correctamente" });
  } catch (error) {
    console.error(`Error processing vacation request: ${error}`);
    res.status(500).json({
      status: 0,
      message: "Error al registrar las vacaciones, por favor intenta de nuevo",
    });
  }
});
// rutas de navegacion
app.use(emailRoute);
app.use(recibosRoute);
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});
// Start the server and log the port.
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
