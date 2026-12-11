import { toValue } from "vue";
import type { MaybeRefOrGetter } from "vue";
import type { AuthSession } from "~/entities/auth/model/types";
import { useAuth } from "~/entities/auth/model/useAuth";
import { UserRole } from "~/entities/auth/model/userRole";
import type { NavigationLink } from "~/widgets/navigation/model/authLinks";

export function useBurgerMenu(
  links: MaybeRefOrGetter<NavigationLink[]>,
  organizationTitle: MaybeRefOrGetter<string | undefined> = () => undefined,
) {
  const isOpen = ref(false);
  const session = useState<AuthSession | null>("auth-session", () => null);
  const { logout } = useAuth();
  const roleLabels: Record<UserRole, string> = {
    [UserRole.OWNER]: "Propriétaire",
    [UserRole.MANAGER]: "Manager",
    [UserRole.EMPLOYEE]: "Employé",
  };
  const fullName = computed(() => {
    const user = session.value?.user;
    return user ? `${user.first_name} ${user.last_name}`.trim() : "Utilisateur";
  });
  const initials = computed(() => fullName.value.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase());
  const roleLabel = computed(() => session.value?.user.role ? roleLabels[session.value.user.role] : "Utilisateur");
  const navigationLinks = computed(() => toValue(links).map((link) => (
    link.to === "/organizations" && toValue(organizationTitle)
      ? { ...link, label: toValue(organizationTitle) }
      : link
  )));

  async function signOut() {
    isOpen.value = false;
    await logout();
    await navigateTo("/login");
  }

  return { isOpen, session, fullName, initials, roleLabel, navigationLinks, signOut };
}
