import type { Metadata } from 'next';
import { Bebas_Neue, JetBrains_Mono, Outfit } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { ToastProvider } from '@/components/ToastProvider';

const bebasNeue = Bebas_Neue({
  weight: '400',
  variable: '--font-bebas',
  subsets: ['latin'],
  display: 'swap',
});

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
});

const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');var r=document.documentElement;if(t==='light'){r.classList.remove('dark');r.style.colorScheme='light';}else{r.classList.add('dark');r.style.colorScheme='dark';}}catch(e){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}})();`;

export const metadata: Metadata = {
  title: 'Bim Darmawa — AI, Computer Vision & Data Science Portfolio',
  description:
    'Portfolio of Bim Darmawa — Data Science undergraduate at UKSW, Founder of Vrimae, and Remote 3D LiDAR Data Quality Control Specialist at Nexter AI. Building systems with PyTorch, YOLOv11, OpenVINO, ONNX Runtime Web, UNet++, DINOv2, and Supabase.',
  keywords: [
    'Bim Darmawa',
    'AI Engineer',
    'Computer Vision',
    'Data Science',
    'Data Engineering',
    'Quality Assurance',
    'Vrimae',
    'Nexter AI',
    '3D LiDAR QC',
    'UKSW',
    'PyTorch',
    'YOLOv11',
    'OpenVINO',
    'ONNX Runtime Web',
    'UNet++',
    'DINOv2',
    'Supabase',
    'Next.js',
  ],
  authors: [{ name: 'Bim Darmawa', url: 'https://github.com/bimbim-po' }],
  creator: 'Bim Darmawa',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Bim Darmawa — AI, Computer Vision & Data Science Portfolio',
    description:
      'Building practical AI, Computer Vision & Data systems that ship. Founder of Vrimae, Nexter AI 3D LiDAR QC Specialist, and UKSW Data Science undergraduate.',
    siteName: 'bim.darmawa',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bim Darmawa — AI, Computer Vision & Data Science Portfolio',
    description:
      'Building practical AI, Computer Vision & Data systems that ship. Open to Remote / Hybrid AI, Data Science, Data Engineering & QA internships (UTC+7).',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${outfit.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-[#F7F7F5] dark:bg-[#0A0A0A] text-zinc-950 dark:text-zinc-50 font-sans antialiased selection:bg-emerald-500/25 selection:text-emerald-400">
        <ThemeProvider>
          <ToastProvider>{children}</ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
