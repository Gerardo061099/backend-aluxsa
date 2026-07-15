/**
 *
 */
import { getVacaciones } from "./getVacaciones.js";
import {
  convertNumtoMonth,
  getVacacionesIndividual,
  remChildElement,
  createInputDays,
} from "./additionFunctions.js";
import { parseDateIsoToLocalDate } from "./parseDateISOToLocalDate.js";
import { modeDarkDataTables } from "../assets/modeDarkDataTables.js";
/**
 *
 */

$(document).ready(function () {
  const fecha = new Date();
  const year = fecha.getFullYear();
  // Todo: Pendiente
  modeDarkDataTables();
  let infoEmpleado;
  //let option = 1;
  let diasATomar = "";
  let url = "/vacaciones";
  let method = "GET";
  let ajustarVacaciones = false;
  //let a = JSON.stringify({ option });
  let infoVacacionestb = $("#myTable").DataTable({
    ajax: {
      url: url,
      method: method,
      data: "",
      dataSrc: "",
    },
    ordering: false,
    columns: [
      { data: "id", orderable: false },
      { data: "empleado" },
      { data: "antiguedad" },
      { data: "dias_vacacionales" },
      {
        data: "dias_tomados",
        render: function (data, type, row) {
          if (data === 0) {
            return "Sin dias tomados";
          }
          return type === "display" || type === "filter" ? data : "";
        },
      },
      {
        data: null,
        render: function (data, type, row) {
          if (typeof row.dias_vacacionales !== "number")
            row.dias_vacacionales = 0;
          if (typeof row.dias_tomados !== "number") row.dias_tomados = 0;

          return row.dias_vacacionales > row.dias_tomados
            ? row.dias_vacacionales - row.dias_tomados
            : "sin días disponibles";
        },
      },
      {
        data: "fecha_ingreso",
        render: function (data, type, row) {
          const result = parseDateIsoToLocalDate(data);
          return result !== false ? result : "";
        },
      },
      {
        defaultContent:
          "<button class='btn btn-primary btn-sm btnAdmin'>Gestionar</button>",
      },
    ],
  });

  $(document).on("click", ".btnAdmin", async function () {
    infoEmpleado = infoVacacionestb.row($(this).parents("tr")).data();
    const newDate = parseDateIsoToLocalDate(infoEmpleado.fecha_ingreso);
    console.log(infoEmpleado);
    $("#form_v").trigger("reset");
    await remChildElement("inputDiasV");
    $("#titleModalV").text("Gestion de Vacaciones");
    $("#id_v").val(infoEmpleado.id);
    $("#empleado").val(infoEmpleado.empleado);
    $("#antiguedad").val(`${infoEmpleado.antiguedad} año(s)`);
    $("#diasDisponibles").val(`${infoEmpleado.dias_vacacionales} dia(s)`);
    let fecha = newDate.split("-");
    let mesName = await convertNumtoMonth(parseInt(fecha[1]));
    $("#fechaIngreso").val(`${fecha[0]} de ${mesName} del ${fecha[2]}`);
    $("#historial_v").modal("show");
  });

  $(document).on("click", ".registraInfoV", function () {
    getVacaciones(diasATomar, ajustarVacaciones);
  });

  $("#btnCollapse").click(function (e) {
    e.preventDefault();
    let actualIcon = document.getElementById("icon-row");
    switch (actualIcon.className) {
      case "bi bi-arrow-down":
        actualIcon.classList = "bi bi-arrow-up";
        break;
      case "bi bi-arrow-up":
        actualIcon.classList = "bi bi-arrow-down";
        break;
      default:
        alert("Error al cambiar el icono");
        break;
    }
  });

  $(document).on("change", ".btn-check", function (e) {
    const yearSelected = e.target.value.toString();
    console.log("El año cambio: año " + e.target.value);
    consultarVacaciones(yearSelected);
  });

  $(document).on("click", "#historialV", async () => {
    method = "GET";
    $("#newYear").text(`${year}`);
    $("#btnradio2").val(year);
    $("#lastYear").text(`${year - 1}`);
    $("#btnradio1").val(year - 1);
    const radio = document.querySelector('input[name="btnradio"]:checked');
    console.log("Año seleccionado: " + radio.value);
    await consultarVacaciones(radio.value);
    $("#historial_v").modal("hide");
    $("#title-modal-vaciones").text(
      `Historial de vacaciones ${infoEmpleado.empleado}`,
    );
    console.log(infoEmpleado);
    $("#modalVacaciones").modal("show");
  });

  async function consultarVacaciones(year) {
    await remChildElement("bodyModal");
    await getVacacionesIndividual(
      year,
      infoEmpleado.id,
      url,
      method,
      infoEmpleado,
    );
  }

  $(document).on("change", "#ajustarVacaciones", async function () {
    if (this.checked) {
      await remChildElement("inputDiasV");
      createInputDays();
      ajustarVacaciones = true;
      console.log(ajustarVacaciones.toString());
    } else {
      ajustarVacaciones = false;
      const inputDiasV = document.getElementById("inputDiasV");
      inputDiasV.innerHTML = `sin ajustar`;
    }
  });

  $(document).on("keyup", "#diasATomar", function (e) {
    diasATomar = e.target.value;
    console.log(typeof diasATomar);
  });
});
