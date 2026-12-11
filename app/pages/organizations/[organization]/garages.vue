<script setup lang="ts">
import { useRequireAuth } from "~/entities/auth/model/useRequireAuth";
import { useOrganizationGarages } from "~/entities/organization/model/useOrganizationGarages";
import GarageCard from "~/entities/garage/ui/GarageCard.vue";
import PageHeading from "~/shared/ui/PageHeading.vue";
import BurgerMenu from "~/widgets/navigation/ui/BurgerMenu.vue";
import MobileBottomNav from "~/widgets/navigation/ui/MobileBottomNav.vue";
import ThemeToggle from "~/shared/ui/ThemeToggle.vue";

const route = useRoute();
const organizationId = computed(() => {
  const value = route.params.organization;
  return typeof value === "string" ? value : "";
});
await useRequireAuth();
const { garages, error, pending } = useOrganizationGarages(organizationId);
</script>

<template>
  <main class="min-h-dvh bg-zinc-50 px-4 py-8 pb-24 dark:bg-zinc-950 sm:px-6 lg:px-10 lg:pb-8">
    <div class="mx-auto max-w-5xl">
      <header class="mb-8 flex items-start justify-between gap-4">
        <PageHeading title="Garages" />
        <div class="flex items-center gap-2">
          <ThemeToggle />
          <BurgerMenu />
        </div>
      </header>

      <p v-if="pending" class="text-sm text-zinc-500 dark:text-zinc-400">Chargement des garages...</p>
      <p v-else-if="error" role="alert" class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-400">Impossible de charger les garages.</p>
      <div v-else-if="garages.length" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <GarageCard v-for="garage in garages" :key="garage.id" v-bind="garage" />
      </div>
      <p v-else class="rounded-xl border border-dashed border-zinc-300 px-4 py-8 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">Aucun garage trouvé.</p>
    </div>
    <MobileBottomNav />
  </main>
</template>
