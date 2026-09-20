<script setup lang="ts">
import { ArrowLeft, Mail, Send } from "@lucide/vue";

const email = ref("");
const submitted = ref(false);
const sending = ref(false);
const sent = ref(false);

const emailError = computed(() => validateEmail(email.value, submitted.value));

async function onSubmit() {
  submitted.value = true;
  if (emailError.value) return;

  sending.value = true;
  try {
    await new Promise((resolve) => setTimeout(resolve, 600));
    sent.value = true;
  } finally {
    sending.value = false;
  }
}
</script>

<template>
  <div class="space-y-6">
    <div v-if="sent" class="space-y-4">
      <div
        class="flex items-center gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/40"
      >
        <div
          class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-emerald-500 text-white"
        >
          <Send aria-hidden="true" class="h-5 w-5" />
        </div>
        <div class="space-y-1">
          <h2 class="text-sm font-bold text-emerald-900 dark:text-emerald-100">
            E-mail envoyé
          </h2>
          <p class="text-sm text-emerald-700 dark:text-emerald-300/80">
            Si un compte est associé à
            <span class="font-semibold">{{ email }}</span
            >, vous recevrez un lien pour réinitialiser votre mot de passe.
          </p>
        </div>
      </div>

      <NuxtLink
        to="/login"
        class="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 px-4 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
      >
        <ArrowLeft aria-hidden="true" class="h-4 w-4" />
        Retour à la connexion
      </NuxtLink>
    </div>

    <form v-else novalidate class="space-y-6" @submit.prevent="onSubmit">
      <div class="space-y-1.5">
        <h1
          class="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white"
        >
          Mot de passe oublié ?
        </h1>
        <p class="text-sm text-zinc-500 dark:text-zinc-400">
          Saisissez votre adresse e-mail et nous vous enverrons un lien de
          réinitialisation.
        </p>
      </div>

      <AppTextField
        id="reset-email"
        v-model="email"
        label="Adresse e-mail"
        type="email"
        :icon="Mail"
        autocomplete="email"
        placeholder="votre-email@example.com"
        autofocus
        :error="emailError"
        :disabled="sending"
      />

      <button
        type="submit"
        :disabled="sending"
        class="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition-all hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:ring-offset-2 focus:ring-offset-white disabled:cursor-not-allowed disabled:opacity-70 dark:focus:ring-offset-zinc-950"
      >
        <span
          v-if="sending"
          class="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
          aria-hidden="true"
        />
        <template v-else>
          <span>Envoyer le lien</span>
          <Send
            aria-hidden="true"
            class="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          />
        </template>
      </button>

      <NuxtLink
        to="/login"
        class="flex w-full items-center justify-center gap-2 text-sm font-medium text-brand-600 transition-colors hover:text-brand-500 dark:text-brand-400"
      >
        <ArrowLeft aria-hidden="true" class="h-4 w-4" />
        Retour à la connexion
      </NuxtLink>
    </form>
  </div>
</template>