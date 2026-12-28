import { recordsFor, type DailyDeck, type DeckPlan } from "./daily";
import { cardsFor, loadDeck } from "./drill";
import type { SourceConfig } from "./parser";
import { loadSourceItems } from "./useSourceItems";

/** A deck in the plan. `deck` is null when its cards could not be loaded. */
export interface PlannedDeck {
  sourceId: string;
  title: string;
  deck: DailyDeck | null;
}

/**
 * Load one deck's cards and labels. Never rejects: a private deck cannot be
 * loaded offline, and is not even in the manifest then, so all there is to show
 * for it is its id.
 */
export async function loadPlannedDeck(
  sourceId: string,
  sources: SourceConfig[],
): Promise<PlannedDeck> {
  const source = sources.find((s) => s.id === sourceId);
  const title = source?.title ?? sourceId;
  const unavailable = { sourceId, title, deck: null };
  if (!source) return unavailable;
  try {
    const cards = cardsFor(await loadSourceItems(source));
    if (!cards.length) return unavailable;
    const recs = recordsFor(cards, await loadDeck(sourceId));
    return { sourceId, title, deck: { sourceId, cards, recs } };
  } catch {
    return unavailable;
  }
}

export interface PlannedDecks {
  active: PlannedDeck[];
  graduated: PlannedDeck[];
}

/** Graduated decks are only parsed when their cards will be used. */
export async function loadPlannedDecks(
  plan: DeckPlan,
  sources: SourceConfig[],
  withGraduated: boolean,
): Promise<PlannedDecks> {
  const load = (ids: string[]) =>
    Promise.all(ids.map((id) => loadPlannedDeck(id, sources)));
  const [active, graduated] = await Promise.all([
    load(plan.active),
    load(withGraduated ? plan.graduated : []),
  ]);
  return { active, graduated };
}

export function loadedDecks(planned: PlannedDeck[]): DailyDeck[] {
  return planned.flatMap((p) => p.deck ?? []);
}
