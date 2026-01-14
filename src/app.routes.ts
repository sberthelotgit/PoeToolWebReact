import { createBrowserRouter, redirect } from "react-router";
import App from "./App";



export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    loader: (e) => e.unstable_pattern === '/' ? redirect('/scarabs') : true,
    children: [
      {
        index: true,
        path: 'scarabs',
        lazy: () => import('./pages/scarabs/scarabs-page').then(module => ({ Component: module.ScarabsPage })),
      }
    ]
  },
]);