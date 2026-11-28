import "@fontsource-variable/manrope/index.css";
import "lenis/dist/lenis.css";

import { useCallback, useEffect, useState } from "react";

import { MotionConfig } from "motion/react";
import { Link, useNavigate } from "react-router";

import { Footer } from "./Close.tsx";
import { GoContext, Reveal, Words, useLenis } from "./fx.tsx";
import { Nav } from "./Landing.tsx";
import { type Block, LEGAL_DOCS, type LegalDoc } from "./legalText.ts";

/**
 * One layout for the Privacy, Terms and Security pages: the same top bar and
 * footer as the landing page, a short "in plain words" card, a list of
 * sections that follows you down the page, and the text itself.
 *
 * The words live in legalText.ts.
 */

function Piece({ block }: { block: Block }) {
  if (typeof block === "string") return <p>{block}</p>;
  if ("list" in block) {
    return (
      <ul>
        {block.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return (
    <p className="lp-todo">
      <b>To be completed</b>
      {block.todo}
    </p>
  );
}

export function Legal({ doc }: { doc: LegalDoc }) {
  const navigate = useNavigate();
  const lenis = useLenis();
  const [active, setActive] = useState(doc.sections[0].id);

  // The top bar's links belong to the landing page, so from here they go back to it.
  const go = useCallback((id: string) => navigate(id === "top" ? "/" : `/#${id}`), [navigate]);

  useEffect(() => {
    document.title = `${doc.title} · SlickMemory`;
    window.scrollTo(0, 0);
  }, [doc]);

  // Mark the section being read in the list on the left.
  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id.slice(2));
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    for (const s of doc.sections) {
      const el = document.getElementById(`s-${s.id}`);
      if (el) watcher.observe(el);
    }
    return () => watcher.disconnect();
  }, [doc]);

  const jump = (id: string) => (e: { preventDefault: () => void }) => {
    e.preventDefault();
    const el = document.getElementById(`s-${id}`);
    if (!el) return;
    if (lenis.current) lenis.current.scrollTo(el, { offset: -104, duration: 1.1 });
    else el.scrollIntoView({ block: "start" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <GoContext.Provider value={go}>
        <div className="sm lp lp-legal">
          <Nav />
          <main>
            <header className="lp-legal__head">
              <span aria-hidden="true" className="lp-legal__glow" />
              <div className="lp-wrap">
                <nav aria-label="Legal pages" className="lp-legal__tabs">
                  {LEGAL_DOCS.map((d) => (
                    <Link key={d.slug} aria-current={d.slug === doc.slug ? "page" : undefined} to={`/${d.slug}`}>
                      {d.title}
                    </Link>
                  ))}
                </nav>
                <Words now as="h1" className="lp-h1 lp-legal__title" text={doc.title} />
                <Reveal delay={0.2}>
                  <p className="lp-lede">{doc.summary}</p>
                </Reveal>
                <Reveal className="lp-legal__meta" delay={0.3}>
                  <span className="lp-legal__draft">Draft</span>
                  <span>Last updated {doc.updated}. Not yet reviewed by a lawyer.</span>
                </Reveal>
              </div>
            </header>

            <div className="lp-wrap lp-legal__body">
              <aside className="lp-toc">
                <p>On this page</p>
                <nav aria-label="Sections on this page">
                  {doc.sections.map((s) => (
                    <a key={s.id} data-active={active === s.id || undefined} href={`#s-${s.id}`} onClick={jump(s.id)}>
                      {s.title}
                    </a>
                  ))}
                </nav>
              </aside>

              <article className="lp-prose">
                <Reveal className="lp-short">
                  <h2>In plain words</h2>
                  <ul>
                    {doc.short.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </Reveal>

                {doc.sections.map((s, i) => (
                  <section key={s.id} id={`s-${s.id}`}>
                    <h2>
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      {s.title}
                    </h2>
                    {s.blocks.map((block, bi) => (
                      <Piece key={bi} block={block} />
                    ))}
                  </section>
                ))}
              </article>
            </div>
          </main>
          <Footer />
        </div>
      </GoContext.Provider>
    </MotionConfig>
  );
}
