import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";
import { carSchema } from "./schemas";

const cars = defineCollection({
  loader: glob({ base: "./src/data/cars", pattern: "*.json" }),
  schema: ({ image }) => carSchema(image),
});

export const collections = { cars };
