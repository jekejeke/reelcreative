import { useParams, Navigate } from "react-router-dom";
import { getTemplate } from "@/templates/registry";
import { AppLayout } from "@/components/layout/AppLayout";
import { BannerEditor } from "@/components/banner-editor/BannerEditor";

export default function TenantEditor() {
  const { tenantSlug } = useParams<{ tenantSlug: string }>();
  const templateEntry = tenantSlug ? getTemplate(tenantSlug) : undefined;

  if (!templateEntry) {
    return <Navigate to="/not-found" replace />;
  }

  return (
    <AppLayout config={templateEntry.config}>
      <BannerEditor templateEntry={templateEntry} />
    </AppLayout>
  );
}
