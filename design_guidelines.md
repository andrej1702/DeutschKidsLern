# Design Guidelines: German Learning App for Children (6-12 Years)

## Design Approach
**Hybrid Educational Approach**: Drawing inspiration from Duolingo's engagement patterns and Khan Academy's learning clarity, combined with Linear's modern minimalism to appeal to early teenagers. Focus on learning efficiency while maintaining visual interest.

**Key Principles**:
- Clean, uncluttered interfaces prioritizing learning content
- Playful without being childish (early teen aesthetic)
- Immediate visual feedback on correctness
- Clear progression and structure

## Typography System

**Font Families** (Google Fonts via CDN):
- Primary: 'Inter' (UI elements, navigation, buttons)
- Content/Exercises: 'DM Sans' (exercise text, answers, examples)

**Hierarchy**:
- Page Titles: 2.5rem (40px), bold
- Section Headings: 1.75rem (28px), semibold
- Chapter Titles: 1.25rem (20px), medium
- Exercise Text: 1.125rem (18px), regular (larger for readability)
- Helper Text: 0.875rem (14px), regular
- Button Text: 1rem (16px), medium

## Layout System

**Spacing Primitives**: Tailwind units of 3, 4, 6, 8, 12, 16
- Micro spacing (gaps, padding): p-3, gap-4
- Component spacing: p-6, mb-8
- Section spacing: py-12, px-8
- Large breathing room: py-16, gap-12

**Grid Structure**:
- Main container: max-w-6xl mx-auto
- 3-column grid for main topic cards (grid-cols-1 md:grid-cols-3)
- Chapter selection: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Exercise area: Single column, max-w-3xl for focus

## Component Library

### Navigation
- Top bar with app logo/name (left), always-visible translation widget (right)
- Breadcrumb navigation showing: Home > Topic > Chapter
- Back button to return to previous level

### Main Menu (Home Screen)
- Hero section with welcoming headline: "Lerne Deutsch spielend!" (h-48 to h-64)
- Three large topic cards in grid (each 300-400px height):
  - "Artikel lernen" (der, die, das)
  - "Präpositionen" (im, auf, in...)
  - "Verben konjugieren"
- Each card: Icon (Heroicons), title, brief description, "Los geht's!" button
- Progress indicator on each card showing completed chapters

### Chapter Selection Screen
- Grid of chapter cards (smaller, 150-200px height)
- Each card: Chapter number, title, completion checkmark if done
- "Start" button on incomplete chapters, "Wiederholen" on completed
- Lockable vs. free-choice clearly indicated

### Exercise Screen Layout
**Fixed Elements**:
- Translation widget (top-right corner, expandable card)
- Timer (top-right, below translation, toggleable on/off)
- Progress bar (showing current question X of Y)

**Main Exercise Area**:
- Example section (top, light background, p-8):
  - "Beispiel:" heading
  - Sample question with filled-in answer
  - Brief explanation text
- Exercise container (centered, max-w-3xl):
  - Question number and total
  - Exercise prompt (large, clear text)
  - Input fields with generous sizing (h-12 minimum)
  - Submit/Check button (prominent, w-full or centered)
- Feedback section (appears after submission):
  - Correct: Green checkmark icon + encouraging message
  - Incorrect: Red X icon + correction + explanation

**Bottom Fixed Bar**:
- "Vorherige" and "Nächste" navigation buttons
- "Kapitel beenden" button (generates PDF)

### Translation Widget
- Compact card (w-80) when collapsed, showing icon only
- Expands on click to show:
  - Input field for word/phrase
  - DE→EN / EN→DE toggle buttons
  - Translation result area
  - Optional: pronunciation guide
- Stays visible via fixed positioning (top-right, below header)

### Input Fields
- Large, clear text input boxes (h-12 to h-16)
- Placeholder text in lighter weight
- Focus state with prominent border
- Auto-focus on first input when exercise loads
- Keyboard navigation support

### Buttons
**Primary Actions** (Submit, Start Chapter):
- Full-width on mobile, centered fixed-width on desktop
- Rounded corners (rounded-lg)
- Generous padding (px-8 py-4)

**Secondary Actions** (Back, Skip):
- Outlined style
- Standard padding (px-6 py-3)

**Navigation** (Previous/Next):
- Icon + text combination
- Positioned in fixed bottom bar

### Feedback Components
- Success state: Green background (light), checkmark icon, encouraging text ("Super!", "Richtig!")
- Error state: Red background (light), X icon, correction text, brief explanation
- Neutral info boxes: Blue background (light) for hints and explanations

### PDF Generation Modal
- Appears after "Kapitel beenden" clicked
- Shows: "Deine Übungen werden vorbereitet..."
- Progress spinner
- Auto-downloads when ready, confirmation message
- "Zurück zur Kapitelauswahl" button

## Visual Elements

### Icons
Use Heroicons via CDN for:
- Topic cards (academic-cap, book-open, language icons)
- Navigation (arrow-left, arrow-right, home)
- Feedback (check-circle, x-circle)
- Timer (clock)
- Translation (language, globe)
- PDF download (document-arrow-down)

### Progress Indicators
- Circular progress rings on topic cards showing completion %
- Linear progress bar in exercises showing question number
- Checkmarks on completed chapters

### Cards
- Rounded corners (rounded-xl for topic cards, rounded-lg for chapters)
- Subtle shadows (shadow-md on hover, shadow-sm default)
- Clear padding (p-6 for content)
- Hover state: slight elevation increase (shadow-lg)

## Responsive Behavior

**Desktop (lg+)**:
- 3-column topic grid
- Translation widget fixed top-right
- Exercise area centered with max-width
- Side margins for breathing room

**Tablet (md)**:
- 2-column grids where applicable
- Translation widget remains fixed
- Slightly reduced spacing

**Mobile (base)**:
- Single column stacks
- Translation widget becomes overlay/modal
- Full-width inputs and buttons
- Reduced padding (p-4 instead of p-6)

## Animations
Minimal, purposeful animations only:
- Fade-in for feedback messages (300ms)
- Smooth transitions for card hover states (200ms)
- Slide-in for translation widget expansion (250ms)
- No distracting scroll animations or parallax

## Accessibility
- High contrast ratios for text (WCAG AA minimum)
- Large, tappable targets (min 44x44px)
- Keyboard navigation for all interactions
- Clear focus indicators
- Screen reader friendly labels
- Language attributes properly set (lang="de" and lang="en" where appropriate)