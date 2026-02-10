"use client";

import ThemeProvider from "@/components/providers/ThemeProvider";

export default function ClientProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}>
      {children}
    </ThemeProvider>
  );
}
