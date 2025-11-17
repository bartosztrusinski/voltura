import { useState, type FormEvent } from "react";
import type { Car } from "../types";

type Props = {
  car: Car;
};

export function CarConfigurator({ car }: Props) {
  const [selectedVersionIndex, setSelectedVersionIndex] = useState(0);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedExtrasIndices, setSelectedExtrasIndices] = useState<number[]>(
    [],
  );

  const selectedVersion = car.versions[selectedVersionIndex];
  const selectedColor = car.colors[selectedColorIndex];
  const selectedExtras = selectedExtrasIndices.map(
    (index) => car.extras[index],
  );

  const totalPrice =
    car.base_price +
    selectedVersion.price_modifier +
    selectedExtras.reduce((sum, extra) => sum + extra.price_modifier, 0);

  function toggleExtra(index: number) {
    setSelectedExtrasIndices((prevExtras) =>
      prevExtras.includes(index)
        ? prevExtras.filter((i) => i !== index)
        : [...prevExtras, index],
    );
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    console.log({
      version: selectedVersion.name,
      color: selectedColor,
      extras: selectedExtras.map((extra) => extra.name),
    });
  }

  return (
    <form
      className="border rounded-3 d-flex flex-column gap-2"
      style={{ padding: "0.625rem 1rem 0.875rem" }}
      onSubmit={handleSubmit}
    >
      <fieldset>
        <legend
          className="text-muted"
          style={{ fontSize: "0.875rem", marginBottom: "0.4375rem" }}
        >
          Wersja
        </legend>
        <div className="d-flex gap-2" role="radiogroup">
          {car.versions.map((version, index) => (
            <button
              key={version.name}
              type="button"
              className={`btn btn-sm rounded-3 flex-grow-1 py-2 ${selectedVersionIndex === index ? "btn-primary" : "btn-outline border fw-normal"}`}
              style={{ fontSize: "0.8125rem" }}
              aria-pressed={selectedVersionIndex === index}
              onClick={() => setSelectedVersionIndex(index)}
            >
              {version.name}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend
          className="text-muted"
          style={{ fontSize: "0.875rem", marginBottom: "0.4375rem" }}
        >
          Kolor
        </legend>
        <div className="d-flex flex-wrap gap-2" role="radiogroup">
          {car.colors.map((color, index) => (
            <button
              key={color}
              type="button"
              className={`border btn btn-sm rounded-3 ${selectedColorIndex === index ? "border-3" : "border-1"}`}
              style={{
                width: "1.875rem",
                height: "1.875rem",
                backgroundColor: color,
              }}
              onClick={() => setSelectedColorIndex(index)}
              aria-label={color}
              aria-pressed={selectedColorIndex === index}
            />
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend
          className="text-muted"
          style={{ fontSize: "0.875rem", marginBottom: "0.4375rem" }}
        >
          Dodatki
        </legend>
        <div className="d-flex flex-wrap gap-2">
          {car.extras.map((extra, index) => (
            <button
              key={extra.name}
              type="button"
              className={`btn btn-sm rounded-3 py-2 flex-grow-1 ${selectedExtrasIndices.includes(index) ? "btn-primary" : "btn-outline border fw-normal"}`}
              style={{ fontSize: "0.8125rem" }}
              aria-pressed={selectedExtrasIndices.includes(index)}
              onClick={() => toggleExtra(index)}
            >
              {extra.name}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="d-flex flex-column">
        <span
          className="text-muted"
          style={{ fontSize: "0.875rem", marginBottom: "0.4375rem" }}
        >
          Cena
        </span>
        <span className="fs-4 fw-bold" role="status" aria-live="polite">
          {totalPrice.toLocaleString("pl-PL", {
            style: "currency",
            currency: "PLN",
            minimumFractionDigits: 0,
          })}
        </span>
      </div>

      <button
        type="button"
        className="btn btn-success"
        style={{ marginTop: "0.9375rem", paddingBlock: "0.75rem" }}
      >
        Znajdź punkt sprzedaży
      </button>
    </form>
  );
}
