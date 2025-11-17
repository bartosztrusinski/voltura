import { useState } from "react";
import { CarFilterForm } from "./car-filter-form";
import { CarList } from "./car-list";
import type { Car, CarFilters } from "../types";
import { filterCars } from "../utils";

type Props = {
  cars: Car[];
};

export function CarListing({ cars }: Props) {
  const [filters, setFilters] = useState<CarFilters>({});
  const filteredCars = filterCars(cars, filters);

  return (
    <section>
      <h2 className="mb-3 fw-bold">Gama naszych samochodów</h2>
      <div
        className="border rounded-4 bg-white mb-3"
        style={{ padding: "0.75rem 2.1875rem 1rem 1.5rem" }}
      >
        <CarFilterForm onSubmit={setFilters} />
      </div>
      <CarList cars={filteredCars} />
    </section>
  );
}
