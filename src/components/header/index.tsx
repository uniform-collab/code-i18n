import Link from "next/link";
import { useLocale } from "next-intl";
import {
  ComponentProps,
  UniformText,
} from "@uniformdev/canvas-next-rsc/component";
import { Parameters, Slots } from "./props";

const LOCALES = [
  { code: "en", name: "English" },
  { code: "de", name: "Deutsch" },
  { code: "nl", name: "Nederlands" },
];

export const HeaderComponent = ({
  component,
  context,
  showLanguageSwitcher,
}: ComponentProps<Parameters, Slots>) => {
  const locale = useLocale();

  return (
    <header className="site-header">
      <Link href={`/${locale}`} className="home-link">
        <UniformText
          component={component}
          context={context}
          parameterId="homeLabel"
          as="span"
          placeholder="Enter home link label"
        />
      </Link>
      {showLanguageSwitcher !== false ? (
        <nav className="navigation">
          {LOCALES.map(({ code, name }) => (
            <Link
              key={code}
              href={`/${code}`}
              className={locale === code ? "active" : ""}
            >
              {name}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
};
