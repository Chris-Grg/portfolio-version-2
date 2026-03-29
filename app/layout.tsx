import './globals.css';

export const metadata = {
  title: 'Chris Gurung | Full-Stack Developer',
  description: 'Portfolio of Chris Gurung — Full-Stack Developer. Built with Next.js.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
