import { AuthHelper } from "./auth-helper.js";
// Inicializar
AuthHelper.init().then(() => {
  // Mostrar nombre del usuario
  console.log(AuthHelper.getUserName());
});
