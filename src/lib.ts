import {existsSync} from 'node:fs'
import {getCollection,type CollectionEntry} from 'astro:content'
export {default as cats} from './cats.json'
export type Post=CollectionEntry<'articles'>
export async function posts(){
 return (await getCollection('articles',({data:d})=>!d.draft&&d.reviewed&&['scheduled','published'].includes(d.contentStatus)&&d.publishedAt<=new Date())).sort((a,b)=>+b.data.publishedAt-+a.data.publishedAt||a.data.title.localeCompare(b.data.title))
}
export const url=(p:Post)=>'/articles/'+p.data.slug+'/'
export const date=(d:Date)=>d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
export const minutes=(p:Post)=>Math.max(1,Math.ceil((p.body||'').split(/\s+/).length/200))
export const root='https://blogzibo.space'

export const image=(slug:string)=>existsSync(`public/blog-images/${slug}.webp`)?`/blog-images/${slug}.webp`:'/blank.svg'
export const imageSrcSet=(slug:string)=>existsSync(`public/blog-images/${slug}-480.webp`)
 ? `/blog-images/${slug}-480.webp 480w, /blog-images/${slug}-800.webp 800w, /blog-images/${slug}-1200.webp 1200w`
 : undefined
