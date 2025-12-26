# @zack/hooks

React hooks library with built-in Immer support for immutable state management.

## Installation

```bash
pnpm add @zack/hooks immer react
```

## Hooks

### useImmer

A React hook that combines `useState` with Immer for easy immutable state updates.

#### Features

- ✅ **Immutable by default** - All state updates are automatically frozen
- ✅ **Simple API** - Works just like `useState`
- ✅ **Flexible updates** - Supports both direct updates and draft functions
- ✅ **TypeScript support** - Full type safety included

#### Usage

**Basic usage:**

```tsx
import { useImmer } from '@zack/hooks';

function App() {
  const [state, setState] = useImmer({ count: 0, name: 'John' });

  // Direct update
  const updateDirect = () => {
    setState({ count: 1, name: 'Jane' });
  };

  // Draft function update (Immer style)
  const updateWithDraft = () => {
    setState(draft => {
      draft.count += 1;
      draft.name = 'Jane';
    });
  };

  return (
    <div>
      <p>Count: {state.count}</p>
      <p>Name: {state.name}</p>
      <button onClick={updateDirect}>Direct Update</button>
      <button onClick={updateWithDraft}>Draft Update</button>
    </div>
  );
}
```

**With function initializer:**

```tsx
const [state, setState] = useImmer(() => {
  return { count: 0, items: [] };
});
```

**With primitive values:**

```tsx
const [count, setCount] = useImmer(0);

setCount(1); // Direct update
```

**Complex nested state:**

```tsx
const [state, setState] = useImmer({
  user: {
    name: 'John',
    address: {
      city: 'New York',
      country: 'USA'
    }
  }
});

// Update nested property easily
setState(draft => {
  draft.user.address.city = 'Los Angeles';
});
```

#### API

```typescript
function useImmer<T>(initialValue: T | (() => T)): ImmerHook<T>

type ImmerHook<T> = [
  T,                              // Current state
  Updater<T>                      // State updater
]

type Updater<T> = (
  arg: T | DraftFunction<T>       // New value or draft function
) => void

type DraftFunction<T> = (
  draft: Draft<T>                 // Immer draft to mutate
) => void
```

## Why useImmer?

Traditional `useState` requires careful handling to avoid mutating state:

```tsx
// ❌ Wrong - mutates state directly
const [state, setState] = useState({ count: 0 });
state.count = 1; // This won't trigger re-render!

// ✅ Correct - but verbose
setState({ ...state, count: state.count + 1 });
```

With `useImmer`, updates are simpler:

```tsx
const [state, setState] = useImmer({ count: 0 });

// ✅ Simple and safe
setState(draft => {
  draft.count += 1;
});
```

## Build

This package uses [microbundle](https://github.com/developit/microbundle) for zero-config bundling.

### Development build (with source maps, no compression):
```bash
pnpm build
```

### Production build (compressed):
```bash
pnpm build:prod
```

### Watch mode for development:
```bash
pnpm dev
```

### Output formats:
- **CJS** (`dist/index.js`) - CommonJS for Node.js
- **ESM** (`dist/index.module.js`) - ES Modules for bundlers
- **Modern ESM** (`dist/index.modern.mjs`) - Modern ES with latest features
- **UMD** (`dist/index.umd.js`) - Universal Module for browsers

All formats include source maps and TypeScript declarations.
