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
