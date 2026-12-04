import { HashRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HubPage } from './pages/HubPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectPage } from './pages/ProjectPage';
import { SubjectPage } from './pages/SubjectPage';

export function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HubPage />} />
          <Route path="/asignatura/:subjectSlug" element={<SubjectPage />} />
          <Route
            path="/asignatura/:subjectSlug/:projectSlug"
            element={<ProjectPage />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}
