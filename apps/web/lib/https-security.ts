import securityHeaders from "./security-headers.json";

export const CANONICAL_HTTPS_ORIGIN = "https://www.obligonafrica.com";

export const SECURITY_HEADERS: Record<string, string> = securityHeaders;

const LOCAL_HOSTNAMES = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

function extractHostname(host: string): string {
  const trimmed = host.trim().toLowerCase();
  if (!trimmed) return "";
  if (trimmed.startsWith("[")) {
    const endBracket = trimmed.indexOf("]");
    return endBracket >= 0 ? trimmed.slice(0, endBracket + 1) : trimmed;
  }
  return trimmed.split(":")[0] ?? "";
}

export function isLocalHost(host: string): boolean {
  const hostname = extractHostname(host);
  return LOCAL_HOSTNAMES.has(hostname) || hostname.endsWith(".localhost");
}

/**
 * Computes an HTTPS redirect target when a non-local request arrives over plain HTTP.
 * Returns null for local development hosts or already-HTTPS requests.
 */
export function resolveHttpsRedirect(
  requestUrl: string,
  forwardedProto?: string | null,
  hostHeader?: string | null
): string | null {
  try {
    const parsed = new URL(requestUrl);
    const effectiveHost = (hostHeader?.split(",")[0]?.trim() || parsed.host).trim();
    const effectiveProto = (
      forwardedProto?.split(",")[0]?.trim() || parsed.protocol.replace(":", "")
    ).toLowerCase();

    if (!effectiveHost || isLocalHost(effectiveHost) || effectiveProto !== "http") {
      return null;
    }

    return `https://${effectiveHost}${parsed.pathname}${parsed.search}`;
  } catch {
    return null;
  }
}

/**
 * Normalizes a configured application URL into an HTTPS origin for non-local hosts.
 */
export function resolveCanonicalAppOrigin(rawUrl?: string | null): string {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return CANONICAL_HTTPS_ORIGIN;

  try {
    const parsed = new URL(trimmed);
    if (!isLocalHost(parsed.host) && parsed.protocol === "http:") {
      parsed.protocol = "https:";
    }
    return parsed.origin;
  } catch {
    return CANONICAL_HTTPS_ORIGIN;
  }
}
