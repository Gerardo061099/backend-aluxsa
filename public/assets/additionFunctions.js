export async function monthEnglish(month) {
  let mesI;
  switch (month) {
    case "Enero":
      mesI = "January";
      break;
    case "Febrero":
      mesI = "February";
      break;
    case "Marzo":
      mesI = "March";
      break;
    case "Abril":
      mesI = "April";
      break;
    case "Mayo":
      mesI = "May";
      break;
    case "Junio":
      mesI = "June";
      break;
    case "Julio":
      mesI = "July";
      break;
    case "Agosto":
      mesI = "August";
      break;
    case "Septiembre":
      mesI = "September";
      break;
    case "Octubre":
      mesI = "October";
      break;
    case "Noviembre":
      mesI = "November";
      break;
    case "Diciembre":
      mesI = "December";
      break;
    default:
      mesI = `isn't Month`;
      break;
  }
  return mesI;
}
/**
 *
 * @param {string} mesConvert
 * @returns
 */
export async function convertMonth(mesConvert) {
  const monthName = await monthEnglish(mesConvert);
  let mes = new Date(`${monthName} 1, 2022`).getMonth() + 1;
  if (mes > 0 && mes < 10) mes = `0${mes}`;
  return mes;
}

export async function convertNumtoMonth(monthNumber) {
  const Month = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];
  return Month[monthNumber - 1];
}

export async function getVacacionesIndividual(year, id, url, method, data) {
  $.ajax({
    type: method,
    url: `${url}/${id}/${year}`,
    data: "",
    contentType: "application/json;charset=utf-8",
    dataSrc: "",
    dataType: "json",
    success: async function (res) {
      console.log(res);
      if (res.length > 0) {
        let dias_tomados = 0;
        for (let i = 0; i < res.length; i++) {
          dias_tomados += parseInt(res[i].dias_tomados);
          tagsCard(res[i]);
        }
        await tagsTotales(
          dias_tomados,
          parseInt(res[0].dias_vacacionales) - dias_tomados,
          res[0].dias_vacacionales,
        );
      } else {
        tagsTotales(
          0,
          data.dias_vacacionales - data.dias_tomados,
          data.dias_vacacionales,
        );
      }
    },
  });
}

async function tagsCard(res) {
  const containerModalBody = document.getElementById("bodyModal");
  let date = res.fecha.split("T")[0];
  const fecha = date.split("-");
  let mes = await convertNumtoMonth(parseInt(fecha[1]));
  const div = document.createElement("div");
  div.classList.add("text-white");
  div.innerHTML = `
  <div class="alert alert-success" role="alert">
    ${res.nombre} tomo ${res.dias_tomados} dia en la ${res.semana} ha cuenta de vacaciones el dia ${fecha[2]} de ${mes} del ${fecha[0]}
  </div>
  `;
  containerModalBody.appendChild(div);
}

async function tagsTotales(takedDays, daysRes, totalDays) {
  const daysTaked = document.getElementById("allDaysTaked");
  const daysAvailable = document.getElementById("resDays");
  const daysTotal = document.getElementById("totalDays");
  daysTaked.textContent = takedDays;
  daysAvailable.textContent = daysRes;
  daysTotal.textContent = totalDays;
}

export async function remChildElement(id) {
  const elementFather = document.getElementById(id);
  while (elementFather.firstChild) {
    elementFather.removeChild(elementFather.firstChild);
  }
}

export function createInputDays() {
  const inputDiasV = document.getElementById("inputDiasV");
  inputDiasV.innerHTML = `
    <span class="input-group-text" id="dias">Días a tomar:</span>
    <input type="number" class="form-control form-control-sm" placeholder="Especifique los días a tomar" aria-label="dias a tomar" aria-describedby="dias" id="diasATomar" min="1">
  `;
}
