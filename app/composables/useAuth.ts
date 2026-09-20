import type { AuthSession, AuthUser, LoginCredentials } from "~/types/auth";
import { AuthStatus } from "~/enums/authStatus";
import { useState } from "#app";
interface UseAuthReturn {
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  fetchUser: (requestFetch?: typeof $fetch) => Promise<void>;
}

export function useAuth(): UseAuthReturn {
  const session = useState<AuthSession | null>("auth-session", () => null);
  const headers = {
    "X-Requested-With": "XMLHttpRequest",
    Accept: "application/json",
  };
  const status = useState<AuthStatus>("auth-status", () => AuthStatus.Loading);
  const fetchUser = async (
    requestFetch: typeof $fetch = $fetch,
  ): Promise<void> => {
    try {
      status.value = AuthStatus.Loading;
      const data = await requestFetch<
        { user: AuthUser } & Partial<AuthSession>
      >("/api/auth/user", {
        method: "GET",
        credentials: "include",
        headers,
      });
      session.value = data?.user ? { user: data.user } : null;
      status.value = session.value
        ? AuthStatus.Authenticated
        : AuthStatus.Unauthenticated;
    } catch (error: unknown) {
      session.value = null;
      status.value = AuthStatus.Unauthenticated;
      const statusCode =
        (error as { response?: { status?: number }; statusCode?: number })
          ?.response?.status ?? (error as { statusCode?: number })?.statusCode;
      if (statusCode === 401) {
        throw createError({
          statusCode: 401,
          statusMessage: "User is not authenticated (401)",
        });
      } else {
        throw createError({
          statusCode: statusCode ?? 500,
          statusMessage: "Error fetching user",
        });
      }
    }
  };

  const login = async (credentials: LoginCredentials): Promise<void> => {
    try {
      await $fetch("/api/auth/csrf", {
        method: "GET",
        credentials: "include",
      });
      const xsrfCookie =
        (import.meta.client &&
          document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]*)/)?.[1]) ||
        "";
      const req = await $fetch<{ user?: AuthUser } & AuthSession>(
        "/api/auth/login",
        {
          method: "POST",
          headers: {
            ...headers,
            ...(xsrfCookie
              ? { "X-XSRF-TOKEN": decodeURIComponent(xsrfCookie) }
              : {}),
          },
          body: credentials,
          credentials: "include",
        },
      );
      session.value = req?.user
        ? { user: req.user, token: req.token }
        : { user: req as unknown as AuthUser };
    } catch (error) {
      const body = (error as { data?: { message?: string } })?.data;
      throw createError({
        statusCode: 400,
        statusMessage: body?.message ?? "E-mail ou mot de passe invalide.",
        cause: error,
      });
    }
  };

  const logout = async (): Promise<void> => {
    await $fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
    session.value = null;
    status.value = AuthStatus.Unauthenticated;
  };
  return {
    login,
    logout,
    fetchUser,
  };
}
