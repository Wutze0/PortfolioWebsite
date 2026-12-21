// @ts-check
import { defineConfig } from 'astro/config';
const base = '/PortfolioWebsite';
// https://astro.build/config
export default defineConfig({
    site: 'https://Wutze0.github.io',
    base,
    redirects: {
        '/': `${base}/about`
    }
});
