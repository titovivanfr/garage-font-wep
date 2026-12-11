<script setup lang="ts">
import { useRequireAuth } from "~/entities/auth/model/useRequireAuth";
import { useOrganizations } from "~/entities/organization/model/useOrganizations";
import OrganizationCard from "~/entities/organization/ui/OrganizationCard.vue";
import PageHeading from "~/shared/ui/PageHeading.vue";
import BurgerMenu from "~/widgets/navigation/ui/BurgerMenu.vue";
import ThemeToggle from "~/shared/ui/ThemeToggle.vue";
import MobileBottomNav from "~/widgets/navigation/ui/MobileBottomNav.vue";

await useRequireAuth();
const { organizations, title: organizationsTitle, error, pending } = useOrganizations();

</script>

<template>
  <main class="min-h-dvh bg-zinc-50 px-4 py-8 pb-24 dark:bg-zinc-950 sm:px-6 lg:px-10 lg:pb-8">
    <div class="mx-auto max-w-5xl">
      <header class="mb-8 flex items-start justify-between gap-4">
        <PageHeading :title="organizationsTitle" />
        <div class="flex items-center gap-2">
          <ThemeToggle />
          <BurgerMenu :organization-title="organizationsTitle" />
        </div>
      </header>

      <p v-if="pending" class="text-sm text-zinc-500 dark:text-zinc-400">Chargement des organisations...</p>
      <p v-else-if="error" role="alert" class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-400">Impossible de charger les organisations.</p>
      <div v-else-if="organizations.length" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <OrganizationCard
          v-for="organization in organizations"
          :organization-id="organization.id"
          :key="organization.id"
          :legal-name="organization.legal_name"
          :trade-name="organization.trade_name"
          :registered-address-line-1="organization.registered_address_line_1"
          :registered-address-line-2="organization.registered_address_line_2"
          :registered-postal-code="organization.registered_postal_code"
          :registered-city="organization.registered_city"
          :legal-form="organization.legal_form"
          :created-at="organization.created_at"
          :name="organization.name"
        />
      </div>
      <p v-else class="rounded-xl border border-dashed border-zinc-300 px-4 py-8 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">Aucune organisation trouvée.</p>
      </div>
      <MobileBottomNav />
    </main>
</template>
