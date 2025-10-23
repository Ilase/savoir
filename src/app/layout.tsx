import {Inter, League_Script, Roboto_Mono} from "next/dist/compiled/@next/font/dist/google";

import "@/src/styles/globals.css";

const inter = Inter({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-inter',
});


const roboto_mono = Roboto_Mono({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-roboto-mono',
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${roboto_mono.variable}`}>
      <body
        className={`antialiased ${inter.className} `}
      >
        {children}
      </body>
    </html>
  );
}
