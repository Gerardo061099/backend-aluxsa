/**
 *
 *
 */

import { toast } from "./swt2.js";
import { meses } from "./arrayMonths.js";
import { modeDarkDataTables } from "./modeDarkDataTables.js";
import { convertMonth } from "./additionFunctions.js";
/**
 *
 *
 */

$(document).ready(function () {
  modeDarkDataTables();
  let inputFolder;
  let inputDate;
  let id;
  let folder;
  let dirMes = $("#carpetaMes").text();
  let option = 1;
  let tableDirEm = $("#dir-empleados").DataTable({
    ajax: {
      url: "/carpetas_empleados",
      method: "POST",
      data: function (d) {
        return JSON.stringify({ option: option, dirMes: dirMes });
      },
      contentType: "application/json;charset=UTF-8",
      dataSrc: "",
    },
    columns: [
      {
        data: null,
        render: DataTable.render.select(),
        headerCheckbox: false,
        orderable: false,
      },
      { data: "id" },
      {
        data: "carpeta_empleado",
        render: (data) =>
          `<a href="/recibos_nomina?mesDir=${dirMes}&employeDir=${data}" class="link-offset-2 link-offset-3-hover link-underline link-underline-opacity-0 link-underline-opacity-75-hover">${data}</a>`,
      },
      {
        data: null,
        render: () => '<i class="bi bi-folder-fill"> : /</i>',
        orderable: false,
      },
      {
        data: "create_at",
        render: function (data, type, row) {
          let dataSplit = data.split("/");
          dataSplit[0].length == 1
            ? (dataSplit[0] = "0" + dataSplit[0])
            : dataSplit[0];
          //Todo: dd-mm-aaaa
          return type === "display" || type === "filter"
            ? `${dataSplit[0]}/${meses[parseInt(dataSplit[1] - 1)]}/${
                dataSplit[2]
              }`
            : data;
        },
      },
      {
        defaultContent:
          "<div class='text-center'><button class='btn btn-warning btn-sm btnEditar'><i class='bi bi-pencil-fill'></i></button></div>",
        orderable: false,
      },
    ],
    select: {
      style: "multi",
      headerCheckbox: false,
      selector: "td:first-child",
    },
    layout: {
      topStart: {
        buttons: [
          {
            text: "Borrar carpeta(s)",
            className: "red",
            action: function () {
              //? Conteo de filas seleccionadas
              let count = tableDirEm.rows({ selected: true }).count();
              //? Almacenamiento de datos (formato JSON)
              let dataDelete = tableDirEm
                .rows({ selected: true })
                .data()
                .toArray();
              dataDelete[0].option = 3;
              dataDelete[0].folderMes = dirMes;
              let dataDrop = JSON.stringify(dataDelete[0]);
              let decition = confirm(`Delete ${count} row(s) selected....`);
              switch (decition) {
                case true:
                  try {
                    deleteData(dataDrop);
                  } catch (error) {
                    alert(error);
                  }
                  break;
                case false:
                  alert("La eliminacion de registros fue cancelada");
                  break;
                default:
                  alert("Ocurrio un error inesperado");
                  break;
              }
            },
          },
        ],
      },
    },
  });
  tableDirEm
    .on("select ", function (e, dt, type, indexes) {
      let rowData = tableDirEm.rows(indexes).data().toArray();
      console.log("<b>" + type + " selection</b> - " + JSON.stringify(rowData));
    })
    .on("deselect", function (e, dt, type, indexes) {
      let rowData = tableDirEm.rows(indexes).data().toArray();
      console.log(
        "<b>" + type + " <i>de</i>selection</b> - " + JSON.stringify(rowData),
      );
    });
  $("table").on("click", ".btnEditar", async function () {
    $("#frm-folder-e").trigger("reset");
    $("#title-modal").text("Editando");
    let row = $(this).closest("tr");
    id = parseInt(row.find("td:eq(1)").text());
    folder = row.find("td:eq(2)").text().split("-").join(" ");
    inputFolder = $("#nameFolderE").val(folder);
    $("#modalCrud").modal("show");
  });

  $("#save-date-btn").click(function (e) {
    e.preventDefault();
    let nombreCarpeta = document.getElementById("nameFolderE").value;
    folder = `../recibos/${dirMes}/${folder.split(" ").join("-")}`;
    option = 2;
    nombreCarpeta = `../recibos/${dirMes}/${nombreCarpeta
      .split(" ")
      .join("-")}`;
    const data = JSON.stringify({ option, nombreCarpeta, id, folder });
    $.ajax({
      method: "PATCH",
      url: "php/crudDirEmpleados.php",
      data: data,
      dataType: "json",
      success: function (res) {
        switch (res.message) {
          case "Actualizacion no exitosa":
            toast("Toast-container", "Error en la actualizacion", id);
            break;
          case "Successful":
            toast(
              "Toast-container",
              "Actualizacion exitosa del directorio!!",
              id,
            );
            break;
          default:
            toast("Toast-container", "Ocurrio un error inesperado", id);
            break;
        }
        $("#modalCrud").modal("hide");
        tableDirEm.ajax.reload(null, false);
      },
    });
  });
  function deleteData(data) {
    $.ajax({
      type: "POST",
      url: "php/crudDirEmpleados.php",
      data: data,
      dataType: "json",
      success: function (res) {
        switch (res.message) {
          case "Success":
            toast(
              "Toast-container",
              "El directorio se elimino satisfactoriamente",
              Math.floor(Math.random() * 10000),
            );
            break;
          case "No se pudo eliminar el directorio":
            toast(
              "Toast-container",
              "No se pudo eliminar el directorio",
              Math.floor(Math.random() * 10000),
            );
            break;
          case "No se pudo eliminar de la BD":
            toast(
              "Toast-container",
              "No se pudo eliminar el directorio de la BD",
              Math.floor(Math.random() * 10000),
            );
            break;
          default:
            toast(
              "Toast-container",
              `${res.message}`,
              Math.floor(Math.random() * 10000),
            );
            break;
        }
        tableDirEm.ajax.reload(null, false);
      },
    });
  }
});
