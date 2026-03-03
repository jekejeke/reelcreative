import { Link } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <AppLayout>
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-2xl font-bold mb-2">Pagina niet gevonden</h2>
        <p className="text-muted-foreground mb-6">
          Deze tenant of pagina bestaat niet.
        </p>
        <Button asChild>
          <Link to="/">Terug naar home</Link>
        </Button>
      </div>
    </AppLayout>
  );
}
