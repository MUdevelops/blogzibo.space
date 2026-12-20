import rss from '@astrojs/rss'
import {posts,url,root} from '../lib'
export async function GET(){return rss({site:root,title:'Blogzibo',description:'Discover Something New Every Day',items:(await posts()).map(p=>({title:p.data.title,description:p.data.description,pubDate:p.data.publishedAt,link:url(p)}))})}
