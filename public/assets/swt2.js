export function message(icon, message) {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    didOpen: (toast) => {
      toast.onmouseenter = Swal.stopTimer;
      toast.onmouseleave = Swal.resumeTimer;
    },
  });
  Toast.fire({
    icon: icon,
    title: message,
  });
}

export function toast(container, message, id) {
  var content = document.getElementById(container);
  var div_act = document.createElement("div");
  div_act.id = id;
  div_act.classList = `toast border-0 `;
  div_act.role = "alert";
  div_act.innerHTML = `
    <div class="toast-header">
      <strong class="me-auto">ALUXSA</strong>
      <small class="text-body-secondary">just now</small>
      <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
    </div>
    <div class="toast-body">
    ${message}
    </div>`;
  content.appendChild(div_act);
  showToast(id);
}

export function showToast(id) {
  const toastLiveExample = document.getElementById(id);
  const toastBootstrap = bootstrap.Toast.getOrCreateInstance(toastLiveExample);
  toastBootstrap.show();
}

export async function toastCenter(message, color) {
  const containerToast = document.getElementById("toastPlacement");
  const toastElement = document.createElement("div");
  toastElement.id = "liveToast";
  toastElement.classList = `toast align-items-center text-bg-${color} border-0 opacity-75`;
  toastElement.role = "alert";
  toastElement.setAttribute("aria-live", "assertive");
  toastElement.setAttribute("aria-atomic", "true");
  toastElement.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
    </div>`;
  containerToast.appendChild(toastElement);
  const toastE = document.getElementById("liveToast");
  const toastBootstrap = bootstrap.Toast.getOrCreateInstance(toastE);
  toastBootstrap.show();
}

export function swt2Message(icon, title, message) {
  Swal.fire({
    icon: icon,
    title: title,
    text: message,
    showConfirmButton: false,
    timer: 9000,
  });
}
