"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { Button } from "@pm/ui";
import { Menu } from "lucide-react";
import { useState } from "react";

export function Header() {
  const t = useTranslations("nav");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-border">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-accent">
          Portfolio Maker
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm hover:text-accent transition-colors">
            {t("home")}
          </Link>
          <Link href="/templates" className="text-sm hover:text-accent transition-colors">
            {t("templates")}
          </Link>
          <Link href="/pricing" className="text-sm hover:text-accent transition-colors">
            {t("pricing")}
          </Link>
          <Link href="/docs" className="text-sm hover:text-accent transition-colors">
            {t("docs")}
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link href="/auth/login">
            <Button variant="ghost" size="sm">
              {t("signIn")}
            </Button>
          </Link>
          <Link href="/auth/register">
            <Button size="sm">{t("signUp")}</Button>
          </Link>
        </div>

        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden glass border-b border-border">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <Link
              href="/"
              className="text-sm hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("home")}
            </Link>
            <Link
              href="/templates"
              className="text-sm hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("templates")}
            </Link>
            <Link
              href="/pricing"
              className="text-sm hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("pricing")}
            </Link>
            <Link
              href="/docs"
              className="text-sm hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("docs")}
            </Link>
            <hr className="border-border" />
            <Link href="/auth/login" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full">
                {t("signIn")}
              </Button>
            </Link>
            <Link href="/auth/register" onClick={() => setMobileMenuOpen(false)}>
              <Button size="sm" className="w-full">
                {t("signUp")}
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
