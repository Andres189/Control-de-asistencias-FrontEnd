export function validarObjeto(obj) {
  return Object.values(obj).every(
    value => value !== null && value !== undefined && String(value).trim() !== ""
  );
}