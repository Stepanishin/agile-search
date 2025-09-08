# Browser-Based Search Components Architecture

This project implements browser-based semantic search using Transformers.js. Components are split into logical parts for better readability and reusability.

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── BrowserSearch.jsx    # Main component
│   ├── ModelStatus.jsx      # AI model loading status
│   ├── IndexingControls.jsx # Indexing management
│   ├── SearchInput.jsx      # Search input field
│   ├── SearchResults.jsx    # Results display
│   └── ProjectInfo.jsx      # Project information
├── hooks/               # Custom React hooks
│   ├── useTransformers.js   # Transformers.js integration
│   └── useSearch.js         # Search and indexing logic
└── utils/               # Utilities
    ├── searchUtils.js       # Search and text processing functions
    └── testData.js          # Test data
```

## 🔧 Components

### BrowserSearch (main)
Orchestrates all other components, manages application state.

### ModelStatus
Displays AI model loading status:
- ⏳ Loading
- ✅ Successfully loaded
- ❌ Error with retry button

### IndexingControls
Indexing process management:
- Automatic indexing status display
- Reindexing button (appears after automatic indexing)
- Statistics display (number of pages and chunks)

### SearchInput
Search field with button:
- Enter key support for search
- Query suggestions
- Loading indicator

### SearchResults
Search results display:
- Grouping by pages
- Keyword highlighting
- Relevance percentage
- Empty results handling

### ProjectInfo
Information block about application working principles.

## 🪝 Hooks

### useTransformers
Manages Transformers.js loading and initialization:
- Fallback to multiple CDNs
- Caching in window.transformers
- Creating embeddings

### useSearch
Manages search and indexing:
- **Automatic indexing** when model loads
- Text splitting into chunks
- Creating embeddings index
- Search with cosine similarity
- Manual reindexing

## 🛠 Utilities

### searchUtils.js
- `splitIntoChunks()` - text splitting into parts
- `cosineSimilarity()` - vector similarity calculation
- `highlightQuery()` - text word highlighting
- `groupResultsByPage()` - results grouping

### testData.js
Test data for search functionality demonstration.

## 🚀 Usage

### Simple usage
```jsx
import BrowserSearch from './components/BrowserSearch';

function App() {
  return <BrowserSearch />;
}
```

### Custom usage with automatic indexing
```jsx
import { useTransformers, useSearch } from './hooks';
import { testPages } from './utils';

const MySearch = () => {
  const { createEmbedding, isInitialized } = useTransformers();
  const { isIndexing, indexStats, performSearch } = useSearch(createEmbedding, testPages);
  
  // Indexing starts automatically after model loading!
  // ...
};
```

## 💡 New Architecture Benefits

1. **Modularity** - each component solves one task
2. **Automation** - indexing starts automatically after model loading
3. **Reusability** - hooks and utilities can be used separately
4. **Testability** - easy to write unit tests for each component
5. **Readability** - code is easier to understand and maintain
6. **UX improvements** - user doesn't need to remember manual indexing
7. **Extensibility** - simple to add new features

## 🔄 Migration from Monolithic Component

All functionality is preserved, but now logically separated:
- State is managed in the main component
- Business logic is extracted to hooks
- UI components are maximally simple and reusable