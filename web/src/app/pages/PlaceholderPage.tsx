import { Card } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';

interface PlaceholderPageProps {
  title: string;
}

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  //ein Placeholder für Bereiches, die wir noch bauen
  return (
    <>
      <PageHeader title={title} />
      <Card>hier wird eine Seite impolemtiert</Card>
    </>
  );
}
