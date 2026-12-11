<script setup lang="ts">
import ForgotPasswordForm from "~/features/auth/ui/ForgotPasswordForm.vue";
import AuthPageLayout from "~/widgets/auth/ui/AuthPageLayout.vue";
import type { AuthSession } from "~/entities/auth/model/types";

const session = useState<AuthSession | null>("auth-session", () => null);
</script>

<template>
  <AuthPageLayout :session="session">
    <ForgotPasswordForm v-if="!session" />
  </AuthPageLayout>
</template>
