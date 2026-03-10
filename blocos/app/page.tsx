"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  const [username, setUsername] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!username.trim()) {
      setError("Por favor, insira um nome de usuário")
      return
    }

    if (username.trim().length < 3) {
      setError("O nome de usuário deve ter pelo menos 3 caracteres")
      return
    }

    // Salvar username no sessionStorage e redirecionar
    sessionStorage.setItem("username", username.trim())
    router.push("/notas")
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Detalhes decorativos verdes suaves */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent/30 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/40 rounded-full blur-3xl -translate-x-1/4 translate-y-1/4" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
        <div className="absolute top-1/2 left-0 w-1 h-40 bg-primary/20 rounded-full" />
        <div className="absolute top-1/2 right-0 w-1 h-40 bg-primary/20 rounded-full" />
        <div className="absolute top-0 left-1/2 h-1 w-40 bg-primary/20 rounded-full -translate-x-1/2" />
        <div className="absolute bottom-0 left-1/2 h-1 w-40 bg-primary/20 rounded-full -translate-x-1/2" />
      </div>

      <Card className="w-full max-w-md border-border/50 shadow-xl shadow-primary/5 relative z-10">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-2">
            <svg
              className="w-8 h-8 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </div>
          <CardTitle className="text-2xl font-semibold text-foreground">
            Blocos de Texto
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Organize suas ideias em blocos editáveis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label 
                htmlFor="username" 
                className="text-sm font-medium text-foreground"
              >
                Nome de Usuário
              </label>
              <Input
                id="username"
                type="text"
                placeholder="Digite seu nome"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value)
                  setError("")
                }}
                className="h-12 bg-background border-border focus:border-primary focus:ring-primary/20"
                autoComplete="off"
              />
              {error && (
                <p className="text-sm text-destructive">{error}</p>
              )}
            </div>
            <Button 
              type="submit" 
              className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 font-medium"
            >
              Continuar
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}
