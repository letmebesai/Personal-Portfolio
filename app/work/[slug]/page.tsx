import { projects, github, site } from "../../data";
import Link from "../../../components/link";
import { notFound } from "next/navigation";
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function find({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await find(props);
  return {
    title: p.title,
    description: p.problem,
    alternates: { canonical: site + "/work/" + p.slug + "/" },
  };
}
export default async function Study(props: Props) {
  const p = await find(props);
  return (
    <div className="wrap reading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: p.title,
            description: p.problem,
          }),
        }}
      />
      <Link href="/#projects">&larr; All projects</Link>
      <h1>{p.title}</h1>
      <small>{p.tags}</small>
      <h2>Challenge</h2>
      <p>{p.problem}</p>
      <h2>Architecture</h2>
      {p.pipeline.map((step, i) => (
        <details key={step} open={i === 0}>
          <summary>
            {i + 1} / {["Input", "Processing", "Output", "Delivery"][i]}
          </summary>
          {step}
        </details>
      ))}
      <h2>Results</h2>
      <p>{p.result}</p>
      <h2>Next step</h2>
      <p>{p.next}</p>
      {p.repo && <a href={github + "/" + p.repo}>Explore repository &rarr;</a>}
    </div>
  );
}
