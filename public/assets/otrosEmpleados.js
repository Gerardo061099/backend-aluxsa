import { modeDarkDataTables } from "./modeDarkDataTables.js";

$(document).ready(function () {
  modeDarkDataTables();
  let method = "GET";
  let url = "/empleados-baja";
  let id;
  let tableEmpleadosBaja = $("#tbEmpleadosBaja").DataTable({
    ordering: false,
    ajax: {
      url: url,
      method: method,
      data: "",
      contentType: "application/json; charset=utf-8",
      dataSrc: "",
    },
    columns: [
      { data: "id" },
      { data: "nombre" },
      { data: "apellidos" },
      {
        data: "n_empleado",
        render: function (data) {
          return data === "" || data === null ? "N/A" : data;
        },
      },
      { data: "area" },
      {
        data: "correo",
        render: function (data) {
          return data === "" || data === null ? "N/A" : data;
        },
      },
      {
        data: "fecha_ingreso",
        render: function (data) {
          return data === "" || data === null ? "N/A" : data;
        },
      },
      {
        data: "fecha_baja",
        render: function (data) {
          return data === "" || data === null ? "N/A" : data;
        },
      },
      {
        defaultContent:
          "<button type='button' class='btn btn-outline-primary btn-sm btnAlta'>Alta </button>",
      },
    ],
  });
  // Actualizamos el status_e con el valor 1
  // para indicar que el empleado ha sido dado de alta
  $(document).on("click", ".btnAlta", function () {
    const row = tableEmpleadosBaja.row($(this).parents("tr")).data();
    id = row.id;
    method = "PUT";
    const dataSend = JSON.stringify({ id, status_e: 1 });
    $.ajax({
      type: method,
      url: url,
      data: dataSend,
      contentType: "application/json; charset=utf-8",
      dataType: "json",
      success: function (res) {
        if (res.status === "ok") {
          $("#tbEmpleadosBaja").DataTable().ajax.reload();
          $("#tbEmpleados").DataTable().ajax.reload();
        }
        return console.error("Error al dar de alta al empleado:", res.message);
      },
    });
  });
});
