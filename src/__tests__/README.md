# Week Calculation Tests

Dette mappe indeholder testfiler der verificerer at uge beregningerne fungerer korrekt.

## Test Filer

### `weekCalculation.test.js`
Omfattende tests for uge beregningerne:
- Verificerer at der altid er præcis 15 uger mellem startWeek og endWeek
- Tester hver uge i hele året 2025
- Tester årsskifte og skudår
- Verificerer at uge tælle metoden fungerer korrekt
- Tester edge cases og fejlhåndtering
- Verificerer uge struktur (mandag til søndag)

### `weekCalculationUtils.test.js`
Tests for utility funktionerne i `weekCalculation.js`:
- Tester `calculateWeeksBack` med forskellige antal uger
- Verificerer `calculate14WeeksBack` og `calculate15WeeksBack` funktioner
- Tester `calculateWeekRange` funktionen
- Håndterer edge cases og ugyldig input
- Tester årsskifte og skudår

## Kør Tests

```bash
# Kør alle tests
npm test

# Kør tests med UI
npm run test:ui

# Kør tests i watch mode
npm test -- --watch
```

## Test Coverage

Testene dækker:
- ✅ Præcis 15 uger mellem startWeek mandag og endWeek søndag
- ✅ Korrekt uge struktur (mandag til søndag)
- ✅ Håndtering af årsskifte
- ✅ Skudår håndtering
- ✅ Edge cases og fejlhåndtering
- ✅ Validering af uge beregninger
- ✅ Utility funktioner med forskellige antal uger
- ✅ Genbrugelig kode med parametre
- ✅ Uge rækkevidde beregninger

## Test Metoder

### `updateWeeksFromSelectedDate(selectedDate)`
Simulerer funktionen fra App.vue der opdaterer startWeek og endWeek baseret på valgt dato.

### `countWeeksBetween(startWeek, endWeek)`
Tæller præcist antal uger mellem to uger ved at bruge `eachWeekOfInterval` fra date-fns.

### `calculate14WeeksBack(endWeek)`
Beregner 14 uger tilbage fra en given uge (inkluderer den igangværende uge).
