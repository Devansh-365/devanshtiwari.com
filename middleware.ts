import { NextResponse, type NextRequest } from "next/server"

/**
 * Content negotiation for agents. A request that prefers Markdown
 * (`Accept: text/markdown` listed before `text/html`) gets the clean Markdown
 * copy of a blog post or case study at the same URL. Browsers keep getting
 * HTML. The `.md` addresses keep working on their own.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (pathname.endsWith(".md") || !prefersMarkdown(request.headers.get("accept"))) {
    const res = NextResponse.next()
    res.headers.set("Vary", "Accept")
    return res
  }

  const url = request.nextUrl.clone()
  url.pathname = `${pathname.replace(/\/$/, "")}/md`
  const res = NextResponse.rewrite(url)
  res.headers.set("Vary", "Accept")
  return res
}

function prefersMarkdown(accept: string | null) {
  if (!accept) return false
  const md = accept.indexOf("text/markdown")
  if (md === -1) return false
  const html = accept.indexOf("text/html")
  return html === -1 || md < html
}

export const config = {
  matcher: ["/blog/:slug", "/work/:slug"],
}
