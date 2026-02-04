//? Funcion para convertir un archivo a base64
export async function toBase64(bufferFile) {
  try {
    const base64String = bufferFile.toString("base64");
    return base64String;
  } catch (error) {
    console.error("Error reading file:", error);
  }
}
