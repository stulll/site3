import {
  BadgeCheck,
  Briefcase,
  CalendarDays,
  Camera,
  CircleUserRound,
  Cog,
  FileText,
  Globe,
  Heart,
  Image as ImageIcon,
  Mail,
  MessageCircle,
  Newspaper,
  Share2,
  Star,
  Users,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const stats = [
  { label: "Публикации", value: "128", icon: Newspaper },
  { label: "Подписчики", value: "3.4K", icon: Users },
  { label: "Подписки", value: "421", icon: CircleUserRound },
  { label: "Лайки", value: "24K", icon: Heart },
];

const skills = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "UI/UX",
  "Figma",
  "Product Design",
  "shadcn/ui",
  "Motion",
];

const contacts = [
  {
    icon: Mail,
    title: "Email",
    value: "hello@aurora.dev",
  },
  {
    icon: Globe,
    title: "Веб-сайт",
    value: "www.aurora-portfolio.dev",
  },
  {
    icon: MessageCircle,
    title: "Соцсети",
    value: "@aurora.design",
  },
  {
    icon: CalendarDays,
    title: "Дата регистрации",
    value: "12 февраля 2024",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#f5f7fa_0%,_#f3f4f6_32%,_#e5e7eb_100%)] text-foreground">
      <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <Card className="border border-border/70 bg-card/95 backdrop-blur-sm">
          <CardHeader className="gap-6 sm:flex sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <Avatar size="lg" className="size-20 ring-2 ring-primary/15">
                <AvatarFallback className="text-lg font-semibold">AK</AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-semibold tracking-tight">Анна Ковалева</h1>
                  <Badge variant="secondary" className="rounded-full px-2.5">
                    <BadgeCheck className="size-3.5" />
                    Pro
                  </Badge>
                </div>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Briefcase className="size-4" />
                  Senior Product Designer
                </p>
                <p className="text-sm text-muted-foreground">@aurora</p>
                <p className="max-w-xl text-sm leading-6 text-foreground/90">
                  Проектирую цифровые продукты с фокусом на ясность, типографику и живые интерфейсы.
                  Люблю превращать сложные пользовательские сценарии в простые и эстетичные решения.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button variant="default">Редактировать профиль</Button>
              <Button variant="outline">
                <Share2 />
                Поделиться
              </Button>
              <Button variant="outline" size="icon" aria-label="Открыть настройки">
                <Cog />
              </Button>
            </div>
          </CardHeader>
        </Card>

        <Card className="border border-border/70 bg-card/95 backdrop-blur-sm">
          <CardContent className="pt-4">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {stats.map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="rounded-lg border border-border/70 bg-background/80 p-4 transition-colors hover:bg-muted/50"
                >
                  <div className="mb-2 flex items-center gap-2 text-muted-foreground">
                    <Icon className="size-4" />
                    <span className="text-xs uppercase tracking-wide">{label}</span>
                  </div>
                  <p className="text-2xl font-semibold tracking-tight">{value}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="border border-border/70 bg-card/95 backdrop-blur-sm lg:col-span-2">
            <CardHeader>
              <CardTitle>О себе</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <p className="leading-7 text-foreground/90">
                Более 7 лет создаю продукты на стыке дизайна и фронтенда. Работаю с SaaS-платформами,
                маркетплейсами и внутренними системами. Выстраиваю дизайн-системы, улучшаю onboarding,
                проектирую метрики роста и помогаю командам запускать интерфейсы быстрее без потери качества.
              </p>

              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge key={skill} variant="outline" className="rounded-full px-3 py-1 text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {contacts.map(({ icon: Icon, title, value }) => (
                  <div key={title} className="rounded-lg border border-border/70 bg-background/80 p-3">
                    <p className="mb-1 flex items-center gap-2 text-xs uppercase tracking-wide text-muted-foreground">
                      <Icon className="size-4" />
                      {title}
                    </p>
                    <p className="text-sm font-medium">{value}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border border-border/70 bg-card/95 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Навигация</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="all" className="w-full">
                <TabsList className="grid h-auto w-full grid-cols-2 gap-2 bg-transparent p-0">
                  <TabsTrigger value="all" className="h-9 rounded-lg border border-border bg-background">
                    Все посты
                  </TabsTrigger>
                  <TabsTrigger value="media" className="h-9 rounded-lg border border-border bg-background">
                    Медиа
                  </TabsTrigger>
                  <TabsTrigger value="docs" className="h-9 rounded-lg border border-border bg-background">
                    Документы
                  </TabsTrigger>
                  <TabsTrigger value="fav" className="h-9 rounded-lg border border-border bg-background">
                    Избранное
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="mt-4 rounded-lg border border-border bg-background/70 p-3">
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Newspaper className="size-4" />
                    Лента всех публикаций пользователя.
                  </p>
                </TabsContent>
                <TabsContent value="media" className="mt-4 rounded-lg border border-border bg-background/70 p-3">
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Camera className="size-4" />
                    Галерея фото и видео.
                  </p>
                </TabsContent>
                <TabsContent value="docs" className="mt-4 rounded-lg border border-border bg-background/70 p-3">
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <FileText className="size-4" />
                    Список документов и файлов.
                  </p>
                </TabsContent>
                <TabsContent value="fav" className="mt-4 rounded-lg border border-border bg-background/70 p-3">
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Star className="size-4" />
                    Подборка избранных материалов.
                  </p>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="border-t border-border/70 bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-5 text-sm text-muted-foreground sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center gap-3">
            <div className="inline-flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <ImageIcon className="size-4" />
            </div>
            <span className="font-medium text-foreground">© 2026 Aurora. Все права защищены</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a href="#" className="hover:text-foreground">О нас</a>
            <a href="#" className="hover:text-foreground">Поддержка</a>
            <a href="#" className="hover:text-foreground">Блог</a>
            <a href="#" className="hover:text-foreground">Вакансии</a>

            <Separator orientation="vertical" className="mx-1 hidden h-4 lg:block" />

            <a href="#" className="text-muted-foreground/90 hover:text-foreground">Конфиденциальность</a>
            <a href="#" className="text-muted-foreground/90 hover:text-foreground">Условия использования</a>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" aria-label="Telegram">
              <MessageCircle className="size-4" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Behance">
              <Briefcase className="size-4" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Dribbble">
              <CircleUserRound className="size-4" />
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
