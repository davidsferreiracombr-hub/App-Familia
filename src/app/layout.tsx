import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Inter, Poppins } from 'next/font/google';
import { cn } from '@/lib/utils';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { GlobalThemeProvider } from '@/components/theme-toggle';
import { BackgroundMusic } from '@/components/background-music';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const poppins = Poppins({ 
  subsets: ['latin'], 
  weight: ['400', '600', '700'],
  variable: '--font-poppins'
});

export const metadata: Metadata = {
  title: 'Momentos em Família',
  description:
    'Uma coleção de brincadeiras e quizzes educativos para todas as idades.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={cn('font-body antialiased', inter.variable, poppins.variable)}>
        <GlobalThemeProvider>
            <FirebaseClientProvider>
                {children}
                 <BackgroundMusic />
            </FirebaseClientProvider>
        </GlobalThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
