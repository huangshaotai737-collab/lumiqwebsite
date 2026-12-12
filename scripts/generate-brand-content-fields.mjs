/** Generate the additive editor inventory without rebasing historical seed IDs. */
import {readFile,writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url));
const require=createRequire(path.join(root,'related/website/package.json'));
const ts=require('typescript'),{parse}=require('@formatjs/icu-messageformat-parser');
const run=(source,dependencies={})=>{const exports={};new Function('exports','require',ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText)(exports,name=>{if(!Object.hasOwn(dependencies,name))throw Error(`Unknown content module: ${name}`);return dependencies[name];});return exports;};
const {icuSignature}=run(await readFile(path.join(root,'contracts/content-icu.ts'),'utf8'));
const sources=[['scene-details','brandSceneDetailsMessages','BrandSceneDetails','/products'],['presentation','brandPrintPresentationMessages','BrandPrintPresentation','/products/print'],['presentation','brandPresentationMessages','BrandPresentation','/products'],['faq','brandFaqMessages','BrandFaq','/faq'],['faq','brandStoryFaqMessages','BrandStoryFaq','/faq'],['tablet','brandTabletMessages','BrandTablet','/products/tablet'],['orb','brandOrbMessages','BrandOrb','/products/nest'],['plans','brandPlansMessages','BrandPlans','/plans'],['olago','brandOlaGoMessages','BrandOlaGo','/products/ola-go'],['products','brandProductsMessages','BrandProducts','/products'],['footer','brandFooterMessages','BrandFooter','global/footer'],['update','brandUpdateMessages','BrandUpdate','global/brand-update'],['about','brandAboutMessages','BrandAbout','/about']];
sources.push(
 ['about','brandAboutFilmMessages','BrandAboutFilm','/about'],
 ['plans-overview','brandPlansOverviewMessages','BrandPlansOverview','/plans'],
 ['friends','brandFriendsMessages','BrandFriends','/products/friends'],
 ['friends-card','brandFriendsCardMessages','BrandFriendsCard','/products'],
 ['tablet-detail','brandTabletDetailMessages','BrandTabletDetail','/products/tablet'],
 ['olago-detail','brandOlaGoDetailMessages','BrandOlaGoDetail','/products/ola-go'],
 ['tryouts','brandTryoutMessages','BrandTryout','/products'],
 ['discovery','brandDiscoveryMessages','BrandDiscovery','/'],
 ['discovery','brandCatalogMessages','BrandCatalog','/products'],
 ['discovery','brandDetailNavigationMessages','BrandDetailNavigation','/products/ola'],
 ['editor-headings','brandMembersMessages','BrandMembers','/members'],
);
sources.push(
 ['quick-edit','olaCopy','BrandOlaPage','/products/ola'],
 ['quick-edit','companionCopy','BrandCompanion','/products/ola-go'],
 ['quick-edit','orbPageCopy','BrandOrbPage','/products/nest'],
 ['quick-edit','printFieldsByLocale','BrandPrintPage','/products/print'],
 ['quick-edit','memberHeadings','BrandMemberHeadings','/members'],
);
const sharedFriendsFields = new Set(['hero.title', 'hero.body', 'friends.title', 'features.care.title', 'features.play.title']);
const fields=[];
for(const [name,exportName,namespace,page] of sources) {
 const data=run(await readFile(path.join(root,`contracts/brand-${name}.ts`),'utf8'))[exportName];
 const keys=[];
 for(const locale of ['en','zh-hant','ja']) {
  const group=`messages.${locale}.${namespace}`;
  const walk=(value,key)=>{
   const object=value!==null&&typeof value==='object';
   const product = ['BrandPresentation','BrandSceneDetails'].includes(namespace) ? key.slice(group.length+1).split('.')[0] : '';
   const sharedSceneAction = namespace === 'BrandSceneDetails' && ['orb.productDetails','orb.closeProduct'].includes(key.slice(group.length+1));
   const hardwareLabel = namespace === 'BrandPlans' && key === group + '.hardware.msrp';
   const friendsName = namespace === 'BrandFriendsCard' && key === group + '.name';
   const sharedFriendsCopy = namespace === 'BrandFriends' && sharedFriendsFields.has(key.slice(group.length + 1));
   const detailPages = key.startsWith(group + '.ola') || ['companion','interaction'].includes(key.slice(group.length + 1)) ? ['/products/ola']
     : ['reading','languages'].includes(key.slice(group.length + 1)) ? ['/products/tablet'] : ['/products/ola','/products/tablet'];
   const demoProduct = key.slice(group.length + 1).split('.')[0];
   const demoLocations = {ola:['/products/ola'], go:['/products/ola-go'], orb:['/products/nest'], photo:['/products/ola','/products/nest']};
   const pages = namespace === 'BrandUpdate' && key.startsWith(group+'.privacy.') ? ['/legal/privacy'] :
    namespace === 'BrandTryout' ? (demoLocations[demoProduct] ?? ['/products/ola','/products/ola-go','/products/nest']) : namespace === 'BrandDetailNavigation' ? detailPages : namespace === 'BrandCatalog' && key === group + '.all' ? ['global/navigation'] : friendsName ? ['/products','global/navigation','global/footer'] : sharedFriendsCopy ? ['/products/friends','/products'] : hardwareLabel ? ['/plans','/products/tablet','/products/ola-go'] : sharedSceneAction ? ['ola','ola-go','tablet','print','nest'].map(slug=>`/products/${slug}`) : product ? [product==='olago'?'/products/ola-go':product==='orb'?'/products/nest':`/products/${product}`] : [page];
   fields.push({path:key,pages,type:object?'object':'string',maxLength:object?null:Math.max(2000,value.length),icuSignature:object?null:icuSignature(parse(value)),mediaPurpose:null,adminOnly:false,editable:!object,owner:'snapshot',optionalGroup:group,...(!object?{initialValue:value}:{})});
   if(object)for(const [child,item] of Object.entries(value))walk(item,`${key}.${child}`);
  };
  walk(data[locale],group);
  keys.push(fields.filter(f=>f.optionalGroup===group).map(f=>f.path.replace(`messages.${locale}.`,'')));
 }
 if(keys.some(paths=>JSON.stringify(paths)!==JSON.stringify(keys[0])))throw Error(`Locale fields differ: ${namespace}`);
}
const readContract=name=>readFile(path.join(root,`contracts/${name}.ts`),'utf8');
const friends=run(await readContract('brand-friends-media'));
const reviewMedia=run(await readContract('brand-review-media'),{'./brand-friends-media':friends});
fields.push(...run(await readContract('brand-media'),{'./brand-review-media':reviewMedia}).brandMediaFields);
// Bound contextual inference: a single growing literal can exceed TypeScript's
// union limit. Typed chunks preserve the exact field order and runtime data.
const chunks=[];
for(let offset=0;offset<fields.length;offset+=200)chunks.push(fields.slice(offset,offset+200));
const fieldType='readonly (ContentField & {optionalGroup:string})[]';
const output='// Generated by scripts/generate-brand-content-fields.mjs.\nimport type {ContentField,ContentRule} from "./content";\n'
 +chunks.map((chunk,index)=>`const fields${index}: ${fieldType} = ${JSON.stringify(chunk,null,2)};\n`).join('')
 +`export const brandContentFields: ${fieldType} = [${chunks.map((_,index)=>`...fields${index}`).join(',')}];\n`
 +'export const brandContentPolicy: readonly ContentRule[] = brandContentFields;\n';
const destination=path.join(root,'contracts/brand-content-fields.ts');
if(process.argv.includes('--check')){if(await readFile(destination,'utf8')!==output)throw Error('Brand content fields are stale');}
else await writeFile(destination,output);
console.log(`Brand content inventory ${process.argv.includes('--check')?'verified':'generated'}: ${fields.length} additive fields.`);
