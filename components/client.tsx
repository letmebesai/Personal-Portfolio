"use client";
import { useEffect, useRef, useState } from "react";
import { ThemeProvider, useTheme } from "next-themes";
import {
  Sun,
  Moon,
  Search,
  Menu,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "./link";
import { github, email, nav, filterProjects, projects } from "../app/data";
import { Button } from "./button";
export function Header() {
  return (
    <ThemeProvider attribute="class">
      <Bar />
    </ThemeProvider>
  );
}
function Bar() {
  const { resolvedTheme, setTheme } = useTheme(),
    dialog = useRef<HTMLDialogElement>(null);
  const [active, set] = useState(""),
    [query, search] = useState("");
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        dialog.current?.showModal();
      }
    }
    function update() {
      set(
        nav
          .filter(
            (n) =>
              (document.getElementById(n.toLowerCase())?.getBoundingClientRect()
                .top ?? Infinity) < 160,
          )
          .pop() || "",
      );
    }
    update();
    window.addEventListener("keydown", key);
    window.addEventListener("scroll", update);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("scroll", update);
    };
  }, []);
  const links = [
    ...nav.map((n) => [n, "/#" + n.toLowerCase()]),
    ...projects.map((p) => [p.title, "/work/" + p.slug + "/"]),
  ].filter(([n]) => n.toLowerCase().includes(query.toLowerCase()));
  return (
    <header>
      <div className="wrap flex items-center gap-2">
        <Link className="brand mr-auto" href="/">
          Sai Srinivas<em>.</em>
        </Link>
        <nav>
          {nav.map((n) => (
            <Link
              key={n}
              aria-current={n === active ? "location" : undefined}
              href={"/#" + n.toLowerCase()}
            >
              {n}
            </Link>
          ))}
        </nav>
        <button
          title="Search and navigate (Ctrl + K)"
          onClick={() => dialog.current?.showModal()}
        >
          <Menu className="lg:hidden" />
          <Search className="hidden lg:block" />
        </button>
        <button
          title="Switch color theme"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
          <Sun className="hidden dark:block" />
          <Moon className="dark:hidden" />
        </button>
      </div>
      <dialog aria-label="Navigation" ref={dialog} onClose={() => search("")}>
        <div className="flex">
          <input
            autoFocus
            aria-label="Find a page"
            placeholder="Find a page"
            value={query}
            onChange={(e) => search(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter")
                dialog.current?.querySelector("a")?.click();
            }}
          />
          <button onClick={() => dialog.current?.close()}>Close</button>
        </div>
        {links.map(([n, url]) => (
          <Link key={n} href={url} onClick={() => dialog.current?.close()}>
            {n}
          </Link>
        ))}
        {!links.length && "No matches"}
      </dialog>
    </header>
  );
}
export function Catalog() {
  const [cat, select] = useState("All"),
    [q, set] = useState(""),
    reduce = useReducedMotion();
  const results = filterProjects(cat, q);
  return (
    <section className="wrap" id="projects">
      <small>Portfolio</small>
      <h2>Selected projects</h2>
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {["All", "AI", "Data", "Research"].map((c) => (
          <button key={c} aria-pressed={c === cat} onClick={() => select(c)}>
            {c}
          </button>
        ))}
        <input
          type="search"
          placeholder="Search projects"
          aria-label="Search projects"
          value={q}
          onChange={(e) => set(e.target.value)}
        />
      </div>
      <div className="tiles projects">
        {results.map((p, i) => (
          <motion.article
            key={p.slug}
            initial={false}
            whileInView={reduce ? {} : { y: [6, 0] }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.035 }}
          >
            <small>
              {p.category} /{" "}
              {p.slug === "filinglens" ? "In development" : p.slug}
            </small>
            <h3>
              <Link href={"/work/" + p.slug + "/"}>
                {p.title} <ArrowRight />
              </Link>
            </h3>
            <p>{p.problem}</p>
            <div className="flex flex-wrap gap-2 mt-auto">
              {p.tags.split(", ").map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            {p.repo && (
              <a className="mt-5" href={github + "/" + p.repo}>
                GitHub <ArrowUpRight />
              </a>
            )}
          </motion.article>
        ))}
      </div>
      {!results.length && (
        <p role="status">
          No matching projects.{" "}
          <button
            onClick={() => {
              set("");
              select("All");
            }}
          >
            Clear filters
          </button>
        </p>
      )}
    </section>
  );
}
export function Stats() {
  const [stats, set] = useState<string>();
  useEffect(() => {
    async function load() {
      try {
        const old = JSON.parse(localStorage.getItem("stats") || "null");
        if (old?.until > Date.now()) return set(old.text);
        const r = await fetch("https://api.github.com/users/letmebesai", {
          signal: AbortSignal.timeout(5000),
        });
        if (!r.ok) throw Error();
        const data = await r.json();
        if (!Number.isInteger(data.public_repos)) throw Error();
        const text =
          data.public_repos +
          " public repositories · " +
          data.followers +
          " followers";
        set(text);
        localStorage.setItem(
          "stats",
          JSON.stringify({ text, until: Date.now() + 3600000 }),
        );
      } catch {
        set("View coding profile");
      }
    }
    load();
  }, []);
  return (
    <a href={github}>
      GitHub{" "}
      <span className={stats ? "" : "animate-pulse"}>
        {stats || "Loading activity"}
      </span>{" "}
      <ArrowUpRight />
    </a>
  );
}
export function Contact() {
  const [ready, set] = useState(false);
  return (
    <section id="contact" className="wrap">
      <small>Contact</small>
      <h2>Get in touch</h2>
      <a href={"mailto:" + email}>{email}</a>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          location.href =
            "mailto:" +
            email +
            "?subject=Portfolio%20enquiry&body=" +
            encodeURIComponent(data.get("message") + "\\n" + data.get("email"));
          set(true);
        }}
      >
        <label>
          Your email
          <input name="email" type="email" required maxLength={200} />
        </label>
        <label>
          Message
          <textarea name="message" required maxLength={1000} />
        </label>
        <Button>
          Open email draft <ArrowUpRight />
        </Button>
        {ready && (
          <p role="status">
            Send the draft in your mail app or email me directly above.
          </p>
        )}
      </form>
    </section>
  );
}
