<script setup lang="ts">
import { ArrowUpRight, Building2 } from "@lucide/vue";

const props = defineProps<{
  id: string | number;
  name: string;
  entityType?: string;
  legalName?: string | null;
}>();

const organizationPath = computed(() => `/organizations/${encodeURIComponent(String(props.id))}/garages`);
</script>

<template>
  <NuxtLink
    :to="organizationPath"
    external
    :aria-labelledby="`organization-${id}`"
    class="group relative block min-h-44 overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-zinc-950/10 focus:outline-none focus:ring-2 focus:ring-brand-500/40 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-brand-900 dark:hover:shadow-black/30"
  >
    <div class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-400 via-brand-500 to-amber-300" />

    <div class="flex items-start justify-between gap-4">
      <div
        class="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-50 to-white text-brand-600 ring-1 ring-brand-100 transition-all duration-200 group-hover:scale-105 group-hover:from-brand-100 group-hover:to-brand-50 dark:from-brand-950/70 dark:to-zinc-900 dark:text-brand-400 dark:ring-brand-900/60 dark:group-hover:from-brand-950 dark:group-hover:to-brand-900/30"
      >
        <Building2 class="h-6 w-6" aria-hidden="true" />
      </div>
      <div
        class="grid h-9 w-9 place-items-center rounded-full border border-zinc-200 text-zinc-400 transition-all duration-200 group-hover:border-brand-200 group-hover:bg-brand-50 group-hover:text-brand-600 dark:border-zinc-700 dark:text-zinc-500 dark:group-hover:border-brand-900 dark:group-hover:bg-brand-950/50 dark:group-hover:text-brand-400"
        aria-hidden="true"
      >
        <ArrowUpRight class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </div>

    <div class="mt-6">
      <h2
        :id="`organization-${id}`"
        class="truncate text-lg font-bold tracking-tight text-zinc-900 dark:text-white"
      >
        {{ name }}
      </h2>
      <p class="mt-1 truncate text-sm text-zinc-500 dark:text-zinc-400">
        {{ legalName || entityType || "company" }}
      </p>
      <div class="mt-4 h-1 w-10 rounded-full bg-brand-500 transition-all duration-200 group-hover:w-16" />
    </div>
  </NuxtLink>
</template>
