import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@pm/ui";
import { setRequestLocale } from "next-intl/server";
import Link from "next/link";

export default async function DocsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const sections = [
    {
      title: "Getting Started",
      items: [
        { title: "Quick Start", href: "#quick-start" },
        { title: "Creating Your First Project", href: "#first-project" },
        { title: "Understanding Templates", href: "#templates" },
      ],
    },
    {
      title: "Editor Guide",
      items: [
        { title: "Using the Visual Editor", href: "#editor" },
        { title: "Adding Sections", href: "#sections" },
        { title: "Customizing Themes", href: "#themes" },
        { title: "Managing Media", href: "#media" },
      ],
    },
    {
      title: "Export & Deploy",
      items: [
        { title: "Exporting Your Site", href: "#export" },
        { title: "Hosting Options", href: "#hosting" },
        { title: "Custom Domains", href: "#domains" },
      ],
    },
  ];

  return (
    <>
      <Header />
      <main className="pt-20 min-h-screen">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 font-heading">Documentation</h1>
            <p className="text-lg text-muted">
              Everything you need to know about Portfolio Maker
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {sections.map(section => (
              <Card key={section.title}>
                <CardHeader>
                  <CardTitle>{section.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {section.items.map(item => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="text-muted hover:text-accent transition-colors"
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mt-12 max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle id="quick-start">Quick Start</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-invert max-w-none">
              <p className="text-muted">
                Welcome to Portfolio Maker! Follow these steps to create your first portfolio:
              </p>
              <ol className="list-decimal list-inside space-y-2 text-muted">
                <li>Sign up for a free account</li>
                <li>Choose a template that fits your style</li>
                <li>Customize your content using the visual editor</li>
                <li>Preview your portfolio on different devices</li>
                <li>Export as a static site and deploy anywhere</li>
              </ol>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}
