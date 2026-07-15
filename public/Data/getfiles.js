/**
 *
 */
import { getFiles } from "../assets/createcard.js";
import { obtainFiles } from "../assets/getdata.js";
import { getDirtoSelect } from "../assets/getFolderDB.js";
/**
 *
 */

$(document).ready(async function () {
  const fecha = new Date();
  const year = fecha.getFullYear();

  //await getDirtoSelect("2025");
  $(document).on("change", "#files", function (e) {
    getFiles(e);
  });

  $(document).on("click", "#btn-regist", async function (e) {
    e.preventDefault();
    await obtainFiles();
  });
});
