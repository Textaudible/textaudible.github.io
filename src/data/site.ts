/**
 * Every product fact on the website lives here, once.
 * Sources: the brief, and the public repository 2musime/textaudible at tag v1.3.0
 * (README.md, docs/INSTALL.md, src/content/help.md, src/voices.ts).
 * Do not add a fact here without a source.
 */

export const SITE_URL = 'https://textaudible.github.io';

export const product = {
  name: 'Textaudible',
  version: '1.3.0',
  promise: 'Your scripts, spoken. On your own computer.',
  summary:
    'Textaudible is offline, on-device AI text-to-speech for content creators. It turns written scripts into spoken audio entirely on your own computer.',
  publisher: 'David TUMUSIME',
  copyright: 'Copyright 2026 David TUMUSIME',
  email: 'tumusimedavid14@gmail.com',
};

const REPO = 'https://github.com/2musime/textaudible';
const TAG = 'v1.3.0';

export const links = {
  repo: REPO,
  tag: TAG,
  releases: `${REPO}/releases`,
  issues: `${REPO}/issues`,
  // TODO(owner): this link works once the app is published in the Microsoft Store.
  store: 'https://apps.microsoft.com/detail/9N85SG5X3W8S',
  install: `${REPO}/blob/${TAG}/docs/INSTALL.md`,
  thirdParty: `${REPO}/blob/${TAG}/THIRD_PARTY_LICENSES.md`,
  licencesDir: `${REPO}/tree/${TAG}/docs/licences`,
  source: (path: string) => `${REPO}/blob/${TAG}/${path}`,
  githubPrivacy:
    'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
};

/** Set to true once the Microsoft Store listing is live, then remove the TODO notes. */
export const STORE_LIVE = false;

/** Support email with a ready-to-fill template. */
export const supportMailto = (() => {
  const subject = 'Textaudible support request';
  const body = [
    'Textaudible version (shown on the About page in the app): ',
    'Windows or Linux version: ',
    'Installed from (Microsoft Store or GitHub): ',
    '',
    'What I did: ',
    'What I expected: ',
    'What happened instead (with the exact wording of any message): ',
    '',
  ].join('\n');
  return `mailto:${product.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
})();

/**
 * From src/content/help.md and src/voices.ts.
 * size: width of the tile in the 6-column bento grid. chips and example are small visual details,
 * and every one is a fact from help.md (the Shopify example is the one help.md uses).
 */
export interface Feature {
  icon: string;
  title: string;
  text: string;
  size: 2 | 3 | 4;
  tone?: 'brand';
  stat?: { value: string };
  chips?: readonly string[];
  example?: { from: string; to: string };
}

export const features: readonly Feature[] = [
  { icon: 'offline', title: 'Works fully offline', text: 'Your scripts never leave your computer. The app has no network permission at all.', size: 4, tone: 'brand' },
  { icon: 'voices', title: 'Six English voices', text: 'Four American English and two British English voices.', size: 2, stat: { value: '6' } },
  { icon: 'play', title: 'Hear any line first', text: 'Listen to a single line straight away, before you render the whole script.', size: 2, chips: ['Ctrl + Enter'] },
  { icon: 'clock', title: 'Know before you start', text: 'See how long the finished speech will be, and roughly how long it will take to make.', size: 2 },
  { icon: 'length', title: 'Full script or a sample', text: 'Make the whole script, or a sample of the opening.', size: 2, chips: ['Full script', '1 min', '3 min', '5 min'] },
  { icon: 'book', title: 'Pronunciation list', text: 'Teach it how to say names and brands once. It applies to every script.', size: 3, example: { from: 'Shopify', to: 'Shop if eye' } },
  { icon: 'files', title: 'One file or many', text: 'Save one file, or a separate numbered file for each line.', size: 3, chips: ['One file', 'A file per line'] },
  { icon: 'sliders', title: 'Your pace', text: 'Adjust the speaking speed and the pause after each line.', size: 2 },
  { icon: 'wave', title: 'Standard audio', text: 'Opens in any audio or video editor.', size: 2, chips: ['WAV', '24 kHz', 'mono'] },
  { icon: 'doc', title: 'Plain text scripts', text: 'Open and save your scripts as plain text.', size: 2, chips: ['.txt', '.md'] },
];

/** Download choices on the home page. From docs/INSTALL.md. */
export const downloadChoices = [
  { id: 'store', icon: 'windows', title: 'Microsoft Store', text: 'For Windows 10 and 11, 64-bit (x64).', meta: 'Installs from the Store', cta: 'Get it from the Microsoft Store', href: 'store' },
  { id: 'windows', icon: 'download', title: 'Windows installer', text: 'The setup file for Windows 10 and 11, 64-bit (x64).', meta: 'about 510 MB, from GitHub', cta: 'Download from GitHub', href: 'releases' },
  { id: 'linux', icon: 'linux', title: 'Linux', text: 'A .deb, .rpm or AppImage package for 64-bit Linux.', meta: '323 MB to 401 MB, from GitHub', cta: 'Download from GitHub', href: 'releases' },
] as const;

/** From src/content/help.md, "Getting started". */
export const steps = [
  { title: 'Choose a folder', text: 'Pick where your audio is saved. You only do this once.' },
  { title: 'Write or paste your script', text: 'Put the cursor on any line and press Ctrl + Enter to hear it.' },
  { title: 'Choose the length', text: 'The full script, or a sample of 1, 3 or 5 minutes.' },
  { title: 'Make the audio file', text: 'Keep working while it runs. When it finishes, the audio plays right there.' },
] as const;

/** From README.md and docs/INSTALL.md. No render times are quoted on purpose. */
export const limitations = [
  { title: 'English only', text: 'Voices are American English and British English.' },
  { title: 'One narration style', text: 'A steady, professional narration voice. No character voices, emotions or dramatic acting.' },
  { title: 'Speed depends on your computer', text: 'Render time depends on your hardware and what else is running. The app shows an estimate for your computer before you start.' },
] as const;

/** From docs/INSTALL.md, "What you get". */
export const packages = [
  { platform: 'Windows 10 and 11, 64-bit', file: 'Textaudible_1.3.0_x64-setup.exe', size: 'about 510 MB' },
  { platform: 'Ubuntu 24.04 and newer', file: 'Textaudible_1.3.0_amd64.deb', size: '327 MB' },
  { platform: 'Fedora 40 and newer', file: 'textaudible-1.3.0-1.x86_64.rpm', size: '323 MB' },
  { platform: 'Other Linux with glibc 2.39+', file: 'Textaudible_1.3.0_amd64.AppImage', size: '401 MB' },
] as const;

/** From docs/INSTALL.md, "Requirements". */
export const requirements = [
  { label: 'Windows', value: 'Windows 10 or 11, 64-bit (x64). Windows on ARM is not supported.' },
  { label: 'Linux', value: '64-bit. Ubuntu 24.04 or newer, Fedora 40 or newer, or another distribution with glibc 2.39 or newer. Ubuntu 22.04 is not supported.' },
  { label: 'Memory and processor', value: '16 GB RAM and 4 CPU cores recommended. 8 GB works, more slowly.' },
  { label: 'Disk space', value: 'About 1 GB free.' },
  { label: 'Graphics', value: 'No GPU needed.' },
] as const;

export const legalDocs = [
  { href: '/privacy-policy/', label: 'Privacy Policy' },
  { href: '/terms/', label: 'Terms of Use' },
  { href: '/acceptable-use/', label: 'Acceptable Use Policy' },
] as const;
