/**
 *
 */

/**
 *
 */

export async function antiguedad(años) {
  let diasCorrespondientes;
  if (años === 0) {
    diasCorrespondientes = 0;
  } else if (años === 1) {
    diasCorrespondientes = 12;
  } else if (años === 2) {
    diasCorrespondientes = 14;
  } else if (años === 3) {
    diasCorrespondientes = 16;
  } else if (años === 4) {
    diasCorrespondientes = 18;
  } else if (años === 5) {
    diasCorrespondientes = 20;
  } else if (años >= 6 && años <= 10) {
    diasCorrespondientes = 22;
  } else if (años >= 11 && años <= 15) {
    diasCorrespondientes = 24;
  } else if (años >= 16 && años <= 20) {
    diasCorrespondientes = 26;
  } else if (años >= 21 && años <= 25) {
    diasCorrespondientes = 28;
  } else if (años >= 26 && años <= 30) {
    diasCorrespondientes = 30;
  } else if (años >= 31 && años <= 35) {
    diasCorrespondientes = 32;
  }
  return diasCorrespondientes;
}
