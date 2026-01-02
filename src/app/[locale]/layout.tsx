import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { DictionaryProvider } from '@/context/DictionaryProvider';
import { getDictionary } from '@/lib/get-dictionary';
import { LocaleProvider } from '@/context/LocaleProvider';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from '@/context/ThemeProvider';
// import { AppSidebar } from '@/components/app-sidebar';
// import Footer from '@/components/Footer';
import { TooltipProvider } from '@/components/ui/tooltip';
import 'reactflow/dist/style.css';
import { ReactFlowProvider } from '@xyflow/react';
import { Header } from '@/components/Header';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Activation Email Verification',
  description: 'Verify your email address to activate your account',
};

export default async function RootLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const dict = await getDictionary(locale as 'en' | 'vi');

  return (
    <html lang={locale} suppressHydrationWarning>
      <ReactFlowProvider>
        <DictionaryProvider dict={dict}>
          <LocaleProvider locale={locale as 'en' | 'vi'}>
            <body suppressHydrationWarning className={inter.className}>
              <TooltipProvider delayDuration={100}>
                <ThemeProvider
                  attribute="class"
                  defaultTheme="light"
                  enableSystem
                  disableTransitionOnChange
                >
                  <Header />
                  <div className="mt-[68px] !z-99 flex min-h-[calc(100vh-70px)]">
                    {/* <AppSidebar locale={locale} /> */}
                    <main className="relative w-full flex justify-center align-top">
                      {children}
                    </main>
                  </div>
                  {/* <Footer /> */}
                </ThemeProvider>
                <Toaster position="bottom-right" />
              </TooltipProvider>
            </body>
          </LocaleProvider>
        </DictionaryProvider>
      </ReactFlowProvider>
    </html>
  );
}
