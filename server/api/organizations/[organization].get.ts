export default defineEventHandler(async (event) => {
  const { apiBase } = useRuntimeConfig();
  const organization = getRouterParam(event, "organization");
  if (!organization) {
    throw createError({ statusCode: 400, statusMessage: "Organization is required" });
  }

  return await proxyBackend(event, `${apiBase}/v1/organizations/${organization}`, {
    headers: {
      Accept: "application/json",
      "X-Requested-With": "XMLHttpRequest",
    },
  });
});
