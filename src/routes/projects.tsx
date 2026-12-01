import { createFileRoute } from "@tanstack/react-router";
import { Gallery } from "@/components/gallery";
import { PageShell, PageIntro } from "@/components/site";
import { images } from "@/lib/furniture-data";
import { getStaticSeo } from "@/lib/seo";
export const Route = createFileRoute("/projects")({
  head: () => getStaticSeo("projects"),
  component: Projects,
});
function Projects() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Service & product gallery"
        title="Total Home Interiors, Manufactured for Life."
        description="Explore modular kitchens, wardrobes, ceilings, living spaces, bedrooms and complete home interior design ideas for Pune residences."
        image={images.hero}
      />
      <section className="section-wrap page-section">
        <p className="demo-note">
          Reference imagery for inspiration. Contact us to discuss a design for your home.
        </p>
        <Gallery />
      </section>
    </PageShell>
  );
}
