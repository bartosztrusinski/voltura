import type { ImageMetadata } from "astro";

type Props = {
  images: [ImageMetadata, ImageMetadata, ImageMetadata, ImageMetadata];
};

export function Gallery({ images }: Props) {
  return (
    <div>
      <img
        src={images[0].src}
        alt=""
        className="img-fluid w-100 rounded-3 object-fit-cover"
        style={{ height: "23.25rem" }}
      />
      <div
        className="d-grid"
        style={{
          gridAutoFlow: "column",
          gap: "1.875rem",
          marginTop: "1.25rem",
        }}
      >
        {images.slice(1).map((image) => (
          <img
            key={image.src}
            src={image.src}
            alt=""
            className="img-fluid w-100 rounded-3 object-fit-cover"
            style={{ height: "7.5rem" }}
          />
        ))}
      </div>
    </div>
  );
}
