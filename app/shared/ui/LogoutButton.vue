<script setup lang="ts">
import { LogOut } from "@lucide/vue";

defineEmits<{ click: [] }>();
</script>

<template>
  <button
    type="button"
    class="group inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 shadow-sm transition-colors hover:bg-zinc-50 hover:text-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/30 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-brand-400"
    @click="$emit('click')"
  >
    <LogOut class="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden="true" />
    <span>Se déconnecter</span>
  </button>
</template>
