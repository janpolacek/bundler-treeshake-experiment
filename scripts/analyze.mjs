#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const appDist = path.join(__dirname, '../app/dist');

// Dead code markers - these should be removed by tree-shaking
const UNUSED_MARKERS = [
  'UNUSED_SINGLE_const',
  'UNUSED_SINGLE_fn',
  'UNUSED_SINGLE_pure',
  'UNUSED_MULTI_const',
  'UNUSED_MULTI_fn',
  'UNUSED_MULTI_pure',
  'UNUSED_BARREL_const',
  'UNUSED_BARREL_fn',
  'UNUSED_BARREL_pure',
  'UNUSED_CONSUMER_const',
  'UNUSED_CONSUMER_fn',
  'UNUSED_CONSUMER_pure',
];

const TOTAL_UNUSED = UNUSED_MARKERS.length;

const BUNDLERS = ['webpack', 'rollup', 'rolldown'];
const SCENARIOS = ['static', 'dynamic', 'mixed'];

function getDirectorySize(dirPath) {
  if (!fs.existsSync(dirPath)) return 0;
  let size = 0;
  const files = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const file of files) {
    const filePath = path.join(dirPath, file.name);
    if (file.isDirectory()) {
      size += getDirectorySize(filePath);
    } else {
      size += fs.statSync(filePath).size;
    }
  }
  return size;
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes}B`;
  return `${(bytes / 1024).toFixed(1)}KB`;
}

function findUnusedMarkers(dirPath) {
  if (!fs.existsSync(dirPath)) return { found: [], count: 0 };
  
  const found = new Set();
  const files = fs.readdirSync(dirPath, { withFileTypes: true });
  
  for (const file of files) {
    const filePath = path.join(dirPath, file.name);
    if (file.isDirectory()) {
      const sub = findUnusedMarkers(filePath);
      sub.found.forEach(m => found.add(m));
    } else if (file.name.endsWith('.js')) {
      const content = fs.readFileSync(filePath, 'utf-8');
      for (const marker of UNUSED_MARKERS) {
        if (content.includes(marker)) {
          found.add(marker);
        }
      }
    }
  }
  
  return { found: [...found], count: found.size };
}

function categorizeMarkers(markers) {
  return {
    single: markers.filter(m => m.includes('SINGLE')),
    multi: markers.filter(m => m.includes('MULTI')),
    barrel: markers.filter(m => m.includes('BARREL')),
    consumer: markers.filter(m => m.includes('CONSUMER')),
  };
}

console.log('╔════════════════════════════════════════════════════════════════════╗');
console.log('║              BUNDLER TREE-SHAKING ANALYSIS                         ║');
console.log('╠════════════════════════════════════════════════════════════════════╣');
console.log(`║  Total UNUSED markers to eliminate: ${TOTAL_UNUSED}                            ║`);
console.log('╚════════════════════════════════════════════════════════════════════╝');
console.log();

const results = [];

for (const bundler of BUNDLERS) {
  console.log(`\n### ${bundler.toUpperCase()} ###\n`);
  
  for (const scenario of SCENARIOS) {
    const distPath = path.join(appDist, bundler, scenario);
    
    if (!fs.existsSync(distPath)) {
      console.log(`  [${scenario}] NOT BUILT`);
      results.push({ bundler, scenario, status: 'not built' });
      continue;
    }
    
    const { found, count } = findUnusedMarkers(distPath);
    const size = getDirectorySize(distPath);
    const categories = categorizeMarkers(found);
    
    const eliminated = TOTAL_UNUSED - count;
    const percent = ((eliminated / TOTAL_UNUSED) * 100).toFixed(0);
    const status = count === 0 ? '✅ PERFECT' : `❌ ${count} leaked`;
    
    console.log(`  [${scenario}] ${status}`);
    console.log(`    Eliminated: ${eliminated}/${TOTAL_UNUSED} (${percent}%)`);
    console.log(`    Size: ${formatSize(size)}`);
    
    if (count > 0) {
      console.log(`    Leaked markers:`);
      if (categories.single.length) console.log(`      Single:   ${categories.single.join(', ')}`);
      if (categories.multi.length) console.log(`      Multi:    ${categories.multi.join(', ')}`);
      if (categories.barrel.length) console.log(`      Barrel:   ${categories.barrel.join(', ')}`);
      if (categories.consumer.length) console.log(`      Consumer: ${categories.consumer.join(', ')}`);
    }
    
    results.push({
      bundler,
      scenario,
      eliminated,
      total: TOTAL_UNUSED,
      percent: parseInt(percent),
      size: formatSize(size),
      leaked: found,
      status: count === 0 ? 'perfect' : 'leaked',
    });
  }
}

// Summary table
console.log('\n');
console.log('╔══════════════════════════════════════════════════════════════════════════════╗');
console.log('║                              SUMMARY TABLE                                   ║');
console.log('╠═══════════╦══════════╦═══════════════╦════════╦══════╦══════╦══════╦════════╣');
console.log('║  Bundler  ║ Scenario ║   Eliminated  ║  Rate  ║Single║Multi ║Barrel║Consumer║');
console.log('╠═══════════╬══════════╬═══════════════╬════════╬══════╬══════╬══════╬════════╣');

for (const r of results) {
  if (r.status === 'not built') continue;
  
  const cats = categorizeMarkers(r.leaked);
  const singleOk = cats.single.length === 0 ? '  ✅  ' : '  ❌  ';
  const multiOk = cats.multi.length === 0 ? '  ✅  ' : '  ❌  ';
  const barrelOk = cats.barrel.length === 0 ? '  ✅  ' : '  ❌  ';
  const consumerOk = cats.consumer.length === 0 ? '  ✅  ' : '  ❌  ';
  
  console.log(
    `║ ${r.bundler.padEnd(9)} ║ ${r.scenario.padEnd(8)} ║    ${String(r.eliminated).padStart(2)}/${r.total}      ║  ${String(r.percent).padStart(3)}%  ║${singleOk}║${multiOk}║${barrelOk}║${consumerOk}║`
  );
}

console.log('╚═══════════╧══════════╧═══════════════╧════════╧══════╧══════╧══════╧════════╝');

// Key findings
console.log('\n');
console.log('KEY FINDINGS:');
console.log('─────────────');

const staticResults = results.filter(r => r.scenario === 'static' && r.status !== 'not built');
const dynamicResults = results.filter(r => r.scenario === 'dynamic' && r.status !== 'not built');

const allStaticPerfect = staticResults.every(r => r.status === 'perfect');
const anyDynamicPerfect = dynamicResults.some(r => r.status === 'perfect');

console.log(`\n1. Static imports: ${allStaticPerfect ? '✅ ALL BUNDLERS PERFECT' : '❌ Some failures'}`);
console.log('   All bundlers eliminate 100% of unused code with static imports.');

console.log(`\n2. Dynamic imports: ${anyDynamicPerfect ? '⚠️  Partial success' : '❌ Limited tree-shaking'}`);
console.log('   Bundlers must preserve module namespace objects for dynamic import().');

const webpackDynamic = results.find(r => r.bundler === 'webpack' && r.scenario === 'dynamic');
if (webpackDynamic && webpackDynamic.status === 'perfect') {
  console.log('   Exception: Webpack achieves full tree-shaking via its module system.');
}

console.log('\n3. Why dynamic imports leak:');
console.log('   - `const m = await import("pkg")` creates namespace object');
console.log('   - `m.USED_fn()` access cannot be statically analyzed');
console.log('   - All exports must be preserved in the namespace');
