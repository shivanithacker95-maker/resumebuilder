import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, FileText, Globe } from 'lucide-react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

export default async function HomePage() {
  const session = await auth();

  if (session?.user) {
    redirect('/dashboard');
  }

  return <HomeContent />;
}

function HomeContent() {
  const t = useTranslations('home');
  const common = useTranslations('common');
  const authT = useTranslations('auth');

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <header className="container mx-auto px-4 py-6">
        <nav className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">{common('appName')}</h1>
          <Link href="/auth/signin">
            <Button variant="outline">{common('signIn')}</Button>
          </Link>
        </nav>
      </header>

      <main className="container mx-auto px-4 py-20">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-5xl font-bold mb-6 text-gray-900">
            {t('hero')}
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            {t('heroDescription')}
          </p>
          <Link href="/auth/signin">
            <Button size="lg" className="text-lg px-8 py-6">
              {t('getStarted')}
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Card>
            <CardHeader>
              <Sparkles className="h-12 w-12 text-blue-600 mb-4" />
              <CardTitle>{t('aiPowered')}</CardTitle>
              <CardDescription>{t('aiDescription')}</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <FileText className="h-12 w-12 text-blue-600 mb-4" />
              <CardTitle>{t('atsOptimized')}</CardTitle>
              <CardDescription>{t('atsDescription')}</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Globe className="h-12 w-12 text-blue-600 mb-4" />
              <CardTitle>{t('multiLanguage')}</CardTitle>
              <CardDescription>{t('multiLanguageDescription')}</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </main>

      <footer className="container mx-auto px-4 py-8 mt-20 border-t">
        <div className="flex justify-center gap-6 text-sm text-gray-600">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
        </div>
      </footer>
    </div>
  );
}
