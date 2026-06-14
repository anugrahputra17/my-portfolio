"use client";

import { NextIntlClientProvider } from "next-intl";
import { ThemeProvider } from "./ThemeProvider";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  locale: string;
  messages: Record<string, unknown>;
};

export function Providers({ children, locale, messages }: Props) {
  return (
    <NextIntlClientProvider locale={locale} messages={messages} timeZone="Asia/Jakarta">
      <ThemeProvider>{children}</ThemeProvider>
    </NextIntlClientProvider>
  );
}
