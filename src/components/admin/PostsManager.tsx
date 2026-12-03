"use client";

import { useState } from "react";
import { Plus, Trash2, Save, Edit3 } from "lucide-react";
import type { ContentPost } from "@/data/content-posts";
import { UploadField } from "./UploadField";

interface PostsManagerProps {
  title: string;
  folder: string;
  posts: ContentPost[];
  onSave: (posts: ContentPost[]) => Promise<void>;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function PostsManager({
  title,
  folder,
  posts,
  onSave,
}: PostsManagerProps) {
  const [items, setItems] = useState<ContentPost[]>(posts);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [lang, setLang] = useState<"pt" | "en">("pt");
  const [saving, setSaving] = useState(false);

  const createNew = () => {
    const today = new Date().toISOString().slice(0, 10);
    const blank: ContentPost = {
      slug: `novo-artigo-${Date.now()}`,
      date: today,
      image: "/images/01_home/hero-principal.webp",
      pt: {
        title: "Novo título em Português",
        excerpt: "Breve resumo do artigo...",
        category: "Institucional",
        readTime: "3 min de leitura",
        author: "Comunicação O.C.S.I.",
        body: ["Escreva aqui o primeiro parágrafo..."],
      },
      en: {
        title: "New title in English",
        excerpt: "Short summary of the article...",
        category: "Institutional",
        readTime: "3 min read",
        author: "O.C.S.I. Communications",
        body: ["Write the first paragraph here..."],
      },
    };
    const next = [blank, ...items];
    setItems(next);
    setEditingIndex(0);
    setLang("pt");
  };

  const updateCurrent = (updater: (p: ContentPost) => ContentPost) => {
    if (editingIndex === null) return;
    setItems((prev) =>
      prev.map((item, idx) => (idx === editingIndex ? updater(item) : item))
    );
  };

  const removeAt = async (idx: number) => {
    if (!confirm("Tem certeza que deseja apagar este item?")) return;
    const next = items.filter((_, i) => i !== idx);
    setItems(next);
    if (editingIndex === idx) setEditingIndex(null);
    setSaving(true);
    await onSave(next);
    setSaving(false);
  };

  const handleSave = async () => {
    setSaving(true);
    await onSave(items);
    setSaving(false);
  };

  const current = editingIndex !== null ? items[editingIndex] : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-forest">
            {title}
          </h2>
          <p className="text-sm text-ink-muted">
            {items.length} publicações registadas (PT e EN)
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={createNew}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-forest bg-sage hover:bg-sage-mid/40 rounded-full transition-colors"
          >
            <Plus className="w-4 h-4" />
            Nova Publicação
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-terracotta hover:bg-terracotta-dark disabled:opacity-60 rounded-full transition-colors"
          >
            <Save className="w-4 h-4" />
            {saving ? "A guardar..." : "Guardar Alterações"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* List */}
        <div className="lg:col-span-5 space-y-3">
          {items.map((item, idx) => (
            <div
              key={item.slug + idx}
              className={`rounded-xl p-4 border transition-colors flex items-start justify-between gap-3 ${
                editingIndex === idx
                  ? "bg-sage/40 border-forest"
                  : "bg-white border-sand-dark"
              }`}
            >
              <button
                type="button"
                onClick={() => setEditingIndex(idx)}
                className="flex-1 text-left flex items-start gap-3 min-w-0"
              >
                <img
                  src={item.image}
                  alt={item.pt.title}
                  className="w-14 h-12 rounded-lg object-cover shrink-0 bg-sand-dark"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-earth">
                    {item.pt.category} · {item.date}
                  </p>
                  <p className="text-sm font-semibold text-forest line-clamp-2">
                    {item.pt.title}
                  </p>
                </div>
              </button>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setEditingIndex(idx)}
                  className="p-1.5 text-forest hover:bg-sage rounded-lg"
                  title="Editar"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => removeAt(idx)}
                  className="p-1.5 text-[#B91C1C] hover:bg-[#FEF2F2] rounded-lg"
                  title="Apagar"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Editor */}
        <div className="lg:col-span-7">
          {current ? (
            <div className="bg-white rounded-2xl border border-sand-dark p-6 space-y-5">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-sand-dark">
                <h3 className="font-serif text-lg font-semibold text-forest">
                  Editar Publicação
                </h3>
                <div className="inline-flex rounded-full border border-sand-dark p-0.5 bg-sand">
                  {(["pt", "en"] as const).map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setLang(l)}
                      className={`px-3 py-1 text-xs font-semibold uppercase rounded-full transition-colors ${
                        lang === l
                          ? "bg-forest text-white"
                          : "text-ink-muted hover:text-forest"
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">
                    Slug (URL)
                  </label>
                  <input
                    type="text"
                    value={current.slug}
                    onChange={(e) =>
                      updateCurrent((p) => ({
                        ...p,
                        slug: slugify(e.target.value),
                      }))
                    }
                    className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-sand-dark"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">
                    Data (AAAA-MM-DD)
                  </label>
                  <input
                    type="date"
                    value={current.date}
                    onChange={(e) =>
                      updateCurrent((p) => ({ ...p, date: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-xs rounded-lg border border-sand-dark"
                  />
                </div>
              </div>

              <UploadField
                label="Imagem de Capa"
                value={current.image}
                folder={folder}
                onChange={(url) =>
                  updateCurrent((p) => ({ ...p, image: url }))
                }
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">
                    ID do Vídeo YouTube (opcional)
                  </label>
                  <input
                    type="text"
                    value={current.youtubeId || ""}
                    onChange={(e) =>
                      updateCurrent((p) => ({
                        ...p,
                        youtubeId: e.target.value.trim() || undefined,
                      }))
                    }
                    placeholder="Ex: UkInjfX-blo"
                    className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-sand-dark"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">
                    Link relacionado (opcional)
                  </label>
                  <input
                    type="text"
                    value={current.relatedHref || ""}
                    onChange={(e) =>
                      updateCurrent((p) => ({
                        ...p,
                        relatedHref: e.target.value.trim() || undefined,
                      }))
                    }
                    placeholder="Ex: /gala-solidaria"
                    className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-sand-dark"
                  />
                </div>
              </div>

              {/* Localized fields */}
              <div className="space-y-4 pt-3 border-t border-sand-dark">
                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">
                    Título ({lang.toUpperCase()})
                  </label>
                  <input
                    type="text"
                    value={current[lang].title}
                    onChange={(e) =>
                      updateCurrent((p) => ({
                        ...p,
                        [lang]: { ...p[lang], title: e.target.value },
                      }))
                    }
                    className="w-full px-3 py-2 text-sm rounded-lg border border-sand-dark"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">
                      Categoria ({lang.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      value={current[lang].category}
                      onChange={(e) =>
                        updateCurrent((p) => ({
                          ...p,
                          [lang]: { ...p[lang], category: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-sand-dark"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">
                      Autor
                    </label>
                    <input
                      type="text"
                      value={current[lang].author}
                      onChange={(e) =>
                        updateCurrent((p) => ({
                          ...p,
                          [lang]: { ...p[lang], author: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-sand-dark"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">
                      Tempo de leitura
                    </label>
                    <input
                      type="text"
                      value={current[lang].readTime}
                      onChange={(e) =>
                        updateCurrent((p) => ({
                          ...p,
                          [lang]: { ...p[lang], readTime: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-sand-dark"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">
                    Resumo ({lang.toUpperCase()})
                  </label>
                  <textarea
                    rows={2}
                    value={current[lang].excerpt}
                    onChange={(e) =>
                      updateCurrent((p) => ({
                        ...p,
                        [lang]: { ...p[lang], excerpt: e.target.value },
                      }))
                    }
                    className="w-full px-3 py-2 text-sm rounded-lg border border-sand-dark"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">
                    Texto completo ({lang.toUpperCase()}) — separe parágrafos
                    com uma linha em branco
                  </label>
                  <textarea
                    rows={8}
                    value={current[lang].body.join("\n\n")}
                    onChange={(e) =>
                      updateCurrent((p) => ({
                        ...p,
                        [lang]: {
                          ...p[lang],
                          body: e.target.value
                            .split(/\n\s*\n/)
                            .map((s) => s.trim())
                            .filter(Boolean),
                        },
                      }))
                    }
                    className="w-full px-3 py-2 text-sm rounded-lg border border-sand-dark leading-relaxed"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-sand-dark p-10 text-center text-sm text-ink-muted">
              Selecione uma publicação à esquerda para editar ou clique em{" "}
              <strong>Nova Publicação</strong>.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
