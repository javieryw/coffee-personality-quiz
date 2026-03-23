export type PersonalityType =
  | "bold-adventurer"
  | "sweet-enthusiast"
  | "zen-minimalist"
  | "social-butterfly"
  | "artisan-snob"
  | "practical-pragmatist";

export interface Personality {
  id: PersonalityType;
  name: string;
  coffee: string;
  tagline: string;
  image: string;
}

export interface Answer {
  emoji: string;
  text: string;
  personality: PersonalityType;
}

export interface Question {
  question: string;
  answers: Answer[];
}

export const personalities: Record<PersonalityType, Personality> = {
  "bold-adventurer": {
    id: "bold-adventurer",
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    image: "/bold-adventurer.jpg",
  },
  "sweet-enthusiast": {
    id: "sweet-enthusiast",
    name: "Sweet Enthusiast",
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
    image: "/sweet-enthusiast.jpg",
  },
  "zen-minimalist": {
    id: "zen-minimalist",
    name: "Zen Minimalist",
    coffee: "Black Coffee, Single Origin",
    tagline: "Simple. Clean. Perfect.",
    image: "/zen-minimalist.jpg",
  },
  "social-butterfly": {
    id: "social-butterfly",
    name: "Social Butterfly",
    coffee: "Cappuccino",
    tagline: "Coffee is better with company",
    image: "/social-butterfly.jpg",
  },
  "artisan-snob": {
    id: "artisan-snob",
    name: "Artisan Snob",
    coffee: "Pour-Over, Single Origin",
    tagline: "You know what you like",
    image: "/artisan-snob.jpg",
  },
  "practical-pragmatist": {
    id: "practical-pragmatist",
    name: "Practical Pragmatist",
    coffee: "Large Drip, Whatever's Fresh",
    tagline: "Just make it work",
    image: "/practical-pragmatist.jpg",
  },
};

export const questions: Question[] = [
  {
    question: "You find a mysterious door in your house you've never noticed. What do you do?",
    answers: [
      { emoji: "🚪", text: "Kick it open immediately", personality: "bold-adventurer" },
      { emoji: "🍰", text: "Hope there's snacks inside", personality: "sweet-enthusiast" },
      { emoji: "🧘", text: "Sit and contemplate its meaning", personality: "zen-minimalist" },
      { emoji: "📱", text: "Text your group chat about it", personality: "social-butterfly" },
      { emoji: "🔍", text: "Inspect the craftsmanship of the hinges", personality: "artisan-snob" },
      { emoji: "🔧", text: "Check if it leads somewhere useful", personality: "practical-pragmatist" },
    ],
  },
  {
    question: "You're given a superpower, but only on Tuesdays. Which do you pick?",
    answers: [
      { emoji: "⚡", text: "Super strength", personality: "bold-adventurer" },
      { emoji: "🌈", text: "Everything you touch tastes amazing", personality: "sweet-enthusiast" },
      { emoji: "🫥", text: "Invisibility", personality: "zen-minimalist" },
      { emoji: "🗣️", text: "Mind reading", personality: "social-butterfly" },
      { emoji: "⏳", text: "Time travel (but only to witness historical craftsmanship)", personality: "artisan-snob" },
      { emoji: "🧠", text: "Instant problem-solving", personality: "practical-pragmatist" },
    ],
  },
  {
    question: "Pick a color that doesn't exist yet:",
    answers: [
      { emoji: "🔥", text: "Aggressive Orange (it hums)", personality: "bold-adventurer" },
      { emoji: "🍬", text: "Liquid Pink (it tastes like cotton candy)", personality: "sweet-enthusiast" },
      { emoji: "🤍", text: "Transparent White (barely there)", personality: "zen-minimalist" },
      { emoji: "💜", text: "Warm Purple (makes everyone smile)", personality: "social-butterfly" },
      { emoji: "🖤", text: "Vintage Gold (only visible to those with taste)", personality: "artisan-snob" },
      { emoji: "🔵", text: "Efficient Blue (just works)", personality: "practical-pragmatist" },
    ],
  },
  {
    question: "You're stranded on a desert island. What's your first move?",
    answers: [
      { emoji: "🏊", text: "Swim out to explore the reef", personality: "bold-adventurer" },
      { emoji: "🥥", text: "Find the sweetest fruit immediately", personality: "sweet-enthusiast" },
      { emoji: "🧎", text: "Meditate and assess the situation", personality: "zen-minimalist" },
      { emoji: "🔥", text: "Build a signal fire to attract people", personality: "social-butterfly" },
      { emoji: "🏗️", text: "Craft the most elegant shelter possible", personality: "artisan-snob" },
      { emoji: "📋", text: "Make a prioritized survival checklist", personality: "practical-pragmatist" },
    ],
  },
  {
    question: "An alien asks you to describe humanity in one word. You say:",
    answers: [
      { emoji: "💥", text: '"Relentless"', personality: "bold-adventurer" },
      { emoji: "🎉", text: '"Delightful"', personality: "sweet-enthusiast" },
      { emoji: "🌌", text: '"Searching"', personality: "zen-minimalist" },
      { emoji: "💬", text: '"Connected"', personality: "social-butterfly" },
      { emoji: "🎨", text: '"Creative"', personality: "artisan-snob" },
      { emoji: "🛠️", text: '"Resourceful"', personality: "practical-pragmatist" },
    ],
  },
  {
    question: "What's your dream room in a house that defies physics?",
    answers: [
      { emoji: "🌋", text: "A room with a controlled volcano view", personality: "bold-adventurer" },
      { emoji: "🍫", text: "A room where the walls are edible", personality: "sweet-enthusiast" },
      { emoji: "☁️", text: "A room that's just floating in clouds", personality: "zen-minimalist" },
      { emoji: "🪩", text: "A room that's always hosting a dinner party", personality: "social-butterfly" },
      { emoji: "📚", text: "A room with every first-edition book ever made", personality: "artisan-snob" },
      { emoji: "🚪", text: "A room with a door to anywhere you need to go", personality: "practical-pragmatist" },
    ],
  },
  {
    question: "Pick a way to travel through time:",
    answers: [
      { emoji: "🚀", text: "Cannonball through a wormhole", personality: "bold-adventurer" },
      { emoji: "🛁", text: "A warm bubble bath that slowly dissolves into the past", personality: "sweet-enthusiast" },
      { emoji: "🧘", text: "Deep meditation until time just... shifts", personality: "zen-minimalist" },
      { emoji: "👫", text: "A group road trip through a time portal", personality: "social-butterfly" },
      { emoji: "⌚", text: "A hand-wound antique watch, obviously", personality: "artisan-snob" },
      { emoji: "⏩", text: "Press a button. Done.", personality: "practical-pragmatist" },
    ],
  },
];
