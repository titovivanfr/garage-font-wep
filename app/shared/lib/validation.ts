export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string, submitted: boolean): string {
  if (!submitted) return "";
  if (!email) return "L'e-mail est requis.";
  if (!EMAIL_PATTERN.test(email)) return "Entrez une adresse e-mail valide.";
  return "";
}
