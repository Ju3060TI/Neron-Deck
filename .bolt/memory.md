# Project memory

## Product intent & audience

- Project "Neron-Deck": now reinterpreted as a "Deck" dashboard module for the pre-existing Neron-Deck desktop-OS app (Vault, Agents, Chat, Games) — dashboard meaning is user-decided, no longer just a guess.
- Deck = layout container of panels; Panel = widget slot (Vault, Agents, Chat, Games) with widget type, route, and grid width. Explicitly not a card game.
- Current deliverable: honest, runnable scaffold making missing info visible; audience: the developer, pending a real spec.

## Brand personality & voice

- "Honest scaffold" ethos: explicit placeholder markers over hallucinated features; files carry `// TODO: replace with real Neron-Deck spec`.
- README/SPEC follow a KNOWN / ASSUMED / MISSING / Open questions structure; "dashboard" interpretation is marked as assumed, not confirmed.
- No Minecraft/TextureGenerator code (unrelated project MaJuTiKi / Hollow Creek).

## Visual design & UX direction

- `DeckView` renders a panel grid: the four app areas (Vault, Agents, Chat, Games) appear as clickable tiles linking to their pages; panels removable via an X button.
- No bespoke visual design yet; follows the default React + Tailwind + lucide-react stack.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Zustand; no external APIs, no auth, no database until spec exists.
- Isolated module under `src/neron-deck/`, wired in via nav/route; existing desktop-OS app untouched.
- Model updated per user decision: card-game logic fully removed (Card, Deck, Stack, Shuffle, Draw deleted). New layout model: `layout/Panel.ts` and `layout/DeckLayout.ts` (add/remove/move panels), `state/useDeckStore.ts` (Zustand), `types/index.ts` with unknown fields marked TODO.
- `SPEC.md` template with empty sections: Purpose, Users, Core Entities, Flows, Data Model, API, Non-functional requirements.

## Open questions & assumptions

- Dashboard interpretation is user-directed (not inferred); confirm it aligns with the existing desktop-OS app's vision.
- How the dashboard module should relate to the pre-existing app long-term (merge, replace, or stay separate).
- Unknown: real requirements, data model, API, persistence — all pending a genuine spec; `.bolt/prompt` global instructions also apply.