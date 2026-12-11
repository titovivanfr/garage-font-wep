import { validateEmail } from "~/shared/lib/validation";

export function useForgotPasswordForm() {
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

  return { email, sending, sent, emailError, onSubmit };
}
