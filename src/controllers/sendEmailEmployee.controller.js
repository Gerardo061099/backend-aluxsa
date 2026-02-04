import fetch from "node-fetch"; // o usa fetch nativo en Node 18+

//? Funcion para enviar un correo
export async function enviarEmail(to, fileB64, filename) {
  const response = await fetch("https://send.api.mailtrap.io/api/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.MAILTRAP_API_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: {
        email: process.env.MAIL,
        name: "Gerardo Jimenez Castillo",
      },
      to: [{ email: to }],
      subject: "Prueba",
      text: "mensaje de prueba",
      attachments: [
        {
          content: fileB64,
          filename: filename,
        },
      ],
    }),
  });
  const data = await response.json();
  return data;
}
