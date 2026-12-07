<script setup lang="ts">
import { Building2, LayoutDashboard, Settings } from "@lucide/vue";

const items = [
  { label: "Tableau de bord", icon: LayoutDashboard },
  { label: "Organisations", icon: Building2, active: true },
  { label: "Paramètres", icon: Settings },
];
</script>

<template>
  <nav
    aria-label="Navigation mobile"
    class="fixed inset-x-0 bottom-0 z-30 border-t border-zinc-200/80 bg-white/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_-16px_rgba(24,24,27,0.3)] backdrop-blur lg:hidden dark:border-zinc-800/80 dark:bg-zinc-900/95 dark:shadow-black/30"
  >
    <div class="mx-auto grid max-w-md grid-cols-3 gap-2">
      <button
        v-for="item in items"
        :key="item.label"
        type="button"
        :aria-label="item.label"
        :aria-current="item.active ? 'page' : undefined"
        class="flex h-11 items-center justify-center rounded-xl text-zinc-400 transition-colors hover:bg-zinc-50 hover:text-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/30 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-brand-400"
        :class="item.active ? 'bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-400' : ''"
      >
        <component :is="item.icon" class="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  </nav>
</template>
