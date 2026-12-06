import type {CSSProperties, ReactNode} from 'react';
import type {Locale} from '@/i18n/routing';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ScrollWords from '@/components/ScrollWords';
import LocaleDocument from '@/components/LocaleDocument';

export default function SitePageFrame({children, locale, style, page}: {children: ReactNode; locale: Locale; style: CSSProperties; page?: string}) {
  const className = `lumiq-root locale-${locale}`;
  return <>
    <LocaleDocument locale={locale}/>
    {page === '/products/ola' ? <>
      <div className={className} style={{...style, minHeight: 0, overflow: 'visible', zIndex: 1000}}><SiteHeader/></div>
      {children}
      <div className={className} style={{...style, minHeight: 0}}><SiteFooter/></div>
    </> : <div className={`${className} flex min-h-screen flex-col`} data-home-entry={page === '/' ? '' : undefined} style={style}>
      <div className="bg-layer"/>
      <SiteHeader/>
      <div className="flex-1">{children}</div>
      <SiteFooter/>
      <ScrollWords/>
    </div>}
  </>;
}
