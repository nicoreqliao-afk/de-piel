import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panel de administración · De-piel",
  robots: { index: false, follow: false },
};

/** Contenedor claro del panel: cubre el fondo oscuro del sitio. */
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative z-0 min-h-screen bg-[#F5F4F0] text-neutral-900">
      {children}
    </div>
  );
}
