/**
 *
 */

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
  let idUsuario;
  let method = "GET";
  let tablaUsuarios = $("#tbUsuarios").DataTable({
    ajax: {
      method: method,
      url: "/usuarios/" + option,
      data: "",
      contentType: "application/json; charset=UTF-8",
      dataSrc: "",
    },
    paging: false,
    searching: false,
    columns: [
      { data: "id", orderable: false },
      { data: "nombre" },
      { data: "email" },
      { data: "pass" },
      { data: "numero_empleado" },
      {
        defaultContent:
          "<div class='btn-group btn-group-sm' role='group' aria-label='Basic mixed styles example'><button class='btn btn-outline-warning btnAdmin'><i class='bi bi-pencil-fill'></i></button><button type='button' class='btn btn-outline-danger btnDelete'><i class='bi bi-trash-fill'></i></button></div>",
      },
    ],
  });

  $(document).on("click", ".btnAdd", function () {
    method = "POST";
    idUsuario = null;
    $("#frm-Usuario").trigger("reset");
    $("#title-modal-u").text("Agregar Usuario");
    $("#modalUsers").modal("show");
  });

  $(document).on("click", ".btnAdmin", function () {
    option = 3;
    method = "PUT";
    let dataU = tablaUsuarios.row($(this).parents("tr")).data();
    $("#frm-Usuario").trigger("reset");
    $("#title-modal-u").text("Editar Usuario");
    $("#idUsuario").val(dataU.id);
    $("#nombreCompleto").val(dataU.nombre);
    $("#nombreUsuario").val(dataU.email);
    $("#numero_empleado").val(dataU.numero_empleado);
    idUsuario = parseInt($("#idUsuario").val());
    $("#modalUsers").modal("show");
  });

  $(document).on("click", "#btn-frm-U", function () {
    let nombre = $("#nombreCompleto").val();
    let apellidos =
      nombre.split(" ").length === 3
        ? `${nombre.split(" ")[1]} ${nombre.split(" ")[2]}`
        : "";
    nombre = nombre.split(" ")[0];
    let email = $("#nombreUsuario").val();
    let pass = $("#key_user").val();
    let numero_empleado = parseInt($("#numero_empleado").val());
    let data = JSON.stringify({
      nombre,
      apellidos,
      email,
      pass,
      numero_empleado,
    });
    $.ajax({
      url: "/usuarios/" + idUsuario,
      method: method,
      data: data,
      contentType: "application/json; charset=UTF-8",
      dataType: "json",
      success: function (data) {
        switch (data.status) {
          case "updating":
            alert(data.message);
            break;
          case "error":
            alert(data.message);
            break;
          case "added":
            alert(data.message);
            break;
          default:
            alert("Error al agregar el usuario");
            break;
        }
        tablaUsuarios.ajax.reload();
        $("#modalUsers").modal("hide");
      },
    });
  });

  $(document).on("click", ".btnDelete", function () {
    let userInfo = tablaUsuarios.row($(this).parents("tr")).data();
    let resp = confirm(
      `¿Estás seguro de eliminar el usuario? ${userInfo.nombre}`,
    );
    let idUsuario = userInfo.id;
    if (resp) {
      $.ajax({
        url: "/usuarios/" + idUsuario,
        method: "DELETE",
        data: "",
        contentType: "application/json; charset=UTF-8",
        datatype: "json",
        success: function (data) {
          switch (data.status) {
            case "deleted":
              alert("Usuario eliminado correctamente");
              break;
            case "error":
              alert("Error al eliminar el usuario");
              break;
          }
          tablaUsuarios.ajax.reload();
        },
      });
    }
  });
});
