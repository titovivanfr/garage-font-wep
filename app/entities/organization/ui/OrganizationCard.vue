<script setup lang="ts">
import { ArrowUpRight, Building2, CalendarDays, MapPin } from "@lucide/vue";
import type { OrganizationCardData } from "~/entities/organization/model/types";
import { useOrganizationCard } from "~/entities/organization/model/useOrganizationCard";

const props = defineProps<OrganizationCardData>();
const { path: organizationPath, displayName, address, createdAtLabel } = useOrganizationCard(() => props);
</script>

<template>
  <NuxtLink
    :to="organizationPath"
    external
    :aria-labelledby="`organization-${organizationId}`"
    class="group relative block min-h-44 overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-zinc-950/10 focus:outline-none focus:ring-2 focus:ring-brand-500/40 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-brand-900 dark:hover:shadow-black/30"
  >
    <div class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-400 via-brand-500 to-amber-300" />

    <div class="flex items-start justify-between gap-4">
      <div
        class="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-50 to-white text-brand-600 ring-1 ring-brand-100 transition-all duration-200 group-hover:scale-105 group-hover:from-brand-100 group-hover:to-brand-50 dark:from-brand-950/70 dark:to-zinc-900 dark:text-brand-400 dark:ring-brand-900/60 dark:group-hover:from-brand-950 dark:group-hover:to-brand-900/30"
      >
        <Building2 class="h-6 w-6" aria-hidden="true" />
      </div>
      <ArrowUpRight class="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-zinc-500" aria-hidden="true" />
    </div>

    <div class="mt-6">
      <h2
        :id="`organization-${organizationId}`"
        class="truncate text-lg font-bold tracking-tight text-zinc-900 dark:text-white"
      >
        {{ displayName }}
      </h2>
      <p v-if="legalName && legalName !== displayName" class="mt-1 truncate text-sm text-zinc-500 dark:text-zinc-400">{{ legalName }}</p>
      <p v-if="legalForm" class="mt-1 truncate text-xs text-zinc-400 dark:text-zinc-500">{{ legalForm }}</p>
      <div v-if="address || createdAtLabel" class="mt-5 space-y-2 border-t border-zinc-100 pt-4 dark:border-zinc-800">
        <p v-if="address" class="flex items-center gap-2 truncate text-xs text-zinc-500 dark:text-zinc-400">
          <MapPin class="h-3.5 w-3.5 shrink-0 text-brand-500" aria-hidden="true" />
          <span class="truncate">{{ address }}</span>
        </p>
        <p v-if="createdAtLabel" class="flex items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500">
          <CalendarDays class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Créée le {{ createdAtLabel }}
        </p>
      </div>
    </div>
  </NuxtLink>
</template>
