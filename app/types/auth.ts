import type { UserRole } from "~/enums/userRole";

export interface LoginCredentials {
  email: string;
  password: string;
  remember: boolean;
}

export interface AuthUser {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  role: UserRole;
  profile_image: string | null;
  is_active: boolean;
}

export interface AuthSession {
  user: AuthUser;
  token?: string;
}
