import {
  ComponentProps,
  UniformText,
} from "@uniformdev/canvas-next-rsc/component";
import { Parameters, Slots } from "./props";

export const HeroComponent = ({
  component,
  context,
}: ComponentProps<Parameters, Slots>) => {
  // Single block-level root so Canvas can outline the whole component.
  return (
    <section className="hero">
      <UniformText
        component={component}
        context={context}
        parameterId="eyebrow"
        as="p"
        className="eyebrow"
        placeholder="Enter eyebrow"
      />
      <UniformText
        component={component}
        context={context}
        parameterId="title"
        as="h1"
        className="title"
        placeholder="Enter hero title"
      />
      <UniformText
        component={component}
        context={context}
        parameterId="description"
        as="p"
        className="description"
        placeholder="Enter hero description"
      />
      <UniformText
        component={component}
        context={context}
        parameterId="tagline"
        as="p"
        className="tagline"
        placeholder="Enter hero tagline"
      />
    </section>
  );
};
