import { IN_CONTEXT_EDITOR_QUERY_STRING_PARAM } from "@uniformdev/canvas";
import {
  createPreviewGETRouteHandler,
  createPreviewPOSTRouteHandler,
  createPreviewOPTIONSRouteHandler,
} from "@uniformdev/canvas-next-rsc/handler";
import { redirect, RedirectType } from "next/navigation";
import { getURLFromRedirectError } from "next/dist/client/components/redirect";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import type { NextRequest } from "next/server";

const previewGET = createPreviewGETRouteHandler({
  playgroundPath: "/playground",
});

/**
 * The SDK keeps `is_incontext_editing_mode=true` on its redirect only when the
 * request's referer is a uniform.app page. Editors embedded elsewhere lose the
 * flag, and in development the page then renders without contextual editing
 * markup. If the caller asked for contextual editing, keep the flag.
 *
 * The SDK handler validates the preview secret and then calls Next's
 * `redirect()`, which throws. We catch that redirect, add the flag, and
 * redirect again. Draft-mode cookies set by the handler are kept by Next.
 */
export const GET = async (request: NextRequest) => {
  const wantsEditing =
    request.nextUrl.searchParams.get(IN_CONTEXT_EDITOR_QUERY_STRING_PARAM) === "true";

  try {
    return await previewGET(request);
  } catch (error) {
    if (!wantsEditing || !isRedirectError(error)) throw error;

    const target = new URL(getURLFromRedirectError(error), request.url);
    if (target.searchParams.get(IN_CONTEXT_EDITOR_QUERY_STRING_PARAM) === "true") {
      throw error;
    }
    target.searchParams.set(IN_CONTEXT_EDITOR_QUERY_STRING_PARAM, "true");
    redirect(target.pathname + target.search, RedirectType.replace);
  }
};

export const POST = createPreviewPOSTRouteHandler();
export const OPTIONS = createPreviewOPTIONSRouteHandler();
