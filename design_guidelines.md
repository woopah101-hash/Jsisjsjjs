# Birthday Website Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Apple's product launch countdown pages and Google Photos' elegant presentation style. Focus on sophisticated, emotional design befitting a father's milestone birthday celebration.

## Core Design Principles
- **Anticipation-Driven**: Build excitement through countdown mechanics
- **Emotionally Resonant**: Warm, sophisticated aesthetic avoiding childish party themes
- **Content-First**: Photos and messages are the stars, UI is supportive
- **Seamless Transitions**: Smooth reveal from countdown to celebration

## Color Palette

**Pre-Reveal (Countdown State):**
- Background: Deep midnight blue gradient (230 35% 15% to 230 25% 8%)
- Text: Warm white (45 15% 95%)
- Accent: Champagne gold (40 60% 70%)
- Timer elements: Soft amber (35 80% 75%)

**Post-Reveal (Celebration State):**
- Background: Warm charcoal (25 8% 18%)
- Primary: Rich burgundy (0 45% 35%)
- Accent: Copper gold (30 65% 60%)
- Text: Cream white (40 20% 92%)

## Typography
- **Headings**: Playfair Display (serif, elegant) - 400, 600
- **Body**: Inter (clean, readable) - 400, 500
- **Display (Countdown)**: Space Mono (monospace) - 700
- **Sizes**: Hero 4xl-6xl, Subheadings xl-2xl, Body base-lg

## Layout System
**Spacing Units**: Consistent use of 4, 8, 16, 24 for rhythm and harmony

**Pre-Reveal Layout:**
- Full viewport centered countdown (100vh)
- Vertical stack: Dad's name → Countdown timer → Date/location
- Generous spacing (py-24, gap-8)

**Post-Reveal Layout:**
- Fixed header with navigation controls
- Full-screen slideshow container (90vh)
- Message overlay panel (slide-in from bottom)
- Photo navigation (left/right arrows, thumbnails)

## Component Library

**Countdown Timer:**
- Large monospace digits in grid (days:hours:mins:secs)
- Each unit in card with subtle glow effect
- Labels beneath each number
- Pulsing animation on seconds

**Photo Slideshow:**
- Full-bleed image display with Ken Burns subtle zoom
- Elegant fade transitions (800ms)
- Navigation arrows (opacity on hover)
- Thumbnail strip along bottom
- Image counter (e.g., "3 of 24")

**Message Display:**
- Semi-transparent overlay panel (backdrop-blur)
- Slide-up animation from bottom
- Message text in serif font
- Author name in italics
- Toggle button to show/hide

**Upload Interface:**
- Drag-and-drop zone with dashed border
- Preview grid of uploaded photos
- Reorder capability (drag handles)
- Add message modal with textarea

**Background Music Player:**
- Minimal floating control (bottom-right)
- Play/pause and volume only
- Auto-muted on load (user activates)

## Animation & Interactions
- **Countdown Reveal**: Dramatic fade-out of countdown, fade-in of slideshow (2s transition)
- **Photo Transitions**: Crossfade with subtle scale (0.8s)
- **Message Panel**: Slide up from bottom with ease-out
- **Navigation**: Gentle opacity shifts, no jarring movements
- **Loading State**: Elegant spinner during photo loads

## Images
**Hero State**: No traditional hero image - countdown timer IS the hero element
**Post-Reveal**: User-uploaded birthday photos become the hero content in full-screen slideshow format

**Suggested Placeholder Images (for demo):**
- 6-8 family/celebration photos
- Portrait and landscape mix
- High-quality, warm-toned images
- Las Vegas landmarks optional for local flavor

## Responsive Behavior
- **Desktop**: Full slideshow experience, side-by-side message panel option
- **Tablet**: Stacked layout, full-width slideshow
- **Mobile**: Vertical orientation, swipe gestures for navigation, simplified controls

## Special Features
- **Timezone Handling**: All timing based on Las Vegas (PDT/PST) regardless of viewer location
- **State Persistence**: Remember which photos viewed, last message read
- **Share Functionality**: Generate shareable link to specific photo/message
- **Admin Panel**: Simple password-protected area to add/remove content post-launch

## Accessibility
- Dark mode optimized (default state)
- High contrast text overlays on photos
- Keyboard navigation through slideshow
- Alt text prompts for uploaded photos
- Focus indicators on interactive elements

## Visual Hierarchy
1. Countdown timer (pre-reveal) / Current photo (post-reveal)
2. Birthday message text
3. Navigation controls
4. Metadata (photo count, music controls)

This design creates a sophisticated, emotionally powerful birthday experience that builds anticipation and delivers a memorable reveal at the perfect moment.