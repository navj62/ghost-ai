"use client"

import { Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

interface ProjectSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <div
      className={cn(
        "fixed top-0 left-0 z-50 h-full w-72 flex flex-col",
        "bg-card border-r border-border",
        "transition-transform duration-200 ease-in-out",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="h-12 shrink-0 flex items-center justify-between px-4 border-b border-border">
        <span className="text-sm font-semibold text-foreground">Projects</span>
        <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label="Close sidebar">
          <X />
        </Button>
      </div>

      <div className="flex flex-col flex-1 overflow-hidden p-3">
        <Tabs defaultValue="my-projects" className="flex flex-col flex-1">
          <TabsList className="w-full">
            <TabsTrigger value="my-projects" className="flex-1">My Projects</TabsTrigger>
            <TabsTrigger value="shared" className="flex-1">Shared</TabsTrigger>
          </TabsList>
          <TabsContent value="my-projects" className="flex flex-1 items-center justify-center mt-4">
            <p className="text-sm text-muted-foreground">No projects yet</p>
          </TabsContent>
          <TabsContent value="shared" className="flex flex-1 items-center justify-center mt-4">
            <p className="text-sm text-muted-foreground">No shared projects</p>
          </TabsContent>
        </Tabs>
      </div>

      <div className="p-3 border-t border-border shrink-0">
        <Button variant="outline" className="w-full gap-2">
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>
    </div>
  )
}
