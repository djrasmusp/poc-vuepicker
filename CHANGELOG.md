# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-01-27

### Added
- Initial Vue 3 application with @vuepic/vue-datepicker
- Date picker for selecting past/today dates
- Week pickers for start and end weeks with automatic calculation
- 15-week inclusive calculation matching timeanddate.com results
- Comprehensive test suite with Vitest (19 tests)
- Danish localization using date-fns
- Utility functions for week calculations in `src/utils/weekCalculation.js`
- Modern responsive UI design
- Git repository with proper .gitignore and .gitattributes

### Features
- **Date Selection**: Choose any date (today or earlier)
- **Week Pickers**: Automatic start and end week calculation
- **15-Week Span**: Inclusive week calculation (14 complete weeks + 1)
- **Real-time Updates**: Automatic recalculation when date changes
- **Week Information Display**: Shows week numbers, dates, and year
- **Difference Calculation**: Shows both complete and inclusive weeks
- **Comprehensive Testing**: Full test coverage for all functions
- **Danish Localization**: All dates formatted in Danish

### Technical Details
- Vue 3 with Composition API
- @vuepic/vue-datepicker for date/week selection
- date-fns for date calculations and formatting
- Vitest for testing with jsdom environment
- Vite for build tooling
- Modern CSS with responsive design
