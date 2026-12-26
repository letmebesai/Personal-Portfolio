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
        <h2>Engineering timeline</h2>
        <details open>
          <summary>
            2026 &nbsp; / &nbsp; Federated learning research &middot; SASTRA
          </summary>
          <p>
            For my final-year project I coordinated training across three
            laptops using Flower and FedProx. I compared four CNNs to select a
            backbone for our hybrid classifier.
          </p>
          <Link href="/work/crop/">Read case study &rarr;</Link>
        </details>
        <details>
          <summary>
            Jun–Jul 2025 &nbsp; / &nbsp; Digital, Data &amp; AIML Engineering
            Intern &middot; Enova by Veolia
          </summary>
          <p>
            I built a work order classifier using TF-IDF and Random Forest,
            separated training from evaluation, and deployed the prediction
            workflow in Streamlit with feedback from mentors.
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
        <h3>Credentials &amp; achievements</h3>
        <p>
          4th place, Daksh STEM Hackathon 2025 (IoT and embedded systems). Udemy
          coursework includes Complete Data Science Bootcamp 2025, Python
          Bootcamp and Machine Learning A-Z.
        </p>
        <p>Competitive programming &middot; C++ and STL practice on LeetCode</p>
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
    </>
  );
}
