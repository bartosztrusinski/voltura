import { useState } from "react";
import { CarFilterForm } from "./car-filter-form";
import { CarList } from "./car-list";
import type { Car, CarFilters } from "../../types";
import { filterCars } from "../../utils";

type Props = {
  cars: Car[];
};

export function CarListing({ cars }: Props) {
  const [filters, setFilters] = useState<CarFilters>({});
  const filteredCars = filterCars(cars, filters);

  return (
    <section>
      <h2 className="mb-3 fw-bold" style={{ fontSize: "1.75rem" }}>
        Gama naszych samochodów
      </h2>
      <CarFilterForm onSubmit={setFilters} />
      <CarList cars={filteredCars} />
    </section>
  );
}
