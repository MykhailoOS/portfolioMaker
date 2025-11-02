"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";

export function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t border-border bg-surface/50 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4 text-accent">Portfolio Maker</h3>
            <p className="text-sm text-muted">{t("tagline")}</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t("product")}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/templates" className="text-muted hover:text-accent transition-colors">
                  {t("templates")}
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-muted hover:text-accent transition-colors">
                  {t("pricing")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t("resources")}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/docs" className="text-muted hover:text-accent transition-colors">
                  {t("docs")}
                </Link>
              </li>
              <li>
                <Link href="/changelog" className="text-muted hover:text-accent transition-colors">
                  {t("changelog")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t("legal")}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/terms" className="text-muted hover:text-accent transition-colors">
                  {t("terms")}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-muted hover:text-accent transition-colors">
                  {t("privacy")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted">
          © {new Date().getFullYear()} Portfolio Maker. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
