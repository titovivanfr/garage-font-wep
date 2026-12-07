<script setup lang="ts">
import LoginForm from "~/features/auth/ui/LoginForm.vue";
import AuthenticatedState from "~/widgets/auth/ui/AuthenticatedState.vue";
import AuthPageLayout from "~/widgets/auth/ui/AuthPageLayout.vue";
import type { AuthSession } from "~/entities/auth/model/types";

const session = useState<AuthSession | null>("auth-session", () => null);
</script>

<template>
  <AuthPageLayout :session="session">
    <AuthenticatedState v-if="session" :session="session" />
    <LoginForm v-else />
  </AuthPageLayout>
</template>
