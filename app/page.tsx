"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  ArrowRight,
  FileText,
  Brain,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl"
        animate={{ x: [0, 100, 0], y: [0, -100, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"
        animate={{ x: [0, -100, 0], y: [0, 100, 0], scale: [1, 1.3, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-400/10 rounded-full blur-3xl"
        animate={{
          x: [0, 50, -50, 0],
          y: [0, -50, 50, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10">
        {/* Top Nav */}
        <div className="max-w-6xl mx-auto px-6 pt-6">
          <div className="flex items-center justify-between">
            <motion.div
              className="flex items-center gap-3"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold leading-none">AI Quiz Generator</p>
                <p className="text-xs text-muted-foreground">
                  PDF → Hard Mode quizzes (grounded)
                </p>
              </div>
            </motion.div>

            <motion.div
              className="flex items-center gap-2"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Button asChild variant="outline" className="backdrop-blur bg-white/60 dark:bg-slate-900/50">
                <Link href="/login">Sign in</Link>
              </Button>
              <Button
                asChild
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              >
                <Link href="/register">Sign up</Link>
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Hero */}
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="backdrop-blur bg-white/60 dark:bg-slate-900/50">
                  Hard Mode
                </Badge>
                <Badge variant="secondary" className="backdrop-blur bg-white/60 dark:bg-slate-900/50">
                  Strictly Grounded
                </Badge>
                <Badge variant="secondary" className="backdrop-blur bg-white/60 dark:bg-slate-900/50">
                  NCLEX • T/F • Identification
                </Badge>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                Generate{" "}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  medical-grade
                </span>{" "}
                quizzes from your PDFs.
              </h1>

              <p className="text-muted-foreground text-lg leading-7 max-w-xl">
                Upload a PDF or paste text, then generate NCLEX-style vignettes,
                True/False concepts, and Identification questions — all{" "}
                <span className="font-medium text-foreground">
                  strictly limited to your source content.
                </span>
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  asChild
                  size="lg"
                  className="group bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  <Link href="/register">
                    Create free account
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>

                <Button asChild size="lg" variant="outline" className="backdrop-blur bg-white/60 dark:bg-slate-900/50">
                  <Link href="/login">I already have an account</Link>
                </Button>
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <ShieldCheck className="w-4 h-4" />
                OpenRouter key stays on the server via Server Actions.
              </div>
            </motion.div>

            {/* Feature card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <Card className="backdrop-blur-sm bg-white/80 dark:bg-slate-900/70 border-white/20 shadow-xl">
                <CardContent className="p-6 space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow">
                      <Stethoscope className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">How it works</p>
                      <p className="text-sm text-muted-foreground">
                        Simple flow, strong grounding.
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    <div className="flex gap-3">
                      <div className="mt-0.5 text-blue-600 dark:text-blue-400">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium">1) Upload PDF / paste text</p>
                        <p className="text-sm text-muted-foreground">
                          Extract raw text as the only allowed source.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <div className="mt-0.5 text-purple-600 dark:text-purple-400">
                        <Brain className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium">2) Generate questions</p>
                        <p className="text-sm text-muted-foreground">
                          NCLEX vignettes, True/False, Identification, or Mix.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <div className="mt-0.5 text-emerald-600 dark:text-emerald-400">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium">3) Strict grounding</p>
                        <p className="text-sm text-muted-foreground">
                          Each question includes evidence snippets from your PDF.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Button asChild className="w-full" variant="secondary">
                      <Link href="/register">Start generating quizzes</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Footer */}
          <div className="mt-14 text-center text-xs text-muted-foreground">
            Built with Next.js • Supabase • OpenRouter • Tailwind • shadcn/ui
          </div>
        </div>
      </div>
    </div>
  );
}
