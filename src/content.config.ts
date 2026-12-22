// Blog posts live in src/content/blog/<lang>/<slug>.md. A post and its translation share the same slug.
// Speakers live in src/content/speakers/<slug>.json (one file each). Sponsors, partners, team and agenda are ordered lists in src/content/*.json.
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const hue = z.enum(['red', 'cyan', 'green', 'blue']);
const localized = z.object({ fr: z.string(), en: z.string() });

const blog = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    description: z.string(),
    date: z.coerce.date(),
    // Optional social preview image (path under public/, 1200x630) and its description; defaults to the cover photo, then to the site cover.
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    // Optional cover photo shown on the blog list and above the post (path under public/, a webp with a -600 variant beside it),
    // its description and an optional caption under it on the post page.
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    coverCaption: z.string().optional(),
  }),
});

// An empty folder means "speakers not announced yet": the speakers section then shows the call for papers.
const speakers = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/speakers' }),
  schema: z.object({
    name: z.string(),
    role: localized,
    company: z.string(),
    bio: localized.optional(),
    // Path under public/. Empty shows a plain colour block.
    photo: z.string().optional(),
    hue: z.enum(['red', 'cyan', 'green', 'blue', 'graphite']).default('cyan'),
    track: z.enum(['Android', 'Flutter']),
    // Talk language, shown as a badge.
    language: z.enum(['FR', 'EN']),
    keynote: z.boolean().default(false),
    linkedin: z.url().optional(),
    website: z.url().optional(),
    // Display order, lowest first.
    order: z.number().default(0),
  }),
});

// Confirmed sponsors, in display order within each tier. logoDark is the light-on-dark variant, preferred since the tile is dark.
const sponsors = defineCollection({
  loader: file('./src/content/sponsors.json'),
  schema: z.object({
    name: z.string(),
    url: z.url(),
    tier: z.enum(['gold', 'silver']),
    logo: z.string().optional(),
    logoDark: z.string().optional(),
    // Intrinsic pixel size of the file actually shown (logoDark ?? logo), used to reserve space and avoid layout shift.
    width: z.number().optional(),
    height: z.number().optional(),
    // Display order within the tier, lowest first.
    order: z.number(),
  }),
});

// Community partners, in display order. Logos are light-on-dark, for the dark partner cards.
const partners = defineCollection({
  loader: file('./src/content/partners.json'),
  // width/height: intrinsic pixel size of the logo, used to reserve space and avoid layout shift.
  schema: z.object({ name: z.string(), url: z.url(), logo: z.string(), width: z.number(), height: z.number(), order: z.number() }),
});

// Leave linkedin empty to hide the link. Photo is a path under public/; empty shows a plain colour block.
const team = defineCollection({
  loader: file('./src/content/team.json'),
  schema: z.object({ order: z.number(), name: z.string(), hue, linkedin: z.string().default(''), photo: z.string().default('') }),
});

// Day schedule, in time order. Parallel slots list their talks in `talks`; without any, placeholder talks are shown.
const agenda = defineCollection({
  loader: file('./src/content/agenda.json'),
  schema: z.object({
    time: z.string(),
    kind: z.enum(['social', 'keynote', 'parallel', 'tbc', 'party']),
    title: localized,
    note: localized.optional(),
    talks: z
      .array(z.object({ track: z.enum(['Android', 'Flutter']), language: z.enum(['FR', 'EN']), title: localized, speaker: z.string(), duration: z.string() }))
      .default([]),
  }),
});

export const collections = { blog, speakers, sponsors, partners, team, agenda };
