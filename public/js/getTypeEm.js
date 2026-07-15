/**
 *
 */

/**
 *
 */

export async function getTypeE() {
  let valueTypeElement = 0;
  let tipo = document.getElementsByName("radioOptions");
  tipo.forEach((item) => {
    if (item.checked) valueTypeElement = parseInt(item.value);
  });
  return valueTypeElement;
}
