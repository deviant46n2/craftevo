import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline/promises';

const dir = resolve(process.cwd(), 'server');
const jar = resolve(dir, 'paper.jar');
const propsFile = resolve(dir, 'server.properties');
const eulaFile = resolve(dir, 'eula.txt');
const api = 'https://api.papermc.io/v2';

export function createServerProperties() {
  return ['server-ip=127.0.0.1','server-port=25565','online-mode=false',
    'white-list=false','enforce-whitelist=false','enable-rcon=false',
    'enable-query=false','enable-status=true','motd=CraftEvo private test server',
    'max-players=5','view-distance=6','simulation-distance=4','spawn-protection=0',
    'enforce-secure-profile=false','level-name=world',''].join('\n');
}

export function isSafeLocalProperties(source) {
  const values = Object.fromEntries(source.split(/\r?\n/)
    .filter(line => line && !line.startsWith('#') && line.includes('='))
    .map(line => { const i=line.indexOf('='); return [line.slice(0,i).trim(),line.slice(i+1).trim()]; }));
  return values['server-ip']==='127.0.0.1' && values['online-mode']==='false' &&
    values['enable-rcon']==='false' && values['enable-query']==='false';
}

async function json(url) {
  const r=await fetch(url,{headers:{'User-Agent':'CraftEvo-local-dev/0.1'}});
  if(!r.ok) throw new Error('Paper API returned HTTP '+r.status+' for '+url);
  return r.json();
}

async function setup() {
  await mkdir(dir,{recursive:true});
  try { await access(jar); console.log('server/paper.jar already exists; preserving it.'); }
  catch {
    console.log('Finding latest stable Paper build…');
    const project=await json(api+'/projects/paper');
    const version=process.env.PAPER_VERSION || project.versions?.at(-1);
    if(!version) throw new Error('Paper API returned no supported versions.');
    const v=await json(api+'/projects/paper/versions/'+encodeURIComponent(version));
    const build=v.builds?.at(-1);
    if(!build) throw new Error('No Paper build for Minecraft '+version+'.');
    const info=await json(api+'/projects/paper/versions/'+encodeURIComponent(version)+'/builds/'+build);
    const name=info.downloads?.application?.name || ('paper-'+version+'-'+build+'.jar');
    const url=api+'/projects/paper/versions/'+encodeURIComponent(version)+'/builds/'+build+'/downloads/'+encodeURIComponent(name);
    console.log('Downloading Paper '+version+' build '+build+'…');
    const response=await fetch(url);
    if(!response.ok) throw new Error('Paper download returned HTTP '+response.status+'.');
    const bytes=Buffer.from(await response.arrayBuffer());
    if(bytes.length<1_000_000 || bytes.subarray(0,2).toString()!=='PK') throw new Error('Downloaded artifact is not a valid server jar.');
    await writeFile(jar,bytes,{flag:'wx'});
    await writeFile(resolve(dir,'PAPER-VERSION.txt'),'Minecraft '+version+'\nPaper build '+build+'\nArtifact '+name+'\n');
  }
  try { await access(propsFile); console.log('Preserving existing server.properties.'); }
  catch { await writeFile(propsFile,createServerProperties(),{flag:'wx'}); }
  const props=await readFile(propsFile,'utf8');
  if(!isSafeLocalProperties(props)) throw new Error('Refusing setup: server.properties must bind to 127.0.0.1, use offline mode, and keep RCON/query disabled.');
  let eula='eula=false\n';
  try { eula=await readFile(eulaFile,'utf8'); } catch {}
  if(/^eula=true$/m.test(eula)) { console.log('EULA was already accepted locally.'); return; }
  console.log('\nReview the Minecraft EULA: https://www.minecraft.net/eula');
  console.log('CraftEvo will not accept it on your behalf.');
  const rl=createInterface({input:process.stdin,output:process.stdout});
  const answer=await rl.question('If you personally agree, type YES to record eula=true: ');
  rl.close();
  if(answer.trim()==='YES') {
    await writeFile(eulaFile,'# Accepted interactively by the server owner.\neula=true\n');
    console.log('EULA acceptance recorded. Server files are Git-ignored.');
  } else {
    await writeFile(eulaFile,'# Review https://www.minecraft.net/eula and rerun setup.\neula=false\n');
    console.log('EULA not accepted; server startup remains disabled.');
  }
}

async function start() {
  const [artifact,eula,props]=await Promise.all([
    readFile(jar).catch(()=>null),readFile(eulaFile,'utf8').catch(()=>''),
    readFile(propsFile,'utf8').catch(()=>'')
  ]);
  if(!artifact) throw new Error('No local server installed. Run npm run server:setup.');
  if(!/^eula=true$/m.test(eula)) throw new Error('EULA not accepted. Review https://www.minecraft.net/eula and run setup.');
  if(!isSafeLocalProperties(props)) throw new Error('Refusing to start: server.properties is not loopback-only offline mode.');
  console.log('Starting private server at 127.0.0.1:25565. Keep this terminal open; type stop to shut down.');
  const child=spawn('java',['-Xms1G','-Xmx3G','-jar',jar,'--nogui'],{cwd:dir,stdio:'inherit'});
  child.on('error',e=>{console.error('Java launch failed. Install a runtime compatible with this Paper release:',e.message);process.exitCode=1;});
  child.on('exit',(code,signal)=>{console.log(signal?'Server stopped by '+signal+'.':'Server exited with code '+code+'.');process.exitCode=code??0;});
}

async function main() {
  const cmd=process.argv[2];
  if(cmd==='setup') return setup();
  if(cmd==='start') return start();
  console.log('Use npm run server:setup to install Paper, then npm run server:start.');
  console.log('Set PAPER_VERSION before setup to pin a Minecraft version.');
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  main().catch(e=>{console.error('Local server:',e.message);process.exitCode=1;});
}
