/**
 *
 */
import { checkSendStatus } from "./checksendstatus.js";
import { message, toast } from "./swt2.js";
/**
 *
 */
//TODO: Pendiente de realizar la peticion a la DB
//TODO: de las carpetas de los meses de nomina
//TODO: tanto de Sueldos y salarios como de excedentes, para mostrarla en el select de carpetas
//TODO: Descomentar lineas 19, 26, 29, 30, 31
let enviados = 0;
let noEnviados = 0;
let counted = 0;
export async function obtainFiles() {
  let dirId = parseInt($("#carpeta_name").val());
  let dir = $("#carpeta_name").find("option:selected").text();
  //let weekRecibo = $("#weekR").val();
  let file = document.getElementById("files").files;
  //? Validamos que se haya seleccionado un archivo y que la cantidad de archivos no sea mayor a 10
  //? Volver a validar el ID del directorio de la lista select
  if (file.length > 0 && file.length <= 10) {
    for (let i = 0; i < file.length; i++) {
      var data = new FormData();
      //agregamos 1 archivo al formdata
      data.append("file", file[i]);
      counted = counted + 1;
      //data.append("weekR", weekRecibo);
      data.append("dirId", dirId);
      data.append("dir", dir);
      try {
        var filenam = file[i].name;
        var arregloname = filenam.split(".");
        var extencion = arregloname[1];
        //detenemos ejecucion hasta recibir una response del servidor
        await sendtoserver(data, counted, file.length, extencion);
      } catch (error) {
        console.log(error);
      }
    }
  } else {
    message(
      "info",
      "Verifica que hayas ingresado toda la informacion o que la cantidad de archivos sea menor o igual a 10",
    );
  }
}

export async function sendtoserver(data, counted, limit, extencion) {
  var loadcont = document.getElementById("load");
  await $.ajax({
    type: "POST",
    url: "http://localhost:4000/send-email",
    data: data,
    cache: false,
    dataType: "",
    contentType: false,
    processData: false,
    beforeSend: function () {
      $("#carpeta_name").attr("disabled", true);
      $("#files").attr("disabled", true);
      $("#btn-regist").attr("disabled", true);
      var load = document.createElement("div");
      load.innerHTML = `<span class="spinner-border spinner-border-sm text-light"></span><span class="text-light" role="status"> sending mails ${counted} to ${limit}...</span>`;
      loadcont.append(load);
    },
    success: function (dataResp) {
      $("#carpeta_name").attr("disabled", false);
      $("#files").attr("disabled", false);
      $("#btn-regist").attr("disabled", false);
      console.log(dataResp);
      //loadcont.innerHTML = "";
      var mensaje;
      var content = document.getElementById("Toast-container");
      for (var i = 0; i < dataResp.length; i++) {
        console.log(
          `${dataResp[i].nombre} ${dataResp[i].correo} ${dataResp[i].status_send}`,
        );
        var id_cardcheck = dataResp[i].n_empleado;
        id_cardcheck = id_cardcheck.toString() + "1";
        var id = dataResp[i].n_empleado;
        console.log(
          `Numero de empleado convertido a entero: ${parseInt(
            dataResp[i].n_empleado,
          )}`,
        );
        var id_span = `${extencion}${parseInt(dataResp[i].n_empleado)}`;
        switch (dataResp[i].status_send) {
          case "enviado":
            checkSendStatus(dataResp[i].status_send, id_span);
            mensaje = `El correo se envio a ${dataResp[i].nombre} correctamente`;
            toast("Toast-container", mensaje, id);
            break;
          case "sin enviar":
            checkSendStatus(dataResp[i].status_send, id_span);
            mensaje = `El correo no se envio a ${dataResp[i].nombre} debido a un error inesperado en el servidor`;
            toast("Toast-container", mensaje, id);
            break;
          case "Advertencia":
            mensaje = `La carpeta ya existe!!`;
            toast("Toast-container", mensaje, id);
            break;
          case "Error":
            mensaje = `La carpeta no se pudo crear`;
            toast("Toast-container", mensaje, id);
            break;
          case "not_mkdir":
            mensaje = `No se pudo crear la carpeta`;
            toast("Toast-container", mensaje, id);
            break;
          case "empty":
            mensaje = `Error de ejecucion`;
            toast("Toast-container", mensaje, id);
            break;
          case "Sin registro":
            mensaje = `Aun no existe un registro de empleado con el numero ${dataResp[i].n_empleado} `;
            toast("Toast-container", mensaje, id);
            break;
          case "El correo no existe":
            checkSendStatus(dataResp[i].status_send, id_span);
            mensaje = `No hay un correo registrado para este archivo`;
            toast("Toast-container", mensaje, id);
          default:
            mensaje = `El programa no se ejecuto correctamente`;
            toast("Toast-container", mensaje, id);
            break;
        }
      }
      loadcont.removeChild(loadcont.firstChild);
    },
  });
}
