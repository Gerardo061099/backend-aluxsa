/**
 *
 */
import { toast } from "./swt2.js";
import { modeDarkDataTables } from "./modeDarkDataTables.js";
import { meses } from "./arrayMonths.js";
/**
 *
 */
$(document).ready(function () {
  // Adaptando el style de la tabla al modo claro u obscuro
  modeDarkDataTables();
  let inputFolder;
  let data;
  let idReg;
  let option = 1;
  let methodHTTP = "GET";
  let url = "/gestion_archivos/";
  let folderE;
  let myTable = $("#carpetas-recibos").DataTable({
    ajax: {
      url: url + option,
      method: methodHTTP,
      data: "",
      contentType: "application/json; charset=UTF-8",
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
        data: "nombre_carpeta",
        render: (data) =>
          `<a href="/carpetas_empleados?carpeta=${data}" class="link-offset-2 link-offset-3-hover link-underline link-underline-opacity-0 link-underline-opacity-75-hover">${data}</a>`,
      },
      {
        data: null,
        render: () => '<i class="bi bi-folder-fill"></i>  :/',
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
              let count = myTable.rows({ selected: true }).count();
              //? Almacenamiento de datos (formato JSON)
              let dataDelete = JSON.stringify(
                myTable.rows({ selected: true }).data().toArray(),
              );
              methodHTTP = "DELETE";
              url = "/gestion_archivos/" + dataDelete.id;
              let decition = confirm(`Delete ${count} row(s) selected....`);
              switch (decition) {
                case true:
                  try {
                    deleteData(dataDelete);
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
          {
            text: "Crear carpeta",
            className: "red",
            action: function () {
              $("#frm").trigger("reset");
              methodHTTP = "POST";
              url = "/gestion_archivos";
              idReg = null;
              folderE = null;
              $("#title-modal").text("Agregar");
              $("#modal1").modal("show");
            },
          },
        ],
      },
    },
  });

  myTable
    .on("select", function (e, dt, type, indexes) {
      let rowData = myTable.rows(indexes).data().toArray();
      console.log("<b>" + type + " selection</b> - " + JSON.stringify(rowData));
    })
    .on("deselect", function (e, dt, type, indexes) {
      let rowData = myTable.rows(indexes).data().toArray();
      console.log(
        "<b>" + type + " <i>de</i>selection</b> - " + JSON.stringify(rowData),
      );
    });

  $(document).on("click", "#btn-frm", function (e) {
    e.preventDefault();
    inputFolder = $("#nameFolder").val();
    data = JSON.stringify({
      idReg,
      inputFolder,
      folderE,
    });
    $.ajax({
      url: url,
      method: methodHTTP,
      data: data,
      contentType: "application/json; charset=UTF-8",
      dataSrc: "",
      dataType: "json",
      success: function (res) {
        res.status == "ok" && res.createDir == "ok"
          ? toast("Toast-container", res.message, 300)
          : toast("Toast-container", res.message, 300);
        myTable.ajax.reload(null, false);
      },
    });
  });

  $(document).on("click", ".btnEditar", async function () {
    $("#frm").trigger("reset");
    methodHTTP = "PUT";
    $("#title-modal").text("Renombrar directorio");
    let row = $(this).closest("tr");
    idReg = row.find("td:eq(1)").text();
    folderE = row.find("td:eq(2)").text();
    inputFolder = $("#nameFolder").val(folderE);
    url = "/gestion_archivos/" + idReg;
    $("#modal1").modal("show");
  });

  function deleteData(data) {
    $.ajax({
      type: "DELETE",
      url: "php/crudFolders.php",
      data: data,
      dataType: "json",
      success: function (data) {
        data.map((item, i) => {
          let [id] = item.split(" ", 3);
          toast("Toast-container", item, id);
        });
        myTable.ajax.reload(null, false);
      },
    });
  }
});
