import { Outlet } from 'react-router-dom';
import { Breadcrumb } from './Breadcrumb';
import { Sidebar } from './Sidebar';
import styles from './AdminLayout.module.css';

export function AdminLayout() {
  return (
    <div className={styles.shell}>
      <Sidebar />
      <div className={styles.main}>
        <header className={styles.topbar}>
          <Breadcrumb />
        </header>

        {/*hier erscheint die jeweilige aktive Seite*/}
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
