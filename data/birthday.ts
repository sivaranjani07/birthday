export interface StoryItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  date: string;
  iconName: string;
}

export interface MemoryItem {
  id: string;
  title: string;
  caption: string;
  imageSrc: string;
  date: string;
  location?: string;
}

export interface LoveReason {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
  message: string;
}

export interface FlipCardData {
  id: number;
  numberTag: string;
  frontIcon: string;
  title: string;
  message: string;
}

export interface QuizQuestionData {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface BirthdayData {
  husbandName: string;
  age: number;
  unlockDateTime: string;
  hero: {
    greeting: string;
    title: string;
    subtitle: string;
    scrollText: string;
  };
  storyTimeline: StoryItem[];
  memories: MemoryItem[];
  loveReasons: LoveReason[];
  flipCards: FlipCardData[];
  quiz: QuizQuestionData[];
  loveLetter: {
    salutation: string;
    intro: string;
    bodyParagraphs: string[];
    closing: string;
    signature: string;
  };
  chapter27: {
    title: string;
    ageNumber: string;
    subtitle: string;
    orbitWords: string[];
    finalQuote: string;
  };
  wishes: string[];
  finalSurprise: {
    teaserTitle: string;
    buttonText: string;
    heartMessage: string;
    birthdayWish: string;
    finalPhotoSrc: string;
    photoCaption: string;
  };
}

export const birthdayData: BirthdayData = {
  husbandName: "My Love",
  age: 27,
  unlockDateTime: "2026-09-02T00:00:00",

  hero: {
    greeting: "Hey Love ❤️",
    title: "Happy Birthday, My Love.",
    subtitle: "Another year of you. Another year of us. And somehow, I still feel lucky every single day.",
    scrollText: "Scroll down, there's more...",
  },

  storyTimeline: [
    {
      id: "beginning",
      tag: "THE BEGINNING",
      title: "The Day Our Story Started",
      subtitle: "It all started with a record note in C Block.",
      description: "It started with something as simple as a record note and a sign in C Block. Neither of us knew that such a small moment would become the beginning of everything. From that little moment to where we are today, we've come a very long way.",
      date: "Milestone 01",
      iconName: "Sparkles",
    },
    {
      id: "first-memory",
      tag: "THE FIRST MEMORY",
      title: "Our First Movie Together",
      subtitle: "June 16 & our first movie.",
      description: "There are so many memories I could choose from, but I'll always remember June 16. It may have been just a normal day, but today, it's one of those little memories that I never want to forget. I hope you haven't forgotten it either. ❤️ Our first movie together — Ponniyin Selvan 2.",
      date: "Milestone 02",
      iconName: "Heart",
    },
    {
      id: "best-days",
      tag: "THE BEST DAYS",
      title: "10 Minutes That Took an Hour",
      subtitle: "When even a few minutes with you felt worth the journey.",
      description: "Just to have a 10-minute conversation and one tea in Alandur, you'd travel for an hour. And for just 20 minutes together at Tiruvanmiyur Beach, somehow the distance never mattered. Somewhere along the way, those little conversations became some of my favourite memories.",
      date: "Milestone 03",
      iconName: "Compass",
    },
    {
      id: "today",
      tag: "TODAY & FOREVER",
      title: "Celebrating 27 Years of You",
      subtitle: "And somehow, we're here.",
      description: "From a record note in C Block to movies, tea, beaches, long rides and our first bike — look at us now. So many little moments have quietly become our story. And if I could go back and live it all again, I'd choose every little beginning, every long journey, and every ordinary day with you. Because my favourite part of this story will always be us. ❤️",
      date: "Chapter 27",
      iconName: "Flame",
    },
  ],

  memories: [
    {
      id: "memory-1",
      title: "Golden Hour Waves",
      caption: "Standing beside you as the sun melted into the ocean. My absolute favorite sunset with my favorite person.",
      imageSrc: "/images/memory-1.jpg",
      date: "Summer Memories",
      location: "By the Coast",
    },
    {
      id: "memory-2",
      title: "Cafe Laughter & Warm Coffee",
      caption: "That random afternoon café date where you made me laugh so hard I almost spilled my cappuccino.",
      imageSrc: "/images/memory-2.jpg",
      date: "Coffee Dates",
      location: "Our Favorite Spot",
    },
    {
      id: "memory-3",
      title: "Road Trip to Nowhere",
      caption: "Hand in hand on the open road with mountain peaks in the distance. Every journey is sweet with you.",
      imageSrc: "/images/memory-3.jpg",
      date: "Mountain Escape",
      location: "Scenic Highway",
    },
    {
      id: "memory-4",
      title: "Candlelit Celebrations",
      caption: "An intimate dinner full of smiles, quiet whispers, and endless reasons to celebrate our love.",
      imageSrc: "/images/memory-4.jpg",
      date: "Special Nights",
      location: "Romantic Evenings",
    },
    {
      id: "memory-5",
      title: "Spring Blossoms & Strolls",
      caption: "Walking under the blooming cherry trees, nowhere to rush, just holding your hand.",
      imageSrc: "/images/memory-5.jpg",
      date: "Spring Days",
      location: "Park Walk",
    },
    {
      id: "memory-6",
      title: "Cozy Winter Evenings",
      caption: "Fireplace glow, warm blankets, hot cocoa, and your arms wrapped around me. Pure peace.",
      imageSrc: "/images/memory-6.jpg",
      date: "Winter Nights",
      location: "Home Sweet Home",
    },
  ],

  loveReasons: [
    {
      id: 1,
      title: "Your Heartwarming Smile",
      subtitle: "It instantly lights up my entire day",
      icon: "😊",
      message: "No matter how chaotic the day is, one genuine smile from you brings immediate warmth and peace to my soul.",
    },
    {
      id: 2,
      title: "Your Silly Sense of Humor",
      subtitle: "Making me laugh until my belly hurts",
      icon: "🤣",
      message: "You have this goofy charm that turns ordinary moments into pure joy. I love how we can be completely ridiculous together.",
    },
    {
      id: 3,
      title: "The Way You Protect & Care",
      subtitle: "My ultimate safe haven",
      icon: "🛡️",
      message: "With you, I feel safe, cherished, and deeply understood. You protect my heart like no one else ever could.",
    },
    {
      id: 4,
      title: "Your Patience & Quiet Grace",
      subtitle: "The steady anchor in my life",
      icon: "⚓",
      message: "You listen with your whole heart, calm my anxieties, and stand patient even when the world gets hectic.",
    },
    {
      id: 5,
      title: "Your Adorable Random Habits",
      subtitle: "All those tiny quirks that make you YOU",
      icon: "✨",
      message: "The cute way you react when you eat your favorite food, your morning routine, and all the little details I secretly adore.",
    },
    {
      id: 6,
      title: "How You Look at Me",
      subtitle: "Like I am your whole world",
      icon: "👁️",
      message: "In a crowded room, your eyes still find mine and make me feel like the most blessed person alive.",
    },
    {
      id: 7,
      title: "Your Endless Kindness",
      subtitle: "Generous to everyone around you",
      icon: "💖",
      message: "The depth of your compassion and how selflessly you care for others makes me respect and love you more every day.",
    },
    {
      id: 8,
      title: "Being My Best Friend",
      subtitle: "My partner in every crime and dream",
      icon: "🤝",
      message: "You're not just my husband—you're my confidant, my travel buddy, my late-night snack partner, and my favorite human.",
    },
  ],

  flipCards: [
    {
      id: 1,
      numberTag: "01",
      frontIcon: "❤️",
      title: "Card One",
      message: "You are my safe place. Among all the people in this world, you're the person who makes me feel like I can simply be myself. ❤️",
    },
    {
      id: 2,
      numberTag: "02",
      frontIcon: "✨",
      title: "Card Two",
      message: "You're not just my husband. You're my favorite person to annoy, laugh with, travel with, eat with, and grow old with.",
    },
    {
      id: 3,
      numberTag: "03",
      frontIcon: "🫶",
      title: "Card Three",
      message: "It's not only the big moments I love. It's the tiny things — your expressions, your silly habits, your random jokes, and all those little things that make you... you.",
    },
    {
      id: 4,
      numberTag: "04",
      frontIcon: "🌙",
      title: "Card Four",
      message: "If I had to choose again, knowing everything I know today, I'd still choose you. Every single time.",
    },
    {
      id: 5,
      numberTag: "05",
      frontIcon: "💌",
      title: "Card Five",
      message: "27 looks good on you. ❤️ And if I get to be beside you, I'd happily watch every chapter that comes after this one.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "Who said 'I love you' first?",
      options: ["You did! (With total confidence)", "I did! (It was overflowing)", "We accidentally said it at the exact same time", "A secret third option!"],
      correctIndex: 1,
      explanation: "My heart couldn't hold it in any longer! ❤️",
    },
    {
      id: 2,
      question: "Who gets angry or moody first?",
      options: ["You (but you look cute doing it)", "Me (I blame hunger!)", "Neither of us, we are angels", "Whoever hasn't had their coffee yet"],
      correctIndex: 1,
      explanation: "Okay fine, hanger is real... but you always know how to calm me down! 😂",
    },
    {
      id: 3,
      question: "Who is more likely to apologize first after a little argument?",
      options: ["You (The sweet gentleman)", "Me (After realizing I was wrong)", "We play rock-paper-scissors", "We just bring out snacks"],
      correctIndex: 0,
      explanation: "You always prioritize us over ego, and I love you so much for that.",
    },
    {
      id: 4,
      question: "Who is the more dramatic one in our relationship?",
      options: ["Definitively you", "100% me (I deserve an Oscar)", "Equal amounts of drama daily", "Only when we pick what to watch on TV"],
      correctIndex: 1,
      explanation: "I bring the drama, you bring the patience! Perfect balance 🎭",
    },
    {
      id: 5,
      question: "Who loves food more?",
      options: ["You (Food is your love language)", "Me (I live for dessert)", "Both of us (Our date nights revolve around food)", "The kitchen fridge"],
      correctIndex: 2,
      explanation: "We are foodies at heart! Trying new food together is our love language 🍕✨",
    },
    {
      id: 6,
      question: "Who says 'I'm fine' when they're definitely NOT fine?",
      options: ["You", "Me", "Both of us when we're stubborn", "No one, we communicate perfectly"],
      correctIndex: 1,
      explanation: "You know me too well... one look at my face and you already know! 🙈❤️",
    },
  ],

  loveLetter: {
    salutation: "My Love,",
    intro: "If I could give you one thing today, it would be the ability to see yourself through my eyes...",
    bodyParagraphs: [
      "You would see how your presence fills every room with warmth, how your laughter echoes like music in my heart, and how your gentle strength makes everything feel manageable.",
      "Over the past years, watching you grow, tackle challenges, and love so deeply has been the greatest privilege of my life. You make me feel cherished in ways I never thought possible.",
      "As you step into your 27th year, I want to promise you that whatever comes—every victory, every quiet night, every adventure—I will be right beside you, cheering for you and loving you more with each passing day.",
    ],
    closing: "Happy Birthday to the person who makes my world a little softer, happier, and infinitely more beautiful.",
    signature: "I love you forever & always, ❤️",
  },

  chapter27: {
    title: "CHAPTER 27",
    ageNumber: "27",
    subtitle: "A brand new chapter.",
    orbitWords: ["Love", "Dreams", "Adventure", "Success", "Laughter", "Us", "Forever"],
    finalQuote: "Let's make this one unforgettable.",
  },

  wishes: [
    "One last thing...",
    "I hope this year gives you everything your heart quietly wishes for.",
    "More happiness.",
    "More success.",
    "More peace.",
    "And a million reasons to smile.",
    "Happy 27th Birthday, My Love. ❤️",
  ],

  finalSurprise: {
    teaserTitle: "Wait... there's one more thing 👀",
    buttonText: "Open Your Final Surprise",
    heartMessage: "You're stuck with me forever. ❤️",
    birthdayWish: "Happy Birthday, My Love.",
    finalPhotoSrc: "/images/final-photo.jpg",
    photoCaption: "To forever and a day with you.",
  },
};
