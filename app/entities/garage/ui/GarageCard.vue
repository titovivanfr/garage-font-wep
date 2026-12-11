<script setup lang="ts">
import { ArrowUpRight, CalendarDays, Mail, MapPin, Phone, Warehouse } from "@lucide/vue";
import type { GarageCardData } from "~/entities/garage/model/types";
import { useGarageCard } from "~/entities/garage/model/useGarageCard";

const props = defineProps<GarageCardData>();
const { garage, address, createdAtLabel } = useGarageCard(() => props);
</script>

<template>
  <article class="group relative min-h-56 overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-zinc-950/10 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-brand-900 dark:hover:shadow-black/30">
    <div class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-400 via-brand-500 to-amber-300" />
    <div class="flex items-start justify-between gap-4">
      <div class="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-50 to-white text-brand-600 ring-1 ring-brand-100 transition-all duration-200 group-hover:scale-105 dark:from-brand-950/70 dark:to-zinc-900 dark:text-brand-400 dark:ring-brand-900/60">
        <Warehouse class="h-6 w-6" aria-hidden="true" />
      </div>
      <ArrowUpRight class="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-zinc-500" aria-hidden="true" />
    </div>
    <h2 class="mt-6 truncate text-lg font-bold tracking-tight text-zinc-900 dark:text-white">{{ garage.company_name || "Garage" }}</h2>
    <div v-if="address || garage.country" class="mt-4 flex items-start gap-2 text-xs text-zinc-500 dark:text-zinc-400">
      <MapPin class="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" aria-hidden="true" />
      <span class="line-clamp-2">{{ [address, garage.country].filter(Boolean).join(" · ") }}</span>
    </div>
    <div v-if="garage.company_email || garage.company_phone" class="mt-4 space-y-2 border-t border-zinc-100 pt-4 dark:border-zinc-800">
      <p v-if="garage.company_email" class="flex items-center gap-2 truncate text-xs text-zinc-500 dark:text-zinc-400"><Mail class="h-3.5 w-3.5 shrink-0 text-brand-500" aria-hidden="true" /><span class="truncate">{{ garage.company_email }}</span></p>
      <p v-if="garage.company_phone" class="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400"><Phone class="h-3.5 w-3.5 shrink-0 text-brand-500" aria-hidden="true" />{{ garage.company_phone }}</p>
    </div>
    <p v-if="createdAtLabel" class="mt-4 flex items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500"><CalendarDays class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />Créé le {{ createdAtLabel }}</p>
  </article>
</template>
