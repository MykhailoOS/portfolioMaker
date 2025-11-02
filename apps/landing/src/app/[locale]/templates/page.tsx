import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button, Card, CardContent } from "@pm/ui";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Link from "next/link";

export default async function TemplatesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations();

  const templates = [
    { id: "minimal", name: t("templates.minimal"), tags: ["minimal", "clean"] },
    { id: "creative", name: t("templates.creative"), tags: ["creative", "bold"] },
    { id: "landing3d", name: t("templates.landing3d"), tags: ["3d", "landing", "modern"] },
  ];

  return (
    <>
      <Header />
      <main className="pt-20 min-h-screen">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 font-heading">
              {t("templates.title")}
            </h1>
            <p className="text-lg text-muted">{t("templates.subtitle")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {templates.map(template => (
              <Card key={template.id} className="overflow-hidden hover:border-accent transition-colors">
                <div className="aspect-video bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                  <p className="text-muted">{template.name}</p>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{template.name}</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {template.tags.map(tag => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 bg-accent/10 text-accent rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link href="/auth/register">
                    <Button className="w-full">{t("templates.useTemplate")}</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
