"use client";

import { useState } from "react";
import { Plus, Trash2, Save, Edit3, ArrowLeft, Calendar, Tag } from "lucide-react";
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

  const openEditor = (idx: number) => {
    setEditingIndex(idx);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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
    setLang("pt");
    openEditor(0);
  };

  const updateCurrent = (updater: (p: ContentPost) => ContentPost) => {
    if (editingIndex === null) return;
    setItems((prev) =>
      prev.map((item, idx) => (idx === editingIndex ? updater(item) : item))
    );
  };

  const removeAt = async (idx: number) => {
    if (!confirm("Tem certeza que deseja apagar esta publicação?")) return;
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

  // FULL-PAGE EDITOR VIEW
  if (current && editingIndex !== null) {
    return (
      <div className="space-y-6">
        {/* Editor top bar */}
        <div className="bg-white rounded-2xl border border-sand-dark px-5 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setEditingIndex(null)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-forest bg-sand hover:bg-sage rounded-full transition-colors shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar à lista
            </button>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                {title} · Edição em página inteira
              </p>
              <h2 className="font-serif text-lg sm:text-xl font-semibold text-forest truncate">
                {current[lang].title || "Sem título"}
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex rounded-full border border-sand-dark p-0.5 bg-sand">
              {(["pt", "en"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  className={`px-3.5 py-1.5 text-xs font-semibold uppercase rounded-full transition-colors ${
                    lang === l
                      ? "bg-forest text-white"
                      : "text-ink-muted hover:text-forest"
                  }`}
                >
                  {l === "pt" ? "Português (PT)" : "English (EN)"}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => removeAt(editingIndex)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#B91C1C] bg-[#FEF2F2] hover:bg-[#FEE2E2] rounded-full transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Apagar
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-terracotta hover:bg-terracotta-dark disabled:opacity-60 rounded-full transition-colors"
            >
              <Save className="w-4 h-4" />
              {saving ? "A guardar..." : "Guardar e Publicar"}
            </button>
          </div>
        </div>

        {/* Full-page 2-column editorial layout */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Main writing canvas (8 cols) */}
          <div className="xl:col-span-8 bg-white rounded-2xl border border-sand-dark p-6 sm:p-8 space-y-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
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
                placeholder="Escreva o título da publicação..."
                className="w-full px-4 py-3 font-serif text-xl sm:text-2xl font-semibold text-forest rounded-xl border border-sand-dark focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
                Resumo / Subtítulo ({lang.toUpperCase()})
              </label>
              <textarea
                rows={3}
                value={current[lang].excerpt}
                onChange={(e) =>
                  updateCurrent((p) => ({
                    ...p,
                    [lang]: { ...p[lang], excerpt: e.target.value },
                  }))
                }
                placeholder="Resumo breve exibido nos cartões e no topo do artigo..."
                className="w-full px-4 py-3 text-sm sm:text-base text-ink rounded-xl border border-sand-dark leading-relaxed focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Corpo do Texto ({lang.toUpperCase()})
                </label>
                <span className="text-xs text-ink-muted">
                  Separe cada parágrafo com uma linha em branco
                </span>
              </div>
              <textarea
                rows={18}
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
                placeholder="Escreva aqui o texto completo da publicação..."
                className="w-full px-4 py-3.5 text-sm sm:text-base text-ink rounded-xl border border-sand-dark leading-relaxed focus:outline-none focus:border-forest"
              />
            </div>
          </div>

          {/* Sidebar settings & cover media (4 cols) */}
          <div className="xl:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl border border-sand-dark p-6 space-y-4">
              <h3 className="font-serif text-base font-semibold text-forest">
                Imagem de Capa
              </h3>
              {current.image && (
                <div className="rounded-xl overflow-hidden border border-sand-dark aspect-[16/10] bg-sand">
                  <img
                    src={current.image}
                    alt={current[lang].title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <UploadField
                label="Carregar nova foto ou colar URL"
                value={current.image}
                folder={folder}
                onChange={(url) =>
                  updateCurrent((p) => ({ ...p, image: url }))
                }
              />
            </div>

            <div className="bg-white rounded-2xl border border-sand-dark p-6 space-y-4">
              <h3 className="font-serif text-base font-semibold text-forest">
                Metadados & Publicação
              </h3>

              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1">
                  Slug (URL amigável)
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
                  Data de Publicação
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">
                    Autor ({lang.toUpperCase()})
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

              <div className="pt-3 border-t border-sand-dark space-y-3">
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
                    Link relacionado no site (opcional)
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
            </div>
          </div>
        </div>
      </div>
    );
  }

  // FULL-WIDTH LIST VIEW
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-forest">
            {title}
          </h2>
          <p className="text-sm text-ink-muted">
            {items.length} publicações registadas (PT e EN) — clique em qualquer
            publicação para abrir o editor em página inteira.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={createNew}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full transition-colors"
          >
            <Plus className="w-4 h-4" />
            Nova Publicação
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-sand-dark p-12 text-center space-y-3">
          <p className="text-sm text-ink-muted">
            Ainda não existem publicações nesta secção.
          </p>
          <button
            type="button"
            onClick={createNew}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full transition-colors"
          >
            <Plus className="w-4 h-4" />
            Criar primeira publicação
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {items.map((item, idx) => (
            <article
              key={item.slug + idx}
              className="bg-white rounded-2xl border border-sand-dark overflow-hidden flex flex-col hover:border-forest/40 transition-colors"
            >
              <button
                type="button"
                onClick={() => openEditor(idx)}
                className="text-left flex-1 flex flex-col"
              >
                <div className="aspect-[16/10] w-full bg-sand-dark overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.pt.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-3 text-xs text-earth font-semibold mb-2">
                    <span className="inline-flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {item.pt.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-ink-muted font-normal">
                      <Calendar className="w-3 h-3" />
                      {item.date}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-forest line-clamp-2 mb-2">
                    {item.pt.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted line-clamp-3 leading-relaxed">
                    {item.pt.excerpt}
                  </p>
                </div>
              </button>

              <div className="px-5 py-3 bg-sand/50 border-t border-sand-dark flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => openEditor(idx)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-terracotta transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Editar em página inteira
                </button>
                <button
                  type="button"
                  onClick={() => removeAt(idx)}
                  className="p-1.5 text-[#B91C1C] hover:bg-[#FEF2F2] rounded-lg transition-colors"
                  title="Apagar"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
