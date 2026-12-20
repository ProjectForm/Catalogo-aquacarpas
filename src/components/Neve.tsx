/**
 * Neve leve caindo por cima do site (tema de Natal). Só CSS: os flocos são gerados aqui com valores fixos (mesmo HTML no
 * servidor e no navegador, sem erro de hidratação), não recebem clique e param para quem pede menos movimento no aparelho.
 */
const FLOCOS = 42;

// Pseudoaleatório determinístico (sempre o mesmo resultado para o mesmo i).
function r(i: number, s: number) {
  const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function Neve() {
  return (
    <div className="neve" aria-hidden="true">
      {Array.from({ length: FLOCOS }, (_, i) => {
        const tamanho = 2 + r(i, 1) * 4; // 2 a 6 px
        const estilo = {
          left: `${(r(i, 2) * 100).toFixed(2)}%`,
          width: `${tamanho.toFixed(1)}px`,
          height: `${tamanho.toFixed(1)}px`,
          opacity: (0.35 + r(i, 3) * 0.5).toFixed(2),
          animationDuration: `${(9 + r(i, 4) * 12).toFixed(1)}s, ${(3 + r(i, 5) * 4).toFixed(1)}s`,
          animationDelay: `-${(r(i, 6) * 20).toFixed(1)}s, -${(r(i, 7) * 6).toFixed(1)}s`,
        } as React.CSSProperties;
        return <span key={i} className="floco" style={estilo} />;
      })}
    </div>
  );
}
