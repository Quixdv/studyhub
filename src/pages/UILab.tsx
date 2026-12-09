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
import { ImageCrop, ImageCropContent, ImageCropApply, ImageCropReset } from "/@/components/kibo-ui/image-crop";
import { ImageZoom } from "/@/components/kibo-ui/image-zoom";
import { EditorProvider, EditorFloatingMenu, EditorBubbleMenu, EditorNodeText, EditorNodeHeading1, EditorNodeHeading2, EditorNodeBulletList, EditorFormatBold, EditorFormatItalic, EditorFormatCode, EditorLinkSelector, EditorFormatStrike, EditorFormatUnderline, EditorNodeHeading3, EditorNodeOrderedList, EditorNodeTaskList, EditorNodeCode, EditorNodeTable } from "/@/components/kibo-ui/editor";
import { ImageZoom } from "/@/components/kibo-ui/image-zoom";
import { VideoPlayer, VideoPlayerContent, VideoPlayerControlBar, VideoPlayerPlayButton, VideoPlayerTimeRange, VideoPlayerTimeDisplay, VideoPlayerVolumeRange, VideoPlayerMuteButton, VideoPlayerSeekBackwardButton, VideoPlayerSeekForwardButton } from "/@/components/kibo-ui/video-player";
import { CodeBlock, CodeBlockHeader, CodeBlockFiles, CodeBlockFilename, CodeBlockSelect, CodeBlockSelectTrigger, CodeBlockSelectValue, CodeBlockSelectContent, CodeBlockSelectItem, CodeBlockCopyButton, CodeBlockBody, CodeBlockItem, CodeBlockContent } from "/@/components/kibo-ui/code-block";
import { Snippet, SnippetHeader, SnippetTabsList, SnippetTabsTrigger, SnippetTabsContent, SnippetCopyButton } from "/@/components/kibo-ui/snippet";
import { QRCode } from "/@/components/kibo-ui/qr-code";

// Calendar components
import { CalendarProvider, CalendarHeader, CalendarBody, CalendarDatePicker, CalendarMonthPicker, CalendarYearPicker, CalendarDatePagination, CalendarBody, CalendarItem, CalendarDate, CalendarDatePicker, CalendarMonthPicker, CalendarYearPicker, CalendarDatePagination, CalendarHeader, CalendarBody, CalendarItem } from "/@/components/kibo-ui/calendar";
import { MiniCalendar, MiniCalendarNavigation, MiniCalendarDays, MiniCalendarDay } from "/@/components/kibo-ui/mini-calendar";

// AI Components
import { AIConversation, AIMessageData, AISourceData } from "/@/components/kibo-ui/ai/AIConversation";
import { AIInput } from "/@/components/kibo-ui/ai/AIInput";

// QRCode component
import { QRCode } from "/@/components/kibo-ui/qr-code";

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
  { id: "1", author: "Jan Novák", content: "Kdoví, kdy je test z fyziky?", time: "10:30", isOwn: false },
  { id: "2", author: "Ty", content: "Je v pátek 15. února.", time: "10:31", isOwn: true },
];

