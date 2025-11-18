import type { ImageMetadata } from "astro";
import { useState } from "react";

type Props = {
  carModel: string;
  images: [ImageMetadata, ImageMetadata, ImageMetadata, ImageMetadata];
};

export function CarGallery({ carModel, images }: Props) {
  const [heroImage, setHeroImage] = useState(images[0]);

  return (
    <div>
      <img
        src={heroImage.src}
        alt={`Voltura ${carModel}`}
        className="img-fluid w-100 rounded-3 object-fit-cover"
        style={{ height: "23.25rem" }}
      />

      <div className="d-flex" style={{ marginTop: "1.25rem", gap: "1.875rem" }}>
        {images.map((image) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setHeroImage(image)}
            className="border-0 p-0 bg-transparent"
            style={{
              cursor: "pointer",
              display: image.src === heroImage.src ? "none" : "block",
            }}
          >
            <img
              src={image.src}
              alt={`Voltura ${carModel}`}
              className="img-fluid rounded-3 object-fit-cover"
              style={{ height: "7.5rem", width: "12.5rem" }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
