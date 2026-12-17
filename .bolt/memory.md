# Project memory

## Product intent & audience

- Project "Neron-Deck": actual purpose unresolved. Name suggests a card/deck-based UI system (user's working guess), but the workspace already contains a full "Neron-Deck" app described in its README as a desktop-OS concept (Vault, Agents, Chat, Games).
- Current deliverable: an honest, runnable scaffold (no invented business logic) making missing info visible. Audience: the developer, pending a real spec.

## Brand personality & voice

- "Honest scaffold" ethos: explicit placeholder markers over hallucinated features; all placeholder files carry `// TODO: replace with real Neron-Deck spec`.
- README follows a KNOWN / ASSUMED / MISSING / Open questions structure to surface uncertainty.
- No Minecraft/TextureGenerator code (belongs to unrelated project MaJuTiKi / Hollow Creek).

## Visual design & UX direction

- `DeckView` is a deliberately generic placeholder card view: shuffle, draw, reset actions.
- Scaffold is reachable via a nav item explicitly labeled „Deck (Platzhalter)" so placeholder status is visible in the UI.
- No bespoke visual design yet; follows the default React + Tailwind + lucide-react stack.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Zustand; no external APIs, no auth, no database (deliberate constraint until spec exists).
- Scaffold placed as isolated module under `src/neron-deck/` to avoid overwriting the existing full Neron-Deck app already in the workspace; wired in via a route/nav entry.
- Module layout: `deck/` (Card, Deck, Stack, Shuffle, Draw — Fisher–Yates), `state/useDeckStore.ts` (Zustand), `ui/DeckView.tsx`, `types/index.ts` (Card, Deck, Stack, GameState with unknown fields marked TODO).
- `SPEC.md` template with empty sections: Purpose, Users, Core Entities, Flows, Data Model, API, Non-functional requirements.
- Existing workspace README (desktop-OS concept) intentionally left untouched.

## Open questions & assumptions

- Is "Deck" actually a card/deck system, or is the desktop-OS concept in the existing app the real product?
- How should the generic scaffold relate to the pre-existing Neron-Deck app (merge, replace, or stay separate)?
- Unknown: real requirements, architecture, data model, API, persistence — all pending a genuine spec; `.bolt/prompt` global instructions also apply.