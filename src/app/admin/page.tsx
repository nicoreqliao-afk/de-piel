"use client";

// =============================================================
//  De-piel · PANEL DE ADMINISTRACIÓN (/admin)
//  Tema claro, responsivo. Edita servicios, combos, promos,
//  FAQ y datos de contacto; guarda en data/content.json vía API.
// =============================================================

import { useEffect, useState } from "react";
import Image from "next/image";
import type { SiteContent } from "@/lib/data";
import type { PriceGroup } from "@/lib/content";

type Tab = "servicios" | "combos" | "faq" | "info";

const TABS: { id: Tab; label: string }[] = [
  { id: "servicios", label: "Precios" },
  { id: "combos", label: "Combos" },
  { id: "faq", label: "FAQ" },
  { id: "info", label: "Información" },
];

const GROUP_OPTIONS: { value: PriceGroup; label: string }[] = [
  { value: "rostro", label: "Rostro" },
  { value: "cuerpo", label: "Cuerpo" },
  { value: "piernas", label: "Piernas y glúteos" },
  { value: "intima", label: "Zona íntima" },
];

function upd<T>(arr: T[], i: number, patch: Partial<T>): T[] {
  return arr.map((x, j) => (j === i ? { ...x, ...patch } : x));
}

function drop<T>(arr: T[], i: number): T[] {
  return arr.filter((_, j) => j !== i);
}

