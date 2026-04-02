# GeoDash MVP - Phase 1 (US Focus)

This is a lightweight geospatial dashboard built with React and Leaflet, specifically focused on major US cities. It serves as a proof-of-concept for a scalable mapping solution.

## Key Features
- **Leaflet + OpenStreetMap**: High-performance, open-source map visualization.
- **US City Dataset**: 10 major US cities with population data.
- **Decoupled Data Layer**: The `dataService` abstracts data fetching, allowing for easy integration with external APIs or databases in Phase 2.
- **Responsive Design**: Polished UI built with Tailwind CSS and Framer Motion.
- **Structured Dataset**: Cities and population data stored in a clean JSON format (`usa_cities.json`).

## Architecture
- `src/data/usa_cities.json`: The source dataset.
- `src/services/dataService.ts`: The bridge between data and UI.
- `src/components/MapView.tsx`: The map visualization logic.

## Running Locally
1. Clone the repository.
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Build for production: `npm run build`

## Future Scalability (Phase 2)
The architecture is designed to support:
- **Live Database Integration**: Simply update `dataService.ts` to fetch from a real API.
- **Advanced Filtering**: Add state management to filter the `cities` array before passing to `MapView`.
- **Drill-down Analytics**: Expand the `City` interface and add more detailed components in the `MapView` popups.
