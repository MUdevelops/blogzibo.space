import data from './trending.json'
const angles=["{}, explained simply", "Beginner’s guide to {}", "{}: common mistakes", "{}: a practical checklist", "{}: myths and facts", "{}: what changed in 2026", "{}: questions to ask first", "{}: a worked example"] as const
const slugify=(s:string)=>s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
export const trending=Object.entries(data).map(([category,subjects])=>({category,items:subjects.flatMap(s=>angles.map(a=>{const t=a.replace('{}',s);const title=t[0].toUpperCase()+t.slice(1);return {title,slug:slugify(title)}}))}))
