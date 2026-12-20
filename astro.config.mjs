import {defineConfig} from 'astro/config'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import tailwind from '@tailwindcss/vite'
export default defineConfig({site:'https://blogzibo.space',output:'static',trailingSlash:'always',integrations:[mdx(),sitemap({filter:u=>!u.endsWith('/search/')&&!u.includes('/404')})],vite:{plugins:[tailwind()]}})
