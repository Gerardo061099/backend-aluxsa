/**
 *
 */
import { toast } from "./swt2.js";
import { meses } from "./arrayMonths.js";
import { modeDarkDataTables } from "./modeDarkDataTables.js";
/**
 *
 */
$(document).ready(function () {
  // Adaptando el style de la tabla al modo claro u obscuro
  modeDarkDataTables();
  let id;
  let option = 1;
  let dirMes = $("#carpetaMes").text();
  let dirEmpleado = $("#dirEmpleado").text();
  let oldNamefile;
  let recibosTable = $("#dir-recibos").DataTable({
    ajax: {
      url: "/recibos_nomina",
      method: "POST",
      data: function (d) {
        return JSON.stringify({
          option: option,
          dirMes: dirMes,
          dirEmpleado: dirEmpleado,
        });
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
        data: "recibo",
        render: (data) => `${data}`,
      },
      {
        data: null,
        render: () => '<i class="bi bi-filetype-pdf"></i>',
        orderable: false,
      },
      { data: "semana" },
      { data: "periodo" },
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
          "<div class='text-center'><div class='btn-group' role='group' aria-label='Basic mixed styles example'><button type='button' class='btn btn-warning btn-sm btnEditar' disabled><i class='bi bi-pencil-fill'></i></button><button type='button' class='btn btn-success btn-sm btnAbrirArchivo'><i class='bi bi-eye'></i></button><button type='button' class='btn btn-primary btn-sm btnDescargar' ><i class='bi bi-download'></i></button></div></div>",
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
              let data;
              //? Conteo de filas seleccionadas
              const count = recibosTable.rows({ selected: true }).count();
              //? Almacenamiento de datos (formato JSON)
              let dataDelete = recibosTable
                .rows({ selected: true })
                .data()
                .toArray();
              data[0].option = 4;
              data[0].folderMes = dirMes;
              data[0].folderEmpleado = dirEmpleado;
              data[0].items = JSON.stringify(dataDelete);
              console.log(count + " row(s) selected");
              console.log(data);
              let decition = confirm(`Delete ${count} row(s) selected....`);
              switch (decition) {
                case true:
                  try {
                    deleteData(data);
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

  recibosTable
    .on("select", function (e, dt, type, indexes) {
      let rowData = recibosTable.rows(indexes).data().toArray();
      console.log("<b>" + type + " selection</b> - " + JSON.stringify(rowData));
    })
    .on("deselect", function (e, dt, type, indexes) {
      let rowData = recibosTable.rows(indexes).data().toArray();
      console.log(
        "<b>" + type + " <i>de</i>selection</b> - " + JSON.stringify(rowData),
      );
    });

  $("table").on("click", ".btnEditar", async function () {
    option = 2;
    $("#frm").trigger("reset");
    $("#title-modal").text("Editando");
    let row = $(this).closest("tr");
    id = row.find("td:eq(1)").text();
    oldNamefile = row.find("td:eq(2)").text();
    //let monthNumber = await convertMonth(fecha[0]);
    //let newDate = `${fecha[2]}-${monthNumber}-${fecha[1]}`;
    $("#nameFolderE").val(oldNamefile);
    //inputDate = $("#dateFolder").val(newDate);
    $("#modal1").modal("show");
  });

  $(document).on("click", "#btnSave", function () {
    let newNamefile = $("#nameFolderE").val();
    id = parseInt(id);
    let data = JSON.stringify({
      newNamefile,
      id,
      option,
      dirMes,
      dirEmpleado,
      oldNamefile,
    });
    $.ajax({
      type: "POST",
      url: "php/crudRecibos.php",
      data: data,
      dataType: "json",
      success: function (res) {
        toast("Toast-container", res, id);
        $("#modal1").modal("hide");
        recibosTable.ajax.reload(null, false);
      },
    });
  });

  function deleteData(data) {
    $.ajax({
      type: "POST",
      url: "php/crudRecibos.php",
      data: data,
      dataType: "json",
      success: function (data) {
        data.forEach((item, i) => {
          // let [a, b, id] = item.split(" ", 3);
          console.log(item);
          toast("Toast-container", item.message, 1);
        });
        recibosTable.ajax.reload(null, false);
      },
    });
  }

  $(document).on("click", ".btnAbrirArchivo", function () {
    let embedTag = document.getElementById("fath_embed");
    if (embedTag.hasChildNodes()) {
      while (embedTag.childNodes.length >= 1) {
        embedTag.removeChild(embedTag.firstChild);
      }
    }
    let row = $(this).closest("tr");
    let fileName = row.find("td:eq(2)").text();
    let emb = document.createElement("embed");
    $("#title-modalPdf").text(fileName);
    let path = `https://web-b6r3x10782ky.up-de-fra1-k8s-1.apps.run-on-seenode.com/recibos/${dirMes}/${dirEmpleado}/${fileName}#toolbar=0`;
    emb.id = "embedPdf";
    emb.src = path;
    emb.style = "width:750px; height:600px;";
    embedTag.appendChild(emb);
    $("#modalPdf").modal("show");
    console.log(res);
  });

  $(document).on("click", ".btnDescargar", function () {
    let row = $(this).closest("tr");
    let fileName = row.find("td:eq(2)").text();
    let path = `https://web-b6r3x10782ky.up-de-fra1-k8s-1.apps.run-on-seenode.com/download/${dirMes}/${dirEmpleado}/${fileName}`;
    var anchor = document.createElement("a");
    anchor.href = path;
    anchor.target = "_blank";
    anchor.download = fileName; //o el nombre que sea
    anchor.click();
  });
});
