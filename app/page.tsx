export default function HomePage() {
  return (
    <main>
      <header>
        <nav>
          <a href="/">Home</a>
          <a href="/pricing">Pricing</a>
          <a href="/blog">Blog</a>
          <a href="/app">Open app</a>
        </nav>
      </header>
      <section className="hero">
        <h1>Your card, always current</h1>
        <p>Share a living profile at events and follow up in one place.</p>
        <a href="/pricing">Start free</a>
      </section>
    </main>
  );
}
