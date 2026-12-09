"use client";

import { useState, useEffect } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  BookOpen,
  Image,
  Video,
  Code,
  Calendar,
  Bot,
  Sparkles,
  GitBranch,
  ChevronRight,
  Settings,
  Palette,
  Layers,
  Database,
  Terminal,
  Globe,
  Mic,
  Paperclip,
  Send,
  Sparkles as SparklesIcon,
  MessageSquare,
  Copy,
  Check,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  RotateCcw,
  Crop,
  ZoomIn,
  QrCode,
  Calendar as CalendarIcon,
  Play,
  Volume2,
  FileText,
  Code as CodeIcon,
  GitBranch,
  Brain,
  Zap,
  MessageSquare,
  FileText as FileTextIcon,
  Calendar as CalendarIcon2,
  Image as ImageIcon,
  Video as VideoIcon,
  Bot as BotIcon,
  Sparkles as SparklesIcon2,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Kibo UI Components - Notes & Media
import { Dropzone, DropzoneContent, DropzoneEmptyState } from "@/components/kibo-ui/dropzone";
import { ImageCrop, ImageCropContent, ImageCropApply, ImageCropReset } from "@/components/kibo-ui/image-crop";
import { ImageZoom } from "@/components/kibo-ui/image-zoom";
import { EditorProvider, EditorFloatingMenu, EditorBubbleMenu, EditorNodeText, EditorNodeHeading1, EditorNodeHeading2, EditorNodeBulletList, EditorNodeCode, EditorNodeQuote, EditorFormatBold, EditorFormatItalic, EditorFormatCode, EditorLinkSelector, EditorFormatStrike, EditorFormatUnderline, EditorNodeHeading3, EditorNodeOrderedList, EditorNodeTaskList, EditorNodeQuote, EditorNodeCode, EditorNodeTable } from "@/components/kibo-ui/editor";
import { ImageZoom } from "@/components/kibo-ui/image-zoom";
import { VideoPlayer, VideoPlayerContent, VideoPlayerControlBar, VideoPlayerPlayButton, VideoPlayerTimeRange, VideoPlayerTimeDisplay, VideoPlayerVolumeRange, VideoPlayerMuteButton, VideoPlayerSeekBackwardButton, VideoPlayerSeekForwardButton } from "@/components/kibo-ui/video-player";
import { CodeBlock, CodeBlockHeader, CodeBlockFiles, CodeBlockFilename, CodeBlockSelect, CodeBlockSelectTrigger, CodeBlockSelectValue, CodeBlockSelectContent, CodeBlockSelectItem, CodeBlockCopyButton, CodeBlockBody, CodeBlockItem, CodeBlockContent } from "@/components/kibo-ui/code-block";
import { Snippet, SnippetHeader, SnippetTabsList, SnippetTabsTrigger, SnippetTabsContent, SnippetCopyButton } from "@/components/kibo-ui/snippet";
import { QRCode } from "@/components/kibo-ui/qr-code";

// Calendar components
import { CalendarProvider, CalendarHeader, CalendarBody, CalendarDatePicker, CalendarMonthPicker, CalendarYearPicker, CalendarDatePagination, CalendarBody, CalendarItem, CalendarDate, CalendarDatePicker, CalendarMonthPicker, CalendarYearPicker, CalendarDatePagination, CalendarHeader, CalendarBody, CalendarItem } from "@/components/kibo-ui/calendar";
import { MiniCalendar, MiniCalendarNavigation, MiniCalendarDays, MiniCalendarDay } from "@/components/kibo-ui/mini-calendar";

// AI Components
import { AIConversation, AIMessageData, AISourceData } from "@/components/kibo-ui/ai/AIConversation";
import { AIInput } from "@/components/kibo-ui/ai/AIInput";

// QRCode component
import { QRCode } from "@/components/kibo-ui/qr-code";

import { cn } from "@/lib/utils";

