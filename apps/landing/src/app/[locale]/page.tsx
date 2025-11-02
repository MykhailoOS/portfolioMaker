import { getTranslations, setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@pm/ui";
import { Hero3D } from "@/components/Hero3D";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  Sparkles,
  Smartphone,
  Download,
  Globe,
  Check,
  ChevronDown,
} from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });

  return {
    title: t("title"),
    description: t("subtitle"),
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations();

  return (
    <>
      <Header />
      <main>
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <Hero3D />

          <div className="relative z-10 container mx-auto px-4 text-center">
            <div className="glass max-w-3xl mx-auto p-8 md:p-12 rounded-2xl">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 font-heading">
                {t("hero.title")}
              </h1>
              <p className="text-lg md:text-xl text-muted mb-8 max-w-2xl mx-auto">
                {t("hero.subtitle")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/auth/register">
                  <Button size="lg" className="w-full sm:w-auto">
                    {t("hero.ctaPrimary")}
                  </Button>
                </Link>
                <Link href="#demo">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    {t("hero.ctaSecondary")}
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-8 h-8 text-muted" />
          </div>
        </section>

        <section className="py-20 bg-surface/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 font-heading">
                {t("features.title")}
              </h2>
              <p className="text-lg text-muted">{t("features.subtitle")}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card>
                <CardHeader>
                  <Smartphone className="w-12 h-12 text-accent mb-4" />
                  <CardTitle>{t("features.editor.title")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{t("features.editor.description")}</CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Sparkles className="w-12 h-12 text-accent mb-4" />
                  <CardTitle>{t("features.effects.title")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{t("features.effects.description")}</CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Download className="w-12 h-12 text-accent mb-4" />
                  <CardTitle>{t("features.export.title")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{t("features.export.description")}</CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Globe className="w-12 h-12 text-accent mb-4" />
                  <CardTitle>{t("features.i18n.title")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{t("features.i18n.description")}</CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="demo" className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto glass p-8 rounded-2xl">
              <div className="aspect-video bg-gradient-to-br from-accent/20 to-accent/5 rounded-lg flex items-center justify-center">
                <p className="text-muted">Live Editor Preview (Demo Video Placeholder)</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-surface/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 font-heading">
                {t("templates.title")}
              </h2>
              <p className="text-lg text-muted">{t("templates.subtitle")}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {["minimal", "creative", "landing3d"].map(template => (
                <Card key={template} className="overflow-hidden group cursor-pointer hover:border-accent transition-colors">
                  <div className="aspect-video bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                    <p className="text-muted">{t(`templates.${template}`)}</p>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{t(`templates.${template}`)}</h3>
                    <Link href="/auth/register">
                      <Button className="w-full mt-4">{t("templates.useTemplate")}</Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 font-heading">
                {t("pricing.title")}
              </h2>
              <p className="text-lg text-muted">{t("pricing.subtitle")}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">{t("pricing.free.name")}</CardTitle>
                  <div className="flex items-baseline gap-2 mt-4">
                    <span className="text-4xl font-bold">{t("pricing.free.price")}</span>
                    <span className="text-muted">/ {t("pricing.free.period")}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {(t.raw("pricing.free.features") as string[]).map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/auth/register">
                    <Button className="w-full mt-6">{t("hero.ctaPrimary")}</Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="border-accent border-2">
                <CardHeader>
                  <CardTitle className="text-2xl">{t("pricing.pro.name")}</CardTitle>
                  <div className="flex items-baseline gap-2 mt-4">
                    <span className="text-4xl font-bold">{t("pricing.pro.price")}</span>
                    <span className="text-muted">/ {t("pricing.pro.period")}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {(t.raw("pricing.pro.features") as string[]).map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/auth/register">
                    <Button className="w-full mt-6">{t("hero.ctaPrimary")}</Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-20 bg-surface/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 font-heading">
                {t("faq.title")}
              </h2>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              {["q1", "q2", "q3", "q4"].map(q => (
                <Card key={q}>
                  <CardHeader>
                    <CardTitle className="text-lg">{t(`faq.${q}.q`)}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted">{t(`faq.${q}.a`)}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="glass max-w-4xl mx-auto p-12 rounded-2xl text-center">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 font-heading">
                Ready to Build Your Portfolio?
              </h2>
              <p className="text-lg text-muted mb-8">
                Join thousands of creators using Portfolio Maker to showcase their work.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/auth/register">
                  <Button size="lg" className="w-full sm:w-auto">
                    {t("hero.ctaPrimary")}
                  </Button>
                </Link>
                <Link href="/templates">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    View Templates
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
