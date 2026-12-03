export const metadata = {
  title: "Fidèle",
  description: "Vos clients d'une fois reviennent, encore et encore.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
