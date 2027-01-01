import type { Metadata } from 'next';
import './globals.css';
import { shop } from '../lib/catalog';
export const metadata: Metadata = {
 title: shop.name+' | Fabric for every idea',
 description: 'Discover fabrics, prints, and cut pieces. Explore the demonstration catalogue for '+shop.name+'.',
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){
 return <html lang="en"><body>{children}</body></html>;
}
