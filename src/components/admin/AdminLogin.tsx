"use client";

import { useState } from "react";
import { Lock, ArrowRight } from "lucide-react";

export function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/cms/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Senha inválida.");
        setLoading(false);
        return;
      }
      window.location.reload();
    } catch {
      setError("Erro de ligação. Tente novamente.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-sand flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl border border-sand-dark p-8 sm:p-10 space-y-6">
        <div className="text-center space-y-3">
          <img
            src="/images/00_identidade_e_ui/logo-ocsi-horizontal.png"
            alt="O.C.S.I."
            className="h-14 w-auto mx-auto object-contain"
          />
          <h1 className="font-serif text-2xl font-semibold text-forest">
            Painel de Gestão (CMS)
          </h1>
          <p className="text-sm text-ink-muted">
            Introduza a senha de administrador para editar o website da O.C.S.I.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5"
            >
              Senha de Administrador
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoFocus
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-sand-dark bg-sand/50 text-sm text-ink focus:bg-white focus:border-forest outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs font-medium text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-forest hover:bg-forest-dark disabled:opacity-60 rounded-full transition-colors"
          >
            {loading ? "A entrar..." : "Entrar no Painel"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-4 border-t border-sand-dark text-center">
          <a
            href="/pt"
            className="text-xs font-semibold text-forest hover:text-terracotta transition-colors"
          >
            ← Voltar ao website público
          </a>
        </div>
      </div>
    </div>
  );
}
