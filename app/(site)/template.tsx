// Template dibuat ulang di setiap perpindahan halaman, sehingga animasi masuk selalu diputar.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
