# Editor UX

## Overview

The Portfolio Maker editor is a mobile-first visual editor that allows users to create professional portfolios without coding.

## Layout

### Desktop (≥ 1024px)

```
┌──────────────────────────────────────────────────┐
│  TopBar: Project | Locale | Device | Save | Export │
├────────┬──────────────────────────┬───────────────┤
│        │                          │               │
│ Library│        Canvas            │   Inspector   │
│        │                          │               │
│ • Sec  │   ┌──────────────────┐   │ ┌───────────┐ │
│ • Temp │   │   Section Hero   │   │ │ Content   │ │
│ • Saved│   └──────────────────┘   │ │ Layout    │ │
│        │   ┌──────────────────┐   │ │ Effects   │ │
│ Search │   │   Section About  │   │ │ Theme     │ │
│ [____] │   └──────────────────┘   │ └───────────┘ │
│        │                          │               │
└────────┴──────────────────────────┴───────────────┘
```

### Mobile (< 768px)

```
┌──────────────────────────────┐
│  TopBar: ☰ | Project | Save   │
├──────────────────────────────┤
│                              │
│        Canvas (Full)         │
│                              │
│   ┌──────────────────┐       │
│   │   Section Hero   │       │
│   └──────────────────┘       │
│   ┌──────────────────┐       │
│   │   Section About  │       │
│   └──────────────────┘       │
│                              │
└──────────────────────────────┘
          │
          ▼
    [FAB Button +]
          │
     ┌────┴────┐
     │         │
 [Drawer]  [Bottom Sheet]
 Library   Inspector
```

## Components

### TopBar
- **Project Name**: Click to rename
- **Locale Switcher**: EN / UA / RU / PL
- **Device Preview**: Desktop / Tablet / Mobile
- **Save Status**: Auto-saving... / Saved / Error
- **Export Button**: Opens export dialog

### Library (Left Sidebar / Drawer)

#### Tabs
- **Sections**: Pre-built section components
- **Templates**: Full page templates
- **Saved**: User's saved custom sections

#### Interactions
- **Search**: Filter by name or tags
- **Drag**: Long-press (mobile) or drag (desktop) to canvas
- **Click**: Append to end of page

#### Section Catalog
- Hero
- Hero 3D (requires WebGL)
- About
- Skills
- Projects
- Experience
- Services
- Pricing
- Testimonials
- Contact
- Footer

### Canvas (Center)

#### Features
- **Live Render**: Same DOM as exported site
- **Selection**: Click to select, outline highlight
- **Hover**: Show section actions (move, duplicate, delete)
- **Drag Reorder**: Visual indicator of drop zone
- **Keyboard Nav**: Tab to navigate, Enter to edit
- **Grid/Snapping**: Optional alignment guides

#### Section Actions (Toolbar)
- **Move Up/Down**: Reorder sections
- **Duplicate**: Clone section with data
- **Hide**: Toggle visibility (eye icon)
- **Lock**: Prevent editing (lock icon)
- **Delete**: Remove with confirmation

### Inspector (Right Sidebar / Bottom Sheet)

#### Tabs

**Content**
- Localized fields with per-locale toggle
- Text inputs, rich text editors
- Media pickers
- Link editors

**Layout**
- Spacing (padding, margin)
- Alignment (left, center, right)
- Columns (1, 2, 3, 4)
- Container width (full, contained)

**Effects**
- Parallax depth (0-10 slider)
- Blur intensity (0-100 slider)
- Enable 3D (checkbox, WebGL required)
- Enable glass (checkbox, backdrop-filter)

**Theme**
- Preset picker (Minimal, Bold, Dark, etc.)
- Color tokens (bg, surface, text, accent)
- Typography (font family, size scale)
- Spacing scale

## Interactions

### Adding a Section

**Desktop**
1. Click or drag section from Library
2. Section appears at insertion point
3. Inspector opens to Content tab
4. Auto-save triggers

**Mobile**
1. Tap FAB button
2. Library drawer slides up
3. Tap section to add
4. Bottom sheet opens with Inspector

### Editing a Section

1. Click/tap section on canvas
2. Section highlights with outline
3. Inspector shows section properties
4. Edit fields
5. Changes appear instantly on canvas
6. Auto-save debounced (1s delay)

### Reordering Sections

**Desktop**
- Drag section handle up/down
- Drop zone indicator appears
- Release to reorder

**Mobile**
- Long-press section (500ms)
- Drag mode activates
- Move up/down with visual feedback
- Release to drop

### Multi-Select

- Hold Shift (desktop) or use multi-select mode (mobile)
- Click/tap multiple sections
- Bulk actions: delete, hide, duplicate

### Undo/Redo

- Keyboard: Ctrl+Z / Ctrl+Shift+Z
- Mobile: Undo/Redo buttons in TopBar
- History: Last 50 actions
- Server snapshots: Every 5 minutes

## Mobile Optimizations

### Touch Targets
- Minimum 44x44px for all interactive elements
- Extra spacing between buttons
- Larger drag handles

### Gestures
- Long-press: Initiate drag (500ms)
- Swipe: Navigate sections
- Pinch: Zoom canvas (optional)

### Layout
- Library → Left drawer (swipe from left)
- Inspector → Bottom sheet (swipe up)
- FAB → Add sections (bottom-right)

### Keyboard
- Respect safe area insets
- Use `100dvh` for full height
- Keyboard avoidance for input fields

## Accessibility

- **Keyboard Navigation**: All actions accessible via keyboard
- **Focus States**: Clear visible focus indicators
- **ARIA Labels**: Descriptive labels for screen readers
- **Color Contrast**: WCAG AA compliance
- **Reduced Motion**: Disable animations when preferred

## Performance

- **Virtual Scrolling**: For long section lists
- **Lazy Loading**: Load section previews on demand
- **Debounced Save**: 1s delay after last change
- **Optimistic Updates**: Instant UI feedback
- **Background Sync**: Queue changes when offline

## Error Handling

- **Validation**: Inline validation with error messages
- **Save Conflicts**: Detect concurrent edits, offer merge
- **Network Errors**: Retry with exponential backoff
- **Offline Mode**: Queue changes, sync when online
