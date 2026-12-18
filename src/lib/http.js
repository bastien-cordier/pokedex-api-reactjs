export class HttpError extends Error {
  constructor(status, url) {
    super(`HTTP ${status} : ${url}`);
    this.name = "HttpError";
    this.status = status;
  }
}

export async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new HttpError(response.status, url);
  return response.json();
}
