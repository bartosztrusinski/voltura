import { useId, type FormEvent } from "react";
import { carBodyTypes, carDriveTypes } from "../../constants";
import { carFilterSchema } from "../../schemas";
import type { CarFilters } from "../../types";

type Props = {
  onSubmit: (filters: CarFilters) => void;
};

export function CarFilterForm({ onSubmit }: Props) {
  const id = useId();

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
    <div
      className="border rounded-4 bg-white mb-3"
      style={{ padding: "0.75rem 2.1875rem 1rem 1.3125rem" }}
    >
      <form
        onSubmit={handleSubmit}
        className="d-flex justify-content-between align-items-center flex-wrap px-0"
      >
        <div
          className="d-grid gap-4"
          style={{ gridTemplateColumns: "repeat(4, auto)" }}
        >
          <div
            className="d-flex align-items-center text-secondary"
            style={{ gap: "0.875rem" }}
          >
            <label htmlFor={`${id}-body`} style={{ fontSize: "0.875rem" }}>
              Typ
            </label>
            <select
              id={`${id}-body`}
              name="body_type"
              className="form-select py-2 bg-white"
              style={{ width: "10rem", fontSize: "0.875rem" }}
            >
              <option value="">Wszystkie</option>
              {carBodyTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
          <div
            className="d-flex align-items-center text-secondary"
            style={{ gap: "0.875rem" }}
          >
            <label htmlFor={`${id}-drive`} style={{ fontSize: "0.875rem" }}>
              Napęd
            </label>
            <select
              id={`${id}-drive`}
              name="drive_type"
              className="form-select py-2 bg-white"
              style={{ width: "10rem", fontSize: "0.875rem" }}
            >
              <option value="">Wszystkie</option>
              {carDriveTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
          <fieldset
            className="col d-flex align-items-center text-secondary"
            style={{ gap: "0.5625rem" }}
          >
            <legend className="m-0 w-auto" style={{ fontSize: "0.875rem" }}>
              Cena
            </legend>
            <input
              name="price_min"
              type="number"
              min="0"
              step="1000"
              className="form-control py-2 pe-1 bg-white"
              style={{ maxWidth: "5.4rem", fontSize: "0.875rem" }}
            />
            <span className="m-0" style={{ fontSize: "0.875rem" }}>
              -
            </span>
            <input
              name="price_max"
              type="number"
              min="0"
              step="1000"
              className="form-control py-2 pe-1 bg-white"
              style={{ maxWidth: "5.4rem", fontSize: "0.875rem" }}
            />
          </fieldset>
        </div>
        <button type="submit" className="btn btn-success px-5">
          Filtruj
        </button>
      </form>
    </div>
  );
}
