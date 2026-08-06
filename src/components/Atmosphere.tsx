/**
 * Fondo ambiental "oro líquido" · grafito + dorado.
 * Capa fija detrás de todo el sitio: base grafito, auras doradas a la deriva,
 * filigrana guilloché (evoca el grabado del logo), grano metálico y viñeta.
 * Los estilos viven en globals.css (.atmosphere*). Respeta prefers-reduced-motion.
 */
export default function Atmosphere() {
  return (
    <div aria-hidden className="atmosphere">
      <div className="atmosphere__aura atmosphere__aura--1" />
      <div className="atmosphere__aura atmosphere__aura--2" />
      <div className="atmosphere__aura atmosphere__aura--3" />
      <div className="atmosphere__guilloche" />
      <div className="atmosphere__grain" />
      <div className="atmosphere__vignette" />
    </div>
  );
}
