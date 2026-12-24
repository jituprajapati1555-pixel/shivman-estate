export interface WalkthroughStep {
  id: string;
  start: number;
  end: number;
  title: string;
  description: string;
  cta?: { label: string; href: string };
}

export const walkthroughSteps: WalkthroughStep[] = [
  {
    id: 'gate',
    start: 0,
    end: 12,
    title: 'Welcome at the Gate',
    description:
      'Where Luxury Meets Legacy. Pass through gilded gates into a world crafted for the few.',
  },
  {
    id: 'entrance',
    start: 12,
    end: 28,
    title: 'The Grand Entrance',
    description:
      'A stone driveway lined with lantern light and palm gardens leads you to the private forecourt.',
  },
  {
    id: 'lobby',
    start: 28,
    end: 42,
    title: 'The Lobby',
    description:
      'A double-height grand hall in Italian marble, crowned by a crystal chandelier and gold trim.',
  },
  {
    id: 'living',
    start: 42,
    end: 58,
    title: 'Living Spaces',
    description:
      'Light-filled residences with floor-to-ceiling glass, panoramic city views and timeless finishes.',
  },
  {
    id: 'amenities',
    start: 58,
    end: 72,
    title: 'Amenities',
    description:
      'An infinity pool, a fully-equipped gym and a private clubhouse lounge — reserved for residents.',
  },
  {
    id: 'terrace',
    start: 72,
    end: 86,
    title: 'Sky Terrace',
    description:
      'Rooftop lounge above the city skyline — where every evening ends in gold.',
  },
  {
    id: 'reveal',
    start: 86,
    end: 100,
    title: 'The Complete Picture',
    description:
      'Every detail, one landmark address. This is Shivam Estate.',
    cta: { label: 'Explore Properties', href: '#featured-properties' },
  },
];

export const heroCopy = {
  eyebrow: 'Shivam Estate Presents',
  title: 'Where Luxury Meets Legacy',
  subtitle:
    'A cinematic walkthrough of our flagship residence. Scroll to begin the journey.',
};
