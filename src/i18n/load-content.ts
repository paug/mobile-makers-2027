// Reads the content collections for the page model. Kept apart from model.ts because astro.config.mjs imports model.ts outside of Astro.
import { getCollection } from 'astro:content';

const byOrder = <T extends { order: number }>(items: T[]) => [...items].sort((a, b) => a.order - b.order);

export async function loadContent() {
  const [speakers, sponsors, partners, team, agenda] = await Promise.all([
    getCollection('speakers'),
    getCollection('sponsors'),
    getCollection('partners'),
    getCollection('team'),
    getCollection('agenda'),
  ]);
  return {
    speakers: byOrder(speakers.map((e) => e.data)),
    sponsors: byOrder(sponsors.map((e) => e.data)),
    partners: byOrder(partners.map((e) => e.data)),
    team: byOrder(team.map((e) => e.data)),
    agenda: agenda.map((e) => e.data).sort((a, b) => a.time.localeCompare(b.time)),
  };
}
