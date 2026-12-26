import { base, name, github, linkedin, skills } from "./data";
import { Catalog, Contact, Stats } from "../components/client";
import { Button } from "../components/button";
import {
  ArrowDownRight,
  Download,
  ArrowUpRight,
  Mail,
  BookOpen,
  CodeXml,
  Network,
  ChartSpline,
  BrainCircuit,
  Server,
  Database,
  Cloud,
  GitBranch,
} from "lucide-react";
import Image from "next/image";
import Link from "../components/link";
export const metadata = { alternates: { canonical: "./" } };
export default function Home() {
  return (
    <>
      <section
        className="hero"
        style={{ backgroundImage: "url(" + base + "/field.webp)" }}
      >
        <div className="wrap intro">
          <small>Data &amp; AI Engineer</small>
          <h1>
            Sai Srinivas
            <br />
            <em>Chintapenta</em>
          </h1>
          <p>
            I build data pipelines and AI systems that turn raw information into
            answers people can verify.
          </p>
          <div className="flex flex-wrap gap-3 my-7">
            <Button asChild>
              <a href="#projects">
                View projects <ArrowDownRight />
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href={base + "/resume.pdf"} download>
                Resume <Download />
              </a>
            </Button>
          </div>
          <div className="flex gap-6 flex-wrap text-sm font-bold">
            <a href={github}>
              GitHub <ArrowUpRight />
            </a>
            <a href={linkedin}>
              LinkedIn <ArrowUpRight />
            </a>
            <a href="#contact">
              <Mail /> Contact
            </a>
          </div>
        </div>
      </section>
      <Catalog />
      <section className="wrap split" id="about">
        <Image src={base + "/sai.webp"} width={560} height={622} alt={name} />
        <div>
          <small>About me</small>
          <h2>From signals to systems</h2>
          <p>
            My electronics background got me interested in what we can learn
            from noisy signals. Today I work with match coordinates, financial
            records and leaf images. I want to build data infrastructure that
            makes machine learning easier to test and explain.
          </p>
          <h3>B.Tech in Electronics and Communication Engineering</h3>
          <p>
            SASTRA Deemed University, Thanjavur, Tamil Nadu &middot; 2022–2026
          </p>
          <Stats />
        </div>
      </section>
      <section id="experience" className="wrap">
        <small>Experience</small>
        <h2>Professional experience</h2>
        <details open>
          <summary>
            Jun 2026 – Present &nbsp; / &nbsp; Strategic Data Analyst &middot;
            Strategic Research Insights (SRI)
          </summary>
          <p>
            I built and maintain a survey data pipeline for more than 10 case
            studies. I use Python, pandas and NumPy to clean missing values,
            investigate outliers and standardize category codes before
            reporting.
          </p>
          <p>
            I check survey branching logic and data integrity, then write and
            run WinCross jobs to produce cross-tabulations and dashboards.
          </p>
        </details>
        <details>
          <summary>
            Jun–Jul 2025 &nbsp; / &nbsp; Digital, Data &amp; AIML Engineering
            Intern &middot; Enova Facilities Management (Veolia, MAF Group)
          </summary>
          <p>
            I built a work order classifier using TF-IDF and Random Forest,
            reducing manual triage and improving prediction efficiency by 20%. I
            deployed it in Streamlit for real-time predictions.
          </p>
        </details>
      </section>
      <section id="skills" className="wrap">
        <small>Skills</small>
        <h2>Technical toolkit</h2>
        <div className="tiles">
          {Object.entries(skills).map(([key, value], i) => {
            const Icon = [
              CodeXml,
              Network,
              ChartSpline,
              BrainCircuit,
              Server,
              Database,
              Cloud,
              GitBranch,
            ][i];
            return (
              <article key={key}>
                <Icon />
                <h3>{key}</h3>
                <p>{value}</p>
              </article>
            );
          })}
        </div>
      </section>
      <section className="wrap" id="credentials">
        <small>Learning</small>
        <h2>Courses and certifications</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <article>
            <small>DeepLearning.AI</small>
            <h3>Data Engineering Certificate</h3>
            <p>2026</p>
          </article>
          <article>
            <small>Udemy</small>
            <h3>Data science and Python</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>Complete Data Science Bootcamp</li>
              <li>Python 100 Days of Code Bootcamp</li>
              <li>Machine Learning A-Z</li>
            </ul>
          </article>
          <article>
            <small>SASTRA University</small>
            <h3>Industrial Internet of Things (IIoT) Workshop</h3>
          </article>
        </div>
        <h3>Achievements</h3>
        <p>
          200+ LeetCode problems solved &middot; 500+ GitHub commits &middot;
          4th place at the 2025 Daksh STEM Hackathon (IoT and embedded systems)
        </p>
      </section>
      <section className="wrap" id="research">
        <small>Research &amp; writing</small>
        <h2>Publications and notes</h2>
        <article>
          <small>IEEE Xplore / 2026</small>
          <h3>
            Intelligent Agri-App Information Dissemination System for Smart
            Farming
          </h3>
          <p>
            Ghousiya Begum K., Arundhathi Palanivelu, Chintapenta Sai Srinivas
            and Ramanan R.
          </p>
          <p>
            Our work explores how AI, IoT and data analytics can help deliver
            agricultural information to farmers.
          </p>
          <a href="https://doi.org/10.1109/ICICI68773.2026.11580868">
            DOI 10.1109/ICICI68773.2026.11580868 <ArrowUpRight />
          </a>
        </article>
        <h3>Federated learning research at SASTRA</h3>
        <p>
          For my 2026 final-year project, I coordinated training across three
          laptops using Flower and FedProx and benchmarked four CNNs for our
          hybrid classifier.
        </p>
        <Link href="/work/crop/">Read case study &rarr;</Link>
        <h3>
          <Link href="/notes/">
            <BookOpen /> What a single accuracy score misses &rarr;
          </Link>
        </h3>
        <a href="https://substack.com/@letmebesai">
          Substack <ArrowUpRight />
        </a>
      </section>
      <Contact />
      <figure
        className="bg-cover bg-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #090d0ff5, #090d0f88), url(" +
            base +
            "/field.webp)",
        }}
      >
        <div className="wrap py-20 md:py-28">
          <blockquote className="max-w-3xl text-3xl font-bold leading-tight text-balance md:text-5xl">
            &ldquo;Let success fill your heart without going to your head. Let
            failure sharpen your mind without weighing on your heart.&rdquo;
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-4 text-lg font-bold">
            <Image
              src={base + "/sai.webp"}
              width={72}
              height={72}
              className="size-18 rounded-full object-cover ring-2 ring-[#71efcb]"
              alt=""
            />
            {name}
          </figcaption>
        </div>
      </figure>
    </>
  );
}
