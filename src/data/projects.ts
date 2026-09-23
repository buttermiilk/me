export type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  href: string;
  live?: string;
  caseStudy?: string;
  art: 'etoh' | 'taiko' | 'aoki' | 'nixos';
  image: string;
  imageAlt: string;
  accent: string;
  year?: string;
};

export const projects: Project[] = [
  {
    title: 'EToH Kit (port)',
    category: 'mcfunction / game',
    description: 'Partially ported Eternal Towers of Hell tower building kit for Minecraft, with the use of datapacks and resource packs.',
    tags: ['Minecraft', 'mcfunction'],
    href: 'https://github.com/buttermiilk/etohkit-mc',
    art: 'etoh',
    image: '/graphics/projects/etoh-minecraft-port.webp',
    imageAlt: 'Minecraft tower built with the EToH kit port',
    accent: 'green',
  },
  {
    title: 'osu!taiko storyboarder',
    category: 'tool / game',
    description: 'An improved version of another osu!taiko storyboarder that\'s about 9 years old. GUI and safeguards included.',
    tags: ['Python', 'PySide6'],
    href: 'https://github.com/buttermiilk/taiko-sb',
    art: 'taiko',
    image: '/graphics/projects/taiko-sb-tool.webp',
    imageAlt: 'osu!taiko storyboarder application showing its effects and generated sections',
    accent: 'yellow',
  },
  {
    title: 'Aoki',
    category: 'discord / app',
    description: 'Small footprint multi-purpose Discord bot to spice up your Discord experiences.',
    tags: ['TypeScript', 'Discord'],
    href: 'https://github.com/ProjectMewo/Aoki',
    art: 'aoki',
    image: '/graphics/projects/aoki.webp',
    imageAlt: 'Aoki Discord bot displaying an anime search result',
    accent: 'aqua',
  },
  {
    title: 'nixos',
    category: 'configuration / personal',
    description: 'Personal NixOS configurations and the mess I decided to flow with to make my lappy at least feel like home.',
    tags: ['Nix', 'dotfiles'],
    href: 'https://github.com/buttermiilk/nixos',
    art: 'nixos',
    image: '/graphics/projects/nixos.webp',
    imageAlt: 'NixOS configuration open in a terminal editor',
    accent: 'purple',
  },
];
