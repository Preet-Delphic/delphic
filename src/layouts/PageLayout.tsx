import { Header } from '../components/Header';

type PageLayoutProps = {
  children: React.ReactNode;
};

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white">
      <Header variant="fixed" />
      <main className="w-full max-w-full overflow-x-hidden pt-[88px] max-[640px]:pt-20">{children}</main>
    </div>
  );
}
