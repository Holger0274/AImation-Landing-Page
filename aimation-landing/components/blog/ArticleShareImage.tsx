import { ImageResponse } from 'next/og';
import type { ArticleKey } from '@/lib/data/engineering-articles';
import { ENGINEERING_ARTICLES } from '@/lib/data/engineering-articles';
import { engineeringArtworkUri } from '@/lib/data/engineering-artwork';

export function articleShareImage(kind: ArticleKey, cover?: string) {
  const article = ENGINEERING_ARTICLES.find(item => item.key === kind)!;
  const geometry = kind === 'bore' || kind === 'sweep';
  return new ImageResponse(<div style={{ width:'100%',height:'100%',display:'flex',flexDirection:'column',background:'#071013',color:'#faf9f7',padding:'55px 65px',fontFamily:'sans-serif',position:'relative' }}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={cover ?? engineeringArtworkUri(kind)} alt="" width={cover ? 840 : 790} height={cover ? 473 : 569} style={{position:'absolute',right:cover ? -64 : geometry ? -47 : -125,top:cover ? 87 : 62,opacity:cover ? 1 : .85}} />
    {/* Explicit dimensions keep the title readable when rendered by next/og. */}
    <div style={{position:'absolute',top:0,left:0,width:1200,height:630,backgroundImage:'linear-gradient(90deg, #071013 0%, #071013 48%, rgba(7,16,19,0.88) 56%, rgba(7,16,19,0) 78%)'}} />
    <div style={{display:'flex',justifyContent:'space-between',fontSize:23,color:'#bbc3c7'}}><span>AImation</span><span>Engineering / Praxiswissen</span></div>
    <div style={{display:'flex',fontSize:17,color:'#bbc3c7',marginTop:85,letterSpacing:1}}>{article.tag}</div>
    <div style={{display:'flex',fontSize:64,fontWeight:700,lineHeight:1.08,letterSpacing:'-2px',marginTop:24,maxWidth:650}}>{article.shortTitle}</div>
    <div style={{display:'flex',fontSize:19,color:'#bbc3c7',marginTop:'auto',borderTop:'1px solid #334249',paddingTop:22}}>Mit interaktivem Beispiel · aimation.de/blog</div>
  </div>,{width:1200,height:630});
}
