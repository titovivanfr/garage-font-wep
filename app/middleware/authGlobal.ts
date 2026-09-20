import type { AuthSession } from "~/types/auth";

export default defineNuxtRouteMiddleware(async () => {
  const session = useState<AuthSession | null>("auth-session", () => null);
  const { fetchUser } = useAuth();
  if (session.value === null) {
    await fetchUser();
  }
});
