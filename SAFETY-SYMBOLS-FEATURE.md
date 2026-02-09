# Safety Symbols Feature

## Overview
Added visual safety symbol imagery using GHS (Globally Harmonized System) hazard pictograms that display automatically during lab safety discussions.

## What Was Added

### 1. Safety Symbols Data
**File**: `data/safety-symbols.ts`

Complete database of 9 GHS hazard pictograms:
- 🧨 Explosive
- 🔥 Flammable
- ⚗️ Oxidizing
- 🗜️ Compressed Gas
- 🧪 Corrosive
- ☠️ Toxic (Skull and crossbones)
- 🫁 Health Hazard
- ⚠️ Irritant
- 🌊 Environmental Hazard

Each symbol includes:
- High-quality image URL from Wikimedia Commons
- Description for middle school level
- List of hazards
- Real-world examples

### 2. Image Support in Chat
**Files Modified**:
- `types/chat.ts` - Added `ChatImage` type and `images` field to `ChatMessage`
- `components/chat/chat-images.tsx` - New component to display images in grid
- `components/chat/chat-message.tsx` - Integrated image display
- `hooks/use-chat.ts` - Added image extraction from AI responses

### 3. Updated System Prompt
**File**: `lib/prompts/system-prompt.ts`

**Added**:
- Complete list of all 9 safety symbol URLs
- Instructions for when to show symbols
- Image embedding format using \`\`\`images block
- Special instructions for Lab Safety module

**AI now shows symbols when**:
- Student asks about safety symbols
- Discussing specific hazards
- During lab safety lessons
- Mentioning dangerous chemicals
- Shows 2-4 symbols at a time (not overwhelming)

## How It Works

### Image Embedding Format
AI embeds images using this syntax in responses:

```
Here are some common hazard symbols you should know:

```images
[
  {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/GHS-pictogram-flamme.svg/240px-GHS-pictogram-flamme.svg.png",
    "alt": "Flammable symbol",
    "caption": "Flammable"
  },
  {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/GHS-pictogram-acid.svg/240px-GHS-pictogram-acid.svg.png",
    "alt": "Corrosive symbol",
    "caption": "Corrosive"
  }
]
```

What does this symbol mean?

```suggestions
["It means flammable", "It means corrosive", "It means toxic", "I need a hint"]
```
```

### Extraction Process

1. **AI Response** → Contains text + \`\`\`images block + \`\`\`suggestions block
2. **Chat Hook** → Extracts images using regex, parses JSON
3. **Message Object** → Stores images array alongside content
4. **Chat Component** → Renders images in grid layout
5. **Display** → Shows 1-3 symbols with captions

### Image Display Component

**Features**:
- Responsive grid (1, 2, or 3 columns based on count)
- Red border matching GHS standard
- White background for symbol visibility
- Square aspect ratio maintained
- Caption below each symbol
- Uses Next.js Image for optimization

## GHS Pictogram Sources

All images sourced from **Wikimedia Commons** (public domain):
- Standardized international safety symbols
- High quality SVG format (240px PNG renders)
- Consistent visual style
- Appropriate for educational use

**References**:
- [GHS Hazard Pictograms - Wikipedia](https://en.wikipedia.org/wiki/GHS_hazard_pictograms)
- [OSHA Hazard Communication](https://www.osha.gov/sites/default/files/publications/OSHA3491QuickCardPictogram.pdf)
- [UNECE GHS Pictograms](https://unece.org/transport/dangerous-goods/ghs-pictograms)
- [PubChem GHS Classification](https://pubchem.ncbi.nlm.nih.gov/ghs/)

## Example Interactions

### Scenario 1: Starting Lab Safety Module
**Student**: "What will we learn today?"

**AI**: "Welcome! Today we'll explore lab safety - the most important chemistry skill! Let's start with safety symbols - these warnings help keep you safe. Can you guess what these symbols mean?"

*[Shows 3 symbols: Flammable, Toxic, Corrosive]*

**Suggestions**: ["Fire hazard?", "Poison warning?", "Show me more", "I don't know"]

### Scenario 2: Identifying Symbols
**Student**: "What does the skull symbol mean?"

**AI**: "Great question! Before I tell you, look at this symbol closely. What do you think a skull and crossbones might warn you about?"

*[Shows Toxic symbol]*

**Suggestions**: ["It means poisonous", "It means dangerous", "It means deadly", "I need a hint"]

### Scenario 3: Comparing Hazards
**Student**: "What's the difference between toxic and corrosive?"

**AI**: "Excellent question! Here are both symbols. One can poison you, the other can burn you. Which do you think is which?"

*[Shows Toxic and Corrosive symbols side by side]*

**Suggestions**: ["Skull is poison", "Both are poison", "I'm not sure", "Tell me more"]

## Benefits

1. **Visual Learning**: Students see the actual symbols they'll encounter
2. **Memorization**: Images make concepts stick better than words alone
3. **Real-World Connection**: These are the actual symbols used in labs
4. **Engagement**: Visual content breaks up text walls
5. **Safety First**: Reinforces that chemistry safety is serious

## Technical Details

### Image Grid Layout
```typescript
// 1 image = full width
// 2 images = 2 columns
// 3+ images = 3 columns
className={`grid gap-3 ${
  images.length === 1 ? 'grid-cols-1' :
  images.length === 2 ? 'grid-cols-2' :
  'grid-cols-3'
}`}
```

### Auto-scroll Integration
Images are included in the scroll trigger dependencies, so the chat automatically scrolls to show new images.

### Next.js Image Optimization
- Uses `unoptimized` flag for external URLs
- Maintains aspect ratio with `object-contain`
- Lazy loading enabled by default

## Future Enhancements

1. **Interactive Symbol Quiz**: Click to identify symbols
2. **Symbol Matching Game**: Drag and drop hazards to symbols
3. **Local Image Hosting**: Download and serve images locally
4. **Symbol Combinations**: Show how multiple hazards are displayed
5. **Laboratory Equipment Images**: Expand beyond symbols
6. **Chemical Structure Diagrams**: For advanced topics
7. **Experiment Demonstrations**: Video or animated content

## Testing

To test the safety symbols feature:

1. Navigate to "Lab Safety & Scientific Method" module
2. Start a lesson
3. Click "Tell me about safety symbols"
4. Observe:
   - AI shows 2-4 symbols
   - Each has a caption
   - Images display in a grid
   - Chat auto-scrolls to show them
   - Suggested replies appear below

Expected AI behavior:
- Shows symbols proactively during safety discussions
- Uses Socratic method: "What do you think this means?"
- Displays symbols before explaining them
- Shows multiple symbols for comparison
- References symbols when discussing lab rules

## Accessibility

- All images have descriptive `alt` text
- Captions provide text backup
- High contrast red borders
- Screen reader friendly

---

**Ready to test on http://localhost:3002!**

The AI will now show safety symbols automatically when discussing lab safety and hazards.
