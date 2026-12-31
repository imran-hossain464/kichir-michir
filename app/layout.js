import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata = {
  title: "Kichir Michir | Coming Soon – Happy New Year 2027",
  description: "Kichir Michir is a Bangladeshi children's educational and entertainment channel. Join us for original Bangla songs, stories, rhymes and colourful animated adventures. Coming soon!",
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  openGraph: {
    title: "Kichir Michir – Coming Soon",
    description: "Happy New Year 2027! We're coming soon with lots of stories to tell.",
    ...(siteUrl ? { images: ["/new-year.webp"] } : {})
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
