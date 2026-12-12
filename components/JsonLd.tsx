/**
 * Renders one schema.org JSON-LD block. Server component: the JSON ends up
 * in the static HTML. "<" is escaped so text can never close the script tag.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
