// GitHub Pages serves the site under /landing-disfrazate. Plain <link>, <script> and <img> tags (the
// taste kit's files, the photographs) do not get Next's basePath, so every public file goes through `asset`.
export const base = process.env.GITHUB_ACTIONS ? '/landing-disfrazate' : '';

export const asset = (path: string): string => `${base}/${path}`;

export const SITE_URL = 'https://lorengrz.github.io/landing-disfrazate/';
export const REPO = 'https://github.com/LorenGrz/Disfrazate';
export const APP = 'https://disfrazate.vercel.app';
export const PORTFOLIO = 'https://lorengrz.github.io/';
export const EMAIL = 'lorenzograizzaro55@gmail.com';
