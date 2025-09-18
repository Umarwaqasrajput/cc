import "./globals.css";

export const metadata = {
  title: "Galaxy Project",
  description: "A modern styled Next.js project",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>🌌 Galaxy Project 🌌</h1>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>© 2025 Galaxy Project | Designed with 🌟</footer>
      </body>
    </html>
  );
}
