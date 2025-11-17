import { forwardRef, useId, useState } from "react";
import { Gallery } from "./gallery";
import { CarConfigurator } from "./car-configurator";
import { CarDetails } from "./car-details";
import type { Car, CarConfig } from "../types";
import { loadConfig, saveConfig } from "../utils";
import heroImage from "../assets/hero.png";
import sample1Image from "../assets/modal/sample-1.png";
import sample2Image from "../assets/modal/sample-2.png";
import sample3Image from "../assets/modal/sample-3.png";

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
        className="modal-dialog"
        style={{ "--bs-modal-width": "70rem" } as React.CSSProperties}
      >
        <div className="modal-content rounded-0">
          <div className="modal-header">
            <h1 className="modal-title fs-5 fw-bold" id={id}>
              Voltura {car.model} — Szczegóły modelu
            </h1>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Zamknij"
            ></button>
          </div>
          <div
            className="modal-body d-grid px-4"
            style={{ gridTemplateColumns: "41.25rem 1fr", gap: "2.25rem" }}
          >
            <Gallery
              images={[heroImage, sample1Image, sample2Image, sample3Image]}
            />
            <div>
              <CarConfigurator
                car={car}
                config={config}
                onConfigChange={setConfig}
              />
              <CarDetails car={car} />
            </div>
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="btn border"
              data-bs-dismiss="modal"
            >
              Anuluj
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => saveConfig(car, config)}
            >
              Znajdź dealera
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});
