import type { Metadata } from "next";
import Link from "next/link";

import { SiteHeader } from "@/components/site-header";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Jenkins and AI Engineering Blogs",
  description: "Jenkins community updates by Mallikarjun G D on AI evaluation, retrieval, and the GSoC 2026 resources chatbot project.",
  alternates: { canonical: "/blogs" },
};

const posts = [
  {
    date: "July 10, 2026",
    title: "GSoC 2026 Midterm Update: Improving Evaluation and Retrieval for the Jenkins AI Chatbot",
    summary: "A midterm look at the LLM-as-a-Judge CI pipeline, measurable retrieval quality, and the next GraphRAG and build-failure diagnosis work.",
    href: "https://www.jenkins.io/blog/2026/07/10/arjun-713-midterm-blog/",
  },
  {
    date: "May 26, 2026",
    title: "GSoC 2026 Community Bonding Wrap-Up: Continuation of AI-Powered Chatbot for Jenkins Resources",
    summary: "How the project was scoped around evaluation, GraphRAG, safer build-log diagnosis, and a contributor-ready development workflow.",
    href: "https://www.jenkins.io/blog/2026/05/26/mallikarjun-gd-gsoc-community-bonding-blog-post/",
  },
];

export default function BlogsPage() {
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: site.name,
      url: site.jenkinsAuthor,
      sameAs: [site.github, site.linkedin],
    },
    hasPart: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.summary,
      datePublished: post.date === "July 10, 2026" ? "2026-07-10" : "2026-05-26",
      url: post.href,
      mainEntityOfPage: post.href,
      author: { "@type": "Person", name: site.name, url: site.jenkinsAuthor },
      publisher: { "@type": "Organization", name: "Jenkins" },
    })),
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />
      <SiteHeader />
      <section className="blogs-heading" aria-labelledby="blogs-title">
        <h1 id="blogs-title">Blogs</h1>
      </section>
      <section className="blog-list" aria-label="Jenkins Blog posts">
        {posts.map((post) => (
          <article className="blog-entry" key={post.href}>
            <p>{post.date}</p>
            <div>
              <h2>{post.title}</h2>
              <p>{post.summary}</p>
            </div>
            <a href={post.href} target="_blank" rel="noreferrer">Read on Jenkins ↗</a>
          </article>
        ))}
      </section>
      <p className="blog-return"><Link href="/">← Back to portfolio</Link></p>
    </main>
  );
}
