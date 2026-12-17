// fondo luminoso y equilibrado en marfil piedra con veladuras muy suaves de piedra calida, burdeos y verde salvia
// hace que mi foto nocturna destaque mucho y que toda la web sea fresca y profesional para cualquier visitante
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[linear-gradient(135deg,#faf8f5_0%,#f4efe8_48%,#efe9e1_100%)]"
    >
      {/* cuadricula arquitectonica muy suave de fondo */}
      <div className="tech-grid-overlay absolute inset-0 opacity-90" />

      {/* luz muy sutil en rojo vino apagado arriba a la izquierda */}
      <div className="animate-ambient-slow absolute -left-28 -top-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(158,30,54,0.09)_0%,rgba(158,30,54,0.02)_52%,transparent_75%)] blur-3xl" />

      {/* velo suave en piedra arena calida detras del bloque de la foto */}
      <div className="animate-ambient-slower absolute -right-32 top-[12%] h-[580px] w-[580px] rounded-full bg-[radial-gradient(circle,rgba(186,154,126,0.18)_0%,rgba(186,154,126,0.04)_52%,transparent_75%)] blur-3xl" />

      {/* toque muy discreto en verde salvia abajo a la derecha */}
      <div className="animate-ambient-slow absolute bottom-[-160px] left-[22%] h-[500px] w-[720px] rounded-full bg-[radial-gradient(circle,rgba(22,101,74,0.08)_0%,rgba(158,30,54,0.05)_52%,transparent_76%)] blur-3xl" />
    </div>
  );
}
