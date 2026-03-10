"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Plus, Pencil, Trash2, Check, X, LogOut } from "lucide-react"

interface TextBlock {
  id: string
  content: string
  createdAt: Date
}

export default function NotasPage() {
  const [username, setUsername] = useState<string | null>(null)
  const [blocks, setBlocks] = useState<TextBlock[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editContent, setEditContent] = useState("")
  const [newBlockContent, setNewBlockContent] = useState("")
  const [isAdding, setIsAdding] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const storedUsername = sessionStorage.getItem("username")
    if (!storedUsername) {
      router.push("/")
      return
    }
    setUsername(storedUsername)

    // Carregar blocos salvos
    const savedBlocks = localStorage.getItem(`blocks_${storedUsername}`)
    if (savedBlocks) {
      setBlocks(JSON.parse(savedBlocks))
    }
  }, [router])

  const saveBlocks = (newBlocks: TextBlock[]) => {
    setBlocks(newBlocks)
    if (username) {
      localStorage.setItem(`blocks_${username}`, JSON.stringify(newBlocks))
    }
  }

  const handleAddBlock = () => {
    if (!newBlockContent.trim()) return

    const newBlock: TextBlock = {
      id: Date.now().toString(),
      content: newBlockContent.trim(),
      createdAt: new Date(),
    }

    saveBlocks([newBlock, ...blocks])
    setNewBlockContent("")
    setIsAdding(false)
  }

  const handleEditBlock = (id: string) => {
    const block = blocks.find((b) => b.id === id)
    if (block) {
      setEditingId(id)
      setEditContent(block.content)
    }
  }

  const handleSaveEdit = () => {
    if (!editContent.trim() || !editingId) return

    const updatedBlocks = blocks.map((block) =>
      block.id === editingId ? { ...block, content: editContent.trim() } : block
    )
    saveBlocks(updatedBlocks)
    setEditingId(null)
    setEditContent("")
  }

  const handleDeleteBlock = (id: string) => {
    const filteredBlocks = blocks.filter((block) => block.id !== id)
    saveBlocks(filteredBlocks)
  }

  const handleLogout = () => {
    sessionStorage.removeItem("username")
    router.push("/")
  }

  if (!username) {
    return null
  }

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Detalhes decorativos verdes suaves */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent/30 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/40 rounded-full blur-3xl -translate-x-1/4 translate-y-1/4" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
        {/* Bordas decorativas */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
        <div className="absolute top-0 bottom-0 right-0 w-1 bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              <svg
                className="w-5 h-5 text-primary"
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
            <div>
              <h1 className="text-xl font-semibold text-foreground">
                Olá, {username}
              </h1>
              <p className="text-sm text-muted-foreground">
                Gerencie seus blocos de texto
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="gap-2 border-border hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
          >
            <LogOut className="w-4 h-4" />
            Sair
          </Button>
        </header>

        {/* Botão Adicionar */}
        {!isAdding && (
          <Button
            onClick={() => setIsAdding(true)}
            className="mb-6 gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="w-4 h-4" />
            Novo Bloco
          </Button>
        )}

        {/* Formulário de novo bloco */}
        {isAdding && (
          <Card className="mb-6 border-primary/30 shadow-lg shadow-primary/5">
            <CardContent className="pt-4">
              <Textarea
                placeholder="Digite o conteúdo do seu bloco..."
                value={newBlockContent}
                onChange={(e) => setNewBlockContent(e.target.value)}
                className="min-h-32 mb-4 bg-background border-border focus:border-primary focus:ring-primary/20 resize-none"
                autoFocus
              />
              <div className="flex gap-2 justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setIsAdding(false)
                    setNewBlockContent("")
                  }}
                  className="gap-1 border-border"
                >
                  <X className="w-4 h-4" />
                  Cancelar
                </Button>
                <Button
                  size="sm"
                  onClick={handleAddBlock}
                  disabled={!newBlockContent.trim()}
                  className="gap-1 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Check className="w-4 h-4" />
                  Salvar
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Lista de blocos */}
        <div className="space-y-4">
          {blocks.length === 0 && !isAdding && (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-10 h-10 text-muted-foreground"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-foreground mb-1">
                Nenhum bloco ainda
              </h3>
              <p className="text-muted-foreground">
                Clique em &quot;Novo Bloco&quot; para começar
              </p>
            </div>
          )}

          {blocks.map((block) => (
            <Card
              key={block.id}
              className="border-border/50 shadow-md shadow-primary/5 hover:shadow-lg hover:shadow-primary/10 transition-shadow"
            >
              <CardContent className="pt-4">
                {editingId === block.id ? (
                  <>
                    <Textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      className="min-h-32 mb-4 bg-background border-border focus:border-primary focus:ring-primary/20 resize-none"
                      autoFocus
                    />
                    <div className="flex gap-2 justify-end">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditingId(null)
                          setEditContent("")
                        }}
                        className="gap-1 border-border"
                      >
                        <X className="w-4 h-4" />
                        Cancelar
                      </Button>
                      <Button
                        size="sm"
                        onClick={handleSaveEdit}
                        disabled={!editContent.trim()}
                        className="gap-1 bg-primary text-primary-foreground hover:bg-primary/90"
                      >
                        <Check className="w-4 h-4" />
                        Salvar
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-foreground whitespace-pre-wrap leading-relaxed mb-4">
                      {block.content}
                    </p>
                    <div className="flex gap-2 justify-end border-t border-border/50 pt-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditBlock(block.id)}
                        className="gap-1 border-border hover:bg-primary/10 hover:text-primary hover:border-primary/30"
                      >
                        <Pencil className="w-4 h-4" />
                        Editar
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteBlock(block.id)}
                        className="gap-1 border-border hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
                      >
                        <Trash2 className="w-4 h-4" />
                        Excluir
                      </Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  )
}
