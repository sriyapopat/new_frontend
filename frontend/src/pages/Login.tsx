import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2, ShieldCheck, Sparkles } from "lucide-react";
import { useAuth, DEMO_CREDENTIALS } from "@/context/AuthContext";
import { toast } from "sonner";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);
    if (res.ok) {
      toast.success("Authenticated. Welcome back.");
      navigate("/", { replace: true });
    } else {
      toast.error(res.error || "Invalid credentials");
    }
  };

  const fillDemo = () => {
    setEmail(DEMO_CREDENTIALS.email);
    setPassword(DEMO_CREDENTIALS.password);
  };

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden bg-zinc-950 text-zinc-100"
      data-testid="login-page"
    >
      {/* Background image cover */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1771873679931-992e80181419?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwxfHxkYXJrJTIwZ3JpZCUyMGJhY2tncm91bmR8ZW58MHx8fHwxNzc4NDQyMTg1fDA&ixlib=rb-4.1.0&q=85)",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 30%, rgba(34,211,238,0.16), transparent 60%), radial-gradient(50% 40% at 80% 80%, rgba(244,63,94,0.10), transparent 60%), linear-gradient(180deg, rgba(9,9,11,0.7), rgba(9,9,11,0.95))",
        }}
        aria-hidden
      />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-6">
        <div className="grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2">
          {/* Left: branding */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hidden lg:block"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-zinc-400 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              SOC v4.2 · Live monitoring
            </div>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight text-white">
              Fraud<span className="text-cyan-400">.</span>Intel
              <span className="block text-zinc-400">Command Center</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-400">
              Real-time anomaly detection, vendor risk graphs, and AI-driven
              decisioning &mdash; in one immersive control surface for security teams.
            </p>

            <div className="mt-10 grid max-w-md grid-cols-3 gap-3">
              {[
                { k: "98.7%", v: "Detection" },
                { k: "<120ms", v: "Decision SLA" },
                { k: "1.2B", v: "Events / mo" },
              ].map((s) => (
                <div
                  key={s.v}
                  className="rounded-xl border border-white/5 bg-white/5 p-4 backdrop-blur-md"
                >
                  <div className="font-mono text-2xl font-light tracking-tighter text-white">
                    {s.k}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-zinc-500">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: login card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mx-auto w-full max-w-md rounded-2xl border border-white/10 bg-zinc-900/60 p-8 shadow-2xl backdrop-blur-xl"
          >
            <div className="mb-7 flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-500/15 ring-1 ring-cyan-400/30">
                <ShieldCheck className="h-5 w-5 text-cyan-300" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                  Secure access
                </div>
                <div className="text-lg font-medium text-white">Sign in to console</div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" data-testid="login-form">
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-wider text-zinc-500">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@fraud.io"
                  required
                  className="w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  data-testid="login-email-input"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-wider text-zinc-500">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPwd ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2.5 pr-10 text-sm text-zinc-100 placeholder-zinc-600 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                    data-testid="login-password-input"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((v) => !v)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-500 hover:text-zinc-200"
                    aria-label="Toggle password visibility"
                    data-testid="login-toggle-password"
                  >
                    {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="flex cursor-pointer items-center gap-2 text-zinc-400">
                  <input
                    type="checkbox"
                    className="h-3.5 w-3.5 rounded border-white/20 bg-zinc-950 text-cyan-500 focus:ring-cyan-500"
                    data-testid="login-remember-checkbox"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  className="text-cyan-400 hover:text-cyan-300"
                  data-testid="login-forgot-link"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-900 transition-all hover:bg-white hover:shadow-[0_0_24px_-4px_rgba(34,211,238,0.55)] disabled:opacity-70"
                data-testid="login-submit-button"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Authenticating…
                  </>
                ) : (
                  <>Access console</>
                )}
              </button>
            </form>

            <div
              className="mt-5 rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-3 text-xs text-zinc-300"
              data-testid="login-demo-hint"
            >
              <div className="mb-1 font-mono uppercase tracking-wider text-cyan-300">
                Demo account
              </div>
              <div className="font-mono">
                {DEMO_CREDENTIALS.email} / {DEMO_CREDENTIALS.password}
              </div>
              <button
                type="button"
                onClick={fillDemo}
                className="mt-2 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-zinc-200 hover:bg-white/10"
                data-testid="login-fill-demo-button"
              >
                Auto-fill credentials
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
