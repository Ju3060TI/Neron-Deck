# neron-deck — Dashboard-Modul (Platzhalter)

> **Status: Platzhalter – awaiting real spec.** This module is a deliberately generic
> scaffold. Nothing here reflects a real product; every file is marked
> `// TODO: replace with real Neron-Deck spec`.

## Was BEKANNT ist

- Der Projektname: **Neron-Deck** (auch als „Neron-Deck-Bolt", „Neron Deck Code
  Analyse", „Neron OS", „NERON Kurzfassung" in alten Chat-Titeln).
- Die bestehende App in diesem Workspace umfasst die Bereiche **Vault, Agents, Chat,
  Games** (Desktop-OS-Konzept, siehe Haupt-README).
- Keine weiteren Inhalte — der Chat-Export enthielt nur Titel, keine Specs, kein Code,
  keine Anforderungen.

## Was ANGENOMMEN wird (unbestätigt)

- „Deck" wird als **Dashboard-Modul** gelesen: ein Layout-Container (Deck) aus
  **Panels** (Widget-Slots für Vault, Agents, Chat, Games …). KEIN Kartenspiel.
- Tech-Stack: **React + Vite + TypeScript + Zustand** (Wahl des Scaffold-Erstellers).
- Entitäten: `DeckLayout`, `Panel`; Operationen: add/remove/move Panel.

## Was FEHLT

- Anforderungen / Produktvision
- Architektur (auch: Verhältnis zur bestehenden Neron-Deck-App in diesem Workspace)
- Datenmodell (echte Felder für Karte/Deck unbekannt)
- API / Integrationen
- Persistenz (bewusst **keine** Datenbank angebunden)

## Offene Fragen (vor dem Weiterbauen beantworten)

1. Ist „Deck" ein Kartensystem (Spiele/Karten-UI) oder etwas anderes (z. B. Dashboard-Deck)?
2. Verhältnis zur bestehenden App in diesem Workspace (Vault/Agents/Chat/Games): Ersetzung,
   Teilbereich oder eigenständiges Projekt?
3. Welche Entities und Felder braucht das echte Modell (Kartenattribute, Decks, Stacks)?
4. Soll es Persistenz geben (Datenbank, lokale Dateien)?
5. Single-Player / lokal, oder Multiuser mit API?
6. Welche Regeln gelten (Schuffle/Draw-Semantik, Gewinnbedingungen, Rund enablauf)?

---

## File-Tree

```
src/neron-deck/
├── types/
│   └── index.ts          # Panel, DeckLayout, WidgetKind interfaces
├── layout/
│   ├── Panel.ts          # createPanel
│   └── DeckLayout.ts     # createDeckLayout, addPanel, removePanel, movePanel
├── state/
│   └── useDeckStore.ts   # Zustand store (setLayout, addPanel, removePanel, movePanel, reset)
└── ui/
    └── DeckView.tsx      # Platzhalter-Render der Panels
```

Nicht enthalten (absichtlich): Minecraft-/TextureGenerator-Code (gehört zu MaJuTiKi /
Hollow Creek), keine Business-Logik, keine externen APIs, keine Auth, keine Datenbank.
