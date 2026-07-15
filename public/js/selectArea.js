/**
 *
 */

/**
 *
 */

export async function createOptionsAjax() {
  const selectInput = document.getElementById("area");
  while (selectInput.firstChild) {
    selectInput.removeChild(selectInput.firstChild);
  }
  const optionfirst = document.createElement("option");
  optionfirst.textContent = "Seleccione una opción";
  optionfirst.selected = true;
  selectInput.appendChild(optionfirst);
  await $.ajax({
    type: "GET",
    url: "/areas",
    data: "",
    dataSrc: "",
    contentType: "application/json; charset=utf-8",
    success: async function (res) {
      await res.forEach((item) => {
        const option = document.createElement("option");
        option.value = item.id;
        option.textContent = item.nombre;
        selectInput.appendChild(option);
      });
    },
  });
}
