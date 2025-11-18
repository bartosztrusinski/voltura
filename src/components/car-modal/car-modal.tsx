import { forwardRef, useId, useState } from "react";
import { CarGallery } from "./car-gallery";
import { CarConfigurator } from "./car-configurator";
import { CarDetails } from "./car-details";
import type { Car, CarConfig } from "../../types";
import { loadConfig, saveConfig } from "../../utils";
import heroImage from "../../assets/hero.png";
import sample1Image from "../../assets/modal/sample-1.png";
import sample2Image from "../../assets/modal/sample-2.png";
import sample3Image from "../../assets/modal/sample-3.png";

type Props = {
  car: Car;
};

export const CarModal = forwardRef<HTMLDivElement, Props>(({ car }, ref) => {
  const [config, setConfig] = useState<CarConfig>(() => loadConfig(car));
  const id = useId();

  return (
    <div
      ref={ref}
      className="modal fade"
      tabIndex={-1}
      aria-labelledby={id}
      aria-hidden="true"
    >
      <div
        className="modal-dialog modal-dialog-centered"
        style={{ "--bs-modal-width": "70rem" } as React.CSSProperties}
      >
        <article
          className="modal-content bg-white rounded-0"
          style={{ minHeight: "48.75rem" }}
        >
          <div
            className="modal-header"
            style={{ padding: "1.3125rem 2rem 1.3125rem 1.5rem" }}
          >
            <h4
              id={id}
              className="modal-title fw-bold"
              style={{ fontSize: "1.125rem" }}
            >
              Voltura {car.model} — Szczegóły modelu
            </h4>
            <button
              type="button"
              className="btn-close text-secondary"
              style={{ fontSize: "0.625rem" }}
              data-bs-dismiss="modal"
              aria-label="Zamknij"
            ></button>
          </div>
          <div
            className="modal-body d-grid px-4"
            style={{ gridTemplateColumns: "41.25rem 1fr", gap: "2.25rem" }}
          >
            <CarGallery
              carModel={car.model}
              images={[heroImage, sample1Image, sample2Image, sample3Image]}
            />
            <div className="d-flex flex-column" style={{ gap: "0.75rem" }}>
              <CarConfigurator
                car={car}
                config={config}
                onConfigChange={setConfig}
              />
              <CarDetails car={car} />
            </div>
          </div>
          <div
            className="modal-footer"
            style={{ gap: "0.6875rem", padding: "1.75rem 1.25rem 2.375rem" }}
          >
            <button
              type="button"
              className="btn border fw-normal m-0"
              style={{ paddingInline: "1.75rem" }}
              data-bs-dismiss="modal"
            >
              Anuluj
            </button>
            <button
              type="button"
              className="btn btn-primary m-0"
              onClick={() => saveConfig(car, config)}
            >
              Znajdź dealera
            </button>
          </div>
        </article>
      </div>
    </div>
  );
});
