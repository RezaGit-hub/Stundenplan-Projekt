import { NavLink } from 'react-router-dom';
import { cx } from '@/utils/cx';
import { adminNavigation } from './Navigation';
import Styles from './Sidebar.module.css';

export function Sidebar() {
  return (
    <aside className={Styles.sidebar}>
      <div className={Styles.brand}>StundenPlan</div>
      {/*aria-label bennent den Bereich für Screen Reader und für Test
      es gibt zwei Nav auf den Seite, sie müssen unterschidbar sein.*/}

      <nav aria-label="Hauptnavigation">
        {adminNavigation.map((group) => (
          //erste Groupe hat keine Title, desahlb ersatz key mit 'main'.
          <div key={group.title ?? 'main'} className={Styles.group}>
            {group.title && <h2 className={Styles.groupTitle}>{group.title}</h2>}
            <ul className={Styles.list}>
              {group.items.map((item) => (
                <li key={item.to}>
                  {/* >> NavLink ist ein Link, der weiß, ob er zur aktuellen Adresse passt.
                      >> className darf hier eine Funktion sein und bekommt isActive übergeben.
                      >> "end" bei /admin: Ohne diese Angabe wäre "Übersicht" auf JEDER Unterseite
                      >> aktiv, denn /admin steht am Anfang aller Adressen.
                      >> NavLink setzt bei aktiven Links außerdem selbst aria-current="page". */}
                  <NavLink
                    to={item.to}
                    end={item.to === '/admin'}
                    className={({ isActive }) => cx(Styles.link, isActive && Styles.active)}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
