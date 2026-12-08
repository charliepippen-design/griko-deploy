import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="it">
      <Head>
        {/* Google Search Console Site Verification Tag */}
        <meta
          name="google-site-verification"
          content="60SM_9htgWp-qUgxNX3nBgZULCV50YvFsoCFINafP6A"
        />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Commissioner:wght@400;500;600;700&family=EB+Garamond:ital,wght@0,500;0,600;1,500&family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,600;1,7..72,400&display=swap"
          rel="stylesheet"
        />

        {/* Favicon Adattiva (SVG con prefers-color-scheme, PNG 32x32 e Apple Touch Icon) */}
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

        {/* Google Consent Mode v2: Inizializzazione sincrona prima di GTM */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}

              var hasConsent = false;
              try {
                var stored = localStorage.getItem('griko_cookie_consent');
                if (stored) {
                  var parsed = JSON.parse(stored);
                  if (parsed && parsed.analytics === true) {
                    hasConsent = true;
                  }
                }
              } catch (e) {}

              gtag('consent', 'default', {
                'ad_storage': 'denied',
                'ad_user_data': 'denied',
                'ad_personalization': 'denied',
                'analytics_storage': hasConsent ? 'granted' : 'denied',
                'wait_for_update': 500
              });
            `,
          }}
        />

        {/* Google Tag Manager Snippet nel <head> (riconosciuto nativamente da Google Search Console) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-MSH7BTJ5');
            `,
          }}
        />

        {/* Anti-flash theme script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var theme = 'light';
                try {
                  var saved = localStorage.getItem('griko-theme');
                  if (saved === 'light' || saved === 'dark') {
                    theme = saved;
                  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                    theme = 'dark';
                  }
                } catch (e) {}
                document.documentElement.dataset.theme = theme;
              })();
            `,
          }}
        />
      </Head>
      <body>
        {/* Google Tag Manager (noscript) nel <body> */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: `
              <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MSH7BTJ5"
              height="0" width="0" style="display:none;visibility:hidden"></iframe>
            `,
          }}
        />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
