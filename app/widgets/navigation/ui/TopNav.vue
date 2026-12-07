<script setup lang="ts">
import AppLogo from "~/shared/ui/AppLogo.vue";
import ThemeToggle from "~/shared/ui/ThemeToggle.vue";
import BurgerMenu from "~/widgets/navigation/ui/BurgerMenu.vue";
</script>
<template>
  <AppLogo />
  <div class="flex items-center gap-2">
    <ThemeToggle />
    <BurgerMenu />
  </div>
</template>
