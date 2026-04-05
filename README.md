# dock-ui

Glass-morphism bottom-center dock for React apps. Buttons with keyboard hints, sliders, auto-hide.

![dock-ui in action](screenshot.png)

## Install

Link as a local dependency:

```json
"dock-ui": "link:../dock-ui"
```

Import the styles in your CSS:

```css
@import "dock-ui/styles";
```

## Components

### `<Dock>`

Fixed bottom-center container with auto-hide on idle.

```tsx
<Dock autoHide={10000} zIndex={9999}>
  {/* menus, sliders, hints */}
</Dock>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `autoHide` | `number` | `10000` | Ms before hiding. `0` to disable |
| `zIndex` | `number` | `9999` | Stack order |
| `className` | `string` | | Extra classes (e.g. `dock-hidden`) |

### `<DockMenu>`

Glass pill bar that holds buttons.

```tsx
<DockMenu size="sm">
  <DockButton>...</DockButton>
</DockMenu>
```

### `<DockButton>`

Pill button with optional keyboard shortcut badge.

```tsx
<DockButton active={isPlaying} hotkey="P" size="sm" onClick={toggle}>
  Play
</DockButton>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `active` | `boolean` | `false` | Highlighted state |
| `hotkey` | `string` | | Keyboard badge |
| `size` | `"sm" \| "md"` | `"md"` | Button size |
| `disabled` | `boolean` | | Greyed out |

### `<DockSlider>`

Glass pill with label, range input, and value display.

```tsx
<DockSlider label="Speed" min={0} max={15} value={speed} onChange={setSpeed} accent="#ff6600" />
```

### `<DockHint>`

Small monospace hint text.

```tsx
<DockHint>Scroll to move · Drag to look</DockHint>
```

### `useAutoHide()`

Hook for custom auto-hide behavior.

```tsx
const { visible, show, resetIdle } = useAutoHide({ timeout: 10000 })
```

## Design tokens

- Background: `rgba(0, 0, 0, 0.45)` with `blur(16px)`
- Border: `rgba(255, 255, 255, 0.12)`
- Border radius: `9999px` (full pill)
- Active: white gradient with glow
- Font: system sans for labels, SF Mono for hints/kbd
