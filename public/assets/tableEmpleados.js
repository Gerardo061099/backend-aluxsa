/**
 *
 */
import { antiguedad } from "../js/antiguedad.js";
import { createOptionsAjax } from "../js/selectArea.js";
import { getTypeE } from "../js/getTypeEm.js";
import { modeDarkDataTables } from "./modeDarkDataTables.js";
import { addWorker, updateStatusWorker, setTypeE } from "../js/workers.js";
/**
 *
 */

$(document).ready(function () {
  // Todo: Pendiente
  //? confiuramos el modo Dark de la tabla
  modeDarkDataTables();
  //? variables globales
  let option = 1;
  let id;
  let nombre;
  let apellidos;
  let num_empleado;
  let tipo;
  let status_e;
  let area;
  let yearsAntiguedad;
  let correo;
  let fecha_ingreso;
  let dias_vacacionales;
  let row;
  let url = "/empleados";
  let method = "GET";
  let dataRow;
  //? Inicializamos la tabla de empleados con DataTables
  let tbEmpleados = $("#tbEmpleados").DataTable({
    //? consulta de info a la DB
    ajax: {
      url: url,
      method: method,
      data: "",
      dataSrc: "",
      contentType: "application/json; charset=utf-8",
    },
    //? columnas de la tabla
    columns: [
      { data: "id" },
      { data: "nombre" },
      { data: "apellidos" },
      { data: "num_empleado" },
      { data: "tipo" },
      { data: "area" },
      { data: "correo" },
      { data: "fecha_ingreso" },
      {
        data: "antiguedad",
        render: function (data, type, row) {
          return " " + data + " año(s)";
        },
      },
      { data: "dias_vacacionales" },
      {
        defaultContent:
          "<div class='btn-group btn-group-sm' role='group' aria-label='Small button group'><button class='btn btn-warning btnEditar'><i class='bi bi-pencil-fill'></i></button><button class='btn btn-danger btnStatus' data-bs-toggle='tooltip' data-bs-placement='top' data-bs-title='Tooltip on top'><i class='bi bi-bookmark-x'></i></button></button>",
      },
    ],
    //Todo :Configuraciones de la tabla
    //? ordenamos los registros por apellidos, la prop order recibe un arreglo dentro de un arreglo donde el primer valor es la columna y el segundo valor es el orden (asc o desc)
    order: [[1, "asc"]],
    //? Botones para exportar los datos en pdf, Excel y esconder algunas columnas (colvis)
    buttons: [
      "excel",
      {
        extend: "pdfHtml5",
        orientation: "landscape",
        pageSize: "LEGAL",
      },
      "colvis",
    ],
    //? Configuramos la posicion de los botones
    layout: {
      topStart: "buttons",
    },
    //? Configuracion de las columnas que no se podran ver por defecto
    //? Tomando en cuenta que la posicion inicial de las primer columna es 0
    //? Establecemos false como valor en la propiedad visible para esconder las columnas especificadas en el array targets
    columnDefs: [
      {
        targets: [0, 4, 6, 9],
        visible: false,
      },
    ],
  });
  //? Agregamos un nuevo empleado
  $(document).on("click", ".buttonAdd", async function () {
    id = null;
    method = "POST";
    $("#frm-Empleado").trigger("reset");
    $("#statusEmpleado").attr("hidden")
      ? $("#statusEmpleado").removeAttr("hidden")
      : "";
    $("#status").attr("disabled", "true");
    $("#title-modal-e").text("Nuevo empleado");
    await createOptionsAjax();
    $("#modalEmpleado").modal("show");
  });

  $(document).on("click", ".btn-frm-E", async function () {
    nombre = $("#nombre").val();
    apellidos = $("#apellidos").val();
    num_empleado = parseInt($("#numero_empleado").val());
    tipo = await getTypeE();
    status_e = $("#status").is(":checked") ? 1 : 0;
    area = parseInt($("#area").val());
    correo = $("#email").val();
    fecha_ingreso = $("#fechaIngreso").val();
    dias_vacacionales = parseInt($("#diasVacacionales").val());
    yearsAntiguedad = parseInt($("#antiguedad").val());
    let data = JSON.stringify({
      option,
      id,
      nombre,
      apellidos,
      num_empleado,
      tipo,
      status_e,
      area,
      correo,
      fecha_ingreso,
      yearsAntiguedad,
      dias_vacacionales,
    });
    console.log(data);
    await addWorker(data, method, url);
    $("#modalEmpleado").modal("hide");
    $("#tbEmpleados").DataTable().ajax.reload(null, false);
  });
  //? Edicion de empleado
  $(document).on("click", ".btnEditar", async function () {
    $("#frm-Empleado").trigger("reset");
    await createOptionsAjax();
    $("#status").removeAttr("disabled");
    let row = await $(this).closest("tr");
    let dataRow = await tbEmpleados.row(row).data();
    tipo = dataRow.tipo == "Trabajador" ? 1 : 2;
    let aDate = dataRow.fecha_ingreso.split("/");
    let newDate = `${aDate[2]}-${aDate[1]}-${aDate[0]}`;
    console.log(`Data employe: ${JSON.stringify(dataRow)}`);
    await setTypeE(tipo);
    $("#idUsuario").val(dataRow.id);
    $("#nombre").val(dataRow.nombre);
    $("#apellidos").val(dataRow.apellidos);
    $("#numero_empleado").val(dataRow.num_empleado);
    $("#email").val(dataRow.correo);
    $("#fechaIngreso").val(newDate);
    $("#antiguedad").val(dataRow.antiguedad);
    $(`#area option:contains(${dataRow.area})`).prop("selected", true);
    $("#diasVacacionales").val(dataRow.dias_vacacionales);
    $("#statusEmpleado").attr("hidden", "true");
    $("#title-modal-e").text("Edicion de empleado");
    id = parseInt($("#idUsuario").val());
    method = "PUT";
    $("#modalEmpleado").modal("show");
  });
  //? Baja de un empleado de un empleado Nota: Pendiente de implementar permisos en este modulo ()
  $(document).on("click", ".btnStatus", function (e) {
    row = $(this).closest("tr");
    method = "PUT";
    url = "/empleados/status";
    dataRow = tbEmpleados.row(row).data();
    $("#formBaja").trigger("reset");
    $("#bajaEmpleado").modal("show");
  });

  $(document).on("click", ".btnRegistrarBaja", async function () {
    let dateBaja = $("#fechaBaja").val();
    status_e = 0;
    id = parseInt(dataRow.id);
    let data = JSON.stringify({
      id,
      status_e,
      dateBaja,
    });
    let res = confirm(
      `El empleado(a): ${dataRow.nombre} ${dataRow.apellidos}, sera dado de baja en el sistema con la fecha ${dateBaja}`,
    );
    res
      ? await updateStatusWorker(data, method, url)
      : alert(`La baja del trabajador fue cancelada`);
    $("#tbEmpleados").DataTable().ajax.reload(null, false);
    $("#tbEmpleadosBaja").DataTable().ajax.reload(null, false);
  });

  $(document).on("change", "#antiguedad", async function () {
    yearsAntiguedad = parseInt($(this).val());
    const diasAutomatico = await antiguedad(yearsAntiguedad);
    dias_vacacionales = $("#diasVacacionales").val(diasAutomatico);
  });
});
