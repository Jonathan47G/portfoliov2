import './global.css';

export const metadata = {
  title: 'Portfolio v2',
  description: 'Frontend developer portfolio',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" data-theme="default">
      <body className="min-h-screen bg-background text-foreground antialiased">{children}</body>
    </html>
  );
}
