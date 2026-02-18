import './global.css';
import { VisitTracker } from './_components/VisitTracker';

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
      <body className="min-h-dvh bg-background text-foreground antialiased">
        <VisitTracker />
        {children}
      </body>
    </html>
  );
}
