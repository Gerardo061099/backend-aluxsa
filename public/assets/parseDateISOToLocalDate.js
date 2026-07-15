export const parseDateIsoToLocalDate = (fechaISO) => {
  if (!fechaISO) return false;

  return new Date(fechaISO)
    .toLocaleDateString("es-MX", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
    .replace(/\//g, "-");
};