// Mock data for demonstration
const mockNotes = [
  { id: "1", title: "Fyzika - Kinematika", content: "Rychlost = dráha / čas. Urychlení = změna rychlosti / čas.", subject: "FYZ", type: "lecture", images: [] },
  { id: "2", title: "Matematika - Derivace", content: "Derivace funkce f(x) = x² je f'(x) = 2x.", subject: "MAT", type: "exercise", images: [] },
];

const mockExams = [
  { id: "1", subject: "FYZ", topic: "Kinematika a dynamika", date: "2025-02-15", description: "Test z kinematiky a dynamiky" },
  { id: "2", subject: "MAT", topic: "Derivace a integrály", date: "2025-02-20", description: "Zkouška z derivací a integrálů" },
];

const mockQA = [
  { id: "1", question: "Jak se počítá derivace x^3?", author: "Jan Novák", createdAt: new Date(), replies: [{ content: "Derivace x^3 je 3x^2.", author: "AI Asistent", isAdmin: true }] },
];

const mockChatMessages = [
  { id: "1", author: "Jan Novák", content: "Kdo ví, kdy je test z fyziky?", time: "10:30", isOwn: false },
  { id: "2", author: "Ty", content: "Je v pátek 15. února.", time: "10:31", isOwn: true },
];

const mockAIConversation: AIMessageData[] = [
  {
    id: "1",
    role: "user",
    content: "Vysvětli mi derivaci funkce x^2.",
    timestamp: new Date(),
  },
  {
    id: "2",
    role: "assistant",
    content: "Derivace funkce f(x) = x² je f'(x) = 2x. To plyne z pravidla derivace mocniny: d/dx(x^n) = n·x^(n-1). Pro n=2 dostaneme 2·x^(2-1) = 2x.",
    timestamp: new Date(),
    reasoning: "Používáme pravidlo derivace mocniny: d/dx(x^n) = n·x^(n-1). Pro n=2 dosazujeme do vzorce: d/dx(x^2) = 2·x^(2-1) = 2x^1 = 2x.",
    sources: [
      { id: "1", title: "Matematika - Derivace", type: "note", excerpt: "Derivace funkce f(x) = x² je f'(x) = 2x.", subject: "MAT" },
    ],
    suggestions: ["Generovat příklady na derivace", "Vysvětlit derivaci složených funkcí", "Vytvořit test z derivací"],
  },
];

const mockAIBranches = [
  { id: "main", label: "Hlavní větev", isActive: true },
  { id: "alt1", label: "Alternativní vysvětlení", isActive: false },
  { id: "alt2", label: "Pro pokročilé", isActive: false },
];

