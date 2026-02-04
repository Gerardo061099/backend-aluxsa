export async function getNumEmpleado(filename, typeDir) {
  return typeDir.split("-")[0] != "Excedentes"
    ? filename.split("_")[5]
    : filename.split(".")[0];
}
