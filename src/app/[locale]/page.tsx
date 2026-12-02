import { setRequestLocale } from "next-intl/server";
import Composition from "@/components/composition";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ [key: string]: string | undefined }>;
};

// Rendered per request (not force-static) so Canvas preview gets draft/editor state.
export default async function IndexPage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Composition locale={locale} path="/" searchParams={searchParams} />;
}
