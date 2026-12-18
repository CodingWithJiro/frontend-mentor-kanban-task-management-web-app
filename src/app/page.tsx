import MobileNavBar from '@/components/navigation/mobile-nav-bar';
import Columns from '@/components/column/columns';

export default function Home() {
  return (
    <main>
      <h1 className="sr-only">Kanban Task Management App</h1>
      <MobileNavBar />
      <Columns />
    </main>
  );
}