const mockAIConversation: AIMessageData[] = [
  {
    id: "1",
    role: "user",
    content: "Vysvětli mi derivaci funkce x².",
    timestamp: new Date(),
  },
  {
    id: "2",
    role: "assistant",
    content: "Derivace funkce f(x) = x² je f'(x) = 2x. To plyne z pravidla derivace mocniny: d/dx(xⁿ) = n·x⁽ⁿ⁻¹⁾. Pro n=2 dostaneme 2·x⁽¹⁾ = 2x.",
    timestamp: new Date(),
    reasoning: "Používáme pravidlo derivace mocniny: d/dx(xⁿ) = n·x⁽ⁿ⁻¹⁾. Pro n=2 dosazujeme do vzorce: d/dx(x²) = 2·x⁽¹⁾ = 2x.",
    sources: [
      { id: "1", title: "Matematika - Derivace", type: "note", excerpt: "Derivace funkce f(x) = x² je f'(x) = 2x.", subject: "MAT" },
    ],
    suggestions: ["Generovat příklady na derivace", "Vysvětlit derivaci složených funkcí", "Vytvořit test z derivací"],
  };

const mockAIBranches = [
  { id: "main", label: "Hlavní větev", isActive: true },
  { id: "alt1", label: "Alternativní vysvětlení", isActive: false },
  { id: "alt2", label: "Pro pokročilé", isActive: false },
];

const mockVideoUrl = "https://www.w3schools.com/html/mov_bbb.mp4";
const mockImageUrl = "https://picsum.photos/seed/studyhub/800/600";
const mockCode = `// Příklad derivace v JavaScript
function derivace(x) {
  return 2 * x; // derivace x²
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
`;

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
                  )}\n
                  >\n
                  <tab.icon className="h-4 w-4" />\n
                  <span>{tab.label}</span>\n
                </TabsTrigger>\n
              ))}\n
            </TabsList>\n
          </Tabs>\n\n        {/* Tab Content */}\n        {activeTab === "media" && (\n          <div className="space-y-6 animate-slide-up">\n            {/* Section: Zápisy & Média */}\n            <section>\n              <div className="flex items-center justify-between mb-4">\n                <div>\n                  <h2 className="text-2xl font-bold">Zápisy & Média</h2>\n                  <p className="text-gray-400">Nástroje pro tvorbu a správu studijních materiálů</p>\n                </div>\n              </div>\n\n              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">\n                {/* Dropzone + ImageCrop */}\n                <Card className="h-full">\n                  <CardHeader>\n                    <CardTitle className="flex items-center gap-2">\n                      <ImageIcon className="h-5 w-5" />\n                      Nahrání & Ořez fotky\n                    </CardTitle>\n                    <CardDescription>Dropzone pro nahrání + ImageCrop pro ořez</CardDescription>\n                  </CardHeader>\n                  <CardContent className="space-y-4">\n                    <Dropzone onDrop={handleDrop} accept={{ "image/*": [] }} maxFiles={1} maxSize={5 * 1024 * 1024}>\n                      <DropzoneEmptyState />\n                      <DropzoneContent />\n                    </Dropzone>\n\n                    {cropFile && (\n                      <div className="space-y-2">\n                        <ImageCrop file={cropFile} maxImageSize={5 * 1024 * 1024} onCrop={console.log}>\n                          <ImageCropContent className="max-h-64" />\n                        </ImageCrop>\n                        <div className="flex gap-2">\n                          <ImageCropApply asChild>\n                            <Button variant="primary" size="sm">Použít ořez</Button>\n                          </ImageCropApply>\n                          <ImageCropReset>\n                            <Button variant="outline" size="sm">Reset</Button>\n                          </ImageCropReset>\n                        </div>\n                      </div>\n                    )}\n                  </CardContent>\n                </Card>\n\n                {/* ImageZoom */}\n                <Card className="h-full">\n                  <CardHeader>\n                    <CardTitle className="flex items-center gap-2">\n                      <ZoomIn className="h-5 w-5" />\n                      ImageZoom\n                    </CardTitle>\n                    <CardDescription>Klikatelné přiblížení obrázku</CardDescription>\n                  </CardHeader>\n                  <CardContent>\n                    <ImageZoom className="max-w-full">\n                      <img src={mockImageUrl} alt="Demo obrázek" className="rounded-lg max-h-64" />\n                    </ImageZoom>\n                  </CardContent>\n                </Card>\n\n                {/* Editor */}\n                <Card className="h-full md:col-span-2">\n                  <CardHeader>\n                    <CardTitle className="flex items-center gap-2">\n                      <FileTextIcon className="h-5 w-5" />\n                      Editor pro zápisy\n                    </CardTitle>\n                    <CardDescription>Rich text editor s formátováním, tabulkami, kódem</CardDescription>\n                  </CardHeader>\n                  <CardContent>\n                    <EditorProvider\n                      initialContent={editorContent}\n                      onContentChange={setEditorContent}\n                      placeholder="Začni psát svůj zápis...\"\n                    >\n                      <div className="border border-white/10 rounded-lg overflow-hidden">\n                        <EditorFloatingMenu />\n                        <EditorProvider\n                          initialContent={editorContent}\n                          onContentChange={setEditorContent}\n                          placeholder="Začni psát svůj zápis...\"\n                        >\n                          <div className="border border-white/10 rounded-lg overflow-hidden">\n                            <EditorFloatingMenu />\n                            <div className="min-h-[300px] p-4 prose prose-sm dark:prose-invert max-w-none\">\n                              <EditorProvider\n                                initialContent={editorContent}\n                                onContentChange={setEditorContent}\n                              />\n                            </div>\n                            <EditorBubbleMenu>\n                              <EditorNodeText />\n                              <EditorNodeHeading1 />\n                              <EditorNodeHeading2 />\n                              <EditorNodeHeading3 />\n                              <EditorNodeBulletList />\n                              <EditorNodeOrderedList />\n                              <EditorNodeTaskList />\n                              <EditorNodeQuote />\n                              <EditorNodeCode />\n                              <EditorNodeTable />\n                              <Separator orientation="vertical" />\n                              <EditorFormatBold />\n                              <EditorFormatItalic />\n                              <EditorFormatStrike />\n                              <EditorFormatCode />\n                              <EditorFormatUnderline />\n                              <EditorFormatSubscript />\n                              <EditorFormatSuperscript />\n                              <Separator orientation="vertical" />\n                              <EditorNodeQuote />\n                              <EditorNodeCode />\n                              <EditorNodeTable />\n                              <Separator orientation="vertical" />\n                              <EditorLinkSelector />\n                              <EditorClearFormatting />\n                            </EditorBubbleMenu>\n                          </div>\n                        </EditorProvider>\n                      </div>\n                    </EditorProvider>\n                  </CardContent>\n                </Card>\n\n                {/* CodeBlock + Snippet */}\n                <Card className="h-full">\n                  <CardHeader>\n                    <CardTitle className="flex items-center gap-2">\n                      <CodeIcon className="h-5 w-5" />\n                      CodeBlock & Snippet\n                    </CardTitle>\n                    <CardDescription>Zobrazování kódu s kopírováním a záložkami</CardDescription>\n                  </CardHeader>\n                  <CardContent className="space-y-4">\n                    <CodeBlock\n                      data={[\n                        { language: "typescript", filename: "quick-sort.ts", code: mockSnippetCode },\n                        { language: "javascript", filename: "derivace.js", code: mockCode },\n                      ]}\n                    >\n                      <CodeBlockHeader>\n                        <CodeBlockFiles>\n                          {(item) => (\n                            <CodeBlockFilename key={item.language} value={item.language}>\n                              {item.filename}\n                            </CodeBlockFilename>\n                          )}\n                        </CodeBlockFiles>\n                        <CodeBlockSelect>\n                          <CodeBlockSelectTrigger />\n                          <CodeBlockSelectValue />\n                          <CodeBlockSelectContent>\n                            {(item) => (\n                              <CodeBlockSelectItem key={item.language} value={item.language}>\n                                {item.filename}\n                              </CodeBlockSelectItem>\n                            )}\n                          </CodeBlockSelectContent>\n                        </CodeBlockSelect>\n                        <div className="flex-1" />\n                        <CodeBlockCopyButton />\n                      </CodeBlockHeader>\n                      <CodeBlockBody>\n                        {(item) => (\n                          <CodeBlockItem key={item.language} value={item.language} lineNumbers>\n                            <CodeBlockContent\n                              language={item.language as any}\n                              children={item.code}\n                            />\n                          </CodeBlockItem>\n                        )}\n                      </CodeBlockBody>\n                    </CodeBlock>\n\n                    <Snippet className="mt-4">\n                      <SnippetHeader>\n                        <SnippetTabsList>\n                          <SnippetTabsTrigger value="ts">TypeScript</SnippetTabsTrigger>\n                          <SnippetTabsTrigger value=\"js\">JavaScript</SnippetTabsTrigger>\n                        </SnippetTabsList>\n                        <div className="flex-1" />\n                        <SnippetCopyButton value={mockSnippetCode} />\n                      </SnippetHeader>\n                      <SnippetTabsContent value="ts">\n                        <SnippetTabsContent value=\"js\">\n                          <pre>{mockSnippetCode}</pre>\n                        </SnippetTabsContent>\n                      </SnippetTabsContent>\n                    </Snippet>\n                  </CardContent>\n                </Card>\n\n                {/* VideoPlayer */}\n                <Card className="h-full">\n                  <CardHeader>\n                    <CardTitle className="flex items-center gap-2">\n                      <VideoIcon className="h-5 w-5" />\n                      VideoPlayer\n                    </CardTitle>\n                    <CardDescription>Přehrávání studijních videí</CardDescription>\n                  </CardHeader>\n                  <CardContent>\n                    <VideoPlayer className="w-full">\n                      <VideoPlayerContent\n                        src={mockVideoUrl}\n                        poster={mockImageUrl}\n                        className="w-full rounded-lg" />\n                      <VideoPlayerControlBar>\n                        <VideoPlayerSeekBackwardButton />\n                        <VideoPlayerPlayButton />\n                        <VideoPlayerSeekForwardButton />\n                        <VideoPlayerTimeRange />\n                        <VideoPlayerTimeDisplay />\n                        <div className="flex-1" />\n                        <VideoPlayerMuteButton />\n                        <VideoPlayerVolumeRange />\n                      </VideoPlayerControlBar>\n                    </VideoPlayer>\n                  </CardContent>\n                </Card>\n\n                {/* QRCode */}\n                <Card className="h-full">\n                  <CardHeader>\n                    <CardTitle className="flex items-center gap-2">\n                      <QrCode className="h-5 w-5" />\n                      QRCode Generator\n                    </CardTitle>\n                    <CardDescription>Generování QR kódů pro sdílení</CardDescription>\n                  </CardHeader>\n                  <CardContent>\n                    <div className="flex flex-col items-center gap-4">\n                      <QRCode\n                        data="https://studyhub.example.com/note/123"\n                        className="w-48 h-48" />\n                      <p className="text-sm text-muted-foreground text-center">\n                        Skenuj pro přístup k zápisu\n                      </p>\n                    </div>\n                  </CardContent>\n                </Card>\n              </div>\n            </section>\n          )}\n\n          {activeTab === \"planning\" && (\n            <section className="space-y-6 animate-slide-up">\n              <div className="flex items-center justify-between mb-4">\n                <div>\n                  <h2 className="text-2xl font-bold">Plánování & Testy</h2>\n                  <p className="text-gray-400">Kalendář testů, úkolů a MiniCalendar</p>\n                </div>\n              </div>\n\n              <div className=\"grid gap-6 lg:grid-cols-3\">\n                {/* Calendar */}\n                <Card className="lg:col-span-2 h-full">\n                  <CardHeader>\n                    <CardTitle className="flex items-center gap-2">\n                      <CalendarIcon className="h-5 w-5" />\n                      Kalendář testů & úkolů\n                    </CardTitle>\n                    <CardDescription>Přehled termínů s možností přidávání událostí</CardDescription>\n                  </CardHeader>\n                  <CardContent>\n                    <CalendarProvider>\n                      <div className=\"border border-white/10 rounded-lg overflow-hidden\">\n                        <CalendarHeader />\n                        <CalendarBody\n                          features={mockExams.map((exam, i) => ({\n                            id: exam.id,\n                            name: `${exam.subject}: ${exam.topic}`,\n                            startAt: new Date(exam.date),\n                            endAt: new Date(exam.date),\n                            status: { id: exam.subject, name: exam.subject, color: \"hsl(var(--primary))\" },\n                          }))}\n                        >\n                          {({ feature }) => (\n                            <CalendarItem feature={feature} />\n                          )}\n                        </CalendarBody>\n                        <CalendarDatePagination />\n                      </div>\n                    </CalendarProvider>\n                  </CardContent>\n                </Card>\n\n                {/* MiniCalendar */}\n                <Card className="h-full">\n                  <CardHeader>\n                    <CardTitle className=\"flex items-center gap-2\">\n                      <CalendarIcon className=\"h-5 w-5\" />\n                      MiniCalendar\n                    </CardTitle>\n                    <CardDescription>Rychlý výběr dne v postranním panelu</CardDescription>\n                  </CardHeader>\n                  <CardContent>\n                    <MiniCalendar days={7}>\n                      <MiniCalendarNavigation direction=\"prev\" />\n                      <MiniCalendarDays>\n                        {(date) => <MiniCalendarDay date={date} />}\n                      </MiniCalendarDays>\n                      <MiniCalendarNavigation direction=\"next\" />\n                    </MiniCalendar>\n                  </CardContent>\n                </Card>\n\n                {/* Upcoming Exams List */}\n                <Card className=\"h-full\">\n                  <CardHeader>\n                    <CardTitle className=\"flex items-center gap-2\">\n                      <FileTextIcon className=\"h-5 w-5\" />\n                      Nadcházející testy\n                    </CardTitle>\n                  </CardHeader>\n                  <CardContent>\n                    <div className=\"space-y-3\">\n                      {mockExams.map((exam) => (\n                        <div key={exam.id} className=\"p-3 rounded-lg bg-white/5 border border-white/10\">\n                          <div className="flex items-center justify-between">\n                            <div>\n                              <Badge variant=\"outline\" className=\"text-xs mb-1\">{exam.subject}</Badge>\n                              <p className=\"font-medium\">{exam.topic}</p>\n                              <p className=\"text-xs text-muted-foreground\">{exam.date}</p>\n                            </div>\n                            <Badge variant=\"outline\" className=\"text-xs\">{exam.date}</Badge>\n                          </div>\n                          <p className=\"text-xs text-muted-foreground mt-1\">{exam.description}</p>\n                        </div>\n                      ))}\n                    </div>\n                  </CardContent>\n                </Card>\n              </div>\n            </section>\n          )\n\n          {activeTab === \"ai\" && (\n            <section className=\"space-y-6 animate-slide-up\">\n              <div className=\"flex items-center justify-between mb-4\">\n                <div>\n                  <h2 className=\"text-2xl font-bold\">AI Asistent</h2>\n                  <p className=\"text-gray-400\">Chat s AI, vysvětlování, rozklikávací myšlenkový postup</p>\n                </div>\n                <div className=\"flex items-center gap-2\">\n                  <AIBranch\n                    branches={aiBranches}\n                    activeBranchId={activeBranchId}\n                    onSwitchBranch={(id) => setActiveBranchId(id)}\n                    onNewBranch={() => console.log(\"Nová větev\")}\n                  />\n                </div>\n              </div>\n\n              <div className=\"grid gap-6 lg:grid-cols-3\">\n                {/* AI Chat */}\n                <Card className=\"lg:col-span-2 h-[600px] flex flex-col\">\n                  <CardHeader>\n                    <CardTitle className=\"flex items-center gap-2\">\n                      <BotIcon className=\"h-5 w-5\" />\n                      AI Chat\n                    </CardTitle>\n                    <CardDescription>Chat s AI asistentem - vysvětlování, rozklikávací myšlenkový postup</CardDescription>\n                  </CardHeader>\n                  <CardContent className=\"flex-1 flex flex-col min-h-0\">\n                    <AIConversation\n                      messages={aiMessages}\n                      onSendMessage={handleSendAIMessage}\n                      isLoading={false}\n                    />\n                  </CardContent>\n                </Card>\n\n                {/* AI Features Panel */}\n                <Card className=\"h-[600px] flex flex-col\">\n                  <CardHeader>\n                    <CardTitle className=\"flex items-center gap-2\">\n                      <SparklesIcon2 className=\"h-5 w-5\" />\n                      AI Funkce\n                    </CardTitle>\n                    <CardDescription>Rychlé akce a nastavení AI</CardDescription>\n                  </CardHeader>\n                  <CardContent className=\"flex-1 space-y-4 overflow-y-auto\">\n                    <div className=\"space-y-3\">\n                      <Button className=\"w-full justify-start gap-2\" variant=\"outline\">\n                        <SparklesIcon className=\"h-4 w-4\" />\n                        <span>Vysvětlit téma</span>\n                      </Button>\n                      <Button className=\"w-full justify-start gap-2\" variant=\"outline\">\n                        <FileTextIcon className=\"h-4 w-4\" />\n                        <span>Vygenerovat otázky</span>\n                      </Button>\n                      <Button className=\"w-full justify-start gap-2\" variant=\"outline\">\n                        <FileTextIcon className=\"h-4 w-4\" />\n                        <span>Vytvořit tahák</span>\n                      </Button>\n                      <Button className=\"w-full justify-start gap-2\" variant=\"outline\">\n                        <GitBranch className=\"h-4 w-4\" />\n                        <span>Rozklikávací myšlenkový postup</span>\n                      </Button>\n                      <Button className=\"w-full justify-start gap-2\" variant=\"outline\">\n                        <MessageSquare className=\"h-4 w-4\" />\n                        <span>Přepínání variant odpovědi</span>\n                      </Button>\n                    </div>\n\n                    <Separator className=\"my-4\" />\n\n                    <div className=\"space-y-3\">\n                      <h4 className=\"text-sm font-medium text-muted-foreground\">Rychlé prompty</h4>\n                      <div className=\"flex flex-wrap gap-2\">\n                        {[\n                          \"Vysvětli mi toto téma\",\n                          \"Generuj 5 otázek k testu\",\n                          \"Vytvoř tahák z poznámek\",\n                          \"Naproste mi učební plán\",\n                          \"Najdi chyby v mém kódu\",\n                          \"Přelož do angličtiny\",\n                        ].map((prompt) => (\n                          <Button key={prompt} variant=\"ghost\" size=\"sm\" className=\"text-left\">\n                            {prompt}\n                          </Button>\n                        ))\n                      </div>\n                    </div>\n\n                    <Separator className=\"my-4\" />\n\n                    <div className=\"space-y-3\">\n                      <h4 className=\"text-sm font-medium text-muted-foreground\">Nastavení AI</h4>\n                      <div className=\"space-y-2\">\n                        <label className=\"flex items-center gap-2 cursor-pointer\">\n                          <input type=\"checkbox\" className=\"rounded border-border\" defaultChecked />\n                          <span className=\"text-sm\">Automatické citace zdrojů</span>\n                        </label>\n                        <label className=\"flex items-center gap-2 cursor-pointer\">\n                          <input type=\"checkbox\" className=\"rounded border-border\" defaultChecked />\n                          <span className=\"text-sm\">Zobrazovat myšlenkový postup</span>\n                        </label>\n                        <label className=\"flex items-center gap-2 cursor-pointer\">\n                          <input type=\"checkbox\" className=\"rounded border-border\" />\n                          <span className=\"text-sm\">Automatické generování taháků</span>\n                        </label>\n                      </div>\n                    </div>\n                  </CardContent>\n                </Card>\n              </div>\n            </section>\n          )\n\n          {/* Footer */}\n          <footer className=\"mt-12 pt-6 border-t border-white/10 text-center text-xs text-gray-500\">\n            <p>StudyHub UI Lab v2.0 — Testovací stránka pro Kibo UI komponenty</p>\n            <p className=\"mt-1\">Hlavní aplikace: <a href=\"/\" className=\"text-primary hover:underline\">/</a></p>\n          </footer>\n        </main>\n      </div>\n    );\n}\n\nfunction useState<S>(initialState: S | (() => S)): [S, (newState: S | ((prev: S) => S)) => void] {\n  const [state, setState] = React.useState(initialState);\n  return [state, setState];\n}\n\nimport React from \"react\";"