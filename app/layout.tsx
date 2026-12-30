import "./style.css";
export const metadata = {
  title: "Yankı · 12 Yanıt Geldi. Kaçı Gerçekten İlgilendi?",
  description:
    "Outfound için bağımsız, kurgusal bir kampanya incelemesi. Mehmet Emin Mayda.",
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
