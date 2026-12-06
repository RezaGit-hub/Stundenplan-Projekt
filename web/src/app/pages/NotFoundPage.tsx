import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/ui/PageHeader';

export function NotFoundPage() {
  //wird immer gezeigt wenn es keine Route gibt(path: *)
  return (
    <div style={{ padding: 'var(--space-8' }}>
      <PageHeader
        title="Seite nicht gefunden"
        description="die Adresse existiert nicht oder wurde verschoben"
        actions={<Link to="/admin">Zur Überseite</Link>}
      />
    </div>
  );
}
