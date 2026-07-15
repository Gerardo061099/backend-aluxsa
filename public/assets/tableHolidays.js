/**
 *
 */
import { toastCenter } from "./swt2.js";
/**
 *
 */

$(document).ready(function () {
  // Todo: Pendiente
  let prefers = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
  let html = document.querySelector("html");
  html.classList.add(prefers);
  html.setAttribute("data-bs-theme", prefers);
  let option = 1;
  let a = JSON.stringify({ option });

  let tbHolidaysManagement = $("#tbHolidaysManagement").DataTable({
    ajax: {
      url: "php/vacaciones.php",
      method: "POST",
      data: function (d) {
        return a;
      },
      dataSrc: "",
    },
    columns: [
      {
        data: null,
        orderable: false,
        render: DataTable.render.select(),
      },
      { data: "id", orderable: false },
      { data: "empleado" },
      { data: "antiguedad" },
      { data: "dias_vacacionales" },
      { data: "fecha_ingreso", orderable: false },
    ],
    select: true,
    order: [[2, "asc"]],
    layout: {
      topStart: {
        buttons: [
          {
            text: "Registrar vacaciones",
            action: async function () {
              await printDataSelected();
            },
          },
        ],
      },
    },
  });

  $(document).on("click", ".btnOpManagementholiday", function () {
    $("#modalVG").modal("show");
    tbHolidaysManagement.ajax.reload();
    $("#inputDateHoliday").val("");
    $("#weekDate").val("");
  });

  async function printDataSelected() {
    option = 4;
    let inputDateHolidays = document.getElementById("inputDateHoliday").value;
    let weekDate = document.getElementById("weekDate").value;
    if (inputDateHolidays === "" || weekDate === "")
      await toastCenter("Debes llenar la informacion completa", "danger");
    let dataRow = tbHolidaysManagement
      .rows({ selected: true })
      .data()
      .toArray();
    if (dataRow.length > 0) {
      dataRow.map((e) => {
        e.id = parseInt(e.id);
        e.antiguedad = parseInt(e.antiguedad);
        e.dias = 1;
        e.dias_vacacionales = parseInt(e.dias_vacacionales);
        e.vacaciones = inputDateHolidays;
        e.semana = weekDate;
      });
      let data = JSON.stringify({ option, dataRow });
      $.ajax({
        method: "post",
        url: "php/vacaciones.php",
        data: data,
        dataType: "json",
        success: async function (res) {
          await toastCenter(`${res.message}`, "success");
        },
      });
    } else {
      alert("No rows selected.");
    }
  }
});
