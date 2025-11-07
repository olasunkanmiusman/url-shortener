export interface SuccessAPIResponse {
  ok: boolean;
  statusMessage: string;
  result: {
    shortUrl: string;
  } | null;
}

export interface ErrorResponse{
    ok: false, error: string
}