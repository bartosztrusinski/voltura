import type { Car, CarConfig, CarFilters, StoredCarConfig } from "./types";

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

const initialConfiguration: CarConfig = {
  versionIndex: 0,
  colorIndex: 0,
  extraIndices: [],
};

export function loadConfig(car: Car): CarConfig {
  if (typeof window === "undefined") {
    return initialConfiguration;
  }

  const rawData = localStorage.getItem(car.model);

  if (!rawData) {
    return initialConfiguration;
  }

  try {
    const storedConfig = JSON.parse(rawData) as StoredCarConfig;

    const versionIndex = storedConfig.version
      ? car.versions.findIndex(
          (version) => version.name === storedConfig.version,
        )
      : -1;
    const colorIndex = storedConfig.color
      ? car.colors.findIndex((color) => color === storedConfig.color)
      : -1;
    const extraIndices = storedConfig.extras
      ? storedConfig.extras
          .map((extraName) =>
            car.extras.findIndex((extra) => extra.name === extraName),
          )
          .filter((index) => index >= 0)
      : [];

    return {
      versionIndex: versionIndex >= 0 ? versionIndex : 0,
      colorIndex: colorIndex >= 0 ? colorIndex : 0,
      extraIndices,
    };
  } catch {
    return initialConfiguration;
  }
}

export function saveConfig(car: Car, config: CarConfig) {
  const storedConfig: StoredCarConfig = {
    version: car.versions[config.versionIndex].name,
    color: car.colors[config.colorIndex],
    extras: config.extraIndices
      .map((index) => car.extras[index].name)
      .filter(Boolean),
  };

  localStorage.setItem(car.model, JSON.stringify(storedConfig));
}
