import { type FormEvent } from "react";
import { carBodyTypes, carDriveTypes } from "../constants";
import { carFilterSchema } from "../schemas";
import type { CarFilters } from "../types";

type Props = {
  onSubmit: (filters: CarFilters) => void;
};

export function CarFilterForm({ onSubmit }: Props) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const rawData = Object.fromEntries(
      formData.entries().filter(([_, value]) => value !== ""),
    );
    const validationResult = carFilterSchema.safeParse(rawData);

    if (!validationResult.success) {
      console.error("Błąd walidacji formularza:", validationResult.error);
      return;
    }

    const filters = validationResult.data;
    onSubmit(filters);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="d-flex justify-content-between align-items-center flex-wrap px-0"
    >
      <div className="row row-cols-auto gx-4 justify-content-start">
        <div className="col d-flex justify-content-center align-items-center">
          <label htmlFor="type" className="me-2">
            Typ
          </label>
          <select
            id="type"
            name="body_type"
            className="form-select py-2"
            aria-label="Typ nadwozia"
          >
            <option value="">Wszystkie</option>
            {carBodyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <div className="col d-flex justify-content-center align-items-center">
          <label htmlFor="drive" className="me-2">
            Napęd
          </label>
          <select
            id="drive"
            name="drive_type"
            className="form-select py-2"
            aria-label="Typ napędu"
          >
            <option value="">Wszystkie</option>
            {carDriveTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <div className="col d-flex justify-content-center align-items-center">
          <label htmlFor="price" className="me-2">
            Cena
          </label>
          <input
            id="price-min"
            name="price_min"
            type="number"
            min="0"
            step="1000"
            className="form-control py-2"
          />
          <span className="mx-2">-</span>
          <input
            id="price-max"
            name="price_max"
            type="number"
            min="0"
            step="1000"
            className="form-control py-2"
          />
        </div>
      </div>
      <button type="submit" className="btn btn-success px-5">
        Filtruj
      </button>
    </form>
  );
}
