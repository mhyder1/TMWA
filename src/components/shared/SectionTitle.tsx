import type { ComponentChildren } from "preact";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  /** Arbitrary extra content rendered inside the title block (e.g. an <h3>). */
  children?: ComponentChildren;
}

/**
 * Reusable "section-title" heading block used at the top of most sections.
 * Renders `<h2>{title}</h2>` plus an optional `<p>` subtitle and/or extra
 * children, matching the template's `.container.section-title` markup.
 */
const SectionTitle = ({ title, subtitle, children }: SectionTitleProps) => {
  return (
    <div class="container section-title" data-aos="fade-up">
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
      {children}
    </div>
  );
};

export default SectionTitle;