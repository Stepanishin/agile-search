# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React-based search application that uses Transformers.js for browser-based semantic search. The app can index and search both external web pages and internal SPA pages using machine learning embeddings.

## Key Architecture Components

### Core Search System
- **Transformers.js Integration**: Uses `@xenova/transformers` with the `all-MiniLM-L6-v2` model for embedding generation
- **Browser-based ML**: All ML operations run client-side in the browser without server dependencies
- **Dual Content Sources**: Supports both external web page fetching and internal SPA page content extraction

### Data Flow
1. Content indexing via `useSearch` hook splits content into chunks and generates embeddings
2. Search queries are embedded and compared using cosine similarity
3. Results are grouped by page and ranked by similarity score

### Component Architecture
- **BrowserSearch**: Main component orchestrating the entire search experience
- **useTransformers**: Custom hook managing Transformers.js initialization and embedding creation
- **useSearch**: Custom hook handling indexing, search operations, and result management
- **pageFetcher**: Utilities for web scraping with CORS proxy fallbacks and SPA content extraction

## Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linting
npm run lint

# Preview production build
npm run preview
```

## Testing the Search Functionality

The app includes several ways to test search:
1. Load external URLs using the URL input component
2. Load all SPA pages (Home, About, Info, Description) using the built-in loader
3. Demo URLs are available in `src/utils/pageFetcher.js` for testing

## Important Implementation Details

### Transformers.js Loading
The app attempts to load Transformers.js from multiple CDN sources with fallback logic:
- jsDelivr, unpkg, and Skypack CDNs are tried in sequence
- The library is cached globally for performance after successful initialization

### CORS Handling
External page fetching uses multiple CORS proxy services as fallbacks:
- allorigins.win, corsproxy.io, cors-anywhere.herokuapp.com, thingproxy.freeboard.io

### SPA Content Extraction
**Updated Implementation**: The app now uses static component rendering via `staticContentExtractor.js` instead of programmatic navigation. This approach:
- Renders React components directly in hidden DOM elements
- Extracts content without visible page transitions
- Provides faster, more reliable content extraction
- Uses `loadAllSPAPagesStatically()` function from `src/utils/staticContentExtractor.js`

## File Structure Highlights

- `src/hooks/useTransformers.js` - ML model initialization and embedding generation
- `src/hooks/useSearch.js` - Search indexing and query processing
- `src/utils/pageFetcher.js` - Web scraping utilities with CORS proxy fallbacks
- `src/utils/staticContentExtractor.js` - **New**: Static React component rendering for SPA content extraction
- `src/utils/searchUtils.js` - Search utility functions (chunking, similarity calculation)
- `src/components/BrowserSearch.jsx` - Main search interface component

## Development Notes

- The app uses React Router for SPA navigation
- All search operations are asynchronous and include proper loading states
- Error handling includes retry logic for both ML model loading and web scraping
- **Language Migration**: The codebase is being migrated from Russian to English text content
- When using JSX syntax in utility files, use `React.createElement()` instead of JSX to avoid syntax errors

## Critical Implementation Details

### Static Content Extraction
- Use `staticContentExtractor.js` instead of programmatic navigation for SPA pages
- Components are rendered using `React.createElement()` to avoid JSX parsing issues
- Fallback titles are defined for each page component

### Search Hook Behavior
- `useSearch` hook automatically indexes pages when model is initialized
- Promise-based indexing with proper completion handling
- `setIsAutoIndexed(true)` only called after successful indexing completion