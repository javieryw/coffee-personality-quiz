# Coffee Personality Quiz - Requirements

## Personality → Coffee Pairings (6 results)

| Personality | Coffee | Tagline |
|---|---|---|
| Bold Adventurer | Double Espresso | "You live for intensity" |
| Sweet Enthusiast | Caramel Latte | "Life's too short for bitter" |
| Zen Minimalist | Black Coffee, Single Origin | "Simple. Clean. Perfect." |
| Social Butterfly | Cappuccino | "Coffee is better with company" |
| Artisan Snob | Pour-Over, Single Origin | "You know what you like" |
| Practical Pragmatist | Large Drip, Whatever's Fresh | "Just make it work" |

## Result Display

- **Style:** Single recommendation (Option A)
- Show the user's top personality match with its coffee recommendation
- Example: "You're a Bold Adventurer! Your coffee: Double Espresso."

## Visual Style

- **Style 3: Bold & Dramatic**
- Dark background (#0a0a0a)
- High contrast typography
- Orange/gold gradient accents (#ff6b35 → #f7c948)
- Strong, modern typography (Space Grotesk or similar)
- Bordered cards on dark backgrounds
- Numbered answer options with accent-colored numbers

## Images

- Result images included for each personality
- Located in `/public/` folder:
  - `bold-adventurer.jpg`
  - `sweet-enthusiast.jpg`
  - `zen-minimalist.jpg`
  - `social-butterfly.jpg`
  - `artisan-snob.jpg`
  - `practical-pragmatist.jpg`
- Note: Current images are placeholders - can be swapped for actual coffee photos later

## Icons

- Emoji icons next to each answer option for visual polish

## Quiz Questions (7 questions, Abstract & Quirky style)

### Q1: You find a mysterious door in your house you've never noticed. What do you do?
- 🚪 Kick it open immediately → Bold Adventurer
- 🍰 Hope there's snacks inside → Sweet Enthusiast
- 🧘 Sit and contemplate its meaning → Zen Minimalist
- 📱 Text your group chat about it → Social Butterfly
- 🔍 Inspect the craftsmanship of the hinges → Artisan Snob
- 🔧 Check if it leads somewhere useful → Practical Pragmatist

### Q2: You're given a superpower, but only on Tuesdays. Which do you pick?
- ⚡ Super strength → Bold Adventurer
- 🌈 Everything you touch tastes amazing → Sweet Enthusiast
- 🫥 Invisibility → Zen Minimalist
- 🗣️ Mind reading → Social Butterfly
- ⏳ Time travel (but only to witness historical craftsmanship) → Artisan Snob
- 🧠 Instant problem-solving → Practical Pragmatist

### Q3: Pick a color that doesn't exist yet:
- 🔥 Aggressive Orange (it hums) → Bold Adventurer
- 🍬 Liquid Pink (it tastes like cotton candy) → Sweet Enthusiast
- 🤍 Transparent White (barely there) → Zen Minimalist
- 💜 Warm Purple (makes everyone smile) → Social Butterfly
- 🖤 Vintage Gold (only visible to those with taste) → Artisan Snob
- 🔵 Efficient Blue (just works) → Practical Pragmatist

### Q4: You're stranded on a desert island. What's your first move?
- 🏊 Swim out to explore the reef → Bold Adventurer
- 🥥 Find the sweetest fruit immediately → Sweet Enthusiast
- 🧎 Meditate and assess the situation → Zen Minimalist
- 🔥 Build a signal fire to attract people → Social Butterfly
- 🏗️ Craft the most elegant shelter possible → Artisan Snob
- 📋 Make a prioritized survival checklist → Practical Pragmatist

### Q5: An alien asks you to describe humanity in one word. You say:
- 💥 "Relentless" → Bold Adventurer
- 🎉 "Delightful" → Sweet Enthusiast
- 🌌 "Searching" → Zen Minimalist
- 💬 "Connected" → Social Butterfly
- 🎨 "Creative" → Artisan Snob
- 🛠️ "Resourceful" → Practical Pragmatist

### Q6: What's your dream room in a house that defies physics?
- 🌋 A room with a controlled volcano view → Bold Adventurer
- 🍫 A room where the walls are edible → Sweet Enthusiast
- ☁️ A room that's just floating in clouds → Zen Minimalist
- 🪩 A room that's always hosting a dinner party → Social Butterfly
- 📚 A room with every first-edition book ever made → Artisan Snob
- 🚪 A room with a door to anywhere you need to go → Practical Pragmatist

### Q7: Pick a way to travel through time:
- 🚀 Cannonball through a wormhole → Bold Adventurer
- 🛁 A warm bubble bath that slowly dissolves into the past → Sweet Enthusiast
- 🧘 Deep meditation until time just... shifts → Zen Minimalist
- 👫 A group road trip through a time portal → Social Butterfly
- ⌚ A hand-wound antique watch, obviously → Artisan Snob
- ⏩ Press a button. Done. → Practical Pragmatist

## Logic

- Each answer maps to one personality type
- After all 7 questions, tally which personality was selected most
- Display the single top result with its coffee recommendation, tagline, and image
- In case of a tie, pick the first one that reached the highest count
