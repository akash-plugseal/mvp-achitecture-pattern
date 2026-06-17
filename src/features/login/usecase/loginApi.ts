export type LoginRequest = {
  username: string;
  password: string;
};

export type LoginResponse<TData = unknown> = {
  ok: boolean;
  data: TData;
};

const DEFAULT_LOGIN_URL = "https://example.com/api/auth/login";

type LoginApiErrorBody = {
  message?: string;
  error?: string;
};

export const LoginApi = {
  execute: async (username: string, password: string) => {
    const url = DEFAULT_LOGIN_URL;

    const payload: LoginRequest = { username, password };

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    // Attempt to parse JSON; fall back to text.
    const contentType = response.headers.get("content-type");
    let parsed: unknown;

    if (contentType && contentType.includes("application/json")) {
      parsed = await response.json().catch(() => undefined);
    } else {
      parsed = await response.text().catch(() => "");
    }

    if (!response.ok) {
      const errBody = parsed as LoginApiErrorBody | undefined;
      const message =
        errBody?.message || errBody?.error || `Login failed with status ${response.status}`;
      throw new Error(message);
    }

    return {
      ok: true,
      data: parsed,
    } as LoginResponse;
  },
};

