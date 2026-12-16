// Writes structured data into the page as a script search engines read and the browser ignores.
// "<" is escaped so no text in the data can close the script tag early.
export default function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
