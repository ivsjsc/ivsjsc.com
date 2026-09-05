# IVS JSC — Normalized Stitch Design Handoff

This package consolidates the final Stitch exports into a clean canonical structure for Antigravity implementation.

## Structure

```text
ivs_jsc_design_handoff/
├── README.md
├── manifest.json
├── docs/
│   ├── DESIGN.md
│   ├── SCREEN_INVENTORY.md
│   ├── ROUTE_MAP.md
│   └── ANTIGRAVITY_MASTER_PROMPT.md
├── content/
│   └── CONTENT_POLICY.md
├── screens/
│   ├── 01_homepage/
│   ├── ...
│   └── 20_component_library/
├── assets/
│   └── README.md
└── archive/
    ├── obsolete/
    ├── stitch-generated-design-docs/
    └── reference-fragments/
```

## Source-of-truth order

1. `docs/DESIGN.md`
2. `screens/*/screen.png`
3. `screens/*/code.html` as reference only
4. `content/CONTENT_POLICY.md`
5. `archive/` is non-production

## Important

The Stitch HTML contains sample/unverified copy. Antigravity must not treat it as factual corporate data.

See `docs/ANTIGRAVITY_MASTER_PROMPT.md` for the complete build instruction.
