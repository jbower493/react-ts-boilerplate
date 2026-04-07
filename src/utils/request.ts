const baseUrl = "http://localhost:4000";

class FetchError extends Error {
  status: number;
  data: object;

  constructor(message: string, status: number, data: object | null) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

export async function request(url: string, options?: RequestInit) {
  const res = await fetch(`${baseUrl}${url}`, {
    credentials: "include",
    ...options,
  });
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new FetchError(
      (data?.error as string) || "Request failed",
      res.status,
      data,
    );
  }

  return data;
}
