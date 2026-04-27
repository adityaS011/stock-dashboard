const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export async function get<T>(path: string): Promise<T> {
  throw new Error("Not implemented");
}

export async function post<T>(path: string, body: unknown): Promise<T> {
  throw new Error("Not implemented");
}

export async function del<T>(path: string): Promise<T> {
  throw new Error("Not implemented");
}
