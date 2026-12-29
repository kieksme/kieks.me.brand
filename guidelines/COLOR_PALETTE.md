# Color Palette

## Brand Colors

The kieks.me GbR color palette consists of primary and secondary colors that work together to create a cohesive visual identity.

## Primary Colors

### Primary Color

*[To be defined: Your primary brand color]*

```text
Name: Primary Brand Color
HEX: #000000
RGB: rgb(0, 0, 0)
CMYK: C:0 M:0 Y:0 K:100
```

**Usage**: Primary buttons, headers, key brand elements

### Secondary Color

*[To be defined: Your secondary brand color]*

```text
Name: Secondary Brand Color
HEX: #FFFFFF
RGB: rgb(255, 255, 255)
CMYK: C:0 M:0 Y:0 K:0
```

**Usage**: Backgrounds, complementary elements

## Selection Colors

The kieks.me brand uses five selection colors that can be used for accents, highlights, and interactive elements.

### Aqua

```text
Name: Aqua
HEX: #00FFDC
RGB: rgb(0, 255, 220)
CMYK: C:100 M:0 Y:14 K:0
```

**Usage**: Bright turquoise/aqua selection color

### Navy

```text
Name: Navy
HEX: #1E2A45
RGB: rgb(30, 42, 69)
CMYK: C:100 M:60 Y:0 K:73
```

**Usage**: Dark blue/navy selection color

### Fuchsia

```text
Name: Fuchsia
HEX: #FF008F
RGB: rgb(255, 0, 143)
CMYK: C:0 M:100 Y:44 K:0
```

**Usage**: Vibrant pink/fuchsia selection color

### Purple

```text
Name: Purple
HEX: #9747FF
RGB: rgb(151, 71, 255)
CMYK: C:41 M:72 Y:0 K:0
```

**Usage**: Pop art accent for stickers, bursts and logo variants. On white it only just reaches 4.5:1, on navy it reaches 3.2:1, so use it for text on white or for large text and graphics

### Deep Purple

```text
Name: Deep Purple
HEX: #7B2FF7
RGB: rgb(123, 47, 247)
CMYK: C:50 M:81 Y:0 K:3
```

**Usage**: Deeper purple for depth and gradients next to Purple. Contrast is 5.8:1 on white and 2.4:1 on navy, so do not use it for text on navy

### Red

```text
Name: Red
HEX: #E8202A
RGB: rgb(232, 32, 42)
CMYK: C:0 M:86 Y:82 K:9
```

**Usage**: Pop art accent for flames, stickers and signal elements. On white it only just reaches 4.5:1, on navy it reaches 3.2:1, so use it for text on white or for large text and graphics

The CMYK values of Purple, Deep Purple, Red and Link are calculated from RGB. Request a color proof before printing them.

## Link Color

### Link

```text
Name: Link
HEX: #C8006F
RGB: rgb(200, 0, 111)
CMYK: C:0 M:100 Y:44 K:22
```

**Usage**: Links on light backgrounds (WCAG AA compliant). Contrast is 5.7:1 on white. Do not use it on navy (2.5:1)

## Color Shades

