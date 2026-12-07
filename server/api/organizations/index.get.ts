export default defineEventHandler(async (event) => {
  const { apiBase } = useRuntimeConfig();

  return await proxyBackend(event, `${apiBase}/v1/organizations/organizations`, {
    headers: {
      Accept: "application/json",
      "X-Requested-With": "XMLHttpRequest",
    },
  });
});
