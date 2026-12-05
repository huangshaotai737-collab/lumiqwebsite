// Generated from contracts/ by scripts/sync-platform-contracts.mjs. Do not edit.
import {brandSceneDetailsMessages} from './brand-scene-details';
import {brandPresentationMessages, brandPrintPresentationMessages} from './brand-presentation';
import type {ContentSnapshot, MessageTree} from './content';
import {brandFaqMessages, brandStoryFaqMessages} from './brand-faq';
import {brandTabletMessages} from './brand-tablet';
import {brandOrbMessages} from './brand-orb';
import {brandPlansMessages} from './brand-plans';
import {brandOlaGoMessages} from './brand-olago';
import {brandProductsMessages} from './brand-products';
import {brandContentReplacements} from './brand-replacements';
import {brandUpdateMessages} from './brand-update';
import {brandMediaDefaults} from './brand-media';
import {brandFooterMessages} from './brand-footer';
import {brandAboutMessages} from './brand-about';

/** Additive copy only. Historical releases and their signed snapshots stay intact. */
export const brandContentMessages = {
  en: {BrandAbout:brandAboutMessages.en, BrandSceneDetails:brandSceneDetailsMessages["en"], BrandPrintPresentation:brandPrintPresentationMessages.en, BrandPresentation:brandPresentationMessages.en, BrandFaq:brandFaqMessages.en, BrandStoryFaq:brandStoryFaqMessages.en, BrandTablet:brandTabletMessages.en, BrandOrb:brandOrbMessages.en, BrandPlans:brandPlansMessages.en, BrandOlaGo:brandOlaGoMessages.en, BrandProducts:brandProductsMessages.en, BrandUpdate:brandUpdateMessages.en, BrandFooter:brandFooterMessages.en},
  'zh-hant': {BrandAbout:brandAboutMessages['zh-hant'], BrandSceneDetails:brandSceneDetailsMessages["zh-hant"], BrandPrintPresentation:brandPrintPresentationMessages['zh-hant'], BrandPresentation:brandPresentationMessages['zh-hant'], BrandFaq:brandFaqMessages['zh-hant'], BrandStoryFaq:brandStoryFaqMessages['zh-hant'], BrandTablet:brandTabletMessages['zh-hant'], BrandOrb:brandOrbMessages['zh-hant'], BrandPlans:brandPlansMessages['zh-hant'], BrandOlaGo:brandOlaGoMessages['zh-hant'], BrandProducts:brandProductsMessages['zh-hant'], BrandUpdate:brandUpdateMessages['zh-hant'], BrandFooter:brandFooterMessages['zh-hant']},
  ja: {BrandAbout:brandAboutMessages.ja, BrandSceneDetails:brandSceneDetailsMessages["ja"], BrandPrintPresentation:brandPrintPresentationMessages.ja, BrandPresentation:brandPresentationMessages.ja, BrandFaq:brandFaqMessages.ja, BrandStoryFaq:brandStoryFaqMessages.ja, BrandTablet:brandTabletMessages.ja, BrandOrb:brandOrbMessages.ja, BrandPlans:brandPlansMessages.ja, BrandOlaGo:brandOlaGoMessages.ja, BrandProducts:brandProductsMessages.ja, BrandUpdate:brandUpdateMessages.ja, BrandFooter:brandFooterMessages.ja},
};

/** Renderer/editor defaults plus exact migrations of superseded pricing copy.
 * Never mutates the input or a historical release in storage. */
export function withBrandContent(snapshot:ContentSnapshot):ContentSnapshot {
  const messages={...snapshot.messages};
  for(const locale of ['en','zh-hant','ja'] as const) {
    messages[locale]={...structuredClone(brandContentMessages[locale]) as Record<string,MessageTree>,...snapshot.messages[locale]};
  }
  // The brand confirmed Orb's suggested price on 2026-12-06. Upgrade only the
  // former pending value; retain separately edited prices and stored releases.
  const products = snapshot.products.nest.price.kind === 'pending'
    ? {...snapshot.products, nest: {...snapshot.products.nest, price: {kind: 'usd' as const, amount: 289}}}
    : snapshot.products;
  const result={...snapshot,products,messages,media:{...structuredClone(brandMediaDefaults),...snapshot.media}};
  for(const replacement of brandContentReplacements) {
    const [,locale,namespace,...keys]=replacement.pathTo.split('.');
    const language=locale as keyof typeof messages;
    // An explicitly saved namespace owns every field, including intentional blanks.
    if(Object.hasOwn(snapshot.messages[language],namespace))continue;
    const value=replacement.pathFrom.split('.').reduce<unknown>((node,key)=>node&&typeof node==='object'?(node as Record<string,unknown>)[key]:undefined,snapshot);
    if(typeof value!=='string'||value===replacement.original||value===replacement.approvedLegacy)continue;
    const leaf=keys.pop()!;
    const parent=keys.reduce<unknown>((node,key)=>(node as Record<string,unknown>)[key],messages[language][namespace]);
    (parent as Record<string,unknown>)[leaf]=value;
  }
  // Published snapshots may still carry the previous pricing defaults.
  const oldPricing = {
    en: {faq: 'LumiqTablet: MSRP USD599, VIP starts from USD359. LumiqOla: MSRP USD899, VIP starts from USD539.', annual: '{amount} total per year'},
    'zh-hant': {faq: 'LumiqTablet：建議售價 USD599，VIP USD359 起。LumiqOla：建議售價 USD899，VIP USD539 起。', annual: '每年實付 {amount}'},
    ja: {faq: 'LumiqTablet：希望小売価格 USD599、VIP は USD359 から。LumiqOla：希望小売価格 USD899、VIP は USD539 から。', annual: '年間の支払総額 {amount}'},
  };
  for (const locale of ['en', 'zh-hant', 'ja'] as const) {
    const faq = messages[locale].BrandFaq as MessageTree;
    if (faq.a8 === oldPricing[locale].faq) messages[locale].BrandFaq = {...faq, a8: brandFaqMessages[locale].a8};
    const plans = messages[locale].BrandPlans as MessageTree;
    const hardware = plans.hardware as MessageTree;
    messages[locale].BrandPlans = {...plans,
      annualTotal: plans.annualTotal === oldPricing[locale].annual ? brandPlansMessages[locale].annualTotal as string : plans.annualTotal,
      hardware: {...hardware, msrp: hardware.msrp === 'MSRP' ? 'Suggested price' : hardware.msrp},
    };
  }
  return result;
}
