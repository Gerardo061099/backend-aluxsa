$(document).ready(function () {
  $("#loginForm").on("submit", function (e) {
    e.preventDefault(); // Prevent the default form submission
    const email = $("#email").val();
    const password = $("#key_user").val();
    const data = JSON.stringify({ email, password });
    //Perform AJAX request to the server
    $.ajax({
      url: "/login",
      type: "POST",
      contentType: "application/json",
      data: data,
      dataSrc: "",
      dataType: "",
      beforeSend: function () {
        $("#messageServer").addClass("text-success"); // Clear any previous error messages
        $("#messageServer").text("validando...");
      },
      success: function (res) {
        switch (res.success) {
          case true:
            $("#messageServer").removeClass("text-danger");
            $("#messageServer").addClass("text-success");
            $("#messageServer").text("Iniciando sesión...");
            setTimeout(() => {
              window.location.href = "/index"; // Redirect to the home page on successful login
            }, 4000);
            break;
          default:
            console.log("Algo salio mal en el login");
            break;
        }
      },
      error: function (jqXHR, textStatus, errorThrown) {
        $("#messageServer").addClass("text-danger");
        $("#messageServer").text(jqXHR.responseJSON.message);
      },
    });
  });
});
