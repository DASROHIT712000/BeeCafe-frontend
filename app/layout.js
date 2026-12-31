import './globals.css';

export const metadata = {
  title: 'Bee Cafe',
  description: 'Cold coffee, mojitos, pizza and momos at Bee Cafe, Landmark Tower, Dum Dum, Kolkata.',
  icons: { icon: '/public/Favicon.png', apple: '/public/Favicon.png' },
};
export const viewport = { viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700&family=Figtree:wght@400;500;700&family=Grand+Hotel&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
