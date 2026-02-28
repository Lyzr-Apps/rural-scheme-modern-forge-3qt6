'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { FiRefreshCw } from 'react-icons/fi'
import { HiOutlineOfficeBuilding } from 'react-icons/hi'

interface HeaderProps {
  onNewSearch: () => void
  showSample: boolean
  onToggleSample: (val: boolean) => void
  view: 'home' | 'detail'
}

export default function Header({ onNewSearch, showSample, onToggleSample, view }: HeaderProps) {
  return (
    <header className="border-b border-border/40 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <HiOutlineOfficeBuilding className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-serif text-xl font-semibold tracking-wide text-foreground">
              GovSchemes Rural
            </h1>
            <p className="text-xs text-muted-foreground tracking-wide">
              Government Scheme Discovery Portal
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Switch
              id="sample-toggle"
              checked={showSample}
              onCheckedChange={onToggleSample}
            />
            <Label htmlFor="sample-toggle" className="text-sm text-muted-foreground cursor-pointer">
              Sample Data
            </Label>
          </div>
          {view === 'detail' && (
            <Button variant="ghost" size="sm" onClick={onNewSearch} className="gap-2 text-muted-foreground hover:text-foreground">
              <FiRefreshCw className="w-4 h-4" />
              New Search
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
