import type { Car } from "../../types";

type Props = {
  car: Car;
};

export function CarDetails({ car }: Props) {
  const detailRows = [
    {
      label: "0-100 km/h",
      value: car.acceleration_0_100.toLocaleString("en", {
        style: "unit",
        unit: "second",
        unitDisplay: "narrow",
      }),
    },
    {
      label: "Maksymalna prędkość",
      value: car.v_max.toLocaleString("pl-PL", {
        style: "unit",
        unit: "kilometer-per-hour",
        unitDisplay: "narrow",
      }),
    },
    {
      label: "Ładowanie",
      value: `${car.charging} kW DC`,
    },
    {
      label: "Pojemność bagażnika",
      value: car.trunk_space
        .toLocaleString("pl-PL", {
          style: "unit",
          unit: "liter",
          unitDisplay: "short",
        })
        .toUpperCase(),
    },
    {
      label: "Gwarancja",
      value: car.warranty_years.toLocaleString("pl-PL", {
        style: "unit",
        unit: "year",
        unitDisplay: "long",
      }),
    },
  ];

  return (
    <div
      className="border rounded-3 flex-grow-1"
      style={{ padding: "0.75rem 1rem" }}
    >
      <h5 className="fs-6 fw-bold mb-2">Kluczowe cechy</h5>
      <hr className="my-2 text-secondary" />
      <div
        className="d-grid"
        style={{
          fontSize: "0.875rem",
          gap: "0.5625rem",
          marginTop: "0.8125rem",
        }}
      >
        {detailRows.map(({ label, value }) => (
          <div
            key={label}
            className="d-flex justify-content-between align-items-center gap-2"
          >
            <span className="text-secondary">{label}</span>
            <span>{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
