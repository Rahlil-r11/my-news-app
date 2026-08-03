import './globals.css';

export const metadata = {
  title: 'Rahlil News Enterprise',
  description: 'Portal Berita Terkini buatan Rahlil',
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <meta name="theme-color" content="#f43f5e" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      {/* Atribut suppressHydrationWarning ditambahkan di bawah ini */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}