const mockVideoUrl = "https://www.w3schools.com/html/mov_bbb.mp4";
const mockImageUrl = "https://picsum.photos/seed/studyhub/800/600";
const mockCode = `// Příklad derivace v JavaScript
function derivace(x) {
  return 2 * x; // derivace x^2
}

console.log(derivace(5)); // 10
console.log(derivace(3)); // 6`;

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
}`;

export default function UILab() {
  const [activeTab, setActiveTab] = useState("media");
  const [dropzoneFiles, setDropzoneFiles] = useState<File[]>([]);
  const [cropFile, setCropFile] = useState<File | null>(null);
  const [editorContent, setEditorContent] = useState("<p>Začni psát svůj zápis...</p>");
  const [videoUrl] = useState(mockVideoUrl);
  const [aiMessages, setAiMessages] = useState<AIMessageData[]>(mockAIConversation);
  const [aiBranches] = useState(aiBranches);
  const [activeBranchId] = useState("main");
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState(mockChatMessages);

  const handleSendAIMessage = (content: string) => {
    const userMessage: AIMessageData = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
    };
    setAiMessages(prev => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: AIMessageData = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `AI odpověď na: "${content}". Toto je simulovaná odpověď AI asistence.`,
        timestamp: new Date(),
        reasoning: "Analyzuji dotaz uživatele a připravuji odpověď.",
        sources: [
          { id: "1", title: "Zápis uživatele", type: "note", excerpt: "Relevantní úryvek z poznámek..." },
        ],
        suggestions: ["Pokračovat v tématu", "Generovat příklady", "Vytvořit test"],
      },
      setAiMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const handleSendChat = () => {
    if (chatInput.trim()) {
      setChatMessages(prev => [...prev, { id: Date.now().toString(), author: "Ty", content: chatInput, time: new Date().toLocaleTimeString(), isOwn: true }]);
      setChatInput("");
    }
  };

  const handleDrop = (acceptedFiles: File[]) => {
    setDropzoneFiles(prev => [...prev, ...acceptedFiles]);
    if (acceptedFiles[0]) setCropFile(acceptedFiles[0]);
  };

  const tabs = [
    { id: "media", label: "Zápisy & Média", icon: ImageIcon },
    { id: "planning", label: "Plánování & Testy", icon: CalendarIcon2 },
    { id: "ai", label: "AI Asistent", icon: BotIcon },
  ];

  return (
    <div className="min-h-screen bg-studyhub-bg flex flex-col">
      {/* Header */}
      <header className="border-b border-white/10 bg-studyhub-bg/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => window.history.back()} aria-label="Zpět">
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center">
                  <SparklesIcon className="w-5 h-5 text-white" />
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

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 py-6 w-full">
        {/* Tab Navigation */}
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

        {/* Tab Content */}
        {activeTab === "media" && (
          <div className="space-y-6 animate-slide-up">
            {/* Section: Zápisy & Média */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold">Zápisy & Média</h2>
                  <p className="text-gray-400">Nástroje pro tvorbu a správu studijních materiálů</p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/* Dropzone + ImageCrop */}
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ImageIcon className="h-5 w-5" />
                      Nahrání & Ořez fotky
                    </CardTitle>
                    <CardDescription>Dropzone pro nahrání + ImageCrop pro ořez</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Dropzone onDrop={handleDrop} accept={{ "image/*": [] }} maxFiles={1} maxSize={5 * 1024 * 1024}>
                      <DropzoneEmptyState />
                      <DropzoneContent />
                    </Dropzone>

                    {cropFile && (
                      <div className="space-y-2">
                        <ImageCrop file={cropFile} maxImageSize={5 * 1024 * 1024} onCrop={console.log}>
                          <ImageCropContent className="max-h-64" />
                        </ImageCrop>
                        <div className="flex gap-2">
                          <ImageCropApply asChild>
                            <Button variant="primary" size="sm">Použít ořez</Button>
                          </ImageCropApply>
                          <ImageCropReset>
                            <Button variant="outline" size="sm">Reset</Button>
                          </ImageCropReset>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* ImageZoom */}
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ZoomIn className="h-5 w-5" />
                      ImageZoom
                    </CardTitle>
                    <CardDescription>Klikatelné přiblížení obrázku</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ImageZoom className="max-w-full">
                      <img src={mockImageUrl} alt="Demo obrázek" className="rounded-lg max-h-64" />
                    </ImageZoom>
                  </CardContent>
                </Card>

                {/* Editor */}
                <Card className="h-full md:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileTextIcon className="h-5 w-5" />
                      Editor pro zápisy
                    </CardTitle>
                    <CardDescription>Rich text editor s formátováním, tabulkami, kódem</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <EditorProvider
                      initialContent={editorContent}
                      onContentChange={setEditorContent}
                      placeholder="Začni psát svůj zápis..."
                    >
                      <div className="border border-white/10 rounded-lg overflow-hidden">
                        <EditorFloatingMenu />
                        <EditorProvider
                          initialContent={editorContent}
                          onContentChange={setEditorContent}
                          placeholder="Začni psát svůj zápis..."
                        >
                          <div className="border border-white/10 rounded-lg overflow-hidden">
                            <EditorFloatingMenu />
                            <div className="min-h-[300px] p-4 prose prose-sm dark:prose-invert max-w-none">
                              <EditorProvider
                                initialContent={editorContent}
                                onContentChange={setEditorContent}
                              />
                            </div>
                            <EditorBubbleMenu>
                              <EditorNodeText />
                              <EditorNodeHeading1 />
                              <EditorNodeHeading2 />
                              <EditorNodeHeading3 />
                              <EditorNodeBulletList />
                              <EditorNodeOrderedList />
                              <EditorNodeTaskList />
                              <EditorNodeQuote />
                              <EditorNodeCode />
                              <EditorNodeTable />
                              <Separator orientation="vertical" />
                              <EditorFormatBold />
                              <EditorFormatItalic />
                              <EditorFormatStrike />
                              <EditorFormatCode />
                              <EditorFormatUnderline />
                              <EditorFormatSubscript />
                              <EditorFormatSuperscript />
                              <Separator orientation="vertical" />
                              <EditorNodeQuote />
                              <EditorNodeCode />
                              <EditorNodeTable />
                              <Separator orientation="vertical" />
                              <EditorLinkSelector />
                              <EditorClearFormatting />
                            </EditorBubbleMenu>
                          </div>
                        </EditorProvider>
                      </div>
                    </EditorProvider>
                  </CardContent>
                </Card>

                {/* CodeBlock + Snippet */}
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CodeIcon className="h-5 w-5" />
                      CodeBlock & Snippet
                    </CardTitle>
                    <CardDescription>Zobrazování kódu s kopírováním a záložkami</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CodeBlock
                      data={[
                        { language: "typescript", filename: "quick-sort.ts", code: mockSnippetCode },
                        { language: "javascript", filename: "derivace.js", code: mockCode },
                      ]}
                    >
                      <CodeBlockHeader>
                        <CodeBlockFiles>
                          {(item) => (
                            <CodeBlockFilename key={item.language} value={item.language}>
                              {item.filename}
                            </CodeBlockFilename>
                          )}
                        </CodeBlockFiles>
                        <CodeBlockSelect>
                          <CodeBlockSelectTrigger />
                          <CodeBlockSelectValue />
                          <CodeBlockSelectContent>
                            {(item) => (
                              <CodeBlockSelectItem key={item.language} value={item.language}>
                                {item.filename}
                              </CodeBlockSelectItem>
                            )}
                          </CodeBlockSelectContent>
                        </CodeBlockSelect>
                        <div className="flex-1" />
                        <CodeBlockCopyButton />
                      </CodeBlockHeader>
                      <CodeBlockBody>
                        {(item) => (
                          <CodeBlockItem key={item.language} value={item.language} lineNumbers>
                            <CodeBlockContent
                              language={item.language as any}
                              children={item.code}
                            />
                          </CodeBlockItem>
                        )}
                      </CodeBlockBody>
                    </CodeBlock>

                    <Snippet className="mt-4">
                      <SnippetHeader>
                        <SnippetTabsList>
                          <SnippetTabsTrigger value="ts">TypeScript</SnippetTabsTrigger>
                          <SnippetTabsTrigger value="js">JavaScript</SnippetTabsTrigger>
                        </SnippetTabsList>
                        <div className="flex-1" />
                        <SnippetCopyButton value={mockSnippetCode} />
                      </SnippetHeader>
                      <SnippetTabsContent value="ts">
                        <SnippetTabsContent value="js">
                          <pre>{mockSnippetCode}</pre>
                        </SnippetTabsContent>
                      </SnippetTabsContent>
                    </Snippet>
                  </CardContent>
                </Card>

                {/* VideoPlayer */}
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <VideoIcon className="h-5 w-5" />
                      VideoPlayer
                    </CardTitle>
                    <CardDescription>Přehrávání studijních videí</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <VideoPlayer className="w-full">
                      <VideoPlayerContent
                        src={mockVideoUrl}
                        poster={mockImageUrl}
                        className="w-full rounded-lg"
                      />
                      <VideoPlayerControlBar>
                        <VideoPlayerSeekBackwardButton />
                        <VideoPlayerPlayButton />
                        <VideoPlayerSeekForwardButton />
                        <VideoPlayerTimeRange />
                        <VideoPlayerTimeDisplay />
                        <div className="flex-1" />
                        <VideoPlayerMuteButton />
                        <VideoPlayerVolumeRange />
                      </VideoPlayerControlBar>
                    </VideoPlayer>
                  </CardContent>
                </Card>

                {/* QRCode */}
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
                      <QRCode
                        data="https://studyhub.example.com/note/123"
                        className="w-48 h-48"
                      />
                      <p className="text-sm text-muted-foreground text-center">
                        Skenuj pro přístup k zápisu
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>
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
                {/* Calendar */}
                <Card className="lg:col-span-2 h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CalendarIcon className="h-5 w-5" />
                      Kalendář testů & úkolů
                    </CardTitle>
                    <CardDescription>Přehled termínů s možností přidávání událostí</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <CalendarProvider>
                      <div className="border border-white/10 rounded-lg overflow-hidden">
                        <CalendarHeader />
                        <CalendarBody
                          features={mockExams.map((exam, i) => ({
                            id: exam.id,
                            name: `${exam.subject}: ${exam.topic}`,
                            startAt: new Date(exam.date),
                            endAt: new Date(exam.date),
                            status: { id: exam.subject, name: exam.subject, color: "hsl(var(--primary))" },
                          }))}
                        >
                          {({ feature }) => (
                            <CalendarItem feature={feature} />
                          )}
                        </CalendarBody>
                        <CalendarDatePagination />
                      </div>
                    </CalendarProvider>
                  </CardContent>
                </Card>

                {/* MiniCalendar */}
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CalendarIcon className="h-5 w-5" />
                      MiniCalendar
                    </CardTitle>
                    <CardDescription>Rychlý výběr dne v postranním panelu</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <MiniCalendar days={7}>
                      <MiniCalendarNavigation direction="prev" />
                      <MiniCalendarDays>
                        {(date) => <MiniCalendarDay date={date} />}
                      </MiniCalendarDays>
                      <MiniCalendarNavigation direction="next" />
                    </MiniCalendar>
                  </CardContent>
                </Card>

                {/* Upcoming Exams List */}
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileTextIcon className="h-5 w-5" />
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
                          <p className="text-xs text-muted-foreground mt-1">{exam.description}</p>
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
                  <AIBranch
                    branches={aiBranches}
                    activeBranchId={activeBranchId}
                    onSwitchBranch={(id) => setActiveBranchId(id)}
                    onNewBranch={() => console.log("Nová větev")}
                  />
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-3">
                {/* AI Chat */}
                <Card className="lg:col-span-2 h-[600px] flex flex-col">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BotIcon className="h-5 w-5" />
                      AI Chat
                    </CardTitle>
                    <CardDescription>Chat s AI asistentem - vysvětlování, rozklikávací myšlenkový postup</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col min-h-0">
                    <AIConversation
                      messages={aiMessages}
                      onSendMessage={handleSendAIMessage}
                      isLoading={false}
                    />
                  </CardContent>
                </Card>

                {/* AI Features Panel */}
                <Card className="h-[600px] flex flex-col">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <SparklesIcon2 className="h-5 w-5" />
                      AI Funkce
                    </CardTitle>
                    <CardDescription>Rychlé akce a nastavení AI</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 space-y-4 overflow-y-auto">
                    <div className="space-y-3">
                      <Button className="w-full justify-start gap-2" variant="outline">
                        <SparklesIcon className="h-4 w-4" />
                        <span>Vysvětlit téma</span>
                      </Button>
                      <Button className="w-full justify-start gap-2" variant="outline">
                        <FileTextIcon className="h-4 w-4" />
                        <span>Vygenerovat otázky</span>
                      </Button>
                      <Button className="w-full justify-start gap-2" variant="outline">
                        <FileTextIcon className="h-4 w-4" />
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

          {/* Footer */}
          <footer className="mt-12 pt-6 border-t border-white/10 text-center text-xs text-gray-500">
            <p>StudyHub UI Lab v2.0 — Testovací stránka pro Kibo UI komponenty</p>
            <p className="mt-1">Hlavní aplikace: <a href="/" className="text-primary hover:underline">/</a></p>
          </footer>
        </main>
      </div>
    );
}

function useState<S>(initialState: S | (() => S)): [S, (newState: S | ((prev: S) => S)) => void] {
  const [state, setState] = React.useState(initialState);
  return [state, setState];
}

import React from "react";