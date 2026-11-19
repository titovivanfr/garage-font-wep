<script setup lang="ts">
import PublicNav from "~/widgets/navigation/ui/PublicNav.vue";
import TopNav from "~/widgets/navigation/ui/TopNav.vue";
import ForgotPasswordForm from "~/features/auth/ui/ForgotPasswordForm.vue";
import AuthenticatedState from "~/widgets/auth/ui/AuthenticatedState.vue";
import type { AuthSession } from "~/entities/auth/model/types";

const session = useState<AuthSession | null>("auth-session", () => null);
</script>

<template>
  <main class="flex min-h-dvh flex-col">
    <header
      class="flex items-center justify-between px-4 pt-4 sm:px-6 lg:px-10"
    >
      <PublicNav v-if="!session" />
      <TopNav v-if="session" />
    </header>

    <div
      class="flex flex-1 items-center justify-center px-4 py-10 sm:px-6 lg:px-10"
    >
      <div class="w-full max-w-md">
        <AuthenticatedState v-if="session" :session="session" />
        <ForgotPasswordForm v-else />
      </div>
    </div>
  </main>
</template>
