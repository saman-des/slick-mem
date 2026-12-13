# Native rulebook

The designs in this repo are built with HeroUI **web** components, but the real
app will be built with HeroUI **Native**. So every screen may only use pieces
that developers can rebuild in Native.

**Rule:** before using a HeroUI web component, find it in the "Allowed" table.
If it is not there, do not use it.

Source: HeroUI's own component lists, read on 2026-11-28 (web: 3.2.8 docs
shipped in `node_modules/@heroui/react/docs`; Native: `docs/heroui-native-llms.txt`).
The web-to-Native pairing below was matched by name and description. Confirm a
pairing with the HeroUI Native tools before relying on a component's exact
behaviour.

## Allowed: exists in both

| Use this (web) | Native equivalent |
|---|---|
| Accordion | Accordion |
| Alert | Alert |
| Avatar | Avatar |
| Button | Button |
| Card | Card |
| Checkbox | Checkbox |
| Chip | Chip |
| CloseButton | CloseButton |
| Description | Description |
| Dropdown | Menu |
| FieldError | FieldError |
| Input | Input |
| InputGroup | InputGroup |
| InputOTP | InputOTP |
| Label | Label |
| Link | LinkButton |
| Modal | Dialog |
| Popover | Popover |
| RadioGroup | RadioGroup |
| ScrollShadow | ScrollShadow |
| SearchField | SearchField |
| Select | Select |
| Separator | Separator |
| Sheet | BottomSheet |
| Skeleton | Skeleton, SkeletonGroup |
| Slider | Slider |
| Spinner | Spinner |
| Surface | Surface |
| Switch | Switch |
| Tabs | Tabs |
| TagGroup | TagGroup |
| TextArea | TextArea |
| TextField | TextField |
| Toast | Toast |
| Typography | Text |

## Native-only: build a web stand-in

These exist in Native but not on the web. Compose them from allowed pieces so
they look and behave like Native's version.

| Native component | Web stand-in |
|---|---|
| ControlField | Switch or Checkbox with Label and Description |
| ListGroup | A plain list with Separator rows |
| PressableFeedback | Nothing to build; it is touch feedback |

## Not in HeroUI at all: custom

| Piece | Why |
|---|---|
| Bottom tab bar | In React Native this comes from the navigation library, not HeroUI. `src/screens/home/Dock.tsx` is the design. |
| Navigation bar, back button, screen transitions | Also from the navigation library. |
| Face ID and permission prompts | System sheets; show them as the OS draws them. |

## Not allowed: web only

AlertDialog, Autocomplete, AvatarGroup, Badge, Breadcrumbs, ButtonGroup,
Calendar, CheckboxGroup, ColorArea, ColorField, ColorPicker, ColorSlider,
ColorSwatch, ColorSwatchPicker, ComboBox, DateField, DatePicker,
DateRangePicker, Disclosure, DisclosureGroup, Drawer, ErrorMessage, Fieldset,
Form, Kbd, ListBox, Meter, NumberField, Pagination, ProgressBar,
ProgressCircle, RangeCalendar, Table, TimeField, ToggleButton,
ToggleButtonGroup, Toolbar, Tooltip.

Note: HeroUI Native has a paid Pro tier that adds some of these (Calendar,
DatePicker, NumberField, Stepper and others). They become allowed only if the
developers buy Pro.

## Other rules that keep the handoff clean

- Touch targets are at least 44 pt tall and wide.
- Nothing depends on hover. Phones have none.
- Keep content inside the safe areas (`--safe-top`, `--safe-bottom`).
- App icons come from Nucleo's glass set (SVGs; draw them with react-native-svg). Small arrows and ticks come from Lucide, which also ships a React Native package.
- Animations stay simple: Native animates with a different engine, so complex
  CSS effects will not carry over.

The full accessibility list, and each component with its Native match, is on the
design system page (`/studio/system`).
