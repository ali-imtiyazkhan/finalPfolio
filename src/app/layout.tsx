import { FooterV2 } from "@/components/Footer/FooterV2"
import localFont from "next/font/local"
import "./globalsV2.css"
import { Metadata } from "next"
import { DOMAIN_URL, SITE_CONFIG } from "@/config/siteConfig"
import { TopBarV2 } from "@/components/TopBar/TopBarV2"
import { MotionWrapper } from "@/lib/lazy-ui"
import { Analytics } from "@vercel/analytics/next"
import { bodyAttributes } from "../.zero-ui/attributes"

import { ViewTransitions } from "@/lib/ViewTransition"
import { breadcrumbSchema, contactPageSchema, profilePageSchema, webSiteSchema } from "@/config/schemas"
import Script from "next/script"

const switzer = localFont({
  src: "../assets/fonts/Switzer-Variable.woff2",
  variable: "--font-switzer",
  display: "swap",
  style: "normal",
  weight: "300 700",
  fallback: ["helvetica", "sans-serif"],
  preload: true,
})

export const metadata: Metadata = {
  metadataBase: new URL(DOMAIN_URL),
  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${SITE_CONFIG.title}`,
  },
  description: SITE_CONFIG.description,
  openGraph: {
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    url: DOMAIN_URL,
    siteName: SITE_CONFIG.siteName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
}
const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('theme');
                  var theme = saved === 'light' ? 'light' : 'dark';
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {
                  document.documentElement.setAttribute('data-theme', 'dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body {...bodyAttributes} className="relative min-w-[300px] bg-[var(--bg)] text-[var(--text-primary)] transition-colors duration-200">
        <MotionWrapper>
          <ViewTransitions />
          <div className={`${switzer.variable} font-switzer subpixel-antialiased`}>
            <TopBarV2 />
            {children}

            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(contactPageSchema),
              }}
            />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(profilePageSchema),
              }}
            />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(breadcrumbSchema),
              }}
            />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(webSiteSchema),
              }}
            />
            <FooterV2 />
          </div>
        </MotionWrapper>
        {process.env.NODE_ENV === "production" && (
          <>
            <Script
              id="ms-clarity"
              strategy="lazyOnload"
              dangerouslySetInnerHTML={{
                __html: `
        (function(c,l,a,r,i,t,y){
          // bail if something polluted window.clarity
          if (c[a] && typeof c[a] !== "function") { try { delete c[a]; } catch(_) {} }
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "t4bi2igt7h");
      `,
              }}
            />
            <Analytics />
          </>
        )}
      </body>
    </html>
  )
}
export default RootLayout