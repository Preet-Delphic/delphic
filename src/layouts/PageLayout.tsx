import { Header } from '../components/Header';

type PageLayoutProps = {
  children: React.ReactNode;
};

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <Header variant="fixed" />
      <main className="pt-[88px]">{children}</main>
    </div>
  );
}
