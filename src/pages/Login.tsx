"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X, Loader2, Eye, EyeOff } from "lucide-react";
import { CLASS_LIST } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface LoginPageProps {
  onClose?: () => void;
  initialTab?: "login" | "register";
}

const DEV_BYPASS_AUTH = true;

export default function LoginPage({ onClose, initialTab = "login" }: LoginPageProps) {
  const { login, register } = useAuth();
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [classCode, setClassCode] = useState("T2A");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!email.endsWith("@spselit.cz")) {
      setError("Použij školní email (@spselit.cz)");
      setLoading(false);
      return;
    }

    const result = await login(email, password);
    if (result.success) {
      // Success - auth context will handle redirect
    } else {
      setError(result.error || "Přihlášení selhalo");
    }
    setLoading(false);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!email.endsWith("@spselit.cz")) {
      setError("Použij školní email (@spselit.cz)");
      setLoading(false);
      return;
    }

    if (password.length < 8) {
      setError("Heslo musí mít alespoň 8 znaků");
      setLoading(false);
      return;
    }

    if (!name.trim()) {
      setError("Zadej jméno");
      setLoading(false);
      return;
    }

    const result = await register(email, password, name, classCode);
    if (result.success) {
      // Success - auth context will handle redirect
    } else {
      setError(result.error || "Registrace selhala");
    }
    setLoading(false);
  };

  const handleDevBypass = async () => {
    if (!DEV_BYPASS_AUTH) return;
    const result = await register("dev@spselit.cz", "dev123456", "Dev User", "T2A");
    if (result.success) {
      // Success
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in">
      <div className="w-full max-w-md animate-in fade-in zoom-in-95">
        <div className="relative bg-studyhub-card/95 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-red-600/10" />
          
          <div className="relative p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center">
                  <span className="text-2xl">📚</span>
                </div>
                <span className="font-bold text-xl">StudyHub</span>
              </div>
              
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full mb-6">
                <TabsList className="grid grid-cols-2 bg-muted/50 rounded-xl p-1">
                  <TabsTrigger value="login" onClick={() => setError("")}>
                    Přihlášení
                  </TabsTrigger>
                  <TabsTrigger value="register" onClick={() => setError("")}>Registrace</TabsTrigger>
                </TabsList>

                <TabsContent value="login" className="mt-4 space-y-4 animate-in fade-in">
                  <form onSubmit={handleLogin} className="space-y-4">
                    {error && (
                      <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg p-3 animate-in shake-in">
                        {error}
                      </div>
                    )}

                    <div className="relative">
                      <label htmlFor="email" className="label-text">Email</label>
                      <div className="relative mt-1.5">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">@</span>
                        <input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="student@spselit.cz"
                          required
                          autoComplete="email"
                          disabled={loading}
                          className="input-field pl-7 pr-10"
                          autoComplete="email"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">@spselit.cz</span>
                      </div>
                    </div>

                    <div className="relative">
                      <label htmlFor="password" className="label-text">Heslo</label>
                      <div className="relative mt-1.5">
                        <input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          required
                          autoComplete="current-password"
                          disabled={loading}
                          className="input-field pr-10"
                          autoComplete="current-password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                          aria-label={showPassword ? "Skrýt heslo" : "Zobrazit heslo"}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <Button type="submit" className="w-full py-3" loading={loading}>
                      <Loader2 className="w-4 h-4 mr-2" />
                      Přihlásit se
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="register" className="mt-4 space-y-4 animate-in fade-in">
                  <form onSubmit={handleRegister} className="space-y-4">
                    <div className="relative">
                      <label htmlFor="reg-email" className="label-text">Email</label>
                      <div className="relative mt-1.5">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">@</span>
                        <input
                          id="reg-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="student@spselit.cz"
                          required
                          autoComplete="email"
                          disabled={loading}
                          className="input-field pl-7 pr-10"
                          autoComplete="email"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">@spselit.cz</span>
                      </div>
                    </div>

                    <div className="relative">
                      <label htmlFor="reg-password" className="label-text">Heslo</label>
                      <div className="relative mt-1.5">
                        <input
                          id="reg-password"
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Min. 8 znaků"
                          required
                          autoComplete="new-password"
                          minLength={8}
                          disabled={loading}
                          className="input-field pr-10"
                          autoComplete="new-password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                          aria-label={showPassword ? "Skrýt heslo" : "Zobrazit heslo"}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="name" className="label-text">Zobrazované jméno</label>
                      <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jan Novák"
                        required
                        autoComplete="name"
                        disabled={loading}
                        className="input-field mt-1.5"
                        autoComplete="name"
                      />
                    </div>

                    <div>
                      <label className="label-text">Třída</label>
                      <select
                        value={classCode}
                        onChange={(e) => setClassCode(e.target.value)}
                        disabled={loading}
                        className="input-field mt-1.5 appearance-none"
                      >
                        {CLASS_LIST.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <Button type="submit" className="w-full py-3" loading={loading}>
                      <Loader2 className="w-4 h-4 mr-2" />
                      Založ účet
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}