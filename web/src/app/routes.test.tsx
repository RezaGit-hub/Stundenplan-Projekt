import { cleanup, render, screen, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { routes } from './routes';

afterEach(cleanup);

// >> Hilfsfunktion: baut die App mit der echten Routenliste, startet aber bei einer
// >> beliebigen Adresse. Kein Browser, kein Klicken, nur Adresse hinein, Ergebnis prüfen.
function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
}

describe('admin routes', () => {
  it('redirects the start address to the overview', () => {
    renderAt('/');

    // >> getByRole sucht, wie ein Screenreader die Seite sieht: hier eine Überschrift 1. Ebene.
    expect(screen.getByRole('heading', { level: 1, name: 'Übersicht' })).toBeTruthy();
  });

  it('shows breadcrumb and highlights the menu entry of the current page', () => {
    renderAt('/admin/master-data/teachers');

    // >> within schränkt die Suche auf einen Bereich ein. "Lehrkräfte" kommt auf der
    // >> Seite mehrfach vor (Menü, Breadcrumb, Überschrift), im Breadcrumb nur einmal.
    const breadcrumb = within(screen.getByRole('navigation', { name: 'Breadcrumb' }));
    expect(breadcrumb.getByText('Grunddaten')).toBeTruthy();
    expect(breadcrumb.getByText('Lehrkräfte')).toBeTruthy();

    const menu = within(screen.getByRole('navigation', { name: 'Hauptnavigation' }));
    expect(menu.getByRole('link', { name: 'Lehrkräfte' }).getAttribute('aria-current')).toBe(
      'page',
    );
    // >> Der Menüpunkt "Übersicht" darf hier NICHT aktiv sein (das prüft das "end").
    expect(menu.getByRole('link', { name: 'Übersicht' }).getAttribute('aria-current')).toBeNull();
  });

  it('shows a not found page for unknown addresses', () => {
    renderAt('/gibt-es-nicht');

    expect(screen.getByRole('heading', { name: 'Seite nicht gefunden' })).toBeTruthy();
  });
});
