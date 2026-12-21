// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    site: 'https://Wutze0.github.io',
    base: '/PortfolioWebsite/',
    redirects: {
        '/': '/about',
    }
});
