import { Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import TenantEditor from "./pages/TenantEditor";
import NotFound from "./pages/NotFound";

const TemplateEditorPage = lazy(() => import("./pages/TemplateEditorPage"));

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/telecombinatie" replace />} />
      <Route path="/:tenantSlug" element={<TenantEditor />} />
      <Route
        path="/:tenantSlug/templates/new"
        element={
          <Suspense fallback={<div className="flex items-center justify-center h-screen">Laden...</div>}>
            <TemplateEditorPage />
          </Suspense>
        }
      />
      <Route
        path="/:tenantSlug/templates/:templateId/edit"
        element={
          <Suspense fallback={<div className="flex items-center justify-center h-screen">Laden...</div>}>
            <TemplateEditorPage />
          </Suspense>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
