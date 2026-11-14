export default defineEventHandler(async (event) => {
  const { apiBase } = useRuntimeConfig();
  return await proxyBackend(event, `${apiBase}/user`, {
    headers: {
      Accept: "application/json",
      "X-Requested-With": "XMLHttpRequest",
    },
  });
});
