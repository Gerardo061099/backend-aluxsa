/**
 *
 */

/**
 *
 */

export function checkSendStatus(sendstatus, id_span) {
  var span = document.getElementById(id_span);
  switch (sendstatus) {
    case "enviado":
      span.classList = 'mx-3 badge rounded-pill text-bg-success';
      span.innerHTML = ` Enviado <i class='bi bi-check-circle-fill'></i>`;
      break;
    case "sin enviar":
      span.className = 'mx-3 badge rounded-pill text-bg-warning';
      span.innerHTML = ` Sin Enviar <i class='bi bi-x-circle-fill'></i>`;
      break;
    case "El correo no existe":
      span.className = 'mx-3 badge rounded-pill text-bg-info';
      span.innerHTML = 'No hay un correo registrado <i class="bi bi-envelope-slash-fill"></i>';
      break;
    default:
      console.error(`No se pudo encontrar el elemento con el id ${id_span}`);
      break;
  }
}
