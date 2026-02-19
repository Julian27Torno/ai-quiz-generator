"use client";

import { useState, useTransition } from "react";
import { motion } from "motion/react";
import { signUp } from "@/app/actions/auth";
import AuthShell from "@/components/layout/AuthShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Lock, Mail, ArrowRight } from "lucide-react";

export default function RegisterPage() {
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  return (
    <AuthShell
      title="Create Account"
      subtitle="Start generating quizzes from your PDFs"
    >
      <Card className="w-full backdrop-blur-sm bg-white/80 dark:bg-slate-900/80 border-white/20 shadow-xl">
        <CardHeader className="space-y-1 pb-6">
          <CardTitle className="text-2xl">Sign up</CardTitle>
          <p className="text-sm text-muted-foreground">
            Create your account to continue
          </p>
        </CardHeader>

        <CardContent>
          <form
            action={(fd) => startTransition(() => signUp(fd))}
            className="space-y-5"
          >
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail
                  className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${
                    focusedField === "email"
                      ? "text-blue-500"
                      : "text-muted-foreground"
                  }`}
                />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="pl-10"
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock
                  className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${
                    focusedField === "password"
                      ? "text-blue-500"
                      : "text-muted-foreground"
                  }`}
                />
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  className="pl-10"
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                />
              </div>
            </div>

            <Button
              className="w-full group bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              type="submit"
              disabled={isPending}
            >
              <span className="flex items-center justify-center gap-2">
                {isPending ? "Creating..." : "Create account"}
                {!isPending && (
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                )}
              </span>
            </Button>

            <p className="text-sm text-center text-muted-foreground mt-6">
              Already have an account?{" "}
              <a className="text-blue-600 dark:text-blue-400 hover:underline font-medium" href="/login">
                Sign in
              </a>
            </p>
          </form>
        </CardContent>
      </Card>
    </AuthShell>
  );
}
