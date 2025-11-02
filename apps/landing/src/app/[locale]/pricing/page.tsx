import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button, Card, CardContent, CardHeader, CardTitle } from "@pm/ui";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { Check } from "lucide-react";

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations();

  return (
    <>
      <Header />
      <main className="pt-20 min-h-screen">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 font-heading">
              {t("pricing.title")}
            </h1>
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
                <ul className="space-y-3 mb-6">
                  {(t.raw("pricing.free.features") as string[]).map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/auth/register">
                  <Button className="w-full">{t("hero.ctaPrimary")}</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-accent border-2">
              <CardHeader>
                <div className="bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full w-fit mb-2">
                  POPULAR
                </div>
                <CardTitle className="text-2xl">{t("pricing.pro.name")}</CardTitle>
                <div className="flex items-baseline gap-2 mt-4">
                  <span className="text-4xl font-bold">{t("pricing.pro.price")}</span>
                  <span className="text-muted">/ {t("pricing.pro.period")}</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {(t.raw("pricing.pro.features") as string[]).map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/auth/register">
                  <Button className="w-full">{t("hero.ctaPrimary")}</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
