import {defineCollection} from 'astro:content'
import {glob} from 'astro/loaders'
import cats from './cats.json'
import {z} from 'astro/zod'
const str=z.string().trim().min(1)
const articles=defineCollection({loader:glob({pattern:'**/*.{md,mdx}',base:'./src/content/articles'}),schema:z.object({
title:str,slug:str.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),description:str,excerpt:str,category:str.refine(c=>cats.some(a=>a.slug===c)),tags:z.array(str).min(1),author:z.literal('Blogzibo'),publishedAt:z.coerce.date(),updatedAt:z.coerce.date(),featuredImage:str,featuredImageAlt:str,canonicalURL:z.url(),primaryKeyword:str,secondaryKeywords:z.array(str),searchIntent:str,featured:z.boolean(),draft:z.boolean(),reviewed:z.boolean(),sources:z.array(z.url()),relatedArticles:z.array(str),contentStatus:z.enum(['published','scheduled','draft','rejected','update'])
}).strict()})
export const collections={articles}

