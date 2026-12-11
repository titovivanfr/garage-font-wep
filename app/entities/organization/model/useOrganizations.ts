import type {
  CollectionResponse,
  Organization,
} from "~/entities/organization/model/types";

export function useOrganizations() {
  const { data, error, pending } = useFetch<CollectionResponse<Organization>>(
    "/api/organizations",
    { key: "organizations", credentials: "include" },
  );

  const organizations = computed(() => {
    const response = Array.isArray(data.value)
      ? data.value
      : (data.value?.data ?? []);

    return response;
  });

  const title = computed(() =>
    organizations.value.length === 1 ? "Mon organisation" : "Mes organisations",
  );

  return { organizations, title, error, pending };
}
