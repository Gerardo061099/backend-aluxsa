$(document).ready(function () {
  $("#loginForm").on("submit", function (e) {
    e.preventDefault(); // Prevent the default form submission
    const email = $("#email").val();
    const password = $("#key_user").val();
    const data = JSON.stringify({ email, password });
    //Perform AJAX request to the server
    $.ajax({
      url: "http://localhost:4000/login",
      type: "POST",
      contentType: "application/json",
      data: data,
      dataType: "json",
      success: function (res) {
        console.log(res);
        switch (res.success) {
          case true:
            window.location.href = "/index";
            break;
          case false:
            alert("Credenciales incorrectas");
            break;
          default:
            break;
        }
      },
    });
  });
});
