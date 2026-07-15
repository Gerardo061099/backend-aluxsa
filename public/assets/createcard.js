/**
 *
 */

/**
 *
 */
export function getFiles(e) {
  var container_cards = document.getElementById("cards");
  var nameFileSplit;
  var num_e;
  //Eliminamos todos los elementos hijos de un elemneto padre
  if (container_cards.hasChildNodes()) {
    while (container_cards.childNodes.length >= 1) {
      container_cards.removeChild(container_cards.firstChild);
    }
  }
  var files = document.getElementById(e.target.id);
  for (let i = 0; i < files.files.length; i++) {
    nameFileSplit = files.files[i].name;
    var split = nameFileSplit.split(".");
    if (split[0].length > 3) {
      num_e = split[0].split("_");
      split[0] = parseInt(num_e[5]);
    }
    var extencion = `${split[1]}${split[0]}`;
    createCard(files.files[i].name, container_cards, extencion);
    console.log(`Archivo ${i}: ${files.files[i].name}`);
  }
}

export async function createCard(namefile, idcontainer, extencion) {
  var Cardrespons = document.createElement("div");
  Cardrespons.classList = "col-12 col-sm-6 col-xxl-4 mb-3";
  var Card = document.createElement("div");
  var log = logfile(namefile);
  var bg_color = await bgColorCard(namefile);
  Card.classList = `card mb-3 ${bg_color}`;
  Card.style = "max-width: 540px;";
  Card.innerHTML = `
    <div class = 'row g-0'>
        <div class="col-md-8">
            <div class='card-body d-flex align-items-center'>
                ${log}
                <span class='px-2'> ${namefile} </span>
                <span id='${extencion}'></span>
            </div>
        </div>
    </div>`;
  Cardrespons.appendChild(Card);
  idcontainer.appendChild(Cardrespons);
}

export function logfile(file) {
  var extencion = getExtention(file);
  var log;
  switch (extencion) {
    case "pdf":
      log = '<i class="bi bi-file-pdf"></i>';
      break;
    case "xlsx":
      log = '<i class="bi bi-file-earmark-excel"></i>';
      break;
    case "docx":
      log = '<i class="bi bi-file-earmark-word"></i>';
      break;
    default:
      log = '<i class="bi bi-file-earmark-fill"></i>';
      break;
  }
  return log;
}

export async function bgColorCard(file) {
  var bg_color;
  var doctype = getExtention(file);
  switch (doctype) {
    case "pdf":
      bg_color = "text-bg-danger";
      break;
    case "docx":
      bg_color = "text-bg-primary";
      break;
    case "xlsx":
      bg_color = "text-bg-success";
      break;
    default:
      bg_color = "text-bg-secondary";
      break;
  }
  return bg_color;
}

export function getExtention(file) {
  return file.split(".").pop().toLowerCase();
}
