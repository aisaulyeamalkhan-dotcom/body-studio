import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'BODY STUDIO | Эмэгтэйчүүдийн фитнес',description:'Фитнес, хүч, уян хатан байдал.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="mn"><body>{children}</body></html>}
