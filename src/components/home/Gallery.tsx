import SectionHeading from "@/components/SectionHeading";

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

// Placeholder photos. Replace each src with your own file, for example
// "/gallery/cleanup-1.jpg" after saving it inside the public/gallery folder.
const galleryItems: GalleryItem[] = [
  { src: "https://picsum.photos/seed/shohay1/600/450", alt: "Volunteers cleaning a lake side", caption: "Lake side cleanup" },
  { src: "https://picsum.photos/seed/shohay2/600/450", alt: "Children planting a tree", caption: "School plantation day" },
  { src: "https://picsum.photos/seed/shohay3/600/450", alt: "Volunteers packing winter clothes", caption: "Winter clothes drive" },
  { src: "https://picsum.photos/seed/shohay4/600/450", alt: "Blankets handed out at night", caption: "Blanket distribution" },
  { src: "https://picsum.photos/seed/shohay5/600/450", alt: "Free health camp", caption: "Free health camp" },
  { src: "https://picsum.photos/seed/shohay6/600/450", alt: "Food packs being prepared", caption: "Iftar food packs" },
  { src: "https://picsum.photos/seed/shohay7/600/450", alt: "Street children learning", caption: "Open-air classroom" },
  { src: "https://picsum.photos/seed/shohay8/600/450", alt: "Neighbours at a street cleanup", caption: "Street cleanup" },
];

export default function Gallery() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <SectionHeading
        eyebrow="Moments"
        title="Community work, in pictures"
        subtitle="A look at the kind of days Shohay is built for."
      />

      <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {galleryItems.map((item) => (
          <figure
            key={item.src}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-base-300"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="size-full object-cover transition duration-500 group-hover:scale-110"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-3 text-sm font-medium text-white opacity-0 transition group-hover:opacity-100">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}