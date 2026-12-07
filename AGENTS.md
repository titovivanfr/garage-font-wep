## Frontend Architecture and Design System

This is an existing application. Extend its frontend architecture and design system; do not replace them with a new visual language or structure.

### Before Changing UI

- Inspect the existing frontend structure, components, styles, themes, colors, typography, spacing, borders, shadows, layouts, and responsive patterns.
- Search for reusable components before creating a new one.
- Follow the existing folder structure, naming conventions, state management, routing, data fetching, and styling patterns.
- Use the current codebase as the source of truth for established design and architecture decisions.

### Reuse and Abstractions

- Reuse existing buttons, inputs, cards, navigation, dialogs, form patterns, loading states, and empty states whenever possible.
- If a repeated UI pattern has no suitable component, create one in the appropriate shared location.
- Prefer configurable props and variants over duplicated components.
- Do not over-engineer one-off abstractions; extract components when reuse, consistency, or maintainability justify it.
- Before changing a shared component, inspect all its usages and preserve backward compatibility where reasonably possible.

### Design System

- Match the established visual language in every new page and component.
- Reuse existing design tokens, color variables, typography, spacing, sizing, radii, shadows, breakpoints, transitions, and light/dark theme behavior.
- Do not hardcode isolated design values when an existing token or variable applies.
- Add a new design token to the existing design system only when it is genuinely necessary.
- Preserve consistent alignment, proportions, hierarchy, component dimensions, and hover, focus, active, disabled, loading, and error states.
- Use a mobile-first approach: design and implement the narrow viewport experience first, then enhance it with responsive breakpoints for larger screens.
- Verify responsive behavior and accessibility on mobile, tablet, and desktop sizes.

### Code Quality

- Keep changes minimal, modular, type-safe, reusable, and consistent with project conventions.
- Avoid duplicate code, monolithic components, inline styles when shared styling is used, unnecessary dependencies, and unrelated refactoring.
- Do not rewrite existing architecture without a clear technical reason.

### Final Review

Before completing a frontend task, verify:

1. Existing components and patterns were reused where applicable.
2. The implementation follows the current design system and matches the rest of the application.
3. No unnecessary duplicate components or abstractions were introduced.
4. Existing architecture and component APIs were preserved.
5. The UI works across screen sizes and includes appropriate interaction and accessibility states.
6. Other pages and component usages were not broken.
