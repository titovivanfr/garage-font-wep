<script setup lang="ts">
import { Menu, X } from "@lucide/vue";
import { useAuth } from "~/entities/auth/model/useAuth";
import type { AuthSession } from "~/entities/auth/model/types";
import { UserRole } from "~/entities/auth/model/userRole";
import AppLogo from "~/shared/ui/AppLogo.vue";
import { authNavigationLinks, type NavigationLink } from "~/widgets/navigation/model/authLinks";
import LogoutButton from "~/shared/ui/LogoutButton.vue";

const props = withDefaults(defineProps<{ links?: NavigationLink[] }>(), {
  links: () => authNavigationLinks,
});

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

async function signOut() {
  isOpen.value = false;
  await logout();
  await navigateTo("/login");
}
</script>

<template>
  <div class="relative">
    <button
      type="button"
      :aria-expanded="isOpen"
      aria-controls="authenticated-menu"
      :aria-label="isOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
      class="relative z-50 inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-500 shadow-sm transition-colors hover:text-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/30 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-brand-400 lg:h-10 lg:w-10 lg:rounded-xl"
      @click="isOpen = !isOpen"
    >
      <X v-if="isOpen" class="h-4 w-4" aria-hidden="true" />
      <Menu v-else class="h-4 w-4" aria-hidden="true" />
    </button>

    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="translate-x-full opacity-0"
      enter-to-class="translate-x-0 opacity-100"
      leave-active-class="transition duration-300 ease-in"
      leave-from-class="translate-x-0 opacity-100"
      leave-to-class="translate-x-full opacity-0"
    >
      <div
        v-if="isOpen"
        id="authenticated-menu"
        class="fixed inset-0 z-40 min-h-dvh overflow-y-auto bg-zinc-50 px-4 py-4 dark:bg-zinc-950 sm:px-6 lg:inset-y-0 lg:left-auto lg:right-0 lg:w-[28rem] lg:border-l lg:border-zinc-200 lg:px-6 lg:py-6 lg:shadow-2xl lg:shadow-zinc-950/10 dark:lg:border-zinc-800 dark:lg:shadow-black/40"
      >
        <div class="mx-auto max-w-5xl">
          <AppLogo />
          <div v-if="session" class="mt-10 flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-100 text-sm font-bold text-brand-700 dark:bg-brand-950/70 dark:text-brand-300">
              {{ initials }}
            </div>
            <div class="min-w-0">
              <p class="truncate font-semibold text-zinc-900 dark:text-white">{{ fullName }}</p>
              <p class="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">{{ roleLabel }}</p>
            </div>
          </div>
          <nav aria-label="Navigation principale" class="mt-12 space-y-2">
            <NuxtLink
              v-for="link in props.links"
              :key="link.to"
              :to="link.to"
              class="block rounded-xl border border-zinc-200 bg-white px-4 py-3 text-base font-semibold text-zinc-700 shadow-sm transition-colors hover:border-brand-200 hover:bg-brand-50 hover:text-brand-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-brand-900 dark:hover:bg-brand-950/30 dark:hover:text-brand-400"
              @click="isOpen = false"
            >
              {{ link.label }}
            </NuxtLink>
          </nav>
          <div class="my-6 border-t border-zinc-200 dark:border-zinc-800" />
          <LogoutButton class="w-full" @click="signOut" />
        </div>
      </div>
    </Transition>
  </div>
</template>
