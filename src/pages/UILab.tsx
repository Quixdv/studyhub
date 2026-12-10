"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useApp } from "@/context/AppContext";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Image,
  Calendar,
  Bot,
  Sparkles,
  ChevronLeft,
  FileText,
  Code,
  Video,
  ZoomIn,
  QrCode,
  MessageSquare,
  GitBranch,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function UILab() {
  const { user: _user } = useAuth();
  const {
    currentView: _currentView,
    activeClass: _activeClass,
    activeSubject: _activeSubject,
    activeGroup: _activeGroup,
    subjectTab: _subjectTab,
    setCurrentView: _setCurrentView,
    setActiveClass: _setActiveClass,
    setActiveSubject: _setActiveSubject,
    setActiveGroup: _setActiveGroup,
    setSubjectTab: _setSubjectTab,
    loadAllData: _loadAllData,
    focusMode: _focusMode,
    toggleFocusMode: _toggleFocusMode,
  } = useApp();

  const [activeTab, setActiveTab] = useState("media");
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<Array<{id: string, author: string, content: string, time: string, isOwn: boolean}>>([
    { id: "1", author: "Jan Novák", content: "Kdoví, kdy je test z fyziky?", time: "10:30", isOwn: false },
    { id: "2", author: "Ty", content: "Je v pátek 15. února.", time: "10:31", isOwn: true },
  ]);

  const handleSendChat = () => {
    if (chatInput.trim()) {
      setChatMessages(prev => [...prev, { 
        id: Date.now().toString(), 
        author: "Ty", 
        content: chatInput, 
        time: new Date().toLocaleTimeString(), 
        isOwn: true 
      }]);
      setChatInput("");
    }
  };

  const tabs = [
    { id: "media", label: "Zápisy & Média", icon: Image },
    { id: "planning", label: "Plánování & Testy", icon: Calendar },
    { id: "ai", label: "AI Asistent", icon: Bot },
  ];

  const mockExams = [
    { id: "1", subject: "FYZ", topic: "Kinematika a dynamika", date: "2025-02-15", description: "Test z kinematiky a dynamiky" },
    { id: "2", subject: "MAT", topic: "Derivace a integrály", date: "2025-02-20", description: "Zkouška z derivací a integrálů" },
  ];

  const mockCode = `// Příklad derivace v JavaScript
function derivace(x) {
  return 2 * x; // derivace x^2
}

console.log(derivace(5)); // 10
console.log(derivace(3)); // 6
`;

  const mockSnippetCode = `// Quick sort implementation
function quickSort(arr) {
  if (arr.length <= 1) return arr;

  const pivot = arr[arr.length - 1];
  const left = [];
  const right = [];
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] < pivot) left.push(arr[i]);
    else right.push(arr[i]);
  }

  return [...quickSort(left), pivot, ...quickSort(right)];
}
`;

  return (
    <div className="min-h-screen bg-studyhub-bg flex flex-col">
      <header className="border-b border-white/10 bg-studyhub-bg/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => window.history.back()} aria-label="Zpět">
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl">StudyHub UI Lab</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">v2.0.0</Badge>
              <Badge variant="secondary" className="text-xs">UI Lab</Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-6 w-full">
        <div className="mb-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-studyhub-card border border-white/10 rounded-xl p-1">
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className={cn(
                    "gap-2 px-3 py-2 text-sm font-medium",
                    "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm"
                  )}
                >
                  <tab.icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {activeTab === "media" && (
          <div className="space-y-6 animate-slide-up">
            <section>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold">Zápisy & Média</h2>
                  <p className="text-gray-400">Nástroje pro tvorbu a správu studijních materiálů</p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Image className="h-5 w-5" />
                      Nahrání obrázků
                    </CardTitle>
                    <CardDescription>Dropzone pro nahrání obrázků</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="border-2 border-dashed border-white/10 rounded-lg p-8 text-center">
                      <Image className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                      <p className="text-muted-foreground">Přetáhněte sem soubory nebo klikněte pro výběr</p>
                      <p className="text-xs text-muted-foreground mt-2">Max 5MB, pouze obrázky</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ZoomIn className="h-5 w-5" />
                      ImageZoom (demo)
                    </CardTitle>
                    <CardDescription>Klikatelné přiblížení obrázku</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="border border-white/10 rounded-lg overflow-hidden">
                      <img src="https://picsum.photos/seed/studyhub/800/600" alt="Demo obrázek" className="w-full max-h-64 object-cover" />
                      <p className="text-xs text-muted-foreground p-2 text-center">Klikněte pro zvětšení (demo placeholder)</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="h-full md:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Editor pro zápisy
                    </CardTitle>
                    <CardDescription>Rich text editor s formátováním</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="border border-white/10 rounded-lg min-h-[300px] p-4 prose prose-sm dark:prose-invert max-w-none">
                      <p>Začni psát svůj zápis...</p>
                      <h2>Nadpis</h2>
                      <p>Text s <strong>tučným</strong> a <em>kurzívou</em>.</p>
                      <ul>
                        <li>Seznam položek</li>
                        <li>Další položka</li>
                      </ul>
                      <pre><code>{mockCode}</code></pre>
                    </div>
                  </CardContent>
                </Card>

                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Code className="h-5 w-5" />
                      CodeBlock & Snippet
                    </CardTitle>
                    <CardDescription>Zobrazování kódu s kopírováním</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="border border-white/10 rounded-lg overflow-hidden">
                      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-white/5">
                        <span className="text-sm font-mono">quick-sort.ts</span>
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                          <FileText className="h-4 w-4" />
                        </Button>
                      </div>
                      <pre className="p-4 overflow-x-auto text-sm"><code>{mockSnippetCode}</code></pre>
                    </div>

                    <div className="border border-white/10 rounded-lg overflow-hidden mt-4">
                      <div className="flex items-center gap-2 px-4 py-2 border-b border-white/10 bg-white/5">
                        <Button variant="ghost" size="sm" className="data-[state=active]:bg-primary">TypeScript</Button>
                        <Button variant="ghost" size="sm" className="data-[state=active]:bg-primary">JavaScript</Button>
                        <div className="flex-1" />
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                          <FileText className="h-4 w-4" />
                        </Button>
                      </div>
                      <pre className="p-4 overflow-x-auto text-sm"><code>{mockSnippetCode}</code></pre>
                    </div>
                  </CardContent>
                </Card>

                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Video className="h-5 w-5" />
                      VideoPlayer (demo)
                    </CardTitle>
                    <CardDescription>Přehrávání studijních videí</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center border border-white/10">
                      <div className="text-center">
                        <Video className="mx-auto h-12 w-12 text-muted-foreground mb-2" />
                        <p className="text-muted-foreground">Video přehrávač (demo placeholder)</p>
                        <p className="text-xs text-muted-foreground mt-1">https://www.w3schools.com/html/mov_bbb.mp4</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <QrCode className="h-5 w-5" />
                      QRCode Generator
                    </CardTitle>
                    <CardDescription>Generování QR kódů pro sdílení</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-48 h-48 bg-white rounded-lg flex items-center justify-center">
                        <QrCode className="w-32 h-32 text-black" />
                      </div>
                      <p className="text-sm text-muted-foreground text-center">
                        Skenuj pro přístup k zápisu
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>
          </div>
        )}

        {activeTab === "planning" && (
          <section className="space-y-6 animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold">Plánování & Testy</h2>
                <p className="text-gray-400">Kalendář testů, úkolů a MiniCalendar</p>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="lg:col-span-2 h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Kalendář testů & úkolů
                  </CardTitle>
                  <CardDescription>Přehled termínů s možností přidávání událostí</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="border border-white/10 rounded-lg overflow-hidden">
                    <div className="grid grid-cols-7 gap-1 p-2 bg-white/5 border-b border-white/10">
                      {["Po", "Út", "St", "Čt", "Pá", "So", "Ne"].map((day) => (
                        <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">{day}</div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-1 p-2">
                      {Array.from({ length: 31 }).map((_, i) => (
                        <div key={i + 1} className="aspect-square flex items-center justify-center text-sm rounded-lg hover:bg-white/5 cursor-pointer border border-white/5">
                          {i + 1}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    MiniCalendar
                  </CardTitle>
                  <CardDescription>Rychlý výběr dne</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Button variant="ghost" size="icon"><ChevronLeft className="h-4 w-4" /></Button>
                      <span className="font-medium">Leden 2025</span>
                      <Button variant="ghost" size="icon"><ChevronLeft className="h-4 w-4" style={{ transform: 'rotate(180deg)' }} /></Button>
                    </div>
                    <div className="grid grid-cols-7 gap-1">
                      {["Po", "Út", "St", "Čt", "Pá", "So", "Ne"].map((day) => (
                        <div key={day} className="text-center text-xs text-muted-foreground py-1">{day}</div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-1">
                      {Array.from({ length: 31 }).map((_, i) => (
                        <Button key={i + 1} variant="ghost" size="icon" className="h-8 w-8 text-xs">
                          {i + 1}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Nadcházející testy
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockExams.map((exam) => (
                      <div key={exam.id} className="p-3 rounded-lg bg-white/5 border border-white/10">
                        <div className="flex items-center justify-between">
                          <div>
                            <Badge variant="outline" className="text-xs mb-1">{exam.subject}</Badge>
                            <p className="font-medium">{exam.topic}</p>
                            <p className="text-xs text-muted-foreground">{exam.date}</p>
                          </div>
                          <Badge variant="outline" className="text-xs">{exam.date}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
        )}

        {activeTab === "ai" && (
          <section className="space-y-6 animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold">AI Asistent</h2>
                <p className="text-gray-400">Chat s AI, vysvětlování, rozklikávací myšlenkový postup</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-white/5 rounded-lg px-3 py-1">
                  <Badge variant="outline" className="text-xs">Hlavní</Badge>
                  <Badge variant="secondary" className="text-xs">Alt 1</Badge>
                  <Badge variant="outline" className="text-xs">Pro pokročilé</Badge>
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="lg:col-span-2 h-[600px] flex flex-col">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bot className="h-5 w-5" />
                    AI Chat
                  </CardTitle>
                  <CardDescription>Chat s AI asistentem - demo</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col min-h-0">
                  <div className="flex-1 overflow-y-auto space-y-4 p-4">
                    {chatMessages.map((msg) => (
                      <div key={msg.id} className={`flex ${msg.isOwn ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[70%] rounded-2xl p-4 ${msg.isOwn ? 'bg-primary text-primary-foreground' : 'bg-white/5 border border-white/10'}`}>
                          <p className="text-sm font-medium mb-1">{msg.author}</p>
                          <p className="text-sm">{msg.content}</p>
                          <p className="text-xs opacity-50 mt-1">{msg.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-white/10 p-4">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                        placeholder="Napište zprávu..."
                        className="flex-1 input-field bg-white/5 border-white/10"
                      />
                      <Button onClick={handleSendChat} disabled={!chatInput.trim()}>
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="h-[600px] flex flex-col">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5" />
                    AI Funkce
                  </CardTitle>
                  <CardDescription>Rychlé akce a nastavení AI</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-4 overflow-y-auto">
                  <div className="space-y-3">
                    <Button className="w-full justify-start gap-2" variant="outline">
                      <Sparkles className="h-4 w-4" />
                      <span>Vysvětlit téma</span>
                    </Button>
                    <Button className="w-full justify-start gap-2" variant="outline">
                      <FileText className="h-4 w-4" />
                      <span>Vygenerovat otázky</span>
                    </Button>
                    <Button className="w-full justify-start gap-2" variant="outline">
                      <FileText className="h-4 w-4" />
                      <span>Vytvořit tahák</span>
                    </Button>
                    <Button className="w-full justify-start gap-2" variant="outline">
                      <GitBranch className="h-4 w-4" />
                      <span>Rozklikávací myšlenkový postup</span>
                    </Button>
                    <Button className="w-full justify-start gap-2" variant="outline">
                      <MessageSquare className="h-4 w-4" />
                      <span>Přepínání variant odpovědi</span>
                    </Button>
                  </div>

                  <Separator className="my-4" />

                  <div className="space-y-3">
                    <h4 className="text-sm font-medium text-muted-foreground">Rychlé prompty</h4>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Vysvětli mi toto téma",
                        "Generuj 5 otázek k testu",
                        "Vytvoř tahák z poznámek",
                        "Naproste mi učební plán",
                        "Najdi chyby v mém kódu",
                        "Přelož do angličtiny",
                      ].map((prompt) => (
                        <Button key={prompt} variant="ghost" size="sm" className="text-left">
                          {prompt}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Separator className="my-4" />

                  <div className="space-y-3">
                    <h4 className="text-sm font-medium text-muted-foreground">Nastavení AI</h4>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded border-border" defaultChecked />
                        <span className="text-sm">Automatické citace zdrojů</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded border-border" defaultChecked />
                        <span className="text-sm">Zobrazovat myšlenkový postup</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded border-border" />
                        <span className="text-sm">Automatické generování taháků</span>
                      </label>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
        )}

        <footer className="mt-12 pt-6 border-t border-white/10 text-center text-xs text-gray-500">
          <p>StudyHub UI Lab v2.0 — Testovací stránka pro UI komponenty</p>
          <p className="mt-1">Hlavní aplikace: <a href="/" className="text-primary hover:underline">/</a></p>
        </footer>
      </main>
    </div>
  );
}