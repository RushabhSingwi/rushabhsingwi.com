/**
 * The cover: the room. Four objects, four proofs.
 * `spot` = hotspot position on photos.deskRoom (% of width/height).
 */

export const room = {
  caption: '17:47 · 8 Nov 2026 · Diwali',
  title: 'This is where I build Ravix.',
  titleSoft: 'Everything else is somewhere in this room.',
  intro:
    'I’m Rushabh — an engineer who became a co-founder, now President at Ravi. Between Pune and Bangalore. Still working out the rest.',
};

export const chapters = [
  { n: '01', id: 'work', object: 'The laptop', meaning: 'what I’m building', spot: { x: 89, y: 55 } },
  { n: '02', id: 'setup', object: 'The Mac mini', meaning: 'what it’s built on', spot: { x: 52, y: 57.5 } },
  { n: '03', id: 'goal', object: 'The pegboard', meaning: 'what I’m working towards', spot: { x: 31, y: 35 } },
  { n: '04', id: 'hello', object: 'The locked screen', meaning: 'how to reach me', spot: { x: 61.5, y: 51 } },
] as const;

export const colophon = {
  title: 'Say hello.',
  body: 'Building something interesting? Have something to share? Let’s talk.',
  lockPrompt: 'Enter password for Rushabh',
  lockReply: 'Nice try. Here’s a video call instead →',
  lockAbsurd: 'Close enough. Absurd edition unlocked.',
  lockSane: 'Back to normal. Mostly.',
  set: 'Set in Fraunces and IBM Plex Mono.',
  photos: 'Photographs mine. The Ferrari isn’t.',
  influences: 'Made under the influence of iced coffee, Naruto, Jujutsu Kaisen, Demon Slayer, Solo Leveling, Marvel, and Valorant.',
  built: 'Built with Astro. No tracking.',
  revision: 'Next revision: next birthday.',
};
