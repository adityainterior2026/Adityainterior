import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageIntro, InquiryForm } from "@/components/site";
import { images } from "@/lib/furniture-data";
import { getStaticSeo } from "@/lib/seo";
export const Route = createFileRoute("/wholesale")({
  head: () => getStaticSeo("enquiry"),
  component: Wholesale,
});
function Wholesale() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Complete home interiors"
        title="Let's plan your project."
        description="Discuss 2 BHK, 3 BHK and turnkey interior solutions in Pune, including measurements, 3D design, materials, manufacturing and execution."
        image={images.office}
      />
      <section className="section-wrap page-section form-layout">
        <div>
          <span className="eyebrow">Project enquiry</span>
          <h2 className="serif">
            From first idea
            <br />
            to finished home.
          </h2>
          <p>
            We provide measurement, 3D design, manufacturing and installation for complete home
            interior projects.
          </p>
        </div>
        <InquiryForm
          title="Tell us about your project"
          fields={[
            { name: "name", label: "Name", required: true },
            { name: "phone", label: "Phone", type: "tel", required: true },
            { name: "email", label: "Email", type: "email" },
            {
              name: "interest",
              label: "Service",
              options: [
                "Modular kitchen",
                "Customized furniture",
                "False ceiling",
                "Wall painting",
                "Wall panelling",
                "Complete home interior",
              ],
            },
            { name: "requirements", label: "Project details", type: "textarea", required: true },
          ]}
        />
      </section>
    </PageShell>
  );
}
