<script setup lang="ts">
import type { AuthSession } from "~/entities/auth/model/types";
import PageHeading from "~/shared/ui/PageHeading.vue";
import BurgerMenu from "~/widgets/navigation/ui/BurgerMenu.vue";
import MobileBottomNav from "~/widgets/navigation/ui/MobileBottomNav.vue";
import ThemeToggle from "~/shared/ui/ThemeToggle.vue";

interface OrganizationDetail {
  id?: string | number;
  name?: string;
}

const session = useState<AuthSession | null>("auth-session", () => null);
const route = useRoute();
const organizationId = computed(() => String(route.params.organization));
const { data, error, pending } = await useFetch<OrganizationDetail | { data: OrganizationDetail }>(
  () => `/api/organizations/${encodeURIComponent(organizationId.value)}`,
  { credentials: "include" },
);

const organization = computed(() => data.value && "data" in data.value ? data.value.data : data.value);

if (!session.value) {
  await navigateTo("/login");
}
</script>

<template>
  <main class="min-h-dvh bg-zinc-50 px-4 py-8 pb-24 dark:bg-zinc-950 sm:px-6 lg:px-10 lg:pb-8">
    <div class="mx-auto max-w-5xl">
      <header class="mb-8 flex items-start justify-between gap-4">
        <PageHeading :title="organization?.name ?? 'Organisation'" />
        <div class="flex items-center gap-2">
          <ThemeToggle />
          <BurgerMenu />
        </div>
      </header>

      <p v-if="pending" class="text-sm text-zinc-500 dark:text-zinc-400">Chargement de l'organisation...</p>
      <p v-else-if="error" role="alert" class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-400">Impossible de charger l'organisation.</p>
      <section v-else class="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <p class="text-sm text-zinc-500 dark:text-zinc-400">Identifiant de l'organisation</p>
        <p class="mt-1 font-semibold text-zinc-900 dark:text-white">{{ organization?.id ?? organizationId }}</p>
      </section>
    </div>
    <MobileBottomNav />
  </main>
</template>
