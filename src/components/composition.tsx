import { retrieveRoute, UniformComposition } from "@uniformdev/canvas-next-rsc";
import { notFound } from "next/navigation";
import { resolveComponent } from "../lib/uniform/componentResolver";

type SearchParams = { [key: string]: string | undefined };

export default async function Composition({
  locale,
  path = "/",
  searchParams,
}: {
  locale: string;
  path: string;
  searchParams: Promise<SearchParams>;
}) {
  const routePath = path !== "/" ? `${locale}/${path}` : locale;
  // The SDK reads `searchParams` to detect Canvas preview / contextual editing
  // (`is_incontext_editing_mode`) and then fetches draft or editor state
  // instead of published content. Without it the preview only ever shows
  // published content, so unsaved Canvas edits never appear.
  const pageParams = {
    params: Promise.resolve({ path: routePath }),
    searchParams,
  };
  const route = await retrieveRoute(pageParams);

  if (
    route.type === "notFound" ||
    (route.type === "composition" &&
      route.compositionApiResponse.errors?.some((e) => e.type === "data"))
  ) {
    // eslint-disable-next-line no-console
    console.log("Returning 404 because data errors: ", { path, route });
    return notFound();
  }

  return (
    <UniformComposition
      mode="server"
      resolveComponent={resolveComponent}
      route={route}
      {...pageParams}
    />
  );
}
