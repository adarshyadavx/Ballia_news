import Script from "next/script";
import { config } from "@/lib/config";

export function Analytics() {
  const { googleAnalyticsId: ga, googleTagManagerId: gtm, clarityId: cl } = config.analytics;
  return (
    <>
      {/* Google tag for the Tag Manager container, as Google gives it. Use this or googleAnalyticsId, not both,
          or every visit is counted twice. */}
      {gtm && (
        <>
          <Script src={`https://www.googletagmanager.com/gtm.js?id=${gtm}`} strategy="afterInteractive" />
          <Script id="gtm" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());`}</Script>
        </>
      )}
      {ga && !gtm && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');`}</Script>
        </>
      )}
      {cl && (
        <Script id="clarity" strategy="afterInteractive">{`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${cl}");`}</Script>
      )}
    </>
  );
}
