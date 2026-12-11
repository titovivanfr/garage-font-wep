import type { OrganizationCardData } from "~/entities/organization/model/types";

export function useOrganizationCard(input: MaybeRefOrGetter<OrganizationCardData>) {
  const organization = computed(() => toValue(input));
  const path = computed(() => `/organizations/${encodeURIComponent(organization.value.organizationId)}/garages`);
  const displayName = computed(() => organization.value.tradeName || organization.value.name || organization.value.legalName || "Organisation");
  const address = computed(() => [
    organization.value.registeredAddressLine1,
    organization.value.registeredAddressLine2,
    organization.value.registeredPostalCode,
    organization.value.registeredCity,
  ].filter(Boolean).join(", "));
  const createdAtLabel = computed(() => {
    if (!organization.value.createdAt) return "";
    const date = new Date(organization.value.createdAt);
    return Number.isNaN(date.getTime())
      ? organization.value.createdAt
      : new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" }).format(date);
  });

  return { organization, path, displayName, address, createdAtLabel };
}
