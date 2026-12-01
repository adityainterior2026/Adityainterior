import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell, WhatsAppButton, SectionHeading } from "@/components/site";
import { ProductGrid } from "@/components/products";
import { products, images } from "@/lib/furniture-data";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { createSeo } from "@/lib/seo";
export const Route = createFileRoute("/products/$productId")({
  loader: ({ params }) => {
    const product = products.find((item) => item.id === params.productId);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData, params }) =>
    createSeo({
      title: `${loaderData?.name ?? "Furniture"} | Aditya Furniture and Interior`,
      description: loaderData?.description ?? "Custom furniture enquiry.",
      path: `/products/${params.productId}`,
      image: loaderData?.image,
      type: "product",
      keywords: [
        `${loaderData?.name ?? "custom furniture"} Pune`,
        `${loaderData?.category ?? "furniture"} manufacturer Pune`,
        "made to order furniture Pune",
      ],
    }),
  component: Detail,
});
function Detail() {
  const p = Route.useLoaderData();
  const [finish, setFinish] = useState("");
  const [photo, setPhoto] = useState(0);
  const [zoom, setZoom] = useState(false);
  const photos = [p.image, images.craft];
  const selected = p.finishes.includes(finish) ? finish : p.finishes[0];
  return (
    <PageShell>
      <section className="section-wrap product-detail">
        <div>
          <button
            className="detail-photo"
            onClick={() => setZoom(true)}
            aria-label="Zoom product image"
          >
            <img
              src={photos[photo]}
              alt={photo === 0 ? p.name : "Craft and material inspiration"}
            />
            <span>View closer ↗</span>
          </button>
          <div className="thumbnails">
            {photos.map((src, i) => (
              <button
                key={src}
                aria-label={`View ${i === 0 ? "product" : "craft inspiration"}`}
                aria-pressed={photo === i}
                onClick={() => setPhoto(i)}
              >
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        </div>
        <div className="detail-copy">
          <Link to="/collections" className="eyebrow">
            Collections / {p.category}
          </Link>
          <h1 className="serif">{p.name}</h1>
          <p>{p.description}</p>
          <span className="eyebrow">Choose a finish · {selected}</span>
          <div className="filter-tabs">
            {p.finishes.map((f) => (
              <button key={f} aria-pressed={selected === f} onClick={() => setFinish(f)}>
                {f}
              </button>
            ))}
          </div>
          <dl>
            <dt>Materials</dt>
            <dd>{p.material}</dd>
            <dt>Dimensions</dt>
            <dd>{p.dimensions}</dd>
            <dt>Availability</dt>
            <dd>Enquire for specifications, lead time and quotation.</dd>
          </dl>
          <WhatsAppButton
            message={`Hello, I would like a quote for ${p.name}. Selected finish: ${selected}. Please share dimensions and availability.`}
          />
          <p className="demo-note">
            Illustrative product. Final materials, dimensions and finishes are confirmed during
            consultation.
          </p>
        </div>
      </section>
      <section className="section-wrap page-section">
        <SectionHeading eyebrow="Together, beautifully" title="You may also like." />
        <ProductGrid items={products.filter((x) => x.id !== p.id).slice(0, 3)} />
      </section>
      <Dialog open={zoom} onOpenChange={setZoom}>
        <DialogContent className="zoom-dialog">
          <DialogTitle>{p.name}</DialogTitle>
          <img src={photos[photo]} alt={p.name} />
        </DialogContent>
      </Dialog>
    </PageShell>
  );
}
