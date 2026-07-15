import { enviarEmail } from "./sendEmailEmployee.controller.js";
import { getNumEmpleado } from "./getNumEmployee.controller.js";
import {
  getCorreoEmpleado,
  insertReciboEmpleado,
  insertRecibo,
} from "./querysEmail.controller.js";
import { makeDirEmployee } from "./mkdirEmployee.controller.js";
import { saveFile } from "./saveFile.controller.js";
import { toBase64 } from "./toBase64.controller.js";
import path from "path";
import { fileURLToPath } from "url";

//TODO: Descomentar lineas 47, 49 - 53, 68 y 69
export const sendEmail = async (req, res) => {
  try {
    const { dir, dirId, weekR } = req.body;
    let employeeArray = [];
    const files = req.files;
    console.log(req.files);
    //? recorremos el arreglo de objetos con todos los archivos enviados en la solicitud
    for (let i = 0; i < files.length; i++) {
      //? Se obtiene el numero de empleado por medio del nombre del archivo
      const numEmpleado = await getNumEmpleado(files[i].originalname, dir);
      //? Por medio de una consulta se obtiene el Nombre, Apellidos y el correo del empleado
      const datos = await getCorreoEmpleado(numEmpleado);
      console.log(datos);
      if (
        datos.correo === undefined ||
        datos.Nombre === undefined ||
        datos.Apellidos === undefined
      ) {
        employeeArray.push({
          status_send: "Sin registro",
          nombre: null,
          correo: null,
          n_empleado: numEmpleado,
        });
      } else {
        //? Se crea el nombre del empleado uniendo Nombre y Apellidos, separandolos por un guion para crear el la carpeta del empleado
        let employeeName = `${datos.Nombre} ${datos.Apellidos}`;
        let array = employeeName.split(" ");
        employeeName = `${array[0]}-${array[1]}-${array[2]}`;
        //? Creamos los directorios que contendran las carpetas de los empleados y las carpetas con los archivos por empleado
        //? 2 directorios: Sueldos y salarios o Excedentes, dentro de estos directorios se crean las carpetas con el nombre de cada empleado
        //const pathD = await makeDirEmployee(dir, employeeName);
        //? Guardamos el archivo en la ruta creada utilizando el buffer del archivo
        // const fullPath = await saveFile(
        //   pathD,
        //   files[i].originalname,
        //   files[i].buffer,
        // );
        //? ruta relativa del archivo guardado
        // const __filename = fileURLToPath(import.meta.url);
        // const __dirname = path.dirname(__filename);
        // const relativePath = path.join(__dirname, "..", "..", fullPath);
        //? Utilizamos el buffer del archivo para convertirlo a base64
        const fileBase64 = await toBase64(files[i].buffer);
        //const nameRecibo = path.basename(fullPath);
        //console.log(`Nombre del archivo modificado: ${nameRecibo}`);
        const data = await enviarEmail(
          datos.correo,
          fileBase64,
          files[i].originalname,
        );
        //? Insertamos el directorio del empleado en la DB, esta funcion debuelbe el id del registro insertado
        //const getIdDirEmpleado = await insertReciboEmpleado(employeeName);
        //await insertRecibo(dirId, getIdDirEmpleado[0].id, nameRecibo, weekR);
        employeeArray.push({
          status_send: "enviado",
          nombre: employeeName,
          correo: datos.correo,
          n_empleado: numEmpleado,
        });
      }
    }
    res.json(employeeArray);
  } catch (error) {
    res.json({
      success: false,
      error: error.message,
      message: "Error al enviar el correo",
    });
  }
};
