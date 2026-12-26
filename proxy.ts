import { NextResponse, type NextRequest } from "next/server";
import { isPublicPath, localePath, LOCALE_HEADER, stripLocale } from "@/lib/locale-path";

// Next 16 proxy (formerly middleware). Two jobs:
// 1. A cheap edge gate for the manager backend: it only checks that a session
//    cookie is PRESENT and redirects/401s when it isn't. Real validation happens
//    server-side in lib/auth.ts.
// 2. Language addresses for the public site: /am/… renders the Amharic version of
//    the same page. Visitors who prefer Amharic are sent there; crawlers send no
//    preference, so they get English at / and Amharic at /am.
export const config = {
  matcher: [
    "/admin/:path*",
    "/api/admin/:path*",
    "/",
    "/am/:path*",
    "/packages/:path*",
    "/projects/:path*",
    "/partners/:path*",
    "/team/:path*",
    "/blog/:path*",
    "/careers/:path*",
    "/start-a-project/:path*",
    "/privacy/:path*",
    "/services/:path*",
  ],
};

const SESSION_COOKIE = "sc_session";
const LOCALE_COOKIE = "sc_locale";

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/admin") || pathname.startsWith("/api/admin")) return adminGate(req);

  const headers = new Headers(req.headers);
  const path = stripLocale(pathname);
  if (path !== pathname) {
    if (!isPublicPath(path)) return NextResponse.next();
    headers.set(LOCALE_HEADER, "am");
    const url = req.nextUrl.clone();
    url.pathname = path;
    return NextResponse.rewrite(url, { request: { headers } });
  }

  if ((req.method === "GET" || req.method === "HEAD") && prefersAmharic(req)) {
    const url = req.nextUrl.clone();
    url.pathname = localePath(pathname, "am");
    return NextResponse.redirect(url);
  }
  headers.set(LOCALE_HEADER, "en");
  return NextResponse.next({ request: { headers } });
}

/** The saved choice wins; otherwise the browser's first English/Amharic language. */
function prefersAmharic(req: NextRequest): boolean {
  const saved = req.cookies.get(LOCALE_COOKIE)?.value;
  if (saved) return saved === "am";
  const first = (req.headers.get("accept-language") ?? "")
    .split(",")
    .map((part) => part.trim().split(";")[0].toLowerCase())
    .find((lang) => /^(am|en)(-|$)/.test(lang));
  return !!first && first.startsWith("am");
}

function adminGate(req: NextRequest) {
  const hasSession = !!req.cookies.get(SESSION_COOKIE)?.value;
  if (hasSession) return NextResponse.next();

  // API routes get a clean 401; pages bounce to /login with a return path.
  if (req.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const url = req.nextUrl.clone();
  url.pathname = "/login";
  url.search = `?next=${encodeURIComponent(req.nextUrl.pathname + req.nextUrl.search)}`;
  return NextResponse.redirect(url);
}
