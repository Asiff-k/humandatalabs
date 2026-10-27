import { createFileRoute } from "@tanstack/react-router";
import { images } from "@/content/images";
import { features } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/credits")({
  head: () => pageHead({ title: "Photo and footage credits | HumanData Labs", description: "View the contributors and sources for photos displayed on HumanData Labs, along with attribution for licensed stock footage used for illustration.", path: "/credits" }),
  component: Credits,
});

function Credits() {
  const used = images.filter(image => image.credit !== "none" && image.credit !== "unknown" && (features.datasetLicensing || (image.name !== "page-licensing" && image.name !== "service-licensing")));
  return (
    <main className="mx-auto max-w-3xl px-6 pb-10 pt-16 md:pt-24">
      <h1 className="text-4xl font-bold md:text-5xl">Photo credits</h1>
      <ul className="mt-10 space-y-6">
        {used.map(image => (
          <li key={image.name} className="border-b border-border pb-6">
            <h2 className="text-lg font-semibold">{image.name}</h2>
            <p className="mt-2 text-navy-700">{image.alt}</p>
            <p className="mt-2 text-sm text-muted-foreground">{image.credit} / {image.source === "Unsplash" || image.source === "Pexels" ? <a href={image.source === "Unsplash" ? "https://unsplash.com" : "https://pexels.com"} className="text-teal-dark hover:underline">{image.source}</a> : image.source}</p>
          </li>
        ))}
      </ul>
      <p className="mt-12 text-navy-700">Clips marked Stock in our sample footage are licensed stock footage used for illustration.</p>
    </main>
  );
}
