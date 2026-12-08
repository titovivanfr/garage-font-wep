<script setup lang="ts">
import LoginForm from "~/features/auth/ui/LoginForm.vue";
import AuthPageLayout from "~/widgets/auth/ui/AuthPageLayout.vue";
import type { AuthSession } from "~/entities/auth/model/types";

const session = useState<AuthSession | null>("auth-session", () => null);
</script>

<template>
  <AuthPageLayout :session="session">
    <LoginForm v-if="!session" />
  </AuthPageLayout>
</template>
