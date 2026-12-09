"use client";

import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Toaster } from "@/components/ui/toaster";
import { Link } from "react-router-dom";
import {
  Home,
  Info,
  Search,
  BookOpen,
  Users,
  Calendar,
  Target,
  Plus,
  User,
  Settings,
  Shield,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Bell,
  Lightbulb,
  Zap,
  MessageSquare,
  Moon,
  Sun,
  Monitor,
  Layout,
  Palette,
  Hash,
  Zap as ZapIcon,
  MessageSquare as MessageSquareIcon,
  Layout as LayoutIcon,
  Palette,
  Hash,
  Sparkles,
  Shield,
  Moon,
  Sun,
  Monitor,
  Layout,
  Palette,
  Hash,
  Sparkles as SparklesIcon,
  Shield as ShieldIcon,
  Moon as MoonIcon,
  Sun as SunIcon,
  Monitor as MonitorIcon,
  Layout as LayoutIcon2,
  Palette as PaletteIcon,
  Hash as HashIcon,
  Sparkles as SparklesIcon2,
  Shield as ShieldIcon2,
  Moon as MoonIcon2,
  Sun as SunIcon2,
  Monitor as MonitorIcon2,
  Layout as LayoutIcon3,
  Palette as PaletteIcon2,
  Hash as HashIcon2,
  Sparkles as SparklesIcon3,
  Shield as ShieldIcon3,
  Moon as MoonIcon3,
  Sun as SunIcon3,
  Monitor as MonitorIcon3,
  Layout as LayoutIcon4,
  Palette as PaletteIcon3,
  Hash as HashIcon3,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger, SidebarSeparator, SidebarContent } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/context/AuthContext";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { CLASS_LIST, SUBJECT_NAMES, getSubjectName, getSubjectColor, isAdmin } from "@/lib/utils";
import HomeView from "@/components/HomeView";
import InfoView from "@/components/InfoView";
import GlobalSearchView from "@/components/GlobalSearchView";
import SubjectContentView from "@/components/SubjectContentView";
import ProfileModal from "@/components/ProfileModal";
import TimetableModal from "@/components/TimetableModal";
import AdminModal from "@/components/AdminModal";
import SettingsModal from "@/components/SettingsModal";
import DonateModal from "@/components/DonateModal";
import ChangelogModal from "@/components/ChangelogModal";
import ImageLightbox from "@/components/ImageLightbox";
import PrivacyModal from "@/components/PrivacyModal";
import TermsModal from "@/components/TermsModal";
import SuggestionsModal from "@/components/SuggestionsModal";
import QuickCaptureSubjectModal from "@/components/QuickCaptureSubjectModal";
import QuickCaptureExamModal from "@/components/QuickCaptureExamModal";
import PreferencesModal from "@/components/PreferencesModal";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "sonner";
import { ThemeProvider } from "next-themes";
import { cn } from "@/lib/utils";
import { CLASS_LIST, SUBJECT_NAMES, getSubjectName, getSubjectColor, isAdmin } from "@/lib/utils";

