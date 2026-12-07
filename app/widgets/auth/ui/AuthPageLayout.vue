<script setup lang="ts">
import PublicNav from "~/widgets/navigation/ui/PublicNav.vue";
import TopNav from "~/widgets/navigation/ui/TopNav.vue";
import MobileBottomNav from "~/widgets/navigation/ui/MobileBottomNav.vue";
import type { AuthSession } from "~/entities/auth/model/types";

defineProps<{ session: AuthSession | null }>();
</script>

<template>
  <main class="flex min-h-dvh flex-col bg-zinc-50 dark:bg-zinc-950">
    <header class="flex items-center justify-between px-4 pt-4 sm:px-6 lg:px-10">
      <PublicNav v-if="!session" />
      <TopNav v-else />
    </header>

    <div class="flex flex-1 items-start justify-center px-4 py-10 pb-24 sm:items-center sm:px-6 lg:px-10 lg:pb-10">
      <div class="w-full max-w-md">
        <slot />
      </div>
    </div>
    <MobileBottomNav v-if="session" />
  </main>
</template>
