import { NextRequest, NextResponse } from "next/server";
import { resolveHttpsRedirect, SECURITY_HEADERS } from "@/lib/https-security";

function applySecurityHeaders(response: NextResponse): NextResponse {
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    response.headers.set(name, value);
  }
  return response;
}

export function middleware(request: NextRequest) {
  const redirectUrl = resolveHttpsRedirect(
    request.url,
    request.headers.get("x-forwarded-proto"),
    request.headers.get("host")
  );
  if (redirectUrl) {
    return applySecurityHeaders(NextResponse.redirect(redirectUrl, 308));
  }
  return applySecurityHeaders(NextResponse.next());
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};
