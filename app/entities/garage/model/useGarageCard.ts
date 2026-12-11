import type { GarageCardData } from "~/entities/garage/model/types";

export function useGarageCard(input: MaybeRefOrGetter<GarageCardData>) {
  const garage = computed(() => toValue(input));
  const address = computed(() => [
    garage.value.address,
    garage.value.address_second,
    garage.value.postal_code,
    garage.value.city,
  ].filter(Boolean).join(", "));
  const createdAtLabel = computed(() => {
    if (!garage.value.created_at) return "";
    const date = new Date(garage.value.created_at);
    return Number.isNaN(date.getTime())
      ? garage.value.created_at
      : new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" }).format(date);
  });

  return { garage, address, createdAtLabel };
}
