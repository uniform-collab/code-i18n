import React from "react";
import { setRequestLocale } from "next-intl/server";

import Composition from "@/components/composition";

type Props = {
  params: Promise<{ locale: string; path: Array<string> }>;
  searchParams: Promise<{ [key: string]: string | undefined }>;
};

// Rendered per request (not force-static) so Canvas preview gets draft/editor state.
export default async function Page({ params, searchParams }: Props) {
  const { locale, path } = await params;
  setRequestLocale(locale);
  return (
    <Composition
      locale={locale}
      path={path.join("/")}
      searchParams={searchParams}
    />
  );
}
