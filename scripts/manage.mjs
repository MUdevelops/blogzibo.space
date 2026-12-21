import fs from 'node:fs'
import {parse,stringify} from 'yaml'
import {load} from 'cheerio'
import assert from 'node:assert/strict'
const [cmd,key,label]=process.argv.slice(2)
const read=p=>fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'')
const write=(p,v)=>fs.writeFileSync(p,v)
const json=p=>JSON.parse(read(p))
const root='https://blogzibo.space'
const dir='src/content/articles/'
const cats=json('src/cats.json')
const inv=json('editorial/inventory.json')
const unique=(arr,field)=>{const keys=new Set();for(const a of arr){const k=a[field].toLowerCase().replace(/[^a-z0-9]/g,'');assert(!keys.has(k),'Duplicate '+field+' '+k);keys.add(k)}}
const docs=fs.readdirSync(dir).filter(x=>/\.mdx?$/.test(x)).map(f=>{
const text=read(dir+f)
const d=parse(text.split(/^---\s*$/m)[1])
assert.equal(f.split('.')[0],d.slug)
assert(!/<script|javascript:|^import |^export /im.test(text.replace(/```[^]*?```/g,'')),'Only trusted prose and code fences allowed')
return d})
const live=docs.filter(d=>!d.draft&&d.reviewed&&['scheduled','published'].includes(d.contentStatus)&&new Date(d.publishedAt)<=new Date())
if(cmd==='category'){
assert(/^[a-z0-9-]+$/.test(key)&&label&&!cats.some(c=>c.slug===key))
cats.push({...cats[0],name:label,short:label,slug:key,topics:[]})
write('src/cats.json',JSON.stringify(cats,null,2))
}else if(cmd==='new'){
const row=inv.find(r=>r.id===Number(key));assert(row)
const c=cats.find(x=>x.slug===row.category)
const now=new Date().toISOString().slice(0,10)
const d={title:row.title,slug:row.slug,category:c.slug,primaryKeyword:row.primaryKeyword,searchIntent:row.searchIntent,author:'Blogzibo',tags:[c.topic],featuredImage:'/art/'+cats.indexOf(c)%12+'.webp',featuredImageAlt:c.alt,canonicalURL:root+'/articles/'+row.slug+'/',publishedAt:now,updatedAt:now,secondaryKeywords:[],featured:false,reviewed:false,draft:true,contentStatus:'draft',sources:[],relatedArticles:[],description:row.title,excerpt:row.title}
fs.writeFileSync(dir+d.slug+'.md','---\n'+stringify(d)+'---\n',{flag:'wx'})
}else if(['validate','report','audit'].includes(cmd)){
for(const arr of [docs,inv])for(const field of ['title','slug','primaryKeyword'])unique(arr,field)
for(const d of live){
assert(d.sources.length&&d.sources.every(s=>s.startsWith('https://')),d.slug)
assert(d.updatedAt>=d.publishedAt&&new Date(d.updatedAt)<=new Date())
assert(d.canonicalURL===root+'/articles/'+d.slug+'/'&&fs.existsSync('public'+d.featuredImage))
assert(d.relatedArticles.every(k=>live.some(x=>x.slug===k)),d.slug)}
const report={topics:inv.length,planned:inv.filter(r=>!docs.some(d=>d.slug===r.slug)).length,drafts:docs.filter(d=>d.draft).length,reviewed:docs.filter(d=>d.reviewed).length,published:live.length,rejected:docs.filter(d=>d.contentStatus==='rejected').length,updates:docs.filter(d=>d.contentStatus==='update').length,duplicateKeys:0}
write('editorial/report.json',JSON.stringify(report,null,2))
console.log(report)
if(cmd==='audit'){
const paths=fs.readdirSync('dist',{recursive:true}).map(p=>p.replaceAll('\\','/')).filter(p=>p.endsWith('index.html'))
const art=new Set()
for(const d of live){const bytes=readImage(d.featuredImage);assert(!art.has(bytes),'Duplicate cover '+d.slug);art.add(bytes)}
function readImage(src){return fs.readFileSync('dist'+src,'base64')}
const graph=new Map(),index=[],metas=[]
for(const f of paths){
const $=load(read('dist/'+f))
const path='/'+f.slice(0,-10)
assert.equal($('h1').length,1,path)
assert.equal($('link[rel=canonical]').attr('href'),root+path,path)
const title=$('title').text(),description=$('meta[name=description]').attr('content')
assert(title&&description,path)
metas.push({title,description})
if(!$('meta[name=robots]').attr('content')?.includes('noindex'))index.push(path)
const onPage=new Set()
$('img[src]').each((_,el)=>{const src=$(el).attr('src');if(src==='/blank.svg')return;const key=readImage(src);assert(!onPage.has(key),'Repeated image '+src+' on '+path);onPage.add(key)})
$('img').each((_,e)=>{assert($(e).attr('alt')!==undefined,path);assert(fs.existsSync('dist'+$(e).attr('src')),path)})
$('script[type="application/ld+json"]').each((_,e)=>{JSON.parse($(e).html())})
const links=[]
$('a[href]').each((_,e)=>{const u=new URL($(e).attr('href'),root+path);if(u.origin===root){
assert(fs.existsSync('dist'+u.pathname+(u.pathname.endsWith('/')?'index.html':'')),path+' → '+u.pathname)
links.push(u.pathname)}})
graph.set(path,links)}
for(const k of ['title','description'])unique(metas,k)
const seen=new Set(['/']);for(const p of seen)for(const l of graph.get(p)||[])seen.add(l)
for(const p of graph.keys())assert(seen.has(p),'Orphan '+p)
const maps={posts:[],categories:[],pages:[]}
for(const p of index){
const d=live.find(a=>a.canonicalURL===root+p)
const group=d?'posts':p.startsWith('/categories/')?'categories':'pages'
maps[group].push('<url><loc>'+root+p+'</loc>'+(d?'<lastmod>'+d.updatedAt+'</lastmod><image:image><image:loc>'+root+d.featuredImage+'</image:loc></image:image>':'')+'</url>')}
assert.equal(maps.posts.length,live.length)
for(const d of live){
const path=new URL(d.canonicalURL).pathname
assert(index.includes(path)&&graph.get('/articles/').includes(path),path)
const html=load(read('dist'+path+'index.html'))
const data=JSON.parse(html('script[type="application/ld+json"]').first().html())['@graph']
const article=data.find(x=>x['@type']==='BlogPosting')
assert(article.url===d.canonicalURL&&article.image===root+d.featuredImage&&article.publisher['@id']===root+'/#organization')
assert(html('meta[property="og:image:alt"]').attr('content')===d.featuredImageAlt)
assert(data.some(x=>x['@type']==='BreadcrumbList'&&x.itemListElement.at(-1).item===d.canonicalURL))
}

const xml='<?xml version="1.0" encoding="UTF-8"?>\n',ns=' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'
let ix=''
for(const [name,rows] of Object.entries(maps)){
const file='sitemap-'+name+'.xml'
write('dist/'+file,xml+'<urlset'+ns+(name==='posts'?' xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"':'')+'>'+rows.join('\n')+'</urlset>')
ix+='<sitemap><loc>'+root+'/'+file+'</loc></sitemap>'}
write('dist/sitemap.xml',xml+'<sitemapindex'+ns+'>'+ix+'</sitemapindex>')
for(const f of fs.readdirSync('dist'))if(/^sitemap-(index|\d+)\.xml$/.test(f))fs.unlinkSync('dist/'+f)
for(const f of ['rss.xml','404.html','pagefind/pagefind-ui.js','.htaccess','robots.txt'])assert(fs.existsSync('dist/'+f),f)
write('editorial/audit.json',JSON.stringify({pages:paths.length,indexable:index.length,articles:live.length,brokenInternalLinks:0,orphans:0,duplicateMetadata:0,missingAltAttributes:0,uniqueArticleImages:art.size,repeatedImages:0},null,2))
console.log('Verified',paths.length,'pages',index.length,'indexable')
}
}else throw Error('Use validate, audit, report, category or new')
