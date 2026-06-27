import Link from 'next/link';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <aside>
        <nav>
          <Link href="/app">Home</Link>
          <Link href="/app/contacts">Contacts</Link>
        </nav>
      </aside>
      <main>{children}</main>
    </div>
  );
}
