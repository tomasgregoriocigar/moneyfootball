import './globals.css';

export const metadata = {
  metadataBase: new URL('https://www.moneyfootball.ai'),
  title: 'MoneyFootball',
  description:
    'MoneyFootball no longer publishes picks. For NFL rules explained, visit asktitofootball.com.',
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
