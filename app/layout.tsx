import './globals.css';

export const metadata = {
  title: 'Meishi — Digital business cards for modern networking',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
