<script setup lang="ts">
import AppLogo from "~/shared/ui/AppLogo.vue";

defineProps<{ title: string }>();
</script>

<template>
  <div class="space-y-3">
    <AppLogo />
    <h1 class="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">{{ title }}</h1>
  </div>
</template>
