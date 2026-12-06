import { useMatches } from 'react-router-dom';
import styles from './Breadcrumb.module.css';

interface RouteHandle {
  //Handle ist in React als unknown typisirert, man kann es anders nutzen , wenn wir  es unsere Form beschrieben
  crumb?: string;
}

export function Breadcrumb() {
  const matches = useMatches(); //useMatches lifert alle Routen, die an aktuelle Adresse passen. von außen nach innen

  const crumbs = matches
    .map((match) => (match.handle as RouteHandle | undefined)?.crumb)
    //as sagt typscript: ich weis es dass Handle diese Form hat. es prüft nicht zur Laufzeit, deshalb das "| undefined": Routen ohne Handle kommen vor
    .filter((crumb): crumb is string => Boolean(crumb));
  //es sagt dass , es nach Filter nur noch Strings übrig sind(vorher war es String | undefined)

  return (
    <nav aria-label="Breadcrumb">
      <ol className={styles.list}>
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;
          return (
            <li
              key={crumb}
              className={isLast ? styles.current : undefined}
              aria-current={isLast ? 'page' : undefined}
            >
              {' '}
              {/*aria-current='page' markiert das letzte Eintrag als aktuelle Seite */}
              {crumb}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
