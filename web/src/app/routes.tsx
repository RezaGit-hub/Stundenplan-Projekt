import { createBrowserRouter, Navigate, type RouteObject } from 'react-router-dom';
import { AdminLayout } from '@/layouts/AdminLayout';
import { NotFoundPage } from './pages/NotFoundPage';
import { PlaceholderPage } from './pages/PlaceholderPage';

//routeObject ist der type einzelnen Route
export const Routes: RouteObject[] = [
  //startseite würde auf Adminseite geleitet.
  //replace ersetz den Eintrag im Browserverlauf, sonst führt Züruck in eine endlossschleife.
  { path: '/', element: <Navigate to="/admin" replace /> },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      //index true ist die Startseite, also /admin
      //handle ist eine freies Pfad für zusatzdaten.
      {
        index: true,
        element: <PlaceholderPage title="Übersicht" />,
        handle: { crumb: 'Übersicht' },
      },
      {
        //hier es eine Beschäftigung, d.h hat es keine elment, also keine Link nur als Gruppe
        path: 'master-data',
        handle: { crumb: 'Grunddaten' },
        children: [
          //Childern ist untergruppe von Grunddaten, die haben Link also Route
          //hier wenn nur auf Grunddaten geklick wird, ruft erste unterseite, also Lehrkräfte.
          { index: true, element: <Navigate to="Lehrkraäfte" replace /> },
          //ab hier kommt echte unterseiten, die kann man klicken und haben route
          {
            path: 'teachers',
            element: <PlaceholderPage title="Lehrkräfte" />,
            handle: { crumb: 'Lehrkräfte' },
          },

          {
            path: 'subjects',
            element: <PlaceholderPage title="Fächer" />,
            handle: { crumb: 'Fächer' },
          },

          {
            path: 'classes',
            element: <PlaceholderPage title="Klassen" />,
            handle: { crumb: 'Klassen' },
          },

          {
            path: 'rooms',
            element: <PlaceholderPage title="Räume" />,
            handle: { crumb: 'Räume' },
          },
        ],
      },

      {
        //hier kommt nächste Gruppe, nur als Gruppe name keine Route
        path: 'planning',
        handle: { crumb: ' Planung' },
        children: [
          { index: true, element: <Navigate to="timetable" replace /> },

          {
            path: 'timetable',
            element: <PlaceholderPage title="Stundenplan" />,
            handle: { crumb: 'Stundenplan' },
          },

          {
            path: 'substitutions',
            element: <PlaceholderPage title="Vertretung" />,
            handle: { crumb: 'Vertretung' },
          },
        ],
      },
      {
        path: 'users',
        element: <PlaceholderPage title="Benutzer" />,
        handle: { crumb: 'Benutzer' },
      },
    ],
  },

  //wenn etwas nicht von oben passt, kommt eine NotFound
  { path: '*', element: <NotFoundPage /> },
];

export const router = createBrowserRouter(Routes);
