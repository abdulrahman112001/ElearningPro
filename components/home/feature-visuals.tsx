"use client"

import { useTranslations } from "next-intl"
import {
  Check,
  CheckCircle2,
  Flame,
  QrCode,
  Sparkles,
  Trophy,
} from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * Illustrative product mock-ups for the landing sections. They are built from
 * plain markup (no screenshots, no invented statistics): bars stand in for
 * names, chips use the real status words of the product.
 */

const AVATAR_TINTS = ["from-indigo-400 to-violet-500", "from-sky-400 to-blue-500", "from-emerald-400 to-teal-500", "from-rose-400 to-orange-400"]

function Panel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-3xl border bg-card p-5 shadow-elevated sm:p-6", className)}>{children}</div>
  )
}

function Chip({ tone, children }: { tone: "ok" | "bad" | "warn"; children: React.ReactNode }) {
  const styles = {
    ok: "bg-success/10 text-success",
    bad: "bg-destructive/10 text-destructive",
    warn: "bg-warning/15 text-amber-700 dark:text-amber-300",
  }
  return <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold", styles[tone])}>{children}</span>
}

function Row({ index, children }: { index: number; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-muted/50 px-3 py-2.5">
      <span className={cn("h-8 w-8 shrink-0 rounded-full bg-gradient-to-br", AVATAR_TINTS[index % AVATAR_TINTS.length])} />
      <span className="h-2.5 flex-1 rounded-full bg-foreground/10" style={{ maxWidth: `${70 - index * 9}%` }} />
      {children}
    </div>
  )
}

export function AttendanceVisual({ compact = false }: { compact?: boolean }) {
  const t = useTranslations("landing.hero")
  const attendance: ("ok" | "bad")[] = ["ok", "ok", "bad", "ok"]
  return (
    <Panel className={compact ? "p-4" : undefined}>
      <div className="mb-4 flex items-center justify-between">
        <p className="font-bold">{t("previewTitle")}</p>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <QrCode className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
      <div className="space-y-2">
        {attendance.map((s, i) => (
          <Row key={i} index={i}>
            <Chip tone={s}>{s === "ok" ? t("present") : t("absent")}</Chip>
          </Row>
        ))}
      </div>
      {!compact && (
        <div className="mt-4 space-y-2 border-t pt-4">
          {(["ok", "warn"] as const).map((s, i) => (
            <Row key={s} index={i + 1}>
              <Chip tone={s}>{s === "ok" ? t("paid") : t("late")}</Chip>
            </Row>
          ))}
        </div>
      )}
    </Panel>
  )
}

export function ExamVisual() {
  const t = useTranslations("landing.exams")
  const options = ["7", "12", "14", "24"]
  return (
    <Panel>
      <p className="mb-4 text-lg font-bold">{t("question")}</p>
      <div className="space-y-2">
        {options.map((o, i) => {
          const correct = i === 1
          return (
            <div
              key={o}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-4 py-3",
                correct ? "border-success/40 bg-success/10" : "bg-muted/40"
              )}
            >
              <span className={cn("flex h-6 w-6 items-center justify-center rounded-full border-2", correct ? "border-success bg-success text-white" : "border-muted-foreground/30")}>
                {correct && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
              </span>
              <span className="font-medium">{o}</span>
            </div>
          )
        })}
      </div>
      <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-success">
        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
        {t("auto")}
      </div>
    </Panel>
  )
}

export function WhatsAppVisual() {
  const t = useTranslations("landing.parents")
  const lines = [t("chatLine1"), t("chatLine2"), t("chatLine3")]
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-3xl border bg-[#e5ddd5] shadow-elevated dark:bg-[#0b141a]">
        <div className="flex items-center gap-3 bg-[#075e54] px-4 py-3 text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-sm font-bold">E</span>
          <p className="font-semibold">{t("chatTitle")}</p>
        </div>
        <div className="space-y-2 p-4">
          {lines.map((l, i) => (
            <div key={i} className="max-w-[85%] rounded-2xl rounded-ee-sm bg-white px-3.5 py-2.5 text-sm shadow-sm dark:bg-[#202c33]">
              {l}
            </div>
          ))}
        </div>
      </div>
      <span className="absolute -top-3 end-4 rounded-full bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-soft ring-1 ring-border">
        {t("sample")}
      </span>
    </div>
  )
}

export function GamificationVisual() {
  const t = useTranslations("landing.gamification")
  const board = [100, 82, 64]
  return (
    <Panel>
      <div className="mb-5 flex items-center gap-4">
        <div className="relative h-20 w-20 shrink-0">
          <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90" aria-hidden="true">
            <circle cx="40" cy="40" r="34" fill="none" strokeWidth="8" className="stroke-muted" />
            <circle cx="40" cy="40" r="34" fill="none" strokeWidth="8" strokeLinecap="round" strokeDasharray="213" strokeDashoffset="70" className="stroke-primary" />
          </svg>
          <span className="absolute inset-0 flex flex-col items-center justify-center text-xs font-semibold text-muted-foreground">
            {t("level")}
          </span>
        </div>
        <div className="flex items-center gap-2 rounded-2xl bg-orange-500/10 px-4 py-3 text-orange-600 dark:text-orange-300">
          <Flame className="h-7 w-7" aria-hidden="true" />
          <span className="text-sm font-bold">{t("streak")}</span>
        </div>
      </div>
      <p className="mb-3 flex items-center gap-2 text-sm font-bold">
        <Trophy className="h-4 w-4 text-amber-500" aria-hidden="true" />
        {t("leaderboard")}
      </p>
      <div className="space-y-2">
        {board.map((w, i) => (
          <div key={i} className="flex items-center gap-3 rounded-xl bg-muted/50 px-3 py-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">{i + 1}</span>
            <span className={cn("h-7 w-7 shrink-0 rounded-full bg-gradient-to-br", AVATAR_TINTS[i])} />
            <span className="h-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" style={{ width: `${w * 0.6}%` }} />
          </div>
        ))}
      </div>
    </Panel>
  )
}

export function AiVisual() {
  const t = useTranslations("landing.ai")
  return (
    <Panel>
      <div className="mb-4 flex items-center gap-3 rounded-xl border bg-muted/40 px-4 py-3">
        <Sparkles className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        <p className="text-sm font-medium">{t("prompt")}</p>
      </div>
      <p className="mb-3 text-xs font-semibold text-primary">{t("generating")}</p>
      <div className="space-y-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-xl border bg-card px-4 py-3" style={{ opacity: 1 - i * 0.22 }}>
            <span className="mb-2 block h-2.5 rounded-full bg-foreground/15" style={{ width: `${88 - i * 12}%` }} />
            <span className="block h-2 w-1/3 rounded-full bg-primary/25" />
          </div>
        ))}
      </div>
    </Panel>
  )
}
