/**
 *
 */
import { message, swt2Message } from "./swt2.js";
/**
 *
 */

export function getVacaciones(diasATomar, ajustarVacaciones) {
  let fecha = $("#fechaVacacion").val();
  const dias = ajustarVacaciones ? diasATomar : 1;
  let semana = $("#semanas").val();
  if (ajustarVacaciones === true && diasATomar == "") {
    message("info", "Por favor ingresa los dias a ajustar");
    return;
  }
  if (fecha == "" || semana == "") {
    message("info", "Por favor ingresa toda la informacion requerida");
    return;
  }
  let id = parseInt($("#id_v").val());
  console.log(`Fecha: ${fecha}, dias a tomar ${dias}, de la ${semana}`);
  let data = JSON.stringify({
    fecha,
    dias,
    semana,
    id,
    ajustarVacaciones,
  });
  $.ajax({
    type: "POST",
    url: "/vacaciones",
    contentType: "application/json;charset=utf-8",
    data: data,
    dataType: "json",
    success: function (response) {
      switch (response.status) {
        case 0:
          swt2Message("warning", "Atencion", `${response.message}`);
          break;
        case 1:
          swt2Message(
            "success",
            "Vacaciones registradas",
            `${response.message}`,
          );
          $("#historial_v").modal("hide");
          $("#myTable").DataTable().ajax.reload();
          break;
        default:
          swt2Message(
            "error",
            "Error al registrar vacaciones",
            `${response.message}`,
          );
          break;
      }
    },
    error: function (jqXHR, textStatus, errorThrown) {
      console.log(jqXHR, textStatus, errorThrown);
      swt2Message(
        "error",
        "Error al registrar vacaciones",
        `${jqXHR.responseJSON.message}`,
      );
    },
  });
}
