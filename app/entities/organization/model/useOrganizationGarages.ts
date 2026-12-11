import type { CollectionResponse } from "~/entities/organization/model/types";
import type { Garage } from "~/entities/garage/model/types";

export function useOrganizationGarages(
  organizationId: MaybeRefOrGetter<string>,
) {
  const { data, error, pending } = useFetch<CollectionResponse<Garage>>(
    () => {
      const value = toValue(organizationId);
      return value
        ? `/api/organizations/${encodeURIComponent(value)}/garages`
        : "/api/organizations";
    },
    { credentials: "include" },
  );

  const garages = computed(() =>
    Array.isArray(data.value) ? data.value : (data.value?.data ?? []),
  );
  return { garages, error, pending };
}
