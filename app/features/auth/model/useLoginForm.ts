import type { LoginCredentials } from "~/entities/auth/model/types";
import { useAuth } from "~/entities/auth/model/useAuth";
import { validateEmail } from "~/shared/lib/validation";

export function useLoginForm() {
  const { login } = useAuth();
  const form = reactive<LoginCredentials>({ email: "", password: "", remember: false });
  const submitted = ref(false);
  const submitting = ref(false);
  const formError = ref<string | null>(null);
  const emailError = computed(() => validateEmail(form.email, submitted.value));
  const passwordError = computed(() => {
    if (!submitted.value) return "";
    if (!form.password) return "Le mot de passe est requis.";
    if (form.password.length < 8) return "Le mot de passe doit contenir au moins 8 caractères.";
    return "";
  });

  async function onSubmit() {
    submitted.value = true;
    formError.value = null;
    if (emailError.value || passwordError.value) return;
    submitting.value = true;
    try {
      await login(form);
      await navigateTo("/organizations");
    } catch (error) {
      formError.value = error instanceof Error ? error.message : "Une erreur est survenue. Veuillez réessayer.";
    } finally {
      submitting.value = false;
    }
  }

  return { form, submitting, formError, emailError, passwordError, onSubmit };
}
