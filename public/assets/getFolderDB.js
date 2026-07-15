/**
 *
 */

/**
 *
 *
 */
export async function setOptionWithData(json) {
  let inputSelect = document.getElementById("carpeta_name");
  for (let i = 0; i < json.length; i++) {
    let option = document.createElement("option");
    option.value = json[i].id;
    option.text = json[i].nombre_carpeta;
    inputSelect.appendChild(option);
  }
}

export async function getDirtoSelect(year) {
  $.ajax({
    method: "GET",
    url: "/folders-nomina/" + year,
    data: "",
    contentType: "application/json",
    dataType: "",
    success: async function (res) {
      await setOptionWithData(res);
    },
  });
}
