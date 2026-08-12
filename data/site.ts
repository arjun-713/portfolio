export const site = {
  name: "Mallikarjun G D",
  handle: "arjun713",
  description:
    "AI engineering portfolio of Mallikarjun G D, a Google Summer of Code 2026 contributor with Jenkins building retrieval systems, evaluation pipelines, and developer tools.",
  email: "mallik713arjun@gmail.com",
  github: "https://github.com/arjun-713",
  linkedin: "https://www.linkedin.com/in/mallikarjun-g-d-97ab8020a/",
  jenkinsAuthor: "https://www.jenkins.io/blog/authors/arjun-713/",
  location: "Bengaluru, India",
} as const;

export function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3000";
}
