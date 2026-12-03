import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

// /.well-known is named on its own, not left to the dot rule: Apple and Google fetch the phone app's
// link files there (one of them has no extension), and a locale prefix or a redirect breaks them.
export const config = {
  matcher: "/((?!api|_next|_vercel|\\.well-known|.*opengraph-image|.*\\..*).*)",
};
