import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {NextIntlClientProvider} from 'next-intl';
import {describe,it,expect,vi} from 'vitest';
import ContentImage from '@/components/content/ContentImage';
import ProductFeatureVideo from '@/components/ProductFeatureVideo';
import SiteContentProvider from '@/components/content/SiteContentProvider';
import {currentSnapshot} from '@/lib/content/current-snapshot';
import {createContentAdapter,mediaFieldFor} from '@/lib/content/adapter';
vi.stubGlobal('React',React);
const video='/assets/tablet-detail/reading-design-20261202/tablet-turn-transparent.webm';
function render(id:string,displayKind:'image'|'video',child:React.ReactNode){
 const snapshot=structuredClone(currentSnapshot);
 snapshot.media[id]={...snapshot.media[id],assetId:'11111111-1111-4111-8111-111111111111',url:'/api/media/11111111-1111-4111-8111-111111111111',displayKind,placement:{x:-12,y:5,scale:.8}};
 return renderToStaticMarkup(<NextIntlClientProvider locale="en" messages={snapshot.messages.en}><SiteContentProvider snapshot={snapshot}>{child}</SiteContentProvider></NextIntlClientProvider>);
}
describe('product media rendering',()=>{
 it('binds a new video and keeps placement responsive',()=>{
  expect(mediaFieldFor(video)).toBe('media.asset_ffdf5cbbf1ff2d17.assetId');
  const snapshot=structuredClone(currentSnapshot);snapshot.media.asset_ffdf5cbbf1ff2d17.placement={x:-12,y:5,scale:.8};
  expect(createContentAdapter(snapshot,'en').placement(video)).toEqual({translate:'-12% 5%',scale:.8});
 });
 it('renders an image in the existing video slot without a stretched fit',()=>{
  const html=render('asset_ffdf5cbbf1ff2d17','image',<ProductFeatureVideo src={video} poster="/poster.png" label="Tablet" active/>);
  expect(html).toContain('<img');expect(html).not.toContain('<video');expect(html).toContain('translate:-12% 5%');expect(html).toContain('object-fit:contain');
 });
 it('renders a video in a marked image slot even when the page uses an updated gallery source',()=>{
  const html=render('asset_137d79f5442fc11a','video',<ContentImage data-cms-path="media.asset_137d79f5442fc11a.assetId" src="/assets/gallery-new.png" alt="Tablet" fill/>);
  expect(html).toContain('<video');expect(html).toContain('playsInline');expect(html).toContain('scale:0.8');expect(html).toContain('object-fit:contain');
 });
});
