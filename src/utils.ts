import type { Car, CarFilters } from "./types";

type FilterPredicate = (car: Car) => boolean;

const predicateBuilders: Partial<{
  [K in keyof CarFilters]: (
    value: NonNullable<CarFilters[K]>,
  ) => FilterPredicate;
}> = {
  body_type: (value) => (car) => car.body_type === value,
  drive_type: (value) => (car) => car.drive_type === value,
  price_min: (value) => (car) => car.base_price >= value,
  price_max: (value) => (car) => car.base_price <= value,
};

export function filterCars(cars: Car[], filters: CarFilters): Car[] {
  const filterPredicates = (
    Object.keys(predicateBuilders) as (keyof CarFilters)[]
  )
    .map((key) => createPredicate(key, filters))
    .filter((fn): fn is FilterPredicate => fn !== null);

  if (filterPredicates.length === 0) {
    return cars;
  }

  return cars.filter((car) =>
    filterPredicates.every((predicate) => predicate(car)),
  );
}

function createPredicate<K extends keyof CarFilters>(
  key: K,
  filters: CarFilters,
): FilterPredicate | null {
  const value = filters[key];
  const builder = predicateBuilders[key];
  return builder && value ? builder(value) : null;
}
