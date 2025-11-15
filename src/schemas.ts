import { z } from "astro:content";

export const carSchema = z.object({
  model: z.string(),
  body_type: z.enum(["Sedan", "SUV", "Hatchback", "Coupe"]),
  wheel_drive: z.enum(["FWD", "RWD", "AWD"]),
  drive_type: z.enum(["Elektryczny", "Hybrydowy", "Spalinowy"]),
  image: z.string(),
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
