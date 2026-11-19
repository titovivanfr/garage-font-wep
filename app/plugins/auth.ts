import { AuthStatus } from "~/entities/auth/model/authStatus";
import type { AuthSession, AuthUser } from "~/entities/auth/model/types";

export default defineNuxtPlugin(async () => {
  const session = useState<AuthSession | null>("auth-session", () => null);
  const status = useState<AuthStatus>("auth-status", () => AuthStatus.Loading);

  const { data } = await useAsyncData<
    { user: AuthUser } & Partial<AuthSession> | null
  >(
    "auth-user",
    async () => {
      const requestFetch = import.meta.server
        ? useRequestFetch()
        : ($fetch as typeof $fetch);
      return await requestFetch("/api/auth/user", {
        method: "GET",
        credentials: "include",
        headers: {
          "X-Requested-With": "XMLHttpRequest",
          Accept: "application/json",
        },
      });
    },
    {
      server: true,
      default: () => null,
    },
  );

  session.value = data.value?.user ? { user: data.value.user } : null;
  status.value = session.value
    ? AuthStatus.Authenticated
    : AuthStatus.Unauthenticated;
});
