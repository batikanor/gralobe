# Data Formats Guide

## Overview

This guide explains how to structure your statistical data for Gralobe's visualization layers.

## 1. Country-based (Default)

Use ISO 3166-1 codes (two letters, three letters or numeric) or country names in
English or German. All of them can be mixed.

```json
{
  "US": 120,
  "DEU": 80,
  "356": 60, // India
  "Serbia": 40
}
```

Entries that have no place on the map are listed in one line in the browser
console. `globe.getUnmatchedKeys()` returns them. The default map leaves out very
small countries such as Malta and Singapore.

## 2. Region-based (e.g., Districts/States)

Requires a custom TopoJSON configuration (`disableNormalization: true`).
Keys in your data must match the `id` property of the TopoJSON features.

**Example (Germany Districts):**

```json
{
  "08425": 85, // Alb-Donau-Kreis
  "08115": 30 // Böblingen
}
```

## 3. City-based (Points)

For city-level data, use the `MarkerLayer`.
Data should include `lat` and `lng` coordinates.

```typescript
const markers: MarkerData[] = [
  { id: "nyc", lat: 40.71, lng: -74.0, value: 8e6, name: "New York" },
  { id: "ber", lat: 52.52, lng: 13.4, value: 3.6e6, name: "Berlin" },
];
```