export default function AdminPage() {
  const [auth, setAuth] = useState<"checking" | "login" | "in">("checking");
  const [content, setContent] = useState<SiteContent | null>(null);
  const [tab, setTab] = useState<Tab>("servicios");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [flash, setFlash] = useState<string | null>(null);

  async function load() {
    try {
      const r = await fetch("/api/admin/content", { cache: "no-store" });
      if (r.status === 401) {
        setAuth("login");
        return;
      }
      if (!r.ok) throw new Error();
      setContent((await r.json()) as SiteContent);
      setAuth("in");
    } catch {
      setAuth("login");
    }
  }

  useEffect(() => {
    void load();
  }, []);

  function mutate(fn: (c: SiteContent) => SiteContent) {
    setContent((c) => (c ? fn(c) : c));
    setDirty(true);
  }

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    const r = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: pw }),
    });
    if (r.ok) {
      setPw("");
      setAuth("checking");
      await load();
    } else {
      setErr("Contraseña incorrecta");
    }
  }

  async function logout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    setContent(null);
    setAuth("login");
  }

  async function save() {
    if (!content) return;
    setSaving(true);
    setErr(null);
    const r = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(content),
    });
    setSaving(false);
    if (r.ok) {
      setDirty(false);
      setFlash("Cambios publicados en el sitio");
      setTimeout(() => setFlash(null), 3000);
    } else if (r.status === 401) {
      setAuth("login");
    } else {
      setErr("No se pudo guardar. Intenta de nuevo.");
    }
  }

  // ---------- Cargando ----------
  if (auth === "checking") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-neutral-500">Cargando panel…</p>
      </div>
    );
  }

  // ---------- Login ----------
  if (auth === "login") {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="adm-card p-8 text-center">
            <Image
              src="/images/logo-mark.png"
              alt="De-piel"
              width={677}
              height={393}
              className="mx-auto h-14 w-auto"
            />
            <h1 className="mt-5 font-display text-2xl font-semibold text-neutral-900">
              Panel de administración
            </h1>
            <p className="mt-1.5 text-sm text-neutral-500">
              Ingresa la contraseña para editar el sitio.
            </p>
            <form onSubmit={login} className="mt-6 text-left">
              <label className="adm-label" htmlFor="admin-pass">
                Contraseña
              </label>
              <input
                id="admin-pass"
                type="password"
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                className="adm-input"
                autoFocus
              />
              {err && <p className="mt-2 text-sm text-red-600">{err}</p>}
              <button type="submit" className="adm-btn mt-4 w-full">
                Entrar
              </button>
            </form>
          </div>
          <p className="mt-4 text-center text-xs text-neutral-400">
            La contraseña se define en <code>.env.local</code> (ADMIN_PASSWORD).
          </p>
        </div>
      </div>
    );
  }

  if (!content) return null;

  // ---------- Editor ----------
  return (
    <div className="pb-28">
      {/* Encabezado */}
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/85 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <Image
              src="/images/logo-mark.png"
              alt="De-piel"
              width={677}
              height={393}
              className="h-8 w-auto shrink-0"
            />
            <div className="min-w-0 leading-tight">
              <p className="truncate font-display text-base font-semibold">
                De-piel · Panel
              </p>
              <p className="hidden text-[11px] text-neutral-500 sm:block">
                Los cambios se publican al guardar
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a href="/" target="_blank" className="adm-btn-ghost">
              Ver sitio
            </a>
            <button type="button" onClick={logout} className="adm-btn-ghost">
              Salir
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        {/* Pestañas */}
        <nav className="scrollbar-none -mx-4 mt-6 flex gap-1 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                tab === t.id
                  ? "bg-graphite-900 text-white"
                  : "text-neutral-600 hover:bg-neutral-200/60"
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>

        {/* ---- Carta de precios (Ella / Él) ---- */}
        {tab === "servicios" && (
          <section className="mt-6 grid gap-3">
            <p className="text-sm text-neutral-500">
              Deja el precio vacío si la zona no aplica para ella o para él (se
              muestra “—” en el sitio).
            </p>
            {content.priceList.map((it, i) => (
              <div key={i} className="adm-card !p-4">
                <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr_110px_110px_auto] sm:items-end">
                  <div>
                    <label className="adm-label">Zona</label>
                    <input
                      className="adm-input"
                      value={it.zone}
                      onChange={(e) =>
                        mutate((c) => ({
                          ...c,
                          priceList: upd(c.priceList, i, { zone: e.target.value }),
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="adm-label">Grupo</label>
                    <select
                      className="adm-input"
                      value={it.group}
                      onChange={(e) =>
                        mutate((c) => ({
                          ...c,
                          priceList: upd(c.priceList, i, {
                            group: e.target.value as PriceGroup,
                          }),
                        }))
                      }
                    >
                      {GROUP_OPTIONS.map((g) => (
                        <option key={g.value} value={g.value}>
                          {g.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="adm-label">Ella</label>
                    <input
                      className="adm-input"
                      placeholder="$3.000"
                      value={it.ella}
                      onChange={(e) =>
                        mutate((c) => ({
                          ...c,
                          priceList: upd(c.priceList, i, { ella: e.target.value }),
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="adm-label">Él</label>
                    <input
                      className="adm-input"
                      placeholder="$4.500"
                      value={it.el}
                      onChange={(e) =>
                        mutate((c) => ({
                          ...c,
                          priceList: upd(c.priceList, i, { el: e.target.value }),
                        }))
                      }
                    />
                  </div>
                  <button
                    type="button"
                    className="adm-danger mb-0.5"
                    onClick={() =>
                      mutate((c) => ({ ...c, priceList: drop(c.priceList, i) }))
                    }
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="adm-btn-ghost justify-center border-dashed"
              onClick={() =>
                mutate((c) => ({
                  ...c,
                  priceList: [
                    ...c.priceList,
                    { zone: "Nueva zona", group: "cuerpo", ella: "", el: "" },
                  ],
                }))
              }
            >
              + Agregar zona
            </button>
          </section>
        )}

        {/* ---- Combos ---- */}
        {tab === "combos" && (
          <section className="mt-6 grid gap-4">
            {content.combos.map((cb, i) => (
              <div key={i} className="adm-card">
                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className="adm-label">Nombre del pack</label>
                    <input
                      className="adm-input"
                      value={cb.name}
                      onChange={(e) =>
                        mutate((c) => ({
                          ...c,
                          combos: upd(c.combos, i, { name: e.target.value }),
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="adm-label">Precio antes</label>
                    <input
                      className="adm-input"
                      placeholder="$20.500"
                      value={cb.before}
                      onChange={(e) =>
                        mutate((c) => ({
                          ...c,
                          combos: upd(c.combos, i, { before: e.target.value }),
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="adm-label">Precio pack</label>
                    <input
                      className="adm-input"
                      placeholder="$14.350"
                      value={cb.price}
                      onChange={(e) =>
                        mutate((c) => ({
                          ...c,
                          combos: upd(c.combos, i, { price: e.target.value }),
                        }))
                      }
                    />
                  </div>
                </div>
                <div className="mt-3">
                  <label className="adm-label">
                    Zonas incluidas (separadas por coma)
                  </label>
                  <input
                    className="adm-input"
                    placeholder="Pecho, Axilas, Abdomen"
                    value={cb.items.join(", ")}
                    onChange={(e) =>
                      mutate((c) => ({
                        ...c,
                        combos: upd(c.combos, i, {
                          items: e.target.value.split(",").map((x) => x.trimStart()),
                        }),
                      }))
                    }
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <label className="flex cursor-pointer items-center gap-2 text-sm text-neutral-700">
                    <input
                      type="checkbox"
                      checked={cb.highlight === true}
                      onChange={(e) =>
                        mutate((c) => ({
                          ...c,
                          combos: upd(c.combos, i, { highlight: e.target.checked }),
                        }))
                      }
                      className="h-4 w-4 accent-gold-500"
                    />
                    Destacar como “Más pedido”
                  </label>
                  <button
                    type="button"
                    className="adm-danger"
                    onClick={() =>
                      mutate((c) => ({ ...c, combos: drop(c.combos, i) }))
                    }
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="adm-btn-ghost justify-center border-dashed"
              onClick={() =>
                mutate((c) => ({
                  ...c,
                  combos: [
                    ...c.combos,
                    {
                      name: "Nuevo pack",
                      items: [],
                      before: "",
                      price: "",
                      highlight: false,
                    },
                  ],
                }))
              }
            >
              + Agregar combo
            </button>
          </section>
        )}

        {/* ---- FAQ ---- */}
        {tab === "faq" && (
          <section className="mt-6 grid gap-4">
            {content.faqs.map((f, i) => (
              <div key={i} className="adm-card">
                <label className="adm-label">Pregunta</label>
                <input
                  className="adm-input"
                  value={f.q}
                  onChange={(e) =>
                    mutate((c) => ({
                      ...c,
                      faqs: upd(c.faqs, i, { q: e.target.value }),
                    }))
                  }
                />
                <label className="adm-label mt-3">Respuesta</label>
                <textarea
                  className="adm-input"
                  rows={3}
                  value={f.a}
                  onChange={(e) =>
                    mutate((c) => ({
                      ...c,
                      faqs: upd(c.faqs, i, { a: e.target.value }),
                    }))
                  }
                />
                <div className="mt-3 text-right">
                  <button
                    type="button"
                    className="adm-danger"
                    onClick={() =>
                      mutate((c) => ({ ...c, faqs: drop(c.faqs, i) }))
                    }
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="adm-btn-ghost justify-center border-dashed"
              onClick={() =>
                mutate((c) => ({
                  ...c,
                  faqs: [...c.faqs, { q: "Nueva pregunta", a: "" }],
                }))
              }
            >
              + Agregar pregunta
            </button>
          </section>
        )}

        {/* ---- Información ---- */}
        {tab === "info" && (
          <section className="mt-6 grid gap-4">
            <div className="adm-card">
              <h2 className="font-display text-lg font-semibold">Contacto</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="adm-label">Teléfono (visible)</label>
                  <input
                    className="adm-input"
                    value={content.site.phoneDisplay}
                    onChange={(e) =>
                      mutate((c) => ({
                        ...c,
                        site: { ...c.site, phoneDisplay: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className="adm-label">WhatsApp (solo números)</label>
                  <input
                    className="adm-input"
                    placeholder="56957752672"
                    value={content.site.whatsapp}
                    onChange={(e) =>
                      mutate((c) => ({
                        ...c,
                        site: { ...c.site, whatsapp: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className="adm-label">Instagram (usuario)</label>
                  <input
                    className="adm-input"
                    value={content.site.instagram}
                    onChange={(e) =>
                      mutate((c) => ({
                        ...c,
                        site: { ...c.site, instagram: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className="adm-label">Dirección</label>
                  <input
                    className="adm-input"
                    value={content.site.address}
                    onChange={(e) =>
                      mutate((c) => ({
                        ...c,
                        site: { ...c.site, address: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="adm-label">Link de Google Maps</label>
                  <input
                    className="adm-input"
                    value={content.site.mapsUrl}
                    onChange={(e) =>
                      mutate((c) => ({
                        ...c,
                        site: { ...c.site, mapsUrl: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>
            </div>

            <div className="adm-card">
              <h2 className="font-display text-lg font-semibold">
                Horario y mensaje
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="adm-label">Horario de atención</label>
                  <input
                    className="adm-input"
                    placeholder="9:00 a 18:00 hrs."
                    value={content.site.hours}
                    onChange={(e) =>
                      mutate((c) => ({
                        ...c,
                        site: { ...c.site, hours: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="adm-label">
                    Mensaje de WhatsApp (al agendar)
                  </label>
                  <textarea
                    className="adm-input"
                    rows={2}
                    value={content.site.whatsappMessage}
                    onChange={(e) =>
                      mutate((c) => ({
                        ...c,
                        site: { ...c.site, whatsappMessage: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Barra de guardado */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <p className="min-w-0 truncate text-sm">
            {err ? (
              <span className="text-red-600">{err}</span>
            ) : flash ? (
              <span className="font-medium text-emerald-700">✓ {flash}</span>
            ) : dirty ? (
              <span className="text-amber-700">Cambios sin guardar</span>
            ) : (
              <span className="text-neutral-400">Todo guardado</span>
            )}
          </p>
          <button
            type="button"
            onClick={save}
            disabled={saving || !dirty}
            className="adm-btn shrink-0"
          >
            {saving ? "Guardando…" : "Guardar cambios"}
          </button>
        </div>
      </div>
    </div>
  );
}