Color shades provide additional variations of the selection colors for improved contrast and visual hierarchy. These shades were generated using the [Adobe Color Wheel](https://color.adobe.com/create/color-wheel) to ensure professional color harmony.

### Aqua Shades

#### Aqua Medium

```text
Name: Aqua Medium
HEX: #00BFA5
RGB: rgb(0, 191, 165)
CMYK: C:100 M:0 Y:14 K:25
```

**Usage**: Medium aqua shade for better contrast

#### Aqua Dark

```text
Name: Aqua Dark
HEX: #006B5F
RGB: rgb(0, 107, 95)
CMYK: C:100 M:0 Y:11 K:58
```

**Usage**: Dark aqua shade, accessible alternative for links on white background (WCAG AA compliant with 4.5:1 contrast ratio)

### Navy Shades

Navy uses Tailwind's standard numbering system (50=lightest, 900=darkest):

- **Navy 50** (`#F0F2F5`): Very light navy for subtle backgrounds
- **Navy 100** (`#E1E5EB`): Light navy for backgrounds
- **Navy 300** (`#5A6B8C`): Light navy shade for better readability
- **Navy 400** (`#2F4169`): Medium navy shade
- **Navy 500** (`#1E2A45`): Base navy color (default)

**Usage Examples**:
- `bg-navy-50` - Very light background
- `text-navy-300` - Light text
- `bg-navy-500` or `bg-navy` - Base color

### Fuchsia Shades

Fuchsia uses Tailwind's standard numbering system (50=lightest, 900=darkest):

- **Fuchsia 50** (`#FFE6F5`): Very light fuchsia for subtle backgrounds
- **Fuchsia 100** (`#FFCCEB`): Light fuchsia for backgrounds
- **Fuchsia 500** (`#FF008F`): Base fuchsia color (default)
- **Fuchsia 600** (`#BF006B`): Medium fuchsia shade
- **Fuchsia 700** (`#800047`): Dark fuchsia shade

**Usage Examples**:
- `bg-fuchsia-50` - Very light background
- `bg-fuchsia-600` - Medium shade for hover states
- `bg-fuchsia-500` or `bg-fuchsia` - Base color

### Color Generation

The color shades were generated using the [Adobe Color Wheel](https://color.adobe.com/create/color-wheel) to ensure professional color harmony and consistent visual relationships between the base colors and their variations. This tool helps maintain color theory principles while creating accessible color combinations.

## Neutral Colors

### Dark Gray

```text
Name: Dark Gray
HEX: #333333
RGB: rgb(51, 51, 51)
CMYK: C:0 M:0 Y:0 K:80
```

**Usage**: Body text, dark UI elements

### Medium Gray

```text
Name: Medium Gray
HEX: #666666
RGB: rgb(102, 102, 102)
CMYK: C:0 M:0 Y:0 K:60
```

**Usage**: Secondary text, borders

### Light Gray

```text
Name: Light Gray
HEX: #CCCCCC
RGB: rgb(204, 204, 204)
CMYK: C:0 M:0 Y:0 K:20
```

**Usage**: Backgrounds, dividers, subtle elements

## Color Usage Guidelines

### Backgrounds

- **Light Backgrounds**: Use primary dark colors for text and elements
- **Dark Backgrounds**: Use white or light colors for text and elements
- Ensure WCAG AA contrast ratios (4.5:1 for normal text, 3:1 for large text)

### Text

- **Headings**: Primary brand color or dark gray
- **Body Text**: Dark gray (#333333)
- **Links**: Use Link (#C8006F) for links on light backgrounds. Aqua Dark (#006B5F) remains an accessible alternative
- **Link Hover**: Use base Aqua (#00FFDC) for hover states
- **Disabled Text**: Medium gray (#666666)

### Buttons and Interactive Elements

- **Primary Actions**: Primary brand color
- **Secondary Actions**: Secondary brand color or neutral colors
- **Hover States**: Slightly darker or lighter variation
- **Disabled State**: Light gray with reduced opacity

## Accessibility

All color combinations must meet WCAG 2.1 Level AA standards for accessibility:

- Normal text: Minimum contrast ratio of 4.5:1
- Large text (18pt+): Minimum contrast ratio of 3:1
- UI components: Minimum contrast ratio of 3:1

## Color Combinations to Avoid

- Low contrast combinations that fail accessibility standards
- Primary colors on primary colors
- Colors that vibrate when placed together

## Digital Color Management

### Web/Digital

- Use HEX or RGB values
- Test colors on different displays for consistency
- Consider dark mode variations if applicable

### Print

- Use CMYK values
- Request color proofs before final printing
- Be aware that colors may vary between digital and print media

## Color Files

Color palette files are available in multiple formats:

- **ASE** (Adobe Swatch Exchange): `assets/colors/kieksme-palette.ase` (if available)
- **CSS Variables**: `assets/colors/colors.css` for web projects
- **JSON**: `assets/colors/colors.json` for developers and applications
- **Color Swatches**: SVG files in the `colors/` directory

---

*Last updated: 2025*
