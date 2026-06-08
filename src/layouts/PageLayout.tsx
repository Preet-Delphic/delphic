import { Header } from '../components/Header';
import './PageLayout.css';

type PageLayoutProps = {
  children: React.ReactNode;
};

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="page-layout">
      <Header variant="fixed" />
      <main className="page-layout__main">{children}</main>
    </div>
  );
}
