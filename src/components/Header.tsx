import Link from "next/link";
import { natalAtivo, SITE } from "@/lib/config";
import { MarcaNatal } from "./MarcaNatal";
import { CartPill } from "./CartPill";

export function Header() {
  const natal = natalAtivo();
  return (
    <header className={natal ? "topo topo-natal" : "topo"}>
      <div className="container">
        <Link href="/" className="marca" aria-label={`${SITE.nome} — início`}>
          <strong><MarcaNatal nome={SITE.nome} natal={natal} /></strong>
          <span>Nishikigoi</span>
        </Link>
        <nav className="nav" aria-label="Principal">
          <Link href="/#catalogo" className="link-texto">Catálogo</Link>
          <Link href="/entrega" className="link-texto">Entrega</Link>
          <CartPill />
        </nav>
      </div>
      {natal ? <div className="luzinhas" aria-hidden="true">{Array.from({ length: 28 }, (_, i) => <i key={i} />)}</div> : null}
    </header>
  );
}
