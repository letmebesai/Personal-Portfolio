import Article from "./article.mdx";
import { site, name } from "../data";
export const metadata = {
  title: "What a single accuracy score misses",
  description: "Looking at federated model performance by crop.",
  alternates: { canonical: site + "/notes/" },
};
export default function Notes() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: metadata.title,
            author: { "@type": "Person", name },
          }),
        }}
      />
      <Article />
    </>
  );
}
