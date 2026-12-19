import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './common/vars.css';
import './index.css';
import { RouterProvider } from 'react-router/dom';
import { createBrowserRouter } from 'react-router';
import Home from './routes/index.tsx';
import Flashcards from './routes/flashcards.tsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/flashcards',
    element: <Flashcards />,
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);