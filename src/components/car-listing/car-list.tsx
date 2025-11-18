import { useEffect, useRef, useState } from "react";
import { Modal } from "bootstrap";
import type { Car } from "../../types";
import { CarModal } from "../car-modal/car-modal";

type Props = {
  cars: Car[];
};

export function CarList({ cars }: Props) {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!selectedCar || !modalRef.current) return;

    const modalElement = modalRef.current;
    const modalInstance = Modal.getOrCreateInstance(modalElement);
    const handleHide = () => setSelectedCar(null);

    modalInstance.show();
    modalElement.addEventListener("hidden.bs.modal", handleHide);

    return () => {
      modalElement.removeEventListener("hidden.bs.modal", handleHide);
      modalInstance.hide();
      modalInstance.dispose();
    };
  }, [selectedCar]);

  if (cars.length === 0) {
    return (
      <p className="text-center py-3 text-secondary fs-5">
        Brak samochodów spełniających kryteria.
      </p>
    );
  }

  return (
    <>
      <ul
        className="d-grid gap-5 list-unstyled"
        style={{ gridTemplateColumns: "repeat(3, 1fr)" }}
      >
        {cars.map((car) => (
          <li key={car.model}>
            <article className="card rounded-4 bg-white">
              <img
                src={car.image.src}
                alt={`Voltura ${car.model}`}
                className="card-img-top rounded-top-4 object-fit-cover"
                style={{ height: "12.5rem" }}
              />
              <div
                className="card-body"
                style={{ padding: "0.625rem 1rem 1.125rem" }}
              >
                <h3 className="fw-bold mb-0 d-flex flex-column">
                  <span style={{ fontSize: "1.125rem" }}>
                    Voltura {car.model}
                  </span>
                  <span style={{ fontSize: "1.25rem" }}>
                    od {car.base_price.toLocaleString("pl-PL")} zł
                  </span>
                </h3>
                <div className="d-flex justify-content-between align-items-center">
                  <span
                    className="text-secondary mt-2"
                    style={{ fontSize: "0.8125rem" }}
                  >
                    {car.wheel_drive} • {car.range} km range
                  </span>
                  <button
                    className="btn btn-primary btn-sm rounded-pill"
                    onClick={() => setSelectedCar(car)}
                    style={{
                      fontSize: "0.75rem",
                      padding: "0.1875rem 1.0625rem",
                    }}
                  >
                    Sprawdź
                  </button>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
      {selectedCar && <CarModal ref={modalRef} car={selectedCar} />}
    </>
  );
}
