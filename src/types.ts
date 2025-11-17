import type { z } from "astro:content";
import type { carSchema } from "./schemas";

export type Car = z.infer<ReturnType<typeof carSchema>>;

export type CarBodyType = Car["body_type"];

export type CarDriveType = Car["drive_type"];

export type CarFilters = {
  body_type?: CarBodyType;
  drive_type?: CarDriveType;
  price_min?: number;
  price_max?: number;
};

export type CarConfig = {
  versionIndex: number;
  colorIndex: number;
  extraIndices: number[];
};

export type StoredCarConfig = {
  version: Car["versions"][number]["name"];
  color: Car["colors"][number];
  extras: Car["extras"][number]["name"][];
};
