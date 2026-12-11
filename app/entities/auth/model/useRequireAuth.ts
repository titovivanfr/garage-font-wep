import type { AuthSession } from "~/entities/auth/model/types";

export async function useRequireAuth() {
  const session = useState<AuthSession | null>("auth-session", () => null);

  if (!session.value) {
    await navigateTo("/login");
  }

  return session;
}
