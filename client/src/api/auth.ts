export interface AuthUser {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload extends LoginPayload {
  firstName: string;
  lastName: string;
}

/** Placeholder until the server auth routes exist. */
export async function login(_payload: LoginPayload): Promise<AuthUser> {
  void _payload;
  throw new Error("Auth API not implemented — wire POST /auth/login on the server.");
}

export async function register(_payload: RegisterPayload): Promise<AuthUser> {
  void _payload;
  throw new Error("Auth API not implemented — wire POST /auth/register on the server.");
}

export async function logout(): Promise<void> {
  throw new Error("Auth API not implemented — wire POST /auth/logout on the server.");
}

export async function fetchCurrentUser(): Promise<AuthUser | null> {
  return null;
}