/** Dernière URL de la liste (avec ses filtres), pour que « Liste » sur une fiche y revienne. */
let listUrl = "/";

export const getListUrl = () => listUrl;

export function rememberListUrl(search) {
  listUrl = search ? `/?${search}` : "/";
}
