import "./globals.css";

export const metadata = {
  title: "Techgene Design System",
  description: "Techgene internal design system documentation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
