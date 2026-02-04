import fs from "fs/promises";
export async function makeDirEmployee(nameMonthDir, nameEmployee) {
  try {
    const path = `recibos/${nameMonthDir}/${nameEmployee}`;
    await fs.mkdir(path, { recursive: true });
    return path;
  } catch (error) {
    console.log(`Error: ${error}`);
    return false;
  }
}
