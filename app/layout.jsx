import Image from 'next/image'
import Script from 'next/script'
import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head, Search } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'
import '../style.css'

export const metadata = {
  title: {
    default: 'Muleo',
    template: '%s – Muleo'
  },
  description: "Muleo's Technology Blog",
  applicationName: 'Muleo',
  appleWebApp: {
    title: 'Muleo'
  },
  openGraph: {
    description: "Muleo's Technology Blog."
  },
  icons: {
    icon: { url: '/favicon.png', type: 'image/png' }
  },
  other: {
    'msapplication-TileColor': '#fff'
  }
}

const logo = (
  <div style={{ display: 'flex', alignItems: 'center' }}>
    <Image src="/favicon.png" width={40} height={40} alt="Main Logo" />
    asimuleo
  </div>
)

const footer = (
  <Footer>
    <div className="flex w-full flex-col items-center sm:items-start">
      <div>
        <a
          className="flex items-center gap-1 text-current"
          target="_blank"
          rel="noopener noreferrer"
          title="vercel.com homepage"
          href="https://vercel.com?utm_source=muleo.imhyuk.kr"
        >
          <span>Powered by</span>
          <svg height={20} viewBox="0 0 283 64" fill="none">
            <title>Vercel</title>
            <path
              fill="currentColor"
              d="M141.04 16c  -11.04 0-19 7.2-19 18s8.96 18 20 18c6.67 0 12.55-2.64 16.19-7.09l-7.65-4.42c-2.02 2.21-5.09 3.5-8.54 3.5-4.79 0-8.86-2.5-10.37-6.5h28.02c.22-1.12.35-2.28.35-3.5 0-10.79-7.96-17.99-19-17.99zm-9.46 14.5c1.25-3.99 4.67-6.5 9.45-6.5 4.79 0 8.21 2.51 9.45 6.5h-18.9zM248.72 16c-11.04 0-19 7.2-19 18s8.96 18 20 18c6.67 0 12.55-2.64 16.19-7.09l-7.65-4.42c-2.02 2.21-5.09 3.5-8.54 3.5-4.79 0-8.86-2.5-10.37-6.5h28.02c.22-1.12.35-2.28.35-3.5 0-10.79-7.96-17.99-19-17.99zm-9.45 14.5c1.25-3.99 4.67-6.5 9.45-6.5 4.79 0 8.21 2.51 9.45 6.5h-18.9zM200.24 34c0 6 3.92 10 10 10 4.12 0 7.21-1.87 8.8-4.92l7.68 4.43c-3.18 5.3-9.14 8.49-16.48 8.49-11.05 0-19-7.2-19-18s7.96-18 19-18c7.34 0 13.29 3.19 16.48 8.49l-7.68 4.43c-1.59-3.05-4.68-4.92-8.8-4.92-6.07 0-10 4-10 10zm82.48-29v46h-9V5h9zM36.95 0L73.9 64H0L36.95 0zm92.38 5l-27.71 48L73.91 5H84.3l17.32 30 17.32-30h10.39zm58.91 12v9.69c-1-.29-2.06-.49-3.2-.49-5.81 0-10 4-10 10V51h-9V17h9v9.2c0-5.08 5.91-9.2 13.2-9.2z"
            />
          </svg>
        </a>
      </div>
      <p className="mt-6 text-xs">
        © {new Date().getFullYear()} The Muleo Project.
      </p>
    </div>
  </Footer>
)

const envBannerColor = {
  development: 'bg-yellow-50 dark:bg-yellow-700/30',
  staging: 'bg-blue-100 dark:bg-blue-900/30',
  local: 'bg-red-100 dark:bg-red-900/30'
}

function EnvBanner() {
  const env = process.env.NEXT_PUBLIC_CLOUD_ENV
  if (env === 'production') return null
  return (
    <div
      className={`${envBannerColor[env] ?? ''} pointer-events-none absolute top-0 z-50 w-full text-center text-xl font-bold`}
    >
      {String(env).toUpperCase()}
    </div>
  )
}

export default async function RootLayout({ children }) {
  const pageMap = await getPageMap()
  return (
    <html lang="ko" dir="ltr" suppressHydrationWarning>
      <Head>
        <meta name="theme-color" content="#fff" />
        <meta httpEquiv="Content-Language" content="ko" />
      </Head>
      <body>
        <Layout
          navbar={<Navbar logo={logo} projectLink="https://github.com/asimuleo" />}
          footer={footer}
          search={<Search placeholder="Search pool..." />}
          docsRepositoryBase="https://github.com/asimuleo/document.imhyuk.kr/blob/main"
          editLink="같이 이 페이지를 편집! (Edit) →"
          feedback={{ content: '이게 이상해요! (Issues) →', labels: 'feedback' }}
          toc={{ backToTop: true, title: '목차' }}
          pageMap={pageMap}
        >
          {children}
        </Layout>
        <EnvBanner />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-5N79XNG4P3"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments)}
gtag('js', new Date());
gtag('config', 'G-5N79XNG4P3');`}
        </Script>
      </body>
    </html>
  )
}
