export interface NavItem {
  label: string;
  to: string;
}

export interface NavGroup {
  title?: string; //title ? ist Optinal, ZB Übersicht seite hat keine  Überschrift
  items: NavItem[];
}

//die MenüStruktur als Daten, ein neuer Menüpunkt ist nur eine Zeile,  Sidebar kann es nicht ändern

export const adminNavigation: NavGroup[] = [
  { items: [{ label: 'Übersicht', to: '/admin' }] },

  {
    title: 'Grunddaten',
    items: [
      { label: 'Lehrkräfte', to: '/admin/master-data/teachers' },
      { label: 'Fächer', to: '/admin/master-data/subjects' },
      { label: 'Klassen', to: '/admin/master-data/classes' },
      { label: 'Räume', to: '/admin/master-data/rooms' },
    ],
  },

  {
    title: ' Planung',
    items: [
      { label: 'Stundenpaln', to: '/admin/planning/timetable' },
      { label: ' Vertretung', to: '/admin/planning/substitutions' },
    ],
  },

  { title: ' Verwaltung', items: [{ label: 'Benutzer', to: '/admin/users' }] },
];
