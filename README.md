# merge-sorted

Merges three integer arrays into a single ascending-sorted array **without using any sort function**.

## Function Signature

```typescript
merge(collection1: number[], collection2: number[], collection3: number[]): number[]
```

### Preconditions

| Parameter | Order |
|---|---|
| `collection1` | Ascending (min → max) |
| `collection2` | Descending (max → min) |
| `collection3` | Ascending (min → max) |

### Returns

A single array containing all elements from all three collections, sorted ascending.

---

## How It Works

The implementation uses **two-pointer merging** (the merge step from merge sort) — no sort functions anywhere.

```
Step 1: Reverse collection2  →  now ascending (O(n))
Step 2: Two-pointer merge collection1 + reversed collection2  (O(n))
Step 3: Two-pointer merge result + collection3  (O(n))
─────────────────────────────────────────────────────
Total: O(n)  where n = total number of elements
```

---

## Project Structure

```
merge-sorted/
├── src/
│   ├── merge.ts          # Implementation
│   └── merge.test.ts     # Unit tests (14 cases)
├── jest.config.js
├── tsconfig.json
├── package.json
└── README.md
```

---

## Setup & Usage

### 1. Install dependencies

```bash
npm install
```

### 2. Run unit tests

```bash
npm test
```

### 3. Run tests with coverage report

```bash
npm run test:coverage
```

### 4. Build (compile TypeScript → JavaScript)

```bash
npm run build
# Output goes to ./dist/
```

---

## Test Cases

| Category | Cases |
|---|---|
| Basic functionality | Non-overlapping arrays, overlapping arrays |
| Duplicates | Duplicates across arrays, all identical values |
| Empty arrays | Each collection empty individually, all empty |
| Single elements | Distinct values, duplicate values |
| Negative numbers | All negative, mixed negative/positive |
| Unequal lengths | Different sized collections |
# merge
