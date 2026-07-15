/**
 *
 */

/**
 *
 */

export async function addWorker(data, method, url) {
  $.ajax({
    type: method,
    url: url,
    data: data,
    contentType: "application/json; charset=UTF-8",
    dataSrc: "",
    success: function (res) {
      switch (res.status) {
        case "ok":
          toastM(res.message, res.id);
          break;
        case "error":
          toastM(res.message, res.id);
          break;
        default:
          break;
      }
    },
  });
}

export async function updateStatusWorker(
  data,
  method = "PUT",
  url = "/empleados/status",
) {
  $.ajax({
    type: method,
    url: url,
    data: data,
    contentType: "application/json; charset=UTF-8",
    dataSrc: "",
    dataType: "",
    success: function (res) {
      switch (res.status) {
        case "ok":
          toastM(res.message, res.id);
          break;
        case "error":
          toastM(res.message, res.id);
          break;
        default:
          break;
      }
    },
  });
}

export async function setTypeE(tipo) {
  let tipoE = document.getElementsByName("radioOptions");
  tipoE.forEach((item) => {
    if (item.value == tipo) item.checked = true;
  });
}

export async function toastM(message, id) {
  let containerToast = document.getElementById("Toast-container");
  let div_act = document.createElement("div");
  div_act.id = id;
  div_act.classList = `toast `;
  div_act.role = "alert";
  div_act.innerHTML = `
  <div class="toast-header">
      <strong class="me-auto">Bootstrap</strong>
      <small>now</small>
      <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
    </div>
    <div class="toast-body">
      ${message}
    </div>`;
  containerToast.appendChild(div_act);
  showToast(id);
}

export function showToast(id) {
  const toastLiveExample = document.getElementById(id);
  const toastBootstrap = bootstrap.Toast.getOrCreateInstance(toastLiveExample);
  toastBootstrap.show();
}
