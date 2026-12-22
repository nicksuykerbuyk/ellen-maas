/**
 * De specialisaties: één markdownbestand per specialisatie in src/content/specialisaties/.
 * De bestandsnaam is de URL. De tekst in het bestand zelf staat onder de foto ("Met welke klachten …").
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const specialisaties = defineCollection({
  loader: glob({ base: './src/content/specialisaties', pattern: '**/[^_]*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Titel boven de inleiding */
      headline: z.string(),
      /** Korte tekst op de kaart en in Google */
      summary: z.string().max(170),
      /** Alinea's van de inleiding */
      intro: z.array(z.string()),
      order: z.number(),
      image: image(),
      imageAlt: z.string(),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    }),
});

export const collections = { specialisaties };
