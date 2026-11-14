import { defineEventHandler } from "h3";

export default defineEventHandler(async (event) => {
  const { backendBase } = useRuntimeConfig();
  await proxyBackend(event, `${backendBase}/sanctum/csrf-cookie`);
});
