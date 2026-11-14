import {
  getRequestHeader,
  getRequestHost,
  getRequestProtocol,
  proxyRequest,
  type H3Event,
  type ProxyOptions,
} from "h3";

function getFrontendOrigin(event: H3Event): string {
  try {
    const host = getRequestHost(event, { xForwardedHost: true });
    const protocol = getRequestProtocol(event, { xForwardedProto: true });
    return `${protocol}://${host}`;
  } catch {
    return "";
  }
}

function getCookieDomainRewrite(
  event: H3Event,
  backendUrl: string,
): Record<string, string> {
  const rewrite: Record<string, string> = {};

  try {
    const backendHost = new URL(backendUrl).hostname;
    const frontendHost = getRequestHost(event, { xForwardedHost: true }) ?? "";
    const frontendDomain = frontendHost.split(":")[0];

    if (backendHost && frontendDomain && backendHost !== frontendDomain) {
      rewrite[backendHost] = frontendDomain;
      rewrite[`.${backendHost}`] = frontendDomain;
    }
  } catch {
    // ignore invalid backendUrl
  }

  return rewrite;
}

export function proxyBackend(
  event: H3Event,
  backendUrl: string,
  opts: ProxyOptions = {},
) {
  const headers: Record<string, string> = {
    ...((opts.headers as Record<string, string>) ?? {}),
  };

  const frontendOrigin = getFrontendOrigin(event);
  if (frontendOrigin) {
    if (!getRequestHeader(event, "origin")) {
      headers.origin = frontendOrigin;
    }
    if (!getRequestHeader(event, "referer")) {
      headers.referer = `${frontendOrigin}/`;
    }
  }

  return proxyRequest(event, backendUrl, {
    ...opts,
    headers,
    xfwd: opts.xfwd ?? true,
    cookieDomainRewrite: {
      ...getCookieDomainRewrite(event, backendUrl),
      ...(opts.cookieDomainRewrite ?? {}),
    },
  });
}
