# Bundler Tree-Shaking Test

Experimental monorepo to compare tree-shaking / dead code elimination across **webpack**, **Vite+Rollup**, and **Vite+Rolldown**.

## Objective

Test how different bundlers eliminate unused code in various import scenarios:
- **Static imports** - `import { used } from 'pkg'`
- **Dynamic imports** - `const m = await import('pkg')`
- **Mixed imports** - combination of both

## Project Structure

```
bundler-treeshake-test/
├── packages/                    # Simulated npm packages (dist only, no src)
│   ├── treeshake-single/        # Single file with USED + UNUSED exports
│   │   └── dist/index.mjs
│   ├── treeshake-multi/         # Multi-file with subpath exports
│   │   └── dist/
│   │       ├── used.mjs         # @treeshake/multi/used
│   │       └── unused.mjs       # @treeshake/multi/unused
│   ├── treeshake-barrel/        # Barrel re-export pattern
│   │   └── dist/
│   │       ├── index.mjs        # Re-exports from used.mjs + unused.mjs
│   │       ├── used.mjs
│   │       └── unused.mjs
│   └── treeshake-consumer/      # Transitive dependency test
│       └── dist/index.mjs       # Imports from single/multi/barrel
│
├── app/                         # Test application
│   ├── src/
│   │   ├── static.js            # Static imports only
│   │   ├── dynamic.js           # Dynamic imports only
│   │   └── mixed.js             # Static + dynamic imports
│   ├── webpack.*.js             # Webpack configs
│   ├── vite.rollup.*.js         # Vite+Rollup configs
│   ├── vite.rolldown.*.js       # Vite+Rolldown configs
│   └── terser.config.js         # Shared Terser config
│
└── scripts/
    └── analyze.mjs              # Analysis script
```

### Package Design

Each package contains exports prefixed with `USED` or `UNUSED`:

| Package | Pattern | Dead Code Markers |
|---------|---------|-------------------|
| `@treeshake/single` | Single file | `UNUSED_SINGLE_const`, `UNUSED_SINGLE_fn`, `UNUSED_SINGLE_pure` |
| `@treeshake/multi` | Subpath exports | `UNUSED_MULTI_const`, `UNUSED_MULTI_fn`, `UNUSED_MULTI_pure` |
| `@treeshake/barrel` | Barrel re-export | `UNUSED_BARREL_const`, `UNUSED_BARREL_fn`, `UNUSED_BARREL_pure` |
| `@treeshake/consumer` | Transitive | `UNUSED_CONSUMER_const`, `UNUSED_CONSUMER_fn`, `UNUSED_CONSUMER_pure` |

**Note:** Packages have `dist/` only (no `src/`). This simulates consuming pre-built npm packages.

### Configuration

All packages are configured for optimal tree-shaking:
- `"sideEffects": false` in package.json
- `"type": "module"` for ESM
- `/*#__PURE__*/` annotations on object expressions (via IIFE)

All bundlers use identical Terser configuration for fair comparison.

## Replication Steps

```bash
# 1. Install dependencies
yarn install

# 2. Build all scenarios (webpack, rollup, rolldown × static, dynamic, mixed)
yarn build:app

# 3. Run analysis
yarn analyze
```

## Analysis Script

The `scripts/analyze.mjs` script:

1. Scans each bundler's output directory (`app/dist/{bundler}/{scenario}/`)
2. Searches for 12 `UNUSED_*` markers that should be eliminated
3. Counts eliminated vs leaked markers per scenario
4. Categorizes leaks by package (single, multi, barrel, consumer)
5. Outputs summary table with success rates

```bash
yarn analyze
```

Example output:

| Bundler  | Scenario | Eliminated | Rate | Single | Multi | Barrel | Consumer |
|----------|----------|------------|------|--------|-------|--------|----------|
| webpack  | static   | 12/12      | 100% | ✅     | ✅    | ✅     | ✅       |
| webpack  | dynamic  | 12/12      | 100% | ✅     | ✅    | ✅     | ✅       |
| webpack  | mixed    | 12/12      | 100% | ✅     | ✅    | ✅     | ✅       |
| rollup   | static   | 12/12      | 100% | ✅     | ✅    | ✅     | ✅       |
| rollup   | dynamic  | 3/12       | 25%  | ❌     | ✅    | ❌     | ❌       |
| rollup   | mixed    | 6/12       | 50%  | ✅     | ✅    | ❌     | ❌       |
| rolldown | static   | 12/12      | 100% | ✅     | ✅    | ✅     | ✅       |
| rolldown | dynamic  | 3/12       | 25%  | ❌     | ✅    | ❌     | ❌       |
| rolldown | mixed    | 6/12       | 50%  | ✅     | ✅    | ❌     | ❌       |

## Results Summary

### Total Dead Code Markers: 12

- 3 per package (const, fn, pure) × 4 packages = 12 markers

### Key Findings

#### 1. Static Imports: ✅ ALL BUNDLERS PERFECT (100%)

All bundlers (webpack, rollup, rolldown) eliminate 100% of unused code with static imports:
- Direct unused exports removed
- Transitive unused exports removed  
- Works for single-file, multi-file, and barrel exports

#### 2. Dynamic Imports: ❌ Rollup/Rolldown Limited

| Bundler | Eliminated | Rate |
|---------|------------|------|
| Webpack | 12/12 | 100% |
| Rollup | 3/12 | 25% |
| Rolldown | 3/12 | 25% |

**Why Webpack succeeds:**
- Webpack's module system tracks used exports *before* bundling
- Marks unused exports, then Terser removes dead code
- Works because exported symbols are accessed directly: `module.SINGLE_USED_fn()`

**Why Rollup/Rolldown fail:**
- Creates ES module namespace objects for dynamic imports:
  ```js
  const m = Object.freeze({
    SINGLE_USED_fn: ...,
    UNUSED_SINGLE_fn: ...,  // Cannot remove - might be accessed
    ...
  });
  ```
- Property access `m.SINGLE_USED_fn()` cannot be statically analyzed
- Must preserve all exports in the namespace object

#### 3. Mixed Imports: Partial Success

- Static portions: fully tree-shaken ✅
- Dynamic portions: same limitations as pure dynamic ❌

### Architecture Difference

| Aspect | Webpack | Rollup/Rolldown |
|--------|---------|-----------------|
| Module system | Custom runtime | ES module semantics |
| Export tracking | Before bundling | After bundling |
| Namespace objects | Optimizable | Frozen, complete |
| Dynamic import DCE | ✅ Full | ❌ Limited |

## Dead Code Markers Reference

**Functions:**
- `UNUSED_SINGLE_fn` - from @treeshake/single
- `UNUSED_MULTI_fn` - from @treeshake/multi/unused  
- `UNUSED_BARREL_fn` - from @treeshake/barrel
- `UNUSED_CONSUMER_fn` - from @treeshake/consumer

**Constants:**
- `UNUSED_SINGLE_const`
- `UNUSED_MULTI_const`
- `UNUSED_BARREL_const`
- `UNUSED_CONSUMER_const`

**Pure Objects (IIFE pattern for `/*#__PURE__*/`):**
- `UNUSED_SINGLE_pure`
- `UNUSED_MULTI_pure`
- `UNUSED_BARREL_pure`
- `UNUSED_CONSUMER_pure`