/**
 *
 */

/**
 *
 */

$(document).ready(function () {
  $(document).on("change", "#Checkpass", function (e) {
    let labelPass = document.getElementById("key_user");
    this.checked === true
      ? (labelPass.type = "text")
      : (labelPass.type = "password");
  });
});
