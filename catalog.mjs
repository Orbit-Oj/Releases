import fs from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
export const version=/^v(0|[1-9]\d{0,6})\.(0|[1-9]\d{0,6})\.(0|[1-9]\d{0,6})$/
export function collect(releases) {
  const versions=[]
  for(const r of releases){
    if(r.draft||r.prerelease||!version.test(r.tag_name))continue
    const base='https://github.com/Orbit-Oj/Releases/releases/download/'+r.tag_name+'/'
    const files=[]
    for(const a of r.assets){
      if(!/^Orbit-OJ[-a-zA-Z0-9._]*\.(exe|apk|zip|html|msi)$/.test(a.name))continue
      if(a.browser_download_url!==base+a.name||!/^sha256:[a-f0-9]{64}$/.test(a.digest)||!(a.size>0))throw Error('Missing digest or unexpected download location')
      files.push({name:a.name,size:a.size,sha256:a.digest.slice(7),url:a.browser_download_url})
    }
    if(files.length)versions.push({version:r.tag_name.slice(1),date:r.published_at,notes:(r.body||'').slice(0,2000),files})
  }
  versions.sort((a,b)=>{const x=a.version.split('.'),y=b.version.split('.');return y[0]-x[0]||y[1]-x[1]||y[2]-x[2]})
  return {schema:1,versions}
}
if(pathToFileURL(process.argv[1]).href===import.meta.url){
  const all=[]
  for(let page=1; ;page++){
    const response=await fetch('https://api.github.com/repos/Orbit-Oj/Releases/releases?per_page=100&page='+page,
      {headers:{Authorization:'Bearer '+process.env.GH_TOKEN},redirect:'error'})
    if(!response.ok)throw Error('Cannot read GitHub releases')
    const batch=await response.json()
    all.push(...batch)
    if(batch.length<100)break
  }
  await fs.writeFile('versions.json',JSON.stringify(collect(all),null,2)+'\n')
}
