# Dusty Figma

A Figma design specification for a mobile productivity app, including screen layouts and design tokens.

## Files

| File | Description |
|---|---|
| `design.json` | Figma-compatible JSON file with two screen designs: Login and Home |
| `tokens.json` | Design tokens — colors, typography, spacing, shadows, breakpoints |

## Screens

### Login Screen (390×844)
- Header with app title
- Email and password inputs
- Sign In primary button
- Forgot password link

### Home Screen (390×844)
- Top bar with greeting and avatar
- Featured summary card
- Recent activity list
- Bottom tab bar (Home / Tasks / Profile)

## Design Tokens

Tokens in `tokens.json` cover:

- **Colors** — primary palette (50–900), neutrals, semantic (success / warning / error), backgrounds
- **Typography** — font family, size scale, weight, line height, letter spacing
- **Spacing** — 4px grid (0–96px)
- **Border radius** — sm → 2xl + full
- **Shadows** — sm → xl
- **Breakpoints** — mobile (390px), tablet (768px), desktop (1280px), wide (1440px)

## Importing into Figma

1. Use the [Figma Tokens](https://www.figma.com/community/plugin/843461159747178978/Figma-Tokens) plugin to import `tokens.json`.
2. Use the [JSON to Figma](https://www.figma.com/community/plugin/789839703871161985/JSON-to-Figma) plugin to import `design.json`.
