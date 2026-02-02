'use client';

import { useState } from 'react';

const species = [
  'Wolf', 'Fox', 'Cat', 'Dog', 'Dragon', 'Sergal', 'Protogen', 'Rabbit', 'Deer', 'Otter',
  'Husky', 'Shiba Inu', 'Tiger', 'Lion', 'Lynx', 'Raccoon', 'Red Panda', 'Hyena', 'Bat', 'Owl',
  'Shark', 'Dolphin', 'Gryphon', 'Phoenix', 'Kobold', 'Wickerbeast', 'Dutch Angel Dragon', 'Synth'
];

const primaryColors = [
  'Crimson Red', 'Ocean Blue', 'Forest Green', 'Sunset Orange', 'Royal Purple', 'Midnight Black',
  'Snow White', 'Golden Yellow', 'Hot Pink', 'Teal', 'Silver Gray', 'Brown', 'Cream', 'Lavender'
];

const secondaryColors = [
  'White markings', 'Black accents', 'Gold highlights', 'Neon cyan glow', 'Pink spots',
  'Rainbow gradient', 'Teal stripes', 'Purple tips', 'Red underbelly', 'Blue paw pads'
];

const personalities = [
  'Shy but caring', 'Energetic and playful', 'Mysterious loner', 'Protective guardian',
  'Chaotic gremlin', 'Wise mentor', 'Curious explorer', 'Laid-back chill', 'Dramatic diva',
  'Soft and sleepy', 'Mischievous trickster', 'Brave adventurer', 'Artistic dreamer', 'Tech nerd'
];

const accessories = [
  'Collar with bell', 'Goggles', 'Cybernetic arm', 'Flower crown', 'Bandana', 'Piercings',
  'Glasses', 'Scarf', 'Wings (mechanical)', 'Hoodie', 'Leather jacket', 'Cape', 'Headphones',
  'Glowing tattoos', 'Spiked bracelet', 'Bow tie', 'Top hat', 'Rainbow pride pin'
];

const specialFeatures = [
  'Heterochromia (different colored eyes)', 'Fluffy tail', 'Extra fluffy ears', 'Bioluminescent markings',
  'Battle scars', 'Freckles', 'Heart-shaped nose', 'Split coloration', 'Starry fur pattern',
  'Celestial theme', 'Elemental powers (fire)', 'Elemental powers (water)', 'Shapeshifter', 'Tiny horns'
];

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

interface Fursona {
  species: string;
  primaryColor: string;
  secondaryColor: string;
  personality: string;
  accessory: string;
  specialFeature: string;
}

export default function Home() {
  const [fursona, setFursona] = useState<Fursona | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generate = () => {
    setIsGenerating(true);
    // Fun animation delay
    setTimeout(() => {
      setFursona({
        species: randomItem(species),
        primaryColor: randomItem(primaryColors),
        secondaryColor: randomItem(secondaryColors),
        personality: randomItem(personalities),
        accessory: randomItem(accessories),
        specialFeature: randomItem(specialFeatures),
      });
      setIsGenerating(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 text-white">
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            🐾 Fursona Generator
          </h1>
          <p className="text-lg text-purple-200">
            Discover your unique fursona! Click the button to generate a random character idea.
          </p>
        </header>

        <div className="flex justify-center mb-10">
          <button
            onClick={generate}
            disabled={isGenerating}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 rounded-full text-xl font-bold shadow-lg shadow-purple-500/30 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? '✨ Generating...' : '🎲 Generate Fursona!'}
          </button>
        </div>

        {fursona && (
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-2xl animate-fade-in">
            <h2 className="text-2xl font-bold text-center mb-6 text-cyan-300">
              ✨ Your Fursona ✨
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                <span className="text-2xl">🦊</span>
                <div>
                  <span className="text-purple-300 text-sm">Species</span>
                  <p className="font-semibold text-lg">{fursona.species}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                <span className="text-2xl">🎨</span>
                <div>
                  <span className="text-purple-300 text-sm">Primary Color</span>
                  <p className="font-semibold text-lg">{fursona.primaryColor}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                <span className="text-2xl">✨</span>
                <div>
                  <span className="text-purple-300 text-sm">Markings</span>
                  <p className="font-semibold text-lg">{fursona.secondaryColor}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                <span className="text-2xl">💜</span>
                <div>
                  <span className="text-purple-300 text-sm">Personality</span>
                  <p className="font-semibold text-lg">{fursona.personality}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                <span className="text-2xl">👕</span>
                <div>
                  <span className="text-purple-300 text-sm">Accessory</span>
                  <p className="font-semibold text-lg">{fursona.accessory}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                <span className="text-2xl">⭐</span>
                <div>
                  <span className="text-purple-300 text-sm">Special Feature</span>
                  <p className="font-semibold text-lg">{fursona.specialFeature}</p>
                </div>
              </div>
            </div>

            <p className="text-center text-purple-300 mt-6 text-sm">
              Don&apos;t like it? Generate again until you find the perfect 'sona!
            </p>
          </div>
        )}

        <footer className="text-center mt-12 text-purple-400 text-sm">
          Made with 💜 by fern 🌿
        </footer>
      </div>
    </div>
  );
}
