/**
 *
 *
 */

/**
 *
 *
 */

function showorhidepass(data, element) {
  var password1 = document.getElementById(data);
  var check = document.getElementById(element);
  // ? Si el checkbox de mostrar contraseña está activada : Si no está activada
  check.checked === true
    ? (password1.type = "text")
    : (password1.type = "password");
}
