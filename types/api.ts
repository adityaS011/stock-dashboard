// Every API route returns this envelope
export interface ApiResponse<T> {
  data: T;
  error: string | null;
}
