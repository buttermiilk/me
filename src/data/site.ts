export const site = {
  name: 'miilk',
  title: 'exploring then keeping notes',
  description: 'A personal corner for projects, writing, design, and other curiosities.',
  github: 'https://github.com/buttermiilk',
  x: 'https://x.com/buttermiilk_',
  twitch: 'https://twitch.tv/buttermiilk_',
  discord: 'https://discord.com/users/586913853804249090',
  spotify: 'https://open.spotify.com/user/31hw5nmofqafa7o7ydbymzclhcvq',
  spotifyPlaylist: 'https://open.spotify.com/playlist/6FaSc8gfhIF47uBg6W4yED',
};

export const socialLinks: { label: 'GitHub' | 'X' | 'Twitch' | 'Discord'; href: string }[] = [
  { label: 'GitHub', href: site.github },
  { label: 'X', href: site.x },
  { label: 'Twitch', href: site.twitch },
  { label: 'Discord', href: site.discord },
];

export const nav = [
  { label: 'home', href: '/' },
  { label: 'projects', href: '/projects/' },
  { label: 'blog', href: '/blog/' },
  { label: 'about', href: '/about/' },
];
