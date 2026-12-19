import {
  Html,
  Head,
  Main,
  NextScript,
  type DocumentProps,
} from 'next/document';

// Runs synchronously before body paints so the system or saved theme never flashes.
const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.classList.toggle('dark',d);r.classList.toggle('light',!d);r.style.colorScheme=d?'dark':'light';}catch(e){}})();`;

export default function Document(props: DocumentProps) {
  return (
    <Html
      lang={props.locale ?? 'en'}
      data-pigment="crimson"
      suppressHydrationWarning
    >
      <Head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
