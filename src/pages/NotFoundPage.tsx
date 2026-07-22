import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <main className="nt-not-found">
      <section className="nt-not-found__card">
        <p className="nt-eyebrow">NOSTRAVEL</p>
        <h1>Página no encontrada</h1>
        <p>La dirección solicitada no existe.</p>

        <Link className="nt-inline-link" to="/playground">
          Volver al UI Playground
        </Link>
      </section>
    </main>
  );
}
