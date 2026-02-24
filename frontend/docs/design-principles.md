# Design Principles & System Guidelines

This document outlines the core design language for our application. We use a **Jira-inspired design system**, favoring dense information displays, high utility, and strict structural components over decorative fluff. Every new component, page, or layout modification must adhere to these guidelines to maintain visual consistency.

## 1. Core Philosophy

- **Utility Over Decoration:** Components should focus on data visibility and interaction ease. Avoid unnecessary drop shadows, large rounded corners, or unstructured gradients.
- **High Density:** Padding and margins should be tight but functional, keeping related information close together (e.g., standardizing on `p-4` or `p-6` for containers, `sm` rounded corners).
- **Clear Information Hierarchy:** Use stark contrasts between primary text, subtle text, and borders to define boundaries mentally rather than physically where possible.

## 2. Color System

Our application uses semantic Tailwind variables mapped to Jira's classic color palette (defined in `frontend/src/index.css`). **Never use generic Tailwind colors (e.g., `bg-blue-500` or `text-gray-400`); always use the semantic variables.**

### Surface & Background
- `bg-jira-bg`: The main application background (a slight off-white/gray, `#f4f5f7`).
- `bg-jira-surface`: For cards, modals, and isolated containers (pure white, `#ffffff`).

### Typography Colors
- `text-jira-text`: Primary text (dark slate, `#172b4d`) for headers, table values, and primary body copy.
- `text-jira-text-subtle`: Secondary text (medium gray, `#5e6c84`) for labels, timestamps, placeholders, and descriptions.

### Brand & Accents
- `bg-jira-blue` (`#0052cc`): Primary brand color. Use for the main top navigation bar, primary buttons, and primary links.
- `bg-jira-blue-hover` (`#0065ff`): Hover state for the primary brand color.
- `bg-jira-blue-light` (`#deebff`): Active backgrounds, selected states, or low-intensity brand callouts.
- `text-jira-blue-text` (`#0747a6`): For high-contrast text sitting on light blue backgrounds or active links.

### Borders & Shadows
- `border-jira-border`: (`#dfe1e6`) Use this strictly for *all* structural lines (table rows, input outlines, sidebars, cards).
- `shadow-[var(--shadow-jira-card)]`: A tight, very subtle drop shadow meant to lift interactive or contained elements slightly off the surface (`0 1px 1px rgba(9, 30, 66, 0.25), 0 0 1px rgba(9, 30, 66, 0.31)`).

### Semantic/Status Colors
- **Success:** `bg-jira-success` (`#00875a`) / `bg-jira-success-bg` (`#e3fcef`) / `text-jira-success` (`#006644`)
- **Warning:** `bg-jira-warning` (`#ff991f`) / `bg-jira-warning-bg` (`#fffae6`) / `text-jira-warning` (`#ff8b00`)
- **Danger:** `bg-jira-danger` (`#de350b`) / `bg-jira-danger-bg` (`#ffebe6`) / `text-jira-danger` (`#bf2600`)

*(Usage rule: Usually use the `-bg` color for the badge background, the base color for borders/icons, and the specific text color or base variant for the text).*

## 3. Typography & Structure

- **Font:** `Inter` sans-serif.
- **Base Text Size:** `14px` (`text-sm`) for most UI elements. Occasional drops to `12px` or `11px` (`text-[12px]`) for tags, table headers, and deep secondary info.
- **Headings:** Should be `font-semibold` instead of `font-bold` for a professional edge, colored `text-jira-text`.
- **Labels:** Uppercase, tight tracking, small text is heavily favored for table headers and semantic badging. Example: `text-[12px] uppercase tracking-wider text-jira-text-subtle font-bold`

## 4. Component Standards

### Cards & Panels
- **Do not use `rounded-lg` or `rounded-2xl`.** All structural components must use `rounded-sm` or occasionally standard `rounded` (approx 3px to 4px border radius).
- A standard card container:
  ```jsx
  <div className="bg-jira-surface rounded-sm border border-jira-border shadow-[var(--shadow-jira-card)]">
    {/* Content */}
  </div>
  ```

### Inputs & Forms
- Standard view: White background (`bg-white`), explicit `border-jira-border`, text `text-sm text-jira-text`.
- Focus view: Remove default rings and use the brand primary:
  ```jsx
  className="w-full border border-jira-border rounded-sm px-4 py-2 focus:ring-2 focus:ring-jira-blue focus:border-jira-blue outline-none transition-all text-sm"
  ```

### Buttons
- **Primary Action:**
  ```jsx
  <button className="px-4 py-1.5 bg-jira-blue text-white rounded-sm font-medium hover:bg-jira-blue-hover transition">
    Action
  </button>
  ```
- **Secondary/Ghost Action:**
  ```jsx
  <button className="px-3 py-1.5 text-jira-text-subtle hover:bg-gray-100 rounded transition font-medium text-sm">
    Cancel
  </button>
  ```

### Tables
- Use `border-collapse` with `border-b border-jira-border` on rows.
- Table headers should be visually recessed: `bg-gray-50/50` or `bg-jira-bg/50` with small, uppercase, bold, subtle text.
- Table body rows must have a subtle hover (`hover:bg-gray-50/50`) and a strict vertical padding limit (e.g., `py-3` at most).

## 5. Summary Checklist for New Additions

Before merging or finalizing a design change, ensure:
1. [ ] Are you using `bg-jira-*`, `text-jira-*`, and `border-jira-*` instead of Tailwind defaults?
2. [ ] Are corners tight (`rounded-sm` or `rounded`) instead of heavily rounded?
3. [ ] Are inputs and buttons explicitly defined with Jira focus states and borders?
4. [ ] Is the primary text `text-jira-text` and descriptive/label text `text-jira-text-subtle`?
5. [ ] Do modals have a backdrop-blur and a clear white surface with a standard shadow?
