import type {Metadata,Viewport} from "next";
import "./globals.css";
export const metadata:Metadata={title:"THEYSIX SMP — Coming soon",description:"TheySix Survival is coming soon. Build with your team and climb to the top.",icons:{icon:"/ts-glyph.png"}};
export const viewport:Viewport={themeColor:"#020202",colorScheme:"dark"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><a className="skip" href="#main">Skip to content</a>{/* <Header /> */}<main id="main">{children}</main>{/* <Footer /> */}{/* <Dock /> */}</body></html>}
