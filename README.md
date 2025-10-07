# Vue Week Picker Formular

En Vue 3 applikation med en formular der indeholder date picker og week pickers ved hjælp af @vuepic/vue-datepicker.

## Funktioner

- **Date picker** - Vælg dato (i dag eller tidligere)
- **2 week pickers** - Startuge og slutuge med automatisk beregning
- **15-ugers spænd** - Automatisk beregning af 15 inklusive uger mellem start og slut
- **Dansk lokalisation** - Alle datoer formateres på dansk
- **Moderne design** - Responsivt og brugervenligt interface
- **Comprehensive testing** - Omfattende test suite med Vitest

## Installation

```bash
npm install
```

## Kør applikationen

```bash
npm run dev
```

Applikationen vil køre på http://localhost:3000

## Teknologier

- **Vue 3** - Composition API
- **@vuepic/vue-datepicker** - Week picker komponenter
- **date-fns** - Dato beregninger og formatering
- **Vite** - Build tool og dev server
- **Vitest** - Test framework
- **CSS3** - Moderne styling og responsivt design

## Test Coverage

Projektet inkluderer omfattende tests:
- **19 tests** der dækker alle funktioner
- **15-ugers spænd verifikation** - Tester hver uge i året (14 komplette uger = 15 inklusive)
- **Edge cases** - Årsskifte, skudår, ugyldig input
- **Utility funktioner** - Genbrugelige beregningsfunktioner

Kør tests med:
```bash
npm test
npm run test:ui
```
