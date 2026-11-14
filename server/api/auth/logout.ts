import { defineEventHandler, parseCookies } from "h3";

export default defineEventHandler(async (event) => {
  const { apiBase } = useRuntimeConfig();
  const xsrfCookie = parseCookies(event)["XSRF-TOKEN"];

  await proxyBackend(event, `${apiBase}/auth/logout`, {
    headers: {
      accept: "application/json",
      ...(xsrfCookie
        ? { "x-xsrf-token": decodeURIComponent(xsrfCookie) }
        : {}),
    },
  });
});
