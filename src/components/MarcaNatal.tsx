/**
 * Nome da marca com um gorro de Papai Noel no "A" inicial (tema de Natal, `natalAtivo()` em lib/config.ts).
 * Fora do período, devolve só o texto. O gorro é um SVG decorativo (aria-hidden): leitores de tela leem "Aquacarpas".
 */
export function MarcaNatal({ nome, natal }: { nome: string; natal: boolean }) {
  if (!natal) return <>{nome}</>;
  return (
    <>
      <span className="letra-gorro">
        {nome.charAt(0)}
        <svg className="gorro" viewBox="0 0 64 48" aria-hidden="true" focusable="false">
          {/* corpo vermelho, caído para a direita */}
          <path d="M8 38 C 12 18, 26 6, 42 8 C 50 9, 56 16, 58 26 C 52 20, 46 18, 42 22 C 40 28, 44 34, 46 38 Z" fill="#c0392b" />
          <path d="M20 36 C 24 22, 32 14, 42 13" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="3" strokeLinecap="round" />
          {/* faixa branca */}
          <rect x="4" y="34" width="46" height="10" rx="5" fill="#fbfbfb" />
          {/* pompom */}
          <circle cx="58" cy="28" r="5.5" fill="#fbfbfb" />
        </svg>
      </span>
      {nome.slice(1)}
    </>
  );
}
