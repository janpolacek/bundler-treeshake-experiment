#!/bin/bash

echo "=== TREE-SHAKING ANALYSIS ==="
echo ""

for bundler in webpack rollup rolldown; do
  echo "### $bundler ###"
  for scenario in static dynamic mixed; do
    dist_dir="app/dist/$bundler/$scenario"
    if [ -d "$dist_dir" ]; then
      echo "  [$scenario]"
      
      # Count UNUSED occurrences
      unused_count=$(grep -r "UNUSED" "$dist_dir" 2>/dev/null | wc -l | tr -d ' ')
      
      # Get total size
      total_size=$(du -sh "$dist_dir" | awk '{print $1}')
      
      # Check specific markers
      has_single=$(grep -r "UNUSED_SINGLE" "$dist_dir" 2>/dev/null && echo "❌" || echo "✅")
      has_multi=$(grep -r "UNUSED_MULTI" "$dist_dir" 2>/dev/null && echo "❌" || echo "✅")
      has_barrel=$(grep -r "UNUSED_BARREL" "$dist_dir" 2>/dev/null && echo "❌" || echo "✅")
      has_consumer=$(grep -r "UNUSED_CONSUMER" "$dist_dir" 2>/dev/null && echo "❌" || echo "✅")
      
      echo "    UNUSED markers found: $unused_count"
      echo "    Single pkg: $has_single | Multi pkg: $has_multi | Barrel pkg: $has_barrel | Consumer pkg: $has_consumer"
      echo "    Total size: $total_size"
    else
      echo "  [$scenario] NOT BUILT"
    fi
  done
  echo ""
done
