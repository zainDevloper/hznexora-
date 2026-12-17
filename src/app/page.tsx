import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Technologies } from "@/components/sections/Technologies";
import { Projects } from "@/components/sections/Projects";
import { Journey } from "@/components/sections/Journey";
import { Contact } from "@/components/sections/Contact";
import { profile, team } from "@/content/site";
import { getSiteUrl } from "@/lib/site-url";

/**
 * The seven sections, in order. Each section's text lives in src/content/site.ts
 * and each section's 3D scene lives in src/three/scenes/.
 */
export default function Home() {
  const site = getSiteUrl();
  // Structured data for search engines — verified facts only.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: profile.name,
    description: profile.tagline,
    address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
    member: team.map((m) => ({
      "@type": "Person",
      name: m.name,
      email: `mailto:${m.email}`,
      ...(m.role ? { jobTitle: m.role } : {}),
      ...(m.links.length ? { sameAs: m.links.map((l) => l.href) } : {}),
    })),
    ...(site ? { url: site.toString() } : {}),
  };

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <About />
      <Services />
      <Technologies />
      <Projects />
      <Journey />
      <Contact />
    </main>
  );
}