export default function AppShell() {
  const { user, logout } = useAuth();
  const {
    currentView,
    activeClass,
    activeSubject,
    activeGroup,
    subjectTab,
    setCurrentView,
    setActiveClass,
    setActiveSubject,
    setActiveGroup,
    setSubjectTab,
    loadAllData,
    focusMode,
    toggleFocusMode,
    quickCaptureItems,
  } = useApp();

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showTimetableModal, setShowTimetableModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showDonateModal, setShowDonateModal] = useState(false);
  const [showChangelogModal, setShowChangelogModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [showSuggestionsModal, setShowSuggestionsModal] = useState(false);
  const [showQuickCaptureSubjectModal, setShowQuickCaptureSubjectModal] = useState(false);
  const [showQuickCaptureExamModal, setShowQuickCaptureExamModal] = useState(false);
  const [showPreferencesModal, setShowPreferencesModal] = useState(false);
  const [mobileChatOpen, setMobileChatOpen] = useState(false);
  const [subjectsDropdownOpen, setSubjectsDropdownOpen] = useState(false);
  const [classesDropdownOpen, setClassesDropdownOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [compactMode, setCompactMode] = useState(false);
  const [contextFromNotes, setContextFromNotes] = useState(false);
  const [autoScrollChat, setAutoScrollChat] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const chatSidebarRef = useRef<HTMLAsideElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key === "f") {
        e.preventDefault();
        toggleFocusMode();
      }
      if (e.altKey && e.key === "n") {
        e.preventDefault();
        setShowQuickCaptureSubjectModal(true);
      }
      if (e.key === "Escape") {
        setShowAuthModal(false);
        setShowProfileModal(false);
        setShowTimetableModal(false);
        setShowAdminModal(false);
        setShowSettingsModal(false);
        setShowDonateModal(false);
        setShowChangelogModal(false);
        setShowPrivacyModal(false);
        setShowTermsModal(false);
        setShowSuggestionsModal(false);
        setShowQuickCaptureSubjectModal(false);
        setShowQuickCaptureExamModal(false);
        setShowPreferencesModal(false);
        setLightboxImage(null);
        setMobileChatOpen(false);
        setSubjectsDropdownOpen(false);
        setClassesDropdownOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleFocusMode]);

  const handleLogout = async () => {
    await logout();
    setShowAuthModal(false);
  };

  const openImageLightbox = (src: string) => {
    setLightboxImage(src);
  };

  const currentUserInitials = user?.display_name ? user.display_name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) : "?";

  return (
    <div className="min-h-screen bg-studyhub-bg flex flex-col">
      <SidebarProvider defaultOpen={true}>
        <TooltipProvider delayDuration={0}>
          <div
            className="group/sidebar-wrapper flex min-h-svh w-full has-[[data-variant=inset]]:bg-sidebar"
            style={{
              "--sidebar-width": "16rem",
              "--sidebar-width-icon": "3rem",
            } as React.CSSProperties}
          >
            <Sidebar>
              <SidebarHeader>
                <div className="flex items-center gap-2 px-2 py-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="hidden lg:flex"
                    onClick={() => setCurrentView("home")}
                    aria-label="StudyHub - Domů"
                  >
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                  </Button>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-sm truncate">StudyHub</h3>
                    <p className="text-xs text-muted-foreground">UI Lab</p>
                  </div>
                </SidebarHeader>
              </SidebarHeader>

              <SidebarContent>
                <SidebarGroup>
                  <SidebarGroupLabel>Navigace</SidebarGroupLabel>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        asChild
                        isActive={currentView === "home"}
                        onClick={() => setCurrentView("home")}
                      >
                        <Link to="#" onClick={(e) => { e.preventDefault(); setCurrentView("home"); }}>
                          <Home className="w-4 h-4" />
                          <span>Domů</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        asChild
                        isActive={currentView === "info"}
                        onClick={() => setCurrentView("info")}
                      >
                        <Link to="#" onClick={(e) => { e.preventDefault(); setCurrentView("info"); }}>
                          <Info className="w-4 h-4" />
                          <span>Informace</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        asChild
                        isActive={currentView === "search"}
                        onClick={() => setCurrentView("search")}
                      >
                        <Link to="#" onClick={(e) => { e.preventDefault(); setCurrentView("search"); }}>
                          <Search className="w-4 h-4" />
                          <span>Hledat</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroup>

                <SidebarGroup>
                  <SidebarGroupLabel>Předměty & Třídy</SidebarGroupLabel>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <SidebarMenuButton
                            variant="outline"
                            className="w-full justify-start"
                          >
                            <BookOpen className="w-4 h-4" />
                            <span className="flex-1 truncate">Předměty</span>
                            <ChevronDown className="w-4 h-4 ml-auto" />
                          </SidebarMenuButton>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-56">
                          <div className="grid grid-cols-2 gap-1 p-1">
                            {Object.entries(SUBJECT_NAMES).map(([code, name]) => (
                              <DropdownMenuItem
                                key={code}
                                onClick={() => {
                                  setActiveSubject(code);
                                  setCurrentView("subject");
                                }}
                                className={cn(
                                  "flex items-center gap-2 px-2 py-1.5",
                                  activeSubject === code && "bg-primary/10 text-primary"
                                )}
                              >
                                <Badge variant="outline" className={getSubjectColor(code)}>
                                  {code}
                                </Badge>
                                <span className="text-sm truncate">{name}</span>
                              </DropdownMenuItem>
                            ))}
                          </div>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </SidebarMenuItem>

                    <SidebarMenuItem>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <SidebarMenuButton
                            variant="outline"
                            className="w-full justify-start"
                          >
                            <Users className="w-4 h-4" />
                            <span className="flex-1 truncate">Třídy</span>
                            <span className="flex-1 px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs font-mono">
                              {activeClass}
                            </span>
                            <ChevronDown className="w-4 h-4 ml-auto" />
                          </SidebarMenuButton>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-40">
                          {CLASS_LIST.map((classCode) => (
                            <DropdownMenuItem
                              key={classCode}
                              onClick={() => {
                                setActiveClass(classCode);
                              }}
                              className={cn(
                                "flex items-center justify-between px-2 py-1.5",
                                activeClass === classCode && "bg-primary/10 text-primary"
                              )}
                            >
                              <span className="font-mono text-sm">{classCode}</span>
                              {activeClass === classCode && <Check className="w-4 h-4 text-primary" />}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroup>

                <SidebarGroup>
                  <SidebarGroupLabel>Nástroje</SidebarGroupLabel>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        asChild
                        onClick={() => setShowTimetableModal(true)}
                      >
                        <Link to="#" onClick={(e) => { e.preventDefault(); setShowTimetableModal(true); }}>
                          <Calendar className="w-4 h-4" />
                          <span>Rozvrh</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        variant={currentView === "suggestions" ? "primary" : "ghost"}
                        onClick={() => setShowSuggestionsModal(true)}
                        className="relative"
                      >
                        <Lightbulb className="w-4 h-4" />
                        <span>Návrhy</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        onClick={() => setShowQuickCaptureSubjectModal(true)}
                      >
                        <Plus className="w-4 h-4" />
                        <span>Rychlá poznámka</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroup>

                <SidebarGroup>
                  <SidebarGroupLabel>Nastavení</SidebarGroupLabel>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        variant={focusMode ? "primary" : "ghost"}
                        size="icon"
                        onClick={toggleFocusMode}
                        aria-label={focusMode ? "Vypnout Focus Mode (Alt+F)" : "Zapnout Focus Mode (Alt+F)"}
                        className="relative"
                      >
                        <Target className="w-5 h-5" />
                        {focusMode && (
                          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                            ON
                          </span>
                        )}
                      </SidebarMenuButton>
                    </SidebarMenuItem>

                    <SidebarMenuItem>
                      <SidebarMenuButton
                        variant={compactMode ? "primary" : "ghost"}
                        size="icon"
                        onClick={() => setCompactMode(!compactMode)}
                        aria-label="Kompaktní režim"
                      >
                        <Layout className="w-5 h-5" />
                      </SidebarMenuButton>
                    </SidebarMenuItem>

                    <SidebarMenuItem>
                      <SidebarMenuButton
                        variant={contextFromNotes ? "primary" : "ghost"}
                        size="icon"
                        onClick={() => setContextFromNotes(!contextFromNotes)}
                        aria-label="Kontext z poznámek"
                      >
                        <FileText className="w-5 h-5" />
                      </SidebarMenuButton>
                    </SidebarMenuItem>

                    <SidebarMenuItem>
                      <SidebarMenuButton
                        variant={autoScrollChat ? "primary" : "ghost"}
                        size="icon"
                        onClick={() => setAutoScrollChat(!autoScrollChat)}
                        aria-label="Auto-scroll chatu"
                      >
                        <MessageSquare className="w-5 h-5" />
                      </SidebarMenuButton>
                    </SidebarMenuItem>

                    <SidebarMenuItem>
                      <SidebarMenuButton
                        variant={sidebarOpen ? "primary" : "ghost"}
                        size="icon"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        aria-label="Sidebar"
                      >
                        <Layout className="w-5 h-5" />
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroup>
              </SidebarContent>

              <SidebarFooter>
                <SidebarSeparator />
                <div className="flex items-center gap-3 p-2">
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user?.avatar_url} alt={user?.display_name || ""} />
                        <AvatarFallback className="text-xs font-bold">{currentUserInitials}</AvatarFallback>
                      </Avatar>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{user?.display_name || "Uživatel"}</p>
                      <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Badge variant="outline" className="text-xs">
                      {user?.class_code || "T2A"}
                    </Badge>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" aria-label="Uživatelské menu">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center">
                          <Sparkles className="w-5 h-5 text-white" />
                        </div>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <DropdownMenuItem onClick={() => setShowProfileModal(true)}>
                        <User className="w-4 h-4 mr-2" />
                        Profil
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setShowPreferencesModal(true)}>
                        <Settings className="w-4 h-4 mr-2" />
                        Vzhled a nastavení
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link to="/ui-lab" className="flex items-center gap-2 w-full" onClick={() => setShowAuthModal(false)}>
                          <Layout className="w-4 h-4" />
                          UI Lab
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      {isAdmin(user?.email || "") && (
                        <DropdownMenuItem onClick={() => setShowAdminModal(true)} className="text-primary">
                          <Shield className="w-4 h-4 mr-2" />
                          Administrace
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleLogout} className="text-red-400">
                        <LogOut className="w-4 h-4 mr-2" />
                        Odhlásit se
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </SidebarFooter>
            </Sidebar>

            <SidebarInset>
              <header className="app-topbar fixed top-0 left-0 right-0 z-40 bg-studyhub-bg/80 backdrop-blur-xl border-b border-white/10">
                <div className="max-w-5xl mx-auto px-4">
                  <div className="flex items-center justify-between h-14 lg:h-16">
                    <div className="flex items-center gap-4 lg:gap-6">
                      <SidebarTrigger className="hidden lg:flex" aria-label="Přepnout sidebar" />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="lg:hidden"
                        onClick={() => setMobileChatOpen(true)}
                        aria-label="Otevřít chat"
                      >
                        <MessageSquare className="w-5 h-5" />
                      </Button>

                      <Button
                        variant="ghost"
                        size="icon"
                        className="hidden lg:flex"
                        onClick={() => setCurrentView("home")}
                        aria-label="StudyHub - Domů"
                      >
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center">
                          <Zap className="w-5 h-5 text-white" />
                        </div>
                      </Button>

                      <nav className="flex items-center gap-1 hidden md:flex" role="navigation" aria-label="Hlavní navigace">
                        <NavButton
                          active={currentView === "home"}
                          onClick={() => setCurrentView("home")}
                        >
                          <Home className="w-4 h-4" />
                          <span className="hidden sm:inline">Home</span>
                        </NavButton>
                        <NavButton
                          active={currentView === "info"}
                          onClick={() => setCurrentView("info")}
                        >
                          <Info className="w-4 h-4" />
                          <span className="hidden sm:inline">Informace</span>
                        </NavButton>
                        <NavButton
                          active={currentView === "search"}
                          onClick={() => setCurrentView("search")}
                        >
                          <Search className="w-4 h-4" />
                          <span className="hidden sm:inline">Hledat</span>
                        </NavButton>
                      </nav>

                      <div className="hidden lg:flex items-center gap-1">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              className="gap-1 px-3 py-2"
                              aria-label="Vybrat předmět"
                            >
                              <BookOpen className="w-4 h-4" />
                              <span className="hidden sm:inline">Předměty</span>
                              <ChevronDown className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="start" className="w-56">
                            <div className="grid grid-cols-2 gap-1 p-1">
                              {Object.entries(SUBJECT_NAMES).map(([code, name]) => (
                                <DropdownMenuItem
                                  key={code}
                                  onClick={() => {
                                    setActiveSubject(code);
                                    setCurrentView("subject");
                                  }}
                                  className={cn(
                                    "flex items-center gap-2 px-2 py-1.5",
                                    activeSubject === code && "bg-primary/10 text-primary"
                                  )}
                                >
                                  <Badge variant="outline" className={getSubjectColor(code)}>
                                    {code}
                                  </Badge>
                                  <span className="text-sm truncate">{name}</span>
                                </DropdownMenuItem>
                              ))}
                            </div>
                          </DropdownMenuContent>
                        </DropdownMenu>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              className="gap-1 px-3 py-2"
                              aria-label="Vybrat třídu"
                            >
                              <Users className="w-4 h-4" />
                              <span className="hidden sm:inline">Třídy</span>
                              <span className="hidden sm:inline px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs font-mono">
                                {activeClass}
                              </span>
                              <ChevronDown className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="start" className="w-40">
                            {CLASS_LIST.map((classCode) => (
                              <DropdownMenuItem
                                key={classCode}
                                onClick={() => {
                                  setActiveClass(classCode);
                                }}
                                className={cn(
                                  "flex items-center justify-between px-2 py-1.5",
                                  activeClass === classCode && "bg-primary/10 text-primary"
                                )}
                              >
                                <span className="font-mono text-sm">{classCode}</span>
                                {activeClass === classCode && <Check className="w-4 h-4 text-primary" />}
                              </DropdownMenuItem>
                            ))}
                          </DropdownMenuContent>
                        </DropdownMenu>

                        <NavButton
                          onClick={() => setShowTimetableModal(true)}
                        >
                          <Calendar className="w-4 h-4" />
                          <span className="hidden sm:inline">Rozvrh</span>
                        </NavButton>

                        <NavButton
                          variant={currentView === "suggestions" ? "primary" : "ghost"}
                          onClick={() => setShowSuggestionsModal(true)}
                          className="relative"
                        >
                          <Lightbulb className="w-4 h-4" />
                          <span className="hidden sm:inline">Návrhy</span>
                        </NavButton>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 lg:gap-4">
                      <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-400">
                        <span className={`w-2 h-2 rounded-full ${focusMode ? "bg-emerald-400" : "bg-gray-500"}`} />
                        <span id="appViewLabel" className="capitalize">{currentView}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          variant={focusMode ? "primary" : "ghost"}
                          size="icon"
                          onClick={toggleFocusMode}
                          aria-label={focusMode ? "Vypnout Focus Mode (Alt+F)" : "Zapnout Focus Mode (Alt+F)"}
                          className="relative"
                        >
                          <Target className="w-5 h-5" />
                          {focusMode && (
                            <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                              ON
                            </span>
                          )}
                        </Button>

                        <div className="hidden lg:block relative">
                          <Input
                            id="quickCaptureInput"
                            placeholder="Rychlá poznámka... (Alt+N)"
                            className="w-[200px] bg-white/5 border-white/10 text-sm"
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && e.currentTarget.value.trim()) {
                                // Quick capture logic here
                              }
                            }}
                          />
                          <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="relative" aria-label="Uživatelské menu">
                              <Avatar className="h-8 w-8">
                                <AvatarImage src={user?.avatar_url} alt={user?.display_name || ""} />
                                <AvatarFallback className="text-xs font-bold">{currentUserInitials}</AvatarFallback>
                              </Avatar>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-56">
                            <DropdownMenuItem onClick={() => setShowProfileModal(true)}>
                              <User className="w-4 h-4 mr-2" />
                              Profil
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setShowPreferencesModal(true)}>
                              <Settings className="w-4 h-4 mr-2" />
                              Vzhled a nastavení
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                              <Link to="/ui-lab" className="flex items-center gap-2 w-full" onClick={() => setShowAuthModal(false)}>
                                <Layout className="w-4 h-4" />
                                UI Lab
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            {isAdmin(user?.email || "") && (
                              <DropdownMenuItem onClick={() => setShowAdminModal(true)} className="text-primary">
                                <Shield className="w-4 h-4 mr-2" />
                                Administrace
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={handleLogout} className="text-red-400">
                              <LogOut className="w-4 h-4 mr-2" />
                              Odhlásit se
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </div>
                </div>
              </header>

              <div id="appWorkspace" className="flex flex-col lg:flex-row flex-1 min-h-0 pt-14 lg:pt-16">
                <main className="flex-1 p-4 lg:p-6 max-w-5xl mx-auto w-full space-y-4 overflow-x-hidden">
                  {currentView === "home" && <HomeView />}
                  {currentView === "info" && <InfoView />}
                  {currentView === "search" && <GlobalSearchView />}
                  {currentView === "subject" && <SubjectContentView />}
                </main>

                <aside
                                  id="globalChatSidebar"
                                  ref={chatSidebarRef}
                                  className={cn(
                                    "fixed inset-y-0 right-0 z-40 w-80 bg-studyhub-card border-l border-white/10 flex flex-col transform transition-transform duration-200 lg:translate-x-0 lg:static lg:h-screen lg:sticky lg:top-0 shrink-0",
                                    mobileChatOpen ? "translate-x-0" : "lg:translate-x-0 lg:translate-x-full"
                                  )}
                                >
                                  <div className="flex flex-col h-full">
                                    <div className="p-4 border-b border-white/10 flex items-center justify-between bg-studyhub-card/60">
                                      <div className="flex items-center gap-2.5">
                                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                                        <div>
                                          <h3 className="font-bold text-xs uppercase tracking-wider">
                                            💬 Chat {activeClass}
                                          </h3>
                                          <p className="text-[10px] text-gray-400">Nový chat systém</p>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
                                      <p className="text-xs text-gray-500 text-center my-auto">Nový chat systém - v plánu</p>
                                    </div>
                                    <form className="p-3 border-t border-white/10 bg-studyhub-card/70 flex gap-2">
                                      <input
                                        id="globalChatInput"
                                        type="text"
                                        placeholder="Napiš zprávu..."
                                        className="flex-1 input-field"
                                        maxLength={350}
                                      />
                                      <Button type="submit" size="sm" className="shrink-0">
                                        <Send className="w-4 h-4" />
                                      </Button>
                                    </form>
                                  </aside>
              </div>
            </SidebarInset>
          </TooltipProvider>
        </SidebarProvider>
      </div>
    </div>
  );
}

function NavButton({
  active = false,
  onClick,
  children,
  variant = "ghost",
  className,
}: {
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
  variant?: "ghost" | "primary";
  className?: string;
}) {
  return (
    <Button
      variant={active ? "primary" : variant}
      size="sm"
      onClick={onClick}
      className={cn("gap-2 px-3 py-2 h-9", className)}
    >
      {children}
    </Button>
  );
}

function Check({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}