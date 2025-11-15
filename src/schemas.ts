import { z } from "astro:schema";
import { carBodyTypes, carDriveTypes } from "./constants";
import type { ImageFunction } from "astro:content";

const bodyTypeEnum = z.enum(carBodyTypes);
const driveTypeEnum = z.enum(carDriveTypes);

export const carSchema = (image: ImageFunction) =>
  z.object({
    model: z.string(),
    body_type: bodyTypeEnum,
    wheel_drive: z.enum(["FWD", "RWD", "AWD"]),
    drive_type: driveTypeEnum,
    image: image(),
    colors: z.array(z.string().regex(/^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/)),
    versions: z.array(
      z.object({
        name: z.string(),
        price_modifier: z.number().int().nonnegative(),
      }),
    ),
    extras: z.array(
      z.object({
        name: z.string(),
        price_modifier: z.number().int().nonnegative(),
      }),
    ),
    base_price: z.number().int().positive(),
    acceleration_0_100: z.number().positive(),
    v_max: z.number().positive(),
    charging: z.number().positive(),
    range: z.number().positive(),
    trunk_space: z.number().positive(),
    warranty_years: z.number().int().nonnegative(),
  });

export const carFilterSchema = z
  .object({
    body_type: bodyTypeEnum.optional(),
    drive_type: driveTypeEnum.optional(),
    price_min: z.coerce.number().int().nonnegative().optional(),
    price_max: z.coerce.number().int().nonnegative().optional(),
  })
  .refine(
    ({ price_min, price_max }) =>
      price_min === undefined || price_max === undefined
        ? true
        : price_min <= price_max,
    () => ({
      message: "Cena minimalna nie może być większa niż cena maksymalna",
    }),
  );
