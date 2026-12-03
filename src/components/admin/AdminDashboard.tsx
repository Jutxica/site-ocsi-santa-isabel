"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Home,
  Newspaper,
  BookOpen,
  Users,
  HeartHandshake,
  Video,
  FileText,
  CreditCard,
  Sliders,
  LogOut,
  ExternalLink,
  Save,
  Plus,
  Trash2,
  Check,
  Database,
  Download,
} from "lucide-react";
import type { CmsData, TransparencyDoc } from "@/lib/cms-types";
import type { StorageMode } from "@/lib/cms-store";
import { UploadField } from "./UploadField";
import { PostsManager } from "./PostsManager";

interface AdminDashboardProps {
  initialData: CmsData;
  storageMode: StorageMode;
}

type TabId =
  | "overview"
  | "home"
  | "news"
  | "blog"
  | "team"
  | "groups"
  | "partners_videos"
  | "transparency_awards"
  | "donations_contacts"
  | "pages_text";

export function AdminDashboard({
  initialData,
  storageMode,
}: AdminDashboardProps) {
  const [data, setData] = useState<CmsData>(initialData);
  const [tab, setTab] = useState<TabId>("overview");
  const [lang, setLang] = useState<"pt" | "en">("pt");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );
  const [pageSectionKey, setPageSectionKey] = useState<string>("about");

  const showToast = (type: "ok" | "err", msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 4000);
  };

  const persist = async (updates: Partial<CmsData>, successMsg?: string) => {
    setSaving(true);
    try {
      const res = await fetch("/api/cms/data", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ updates }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        showToast("err", json.error || "Erro ao guardar.");
      } else {
        setData((prev) => ({ ...prev, ...updates }));
        showToast("ok", successMsg || "Alterações guardadas e publicadas!");
      }
    } catch {
      showToast("err", "Erro de ligação ao servidor.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/cms/logout", { method: "POST" });
    window.location.reload();
  };

  const handleDownloadBackup = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ocsi-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("ok", "Backup JSON descarregado com sucesso!");
  };

  const navItems: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "overview", label: "Visão Geral", icon: LayoutDashboard },
    { id: "home", label: "Início & Impacto", icon: Home },
    { id: "news", label: "Notícias", icon: Newspaper },
    { id: "blog", label: "Blog & Reflexões", icon: BookOpen },
    { id: "team", label: "Equipa", icon: Users },
    { id: "groups", label: "Os 9 Grupos", icon: HeartHandshake },
    { id: "partners_videos", label: "Parceiros & Vídeos", icon: Video },
    { id: "transparency_awards", label: "Transparência & Prémios", icon: FileText },
    { id: "donations_contacts", label: "Doações & Contactos", icon: CreditCard },
    { id: "pages_text", label: "Textos das Páginas", icon: Sliders },
  ];

  const currentDict = data[lang];

  const updateDict = (updater: (d: CmsData["pt"]) => CmsData["pt"]) => {
    setData((prev) => ({
      ...prev,
      [lang]: updater(prev[lang]),
    }));
  };

  return (
    <div className="min-h-screen bg-sand flex flex-col lg:flex-row">
      {/* Sidebar — fixed on desktop */}
      <aside className="w-full lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 bg-forest-dark text-white shrink-0 flex flex-col">
        <div className="p-5 border-b border-white/15 flex items-center justify-between lg:block shrink-0">
          <div className="bg-white rounded-xl px-3 py-2 inline-block">
            <img
              src="/images/00_identidade_e_ui/logo-ocsi-horizontal.png"
              alt="O.C.S.I."
              className="h-9 w-auto object-contain"
            />
          </div>
          <p className="mt-0 lg:mt-3 text-xs font-semibold uppercase tracking-wider text-sage">
            CMS Institucional
          </p>
        </div>

        <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-y-auto flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  window.scrollTo({ top: 0, behavior: "instant" });
                }}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-xl whitespace-nowrap transition-colors text-left ${
                  active
                    ? "bg-terracotta text-white"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/15 flex items-center justify-between gap-2 text-xs shrink-0">
          <a
            href="/pt"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sage hover:text-white"
          >
            Ver site
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 text-white/70 hover:text-white"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sair
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-20 bg-white border-b border-sand-dark px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full ${
                storageMode === "local"
                  ? "bg-terracotta-soft text-earth"
                  : "bg-sage text-forest-dark"
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              {storageMode === "supabase"
                ? "Supabase PostgreSQL + Storage Ativo"
                : storageMode === "github"
                  ? "GitHub API Ativo (Backup Automático)"
                  : "Modo Local (JSON + /public/uploads)"}
            </span>
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-forest bg-sand hover:bg-sage border border-sand-dark rounded-full transition-colors"
              title="Guardar uma cópia de segurança de todos os textos e dados do site"
            >
              <Download className="w-3.5 h-3.5" />
              Backup JSON
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-ink-muted">
              Idioma de edição:
            </span>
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
        </header>

        {/* Toast */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50">
            <div
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold shadow-lg ${
                toast.type === "ok"
                  ? "bg-forest text-white"
                  : "bg-[#991B1B] text-white"
              }`}
            >
              {toast.type === "ok" && <Check className="w-4 h-4" />}
              <span>{toast.msg}</span>
            </div>
          </div>
        )}

        {/* Body */}
        <main className="p-5 sm:p-8 max-w-7xl w-full mx-auto space-y-8">
          {/* 1. OVERVIEW */}
          {tab === "overview" && (
            <div className="space-y-8">
              <div>
                <h1 className="font-serif text-3xl font-semibold text-forest">
                  Bem-vindo ao CMS da O.C.S.I.
                </h1>
                <p className="mt-1 text-sm sm:text-base text-ink-muted">
                  Gira notícias, blog, equipa, grupos, parceiros, vídeos,
                  relatórios PDF, dados bancários e todos os textos do site em
                  Português e Inglês.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Notícias", val: data.news.length, target: "news" as TabId },
                  { label: "Artigos Blog", val: data.blog.length, target: "blog" as TabId },
                  { label: "Equipa", val: data.pt.about.teamMembers.length, target: "team" as TabId },
                  { label: "Relatórios PDF", val: data.transparencyDocs.length, target: "transparency_awards" as TabId },
                ].map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={() => setTab(c.target)}
                    className="bg-white rounded-2xl p-6 border border-sand-dark hover:border-forest text-left transition-colors"
                  >
                    <p className="font-serif text-3xl font-bold text-forest tabular-nums">
                      {c.val}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-ink-muted">
                      {c.label}
                    </p>
                  </button>
                ))}
              </div>

              {storageMode === "local" && (
                <div className="bg-white rounded-2xl border border-sand-dark p-6 space-y-2">
                  <h2 className="font-serif text-lg font-semibold text-forest">
                    Como ligar ao Supabase em produção
                  </h2>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    Neste momento o CMS está a gravar instantaneamente em{" "}
                    <code className="text-xs bg-sand px-1.5 py-0.5 rounded">
                      data/cms-db.json
                    </code>{" "}
                    e{" "}
                    <code className="text-xs bg-sand px-1.5 py-0.5 rounded">
                      public/uploads/
                    </code>
                    . Para produção (Vercel/Netlify), execute{" "}
                    <code className="text-xs bg-sand px-1.5 py-0.5 rounded">
                      supabase/schema.sql
                    </code>{" "}
                    no seu projeto Supabase e adicione{" "}
                    <code className="text-xs bg-sand px-1.5 py-0.5 rounded">
                      NEXT_PUBLIC_SUPABASE_URL
                    </code>{" "}
                    e{" "}
                    <code className="text-xs bg-sand px-1.5 py-0.5 rounded">
                      SUPABASE_SERVICE_ROLE_KEY
                    </code>{" "}
                    nas variáveis de ambiente. Consulte{" "}
                    <strong>docs/CMS_SUPABASE.md</strong>.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 2. HOME & IMPACT */}
          {tab === "home" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-serif text-2xl font-semibold text-forest">
                  Início & Números de Impacto ({lang.toUpperCase()})
                </h2>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    persist({
                      settings: data.settings,
                      [lang]: data[lang],
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full"
                >
                  <Save className="w-4 h-4" />
                  {saving ? "A guardar..." : "Guardar Início"}
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-sand-dark p-6 space-y-5">
                <UploadField
                  label="Fotografia Principal do Hero"
                  value={data.settings.heroImage}
                  folder="home"
                  onChange={(url) =>
                    setData((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, heroImage: url },
                    }))
                  }
                />

                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">
                    Citação Principal do Hero
                  </label>
                  <textarea
                    rows={2}
                    value={currentDict.home.heroQuote}
                    onChange={(e) =>
                      updateDict((d) => ({
                        ...d,
                        home: { ...d.home, heroQuote: e.target.value },
                      }))
                    }
                    className="w-full px-3 py-2 text-sm rounded-lg border border-sand-dark"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">
                      Referência / Versículo
                    </label>
                    <input
                      type="text"
                      value={currentDict.home.heroVerse}
                      onChange={(e) =>
                        updateDict((d) => ({
                          ...d,
                          home: { ...d.home, heroVerse: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 text-sm rounded-lg border border-sand-dark"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">
                      Título da Secção de Impacto
                    </label>
                    <input
                      type="text"
                      value={currentDict.home.impactTitle}
                      onChange={(e) =>
                        updateDict((d) => ({
                          ...d,
                          home: { ...d.home, impactTitle: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 text-sm rounded-lg border border-sand-dark"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">
                    Subtítulo do Hero
                  </label>
                  <textarea
                    rows={2}
                    value={currentDict.home.heroSubtitle}
                    onChange={(e) =>
                      updateDict((d) => ({
                        ...d,
                        home: { ...d.home, heroSubtitle: e.target.value },
                      }))
                    }
                    className="w-full px-3 py-2 text-sm rounded-lg border border-sand-dark"
                  />
                </div>

                {/* 4 Stats */}
                <div className="pt-4 border-t border-sand-dark space-y-3">
                  <h3 className="font-serif text-lg font-semibold text-forest">
                    Os 4 Contadores de Impacto
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentDict.home.stats.map((st, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-sand border border-sand-dark space-y-2"
                      >
                        <div className="grid grid-cols-3 gap-2">
                          <div>
                            <label className="block text-[11px] font-semibold text-ink-muted">
                              Prefixo
                            </label>
                            <input
                              type="text"
                              value={st.prefix || ""}
                              onChange={(e) =>
                                updateDict((d) => {
                                  const stats = [...d.home.stats];
                                  stats[idx] = {
                                    ...stats[idx],
                                    prefix: e.target.value || undefined,
                                  };
                                  return { ...d, home: { ...d.home, stats } };
                                })
                              }
                              placeholder="+"
                              className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-sand-dark bg-white"
                            />
                          </div>
                          <div className="col-span-2">
                            <label className="block text-[11px] font-semibold text-ink-muted">
                              Número
                            </label>
                            <input
                              type="number"
                              value={st.value}
                              onChange={(e) =>
                                updateDict((d) => {
                                  const stats = [...d.home.stats];
                                  stats[idx] = {
                                    ...stats[idx],
                                    value: Number(e.target.value) || 0,
                                  };
                                  return { ...d, home: { ...d.home, stats } };
                                })
                              }
                              className="w-full px-2.5 py-1.5 text-xs font-mono rounded-lg border border-sand-dark bg-white"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-ink-muted">
                            Legenda ({lang.toUpperCase()})
                          </label>
                          <input
                            type="text"
                            value={st.label}
                            onChange={(e) =>
                              updateDict((d) => {
                                const stats = [...d.home.stats];
                                stats[idx] = { ...stats[idx], label: e.target.value };
                                return { ...d, home: { ...d.home, stats } };
                              })
                            }
                            className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-sand-dark bg-white"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 3. NEWS */}
          {tab === "news" && (
            <PostsManager
              key="news"
              title="Gestão de Notícias"
              folder="noticias"
              posts={data.news}
              onSave={(news) => persist({ news }, "Notícias atualizadas!")}
            />
          )}

          {/* 4. BLOG */}
          {tab === "blog" && (
            <PostsManager
              key="blog"
              title="Gestão do Blog & Reflexões"
              folder="blog"
              posts={data.blog}
              onSave={(blog) => persist({ blog }, "Blog atualizado!")}
            />
          )}

          {/* 5. TEAM */}
          {tab === "team" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-serif text-2xl font-semibold text-forest">
                  Equipa ({lang.toUpperCase()})
                </h2>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      updateDict((d) => ({
                        ...d,
                        about: {
                          ...d.about,
                          teamMembers: [
                            ...d.about.teamMembers,
                            {
                              role: "Novo Cargo",
                              name: "Nome Completo",
                              initials: "NC",
                              bio: "Descrição das responsabilidades...",
                            },
                          ],
                        },
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-forest bg-sage rounded-full"
                  >
                    <Plus className="w-4 h-4" />
                    Adicionar Membro
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => persist({ [lang]: data[lang] })}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full"
                  >
                    <Save className="w-4 h-4" />
                    Guardar Equipa
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {currentDict.about.teamMembers.map((member, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-sand-dark p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-lg font-semibold text-forest">
                        {member.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          updateDict((d) => ({
                            ...d,
                            about: {
                              ...d.about,
                              teamMembers: d.about.teamMembers.filter(
                                (_, i) => i !== idx
                              ),
                            },
                          }))
                        }
                        className="p-1.5 text-[#B91C1C] hover:bg-[#FEF2F2] rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-ink-muted mb-1">
                          Nome
                        </label>
                        <input
                          type="text"
                          value={member.name}
                          onChange={(e) =>
                            updateDict((d) => {
                              const teamMembers = [...d.about.teamMembers];
                              teamMembers[idx] = { ...member, name: e.target.value };
                              return { ...d, about: { ...d.about, teamMembers } };
                            })
                          }
                          className="w-full px-3 py-2 text-sm rounded-lg border border-sand-dark"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-ink-muted mb-1">
                          Cargo
                        </label>
                        <input
                          type="text"
                          value={member.role}
                          onChange={(e) =>
                            updateDict((d) => {
                              const teamMembers = [...d.about.teamMembers];
                              teamMembers[idx] = { ...member, role: e.target.value };
                              return { ...d, about: { ...d.about, teamMembers } };
                            })
                          }
                          className="w-full px-3 py-2 text-sm rounded-lg border border-sand-dark"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-ink-muted mb-1">
                          Iniciais (fallback)
                        </label>
                        <input
                          type="text"
                          value={member.initials}
                          onChange={(e) =>
                            updateDict((d) => {
                              const teamMembers = [...d.about.teamMembers];
                              teamMembers[idx] = {
                                ...member,
                                initials: e.target.value.slice(0, 3).toUpperCase(),
                              };
                              return { ...d, about: { ...d.about, teamMembers } };
                            })
                          }
                          className="w-full px-3 py-2 text-sm rounded-lg border border-sand-dark"
                        />
                      </div>
                    </div>
                    <UploadField
                      label="Fotografia do Membro"
                      value={member.image || ""}
                      folder="equipe"
                      onChange={(url) =>
                        updateDict((d) => {
                          const teamMembers = [...d.about.teamMembers];
                          teamMembers[idx] = { ...member, image: url || undefined };
                          return { ...d, about: { ...d.about, teamMembers } };
                        })
                      }
                    />
                    <div>
                      <label className="block text-xs font-semibold text-ink-muted mb-1">
                        Biografia / Papel
                      </label>
                      <textarea
                        rows={2}
                        value={member.bio}
                        onChange={(e) =>
                          updateDict((d) => {
                            const teamMembers = [...d.about.teamMembers];
                            teamMembers[idx] = { ...member, bio: e.target.value };
                            return { ...d, about: { ...d.about, teamMembers } };
                          })
                        }
                        className="w-full px-3 py-2 text-sm rounded-lg border border-sand-dark"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink-muted mb-1">
                        Citação / Depoimento (opcional)
                      </label>
                      <input
                        type="text"
                        value={member.quote || ""}
                        onChange={(e) =>
                          updateDict((d) => {
                            const teamMembers = [...d.about.teamMembers];
                            teamMembers[idx] = {
                              ...member,
                              quote: e.target.value || undefined,
                            };
                            return { ...d, about: { ...d.about, teamMembers } };
                          })
                        }
                        className="w-full px-3 py-2 text-sm rounded-lg border border-sand-dark"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. GROUPS */}
          {tab === "groups" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-serif text-2xl font-semibold text-forest">
                  Os 9 Grupos de Acolhimento ({lang.toUpperCase()})
                </h2>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => persist({ [lang]: data[lang] })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full"
                >
                  <Save className="w-4 h-4" />
                  Guardar Grupos
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {currentDict.about.groups.map((grp, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-sand-dark p-5 space-y-3"
                  >
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-ink-muted mb-1">
                          Nome do Grupo
                        </label>
                        <input
                          type="text"
                          value={grp.name}
                          onChange={(e) =>
                            updateDict((d) => {
                              const groups = [...d.about.groups];
                              groups[idx] = { ...grp, name: e.target.value };
                              return { ...d, about: { ...d.about, groups } };
                            })
                          }
                          className="w-full px-3 py-1.5 text-sm rounded-lg border border-sand-dark"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-ink-muted mb-1">
                          Faixa Etária
                        </label>
                        <input
                          type="text"
                          value={grp.age}
                          onChange={(e) =>
                            updateDict((d) => {
                              const groups = [...d.about.groups];
                              groups[idx] = { ...grp, age: e.target.value };
                              return { ...d, about: { ...d.about, groups } };
                            })
                          }
                          className="w-full px-3 py-1.5 text-sm rounded-lg border border-sand-dark"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-ink-muted mb-1">
                          Nome da Cor
                        </label>
                        <input
                          type="text"
                          value={grp.colorName}
                          onChange={(e) =>
                            updateDict((d) => {
                              const groups = [...d.about.groups];
                              groups[idx] = { ...grp, colorName: e.target.value };
                              return { ...d, about: { ...d.about, groups } };
                            })
                          }
                          className="w-full px-3 py-1.5 text-xs rounded-lg border border-sand-dark"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-ink-muted mb-1">
                          Cor (Hex)
                        </label>
                        <input
                          type="color"
                          value={grp.colorDot}
                          onChange={(e) =>
                            updateDict((d) => {
                              const groups = [...d.about.groups];
                              groups[idx] = { ...grp, colorDot: e.target.value };
                              return { ...d, about: { ...d.about, groups } };
                            })
                          }
                          className="h-8 w-full rounded border border-sand-dark cursor-pointer"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink-muted mb-1">
                        Descrição
                      </label>
                      <textarea
                        rows={3}
                        value={grp.description}
                        onChange={(e) =>
                          updateDict((d) => {
                            const groups = [...d.about.groups];
                            groups[idx] = { ...grp, description: e.target.value };
                            return { ...d, about: { ...d.about, groups } };
                          })
                        }
                        className="w-full px-3 py-2 text-xs rounded-lg border border-sand-dark"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. PARTNERS & VIDEOS */}
          {tab === "partners_videos" && (
            <div className="space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-serif text-2xl font-semibold text-forest">
                  Parceiros & Vídeos do YouTube
                </h2>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    persist({
                      partners: data.partners,
                      coralSongs: data.coralSongs,
                      coralInterviews: data.coralInterviews,
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full"
                >
                  <Save className="w-4 h-4" />
                  Guardar Parceiros & Vídeos
                </button>
              </div>

              {/* Partners */}
              <div className="bg-white rounded-2xl border border-sand-dark p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-semibold text-forest">
                    Logotipos de Parceiros ({data.partners.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setData((prev) => ({
                        ...prev,
                        partners: [
                          ...prev.partners,
                          { name: "Novo Parceiro", src: "" },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-forest bg-sage rounded-full"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Adicionar Parceiro
                  </button>
                </div>

                <div className="space-y-4">
                  {data.partners.map((partner, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-sand border border-sand-dark space-y-3"
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="text"
                          value={partner.name}
                          onChange={(e) =>
                            setData((prev) => {
                              const partners = [...prev.partners];
                              partners[idx] = { ...partner, name: e.target.value };
                              return { ...prev, partners };
                            })
                          }
                          className="flex-1 px-3 py-2 text-sm rounded-lg border border-sand-dark bg-white"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setData((prev) => ({
                              ...prev,
                              partners: prev.partners.filter((_, i) => i !== idx),
                            }))
                          }
                          className="p-2 text-[#B91C1C] hover:bg-[#FEF2F2] rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <UploadField
                        label="Logotipo"
                        value={partner.src}
                        folder="parceiros"
                        onChange={(url) =>
                          setData((prev) => {
                            const partners = [...prev.partners];
                            partners[idx] = { ...partner, src: url };
                            return { ...prev, partners };
                          })
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Coral Videos */}
              <div className="bg-white rounded-2xl border border-sand-dark p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-semibold text-forest">
                    Canções do Coral Flor do Imbondeiro ({data.coralSongs.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setData((prev) => ({
                        ...prev,
                        coralSongs: [
                          ...prev.coralSongs,
                          {
                            id: "",
                            titlePt: "Nova Canção",
                            titleEn: "New Song",
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-forest bg-sage rounded-full"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Adicionar Vídeo
                  </button>
                </div>

                <div className="space-y-3">
                  {data.coralSongs.map((vid, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3 rounded-xl bg-sand border border-sand-dark items-center"
                    >
                      <input
                        type="text"
                        value={vid.id}
                        placeholder="ID YouTube (ex: --6pOOhtxUo)"
                        onChange={(e) =>
                          setData((prev) => {
                            const coralSongs = [...prev.coralSongs];
                            coralSongs[idx] = { ...vid, id: e.target.value };
                            return { ...prev, coralSongs };
                          })
                        }
                        className="sm:col-span-3 px-2.5 py-2 text-xs font-mono rounded-lg border border-sand-dark bg-white"
                      />
                      <input
                        type="text"
                        value={vid.titlePt}
                        placeholder="Título (PT)"
                        onChange={(e) =>
                          setData((prev) => {
                            const coralSongs = [...prev.coralSongs];
                            coralSongs[idx] = { ...vid, titlePt: e.target.value };
                            return { ...prev, coralSongs };
                          })
                        }
                        className="sm:col-span-4 px-2.5 py-2 text-xs rounded-lg border border-sand-dark bg-white"
                      />
                      <input
                        type="text"
                        value={vid.titleEn}
                        placeholder="Title (EN)"
                        onChange={(e) =>
                          setData((prev) => {
                            const coralSongs = [...prev.coralSongs];
                            coralSongs[idx] = { ...vid, titleEn: e.target.value };
                            return { ...prev, coralSongs };
                          })
                        }
                        className="sm:col-span-4 px-2.5 py-2 text-xs rounded-lg border border-sand-dark bg-white"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setData((prev) => ({
                            ...prev,
                            coralSongs: prev.coralSongs.filter((_, i) => i !== idx),
                          }))
                        }
                        className="sm:col-span-1 p-2 text-[#B91C1C] hover:bg-[#FEF2F2] rounded-lg justify-self-end"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 8. TRANSPARENCY PDFs & AWARDS */}
          {tab === "transparency_awards" && (
            <div className="space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-serif text-2xl font-semibold text-forest">
                  Relatórios PDF (Transparência) & Prémios
                </h2>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    persist({
                      transparencyDocs: data.transparencyDocs,
                      [lang]: data[lang],
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full"
                >
                  <Save className="w-4 h-4" />
                  Guardar Documentos & Prémios
                </button>
              </div>

              {/* PDF Documents */}
              <div className="bg-white rounded-2xl border border-sand-dark p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-semibold text-forest">
                    Documentos PDF para Download ({data.transparencyDocs.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      const newDoc: TransparencyDoc = {
                        id: `doc-${Date.now()}`,
                        titlePt: "Relatório Anual de Actividades",
                        titleEn: "Annual Activity Report",
                        year: "2025",
                        categoryPt: "Relatório Anual",
                        categoryEn: "Annual Report",
                        url: "",
                      };
                      setData((prev) => ({
                        ...prev,
                        transparencyDocs: [newDoc, ...prev.transparencyDocs],
                      }));
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-forest bg-sage rounded-full"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Adicionar PDF
                  </button>
                </div>

                {data.transparencyDocs.length === 0 ? (
                  <p className="text-sm text-ink-muted py-4">
                    Nenhum PDF carregado ainda. Clique em{" "}
                    <strong>Adicionar PDF</strong> para publicar o primeiro
                    relatório na página de Transparência.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {data.transparencyDocs.map((doc, idx) => (
                      <div
                        key={doc.id}
                        className="p-4 rounded-xl bg-sand border border-sand-dark space-y-3"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                          <input
                            type="text"
                            value={doc.titlePt}
                            placeholder="Título (PT)"
                            onChange={(e) =>
                              setData((prev) => {
                                const transparencyDocs = [...prev.transparencyDocs];
                                transparencyDocs[idx] = { ...doc, titlePt: e.target.value };
                                return { ...prev, transparencyDocs };
                              })
                            }
                            className="sm:col-span-5 px-3 py-2 text-xs rounded-lg border border-sand-dark bg-white"
                          />
                          <input
                            type="text"
                            value={doc.titleEn}
                            placeholder="Title (EN)"
                            onChange={(e) =>
                              setData((prev) => {
                                const transparencyDocs = [...prev.transparencyDocs];
                                transparencyDocs[idx] = { ...doc, titleEn: e.target.value };
                                return { ...prev, transparencyDocs };
                              })
                            }
                            className="sm:col-span-4 px-3 py-2 text-xs rounded-lg border border-sand-dark bg-white"
                          />
                          <input
                            type="text"
                            value={doc.year}
                            placeholder="Ano"
                            onChange={(e) =>
                              setData((prev) => {
                                const transparencyDocs = [...prev.transparencyDocs];
                                transparencyDocs[idx] = { ...doc, year: e.target.value };
                                return { ...prev, transparencyDocs };
                              })
                            }
                            className="sm:col-span-2 px-3 py-2 text-xs font-mono rounded-lg border border-sand-dark bg-white"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setData((prev) => ({
                                ...prev,
                                transparencyDocs: prev.transparencyDocs.filter(
                                  (_, i) => i !== idx
                                ),
                              }))
                            }
                            className="sm:col-span-1 p-2 text-[#B91C1C] hover:bg-[#FEF2F2] rounded-lg justify-self-end"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <UploadField
                          label="Ficheiro PDF"
                          value={doc.url}
                          folder="transparencia"
                          accept="application/pdf"
                          isPdf
                          onChange={(url) =>
                            setData((prev) => {
                              const transparencyDocs = [...prev.transparencyDocs];
                              transparencyDocs[idx] = { ...doc, url };
                              return { ...prev, transparencyDocs };
                            })
                          }
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Awards list */}
              <div className="bg-white rounded-2xl border border-sand-dark p-6 space-y-4">
                <h3 className="font-serif text-lg font-semibold text-forest">
                  Destaques de Prémios e Reconhecimentos ({lang.toUpperCase()})
                </h3>
                <textarea
                  rows={6}
                  value={currentDict.awards.highlights.join("\n")}
                  onChange={(e) =>
                    updateDict((d) => ({
                      ...d,
                      awards: {
                        ...d.awards,
                        highlights: e.target.value
                          .split("\n")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    }))
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg border border-sand-dark leading-relaxed"
                />
                <p className="text-xs text-ink-muted">
                  Um reconhecimento por linha.
                </p>
              </div>
            </div>
          )}

          {/* 9. DONATIONS, BANKS & CONTACTS */}
          {tab === "donations_contacts" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-serif text-2xl font-semibold text-forest">
                  Doações, Contas Bancárias & Contactos
                </h2>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => persist({ settings: data.settings })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full"
                >
                  <Save className="w-4 h-4" />
                  Guardar Configurações
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Contacts & Links */}
                <div className="bg-white rounded-2xl border border-sand-dark p-6 space-y-4">
                  <h3 className="font-serif text-lg font-semibold text-forest">
                    Contactos & Links Oficiais
                  </h3>
                  {(
                    [
                      ["phoneSecretaria", "Telefone Secretaria"],
                      ["phoneDiretoria", "Telefone Diretoria"],
                      ["whatsappUrl", "Link WhatsApp"],
                      ["paypalDonate", "Link PayPal Donate"],
                      ["sisterDomingas", "Site Sister Domingas Foundation"],
                      ["address", "Endereço Completo"],
                    ] as const
                  ).map(([field, label]) => (
                    <div key={field}>
                      <label className="block text-xs font-semibold text-ink-muted mb-1">
                        {label}
                      </label>
                      <input
                        type="text"
                        value={data.settings.siteLinks[field]}
                        onChange={(e) =>
                          setData((prev) => ({
                            ...prev,
                            settings: {
                              ...prev.settings,
                              siteLinks: {
                                ...prev.settings.siteLinks,
                                [field]: e.target.value,
                              },
                            },
                          }))
                        }
                        className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-sand-dark"
                      />
                    </div>
                  ))}
                </div>

                {/* Bank accounts */}
                <div className="bg-white rounded-2xl border border-sand-dark p-6 space-y-5">
                  <h3 className="font-serif text-lg font-semibold text-forest">
                    Contas Bancárias (Angola & Portugal)
                  </h3>
                  <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-earth">
                      Angola (BFA)
                    </p>
                    <input
                      type="text"
                      value={data.settings.bankAccounts.angola.iban}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          settings: {
                            ...prev.settings,
                            bankAccounts: {
                              ...prev.settings.bankAccounts,
                              angola: {
                                ...prev.settings.bankAccounts.angola,
                                iban: e.target.value,
                              },
                            },
                          },
                        }))
                      }
                      placeholder="IBAN Angola"
                      className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-sand-dark"
                    />
                    <input
                      type="text"
                      value={data.settings.bankAccounts.angola.nif}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          settings: {
                            ...prev.settings,
                            bankAccounts: {
                              ...prev.settings.bankAccounts,
                              angola: {
                                ...prev.settings.bankAccounts.angola,
                                nif: e.target.value,
                              },
                            },
                          },
                        }))
                      }
                      placeholder="NIF OCSI"
                      className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-sand-dark"
                    />
                  </div>

                  <div className="space-y-3 pt-4 border-t border-sand-dark">
                    <p className="text-xs font-bold uppercase tracking-wider text-earth">
                      Portugal (Banco BIC)
                    </p>
                    <input
                      type="text"
                      value={data.settings.bankAccounts.portugal.iban}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          settings: {
                            ...prev.settings,
                            bankAccounts: {
                              ...prev.settings.bankAccounts,
                              portugal: {
                                ...prev.settings.bankAccounts.portugal,
                                iban: e.target.value,
                              },
                            },
                          },
                        }))
                      }
                      placeholder="IBAN Portugal"
                      className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-sand-dark"
                    />
                    <input
                      type="text"
                      value={data.settings.bankAccounts.portugal.swift}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          settings: {
                            ...prev.settings,
                            bankAccounts: {
                              ...prev.settings.bankAccounts,
                              portugal: {
                                ...prev.settings.bankAccounts.portugal,
                                swift: e.target.value,
                              },
                            },
                          },
                        }))
                      }
                      placeholder="SWIFT / BIC"
                      className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-sand-dark"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 10. UNIVERSAL PAGE TEXT EDITOR */}
          {tab === "pages_text" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-serif text-2xl font-semibold text-forest">
                  Editor Universal de Textos ({lang.toUpperCase()})
                </h2>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => persist({ [lang]: data[lang] })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-terracotta hover:bg-terracotta-dark rounded-full"
                >
                  <Save className="w-4 h-4" />
                  Guardar Textos
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-sand-dark p-6 space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1.5">
                    Escolha a secção do site para editar
                  </label>
                  <select
                    value={pageSectionKey}
                    onChange={(e) => setPageSectionKey(e.target.value)}
                    className="w-full sm:w-80 px-3 py-2.5 text-sm rounded-xl border border-sand-dark bg-sand"
                  >
                    <option value="about">Sobre a O.C.S.I. & Histórico</option>
                    <option value="manaTiti">Fundadora — Mana Titi</option>
                    <option value="casaDaCrianca">Casa da Criança Santa Isabel</option>
                    <option value="quemAjuda">Quem Ajuda é Ajudado</option>
                    <option value="nossaVoz">Coral Flor do Imbondeiro</option>
                    <option value="nossoPao">Padaria M’Bolo Yetu</option>
                    <option value="cic">C.I.C. — Centro Infantil</option>
                    <option value="florDoSaber">Educação — Flor do Saber</option>
                    <option value="partners">Parcerias & Voluntariado</option>
                    <option value="donate">Doações (Textos & Valores)</option>
                  </select>
                </div>

                {/* Dynamic fields for selected section */}
                <div className="space-y-4 pt-3 border-t border-sand-dark">
                  {Object.entries(
                    currentDict[pageSectionKey as keyof typeof currentDict] as Record<
                      string,
                      unknown
                    >
                  ).map(([fieldKey, val]) => {
                    if (typeof val === "string") {
                      const isLong = val.length > 90;
                      return (
                        <div key={fieldKey}>
                          <label className="block text-xs font-semibold text-ink-muted mb-1">
                            {fieldKey}
                          </label>
                          {isLong ? (
                            <textarea
                              rows={3}
                              value={val}
                              onChange={(e) =>
                                updateDict((d) => ({
                                  ...d,
                                  [pageSectionKey]: {
                                    ...(d[
                                      pageSectionKey as keyof typeof d
                                    ] as Record<string, unknown>),
                                    [fieldKey]: e.target.value,
                                  },
                                }))
                              }
                              className="w-full px-3 py-2 text-sm rounded-lg border border-sand-dark"
                            />
                          ) : (
                            <input
                              type="text"
                              value={val}
                              onChange={(e) =>
                                updateDict((d) => ({
                                  ...d,
                                  [pageSectionKey]: {
                                    ...(d[
                                      pageSectionKey as keyof typeof d
                                    ] as Record<string, unknown>),
                                    [fieldKey]: e.target.value,
                                  },
                                }))
                              }
                              className="w-full px-3 py-2 text-sm rounded-lg border border-sand-dark"
                            />
                          )}
                        </div>
                      );
                    }
                    if (
                      Array.isArray(val) &&
                      val.every((item) => typeof item === "string")
                    ) {
                      return (
                        <div key={fieldKey}>
                          <label className="block text-xs font-semibold text-ink-muted mb-1">
                            {fieldKey} (separe itens/parágrafos com uma linha em
                            branco)
                          </label>
                          <textarea
                            rows={6}
                            value={(val as string[]).join("\n\n")}
                            onChange={(e) =>
                              updateDict((d) => ({
                                ...d,
                                [pageSectionKey]: {
                                  ...(d[
                                    pageSectionKey as keyof typeof d
                                  ] as Record<string, unknown>),
                                  [fieldKey]: e.target.value
                                    .split(/\n\s*\n/)
                                    .map((s) => s.trim())
                                    .filter(Boolean),
                                },
                              }))
                            }
                            className="w-full px-3 py-2 text-sm rounded-lg border border-sand-dark leading-relaxed"
                          />
                        </div>
                      );
                    }
                    return null;
                  })}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
