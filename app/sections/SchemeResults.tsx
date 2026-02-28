'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { FiArrowRight, FiInbox } from 'react-icons/fi'
import { HiOutlineOfficeBuilding } from 'react-icons/hi'
import { BiErrorCircle } from 'react-icons/bi'
import { Button } from '@/components/ui/button'

interface ContactInfo {
  helpline: string
  website: string
  office: string
}

interface Scheme {
  scheme_name: string
  scheme_summary: string
  category: string
  eligibility_match: string
  ministry_department: string
  description: string
  financial_benefits: string[]
  required_documents: string[]
  application_timeline: string[]
  contact_info: ContactInfo
  how_to_apply: string[]
}

interface SchemeResultsProps {
  schemes: Scheme[]
  loading: boolean
  error: string | null
  message: string
  onSelectScheme: (scheme: Scheme) => void
  onRetry: () => void
  hasSearched: boolean
}

function getEligibilityColor(match: string) {
  const lower = (match ?? '').toLowerCase()
  if (lower.includes('high')) return 'bg-green-100 text-green-800 border-green-200'
  if (lower.includes('medium')) return 'bg-amber-100 text-amber-800 border-amber-200'
  if (lower.includes('low')) return 'bg-red-100 text-red-800 border-red-200'
  return 'bg-secondary text-secondary-foreground border-border/50'
}

function getCategoryColor(category: string) {
  const colors: Record<string, string> = {
    'Agriculture': 'bg-green-50 text-green-700 border-green-200',
    'Education': 'bg-blue-50 text-blue-700 border-blue-200',
    'Health': 'bg-rose-50 text-rose-700 border-rose-200',
    'Housing': 'bg-orange-50 text-orange-700 border-orange-200',
    'Employment': 'bg-indigo-50 text-indigo-700 border-indigo-200',
    'Social Security': 'bg-purple-50 text-purple-700 border-purple-200',
    'Women & Child': 'bg-pink-50 text-pink-700 border-pink-200',
    'Skill Development': 'bg-teal-50 text-teal-700 border-teal-200',
    'Financial Inclusion': 'bg-yellow-50 text-yellow-700 border-yellow-200',
  }
  return colors[category] ?? 'bg-secondary text-secondary-foreground border-border/50'
}

function SkeletonCard() {
  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-3">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-3 w-1/2 mt-2" />
      </CardHeader>
      <CardContent className="space-y-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <div className="flex gap-2 pt-2">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      </CardContent>
    </Card>
  )
}

export default function SchemeResults({ schemes, loading, error, message, onSelectScheme, onRetry, hasSearched }: SchemeResultsProps) {
  if (loading) {
    return (
      <div className="space-y-4">
        <h2 className="font-serif text-lg font-semibold tracking-wide text-foreground">
          Searching for matching schemes...
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <Card className="shadow-sm border-destructive/30">
        <CardContent className="py-10 text-center space-y-4">
          <BiErrorCircle className="w-12 h-12 text-destructive mx-auto" />
          <div>
            <h3 className="font-serif text-lg font-semibold text-foreground">Something went wrong</h3>
            <p className="text-sm text-muted-foreground mt-1">{error}</p>
          </div>
          <Button onClick={onRetry} variant="outline" className="gap-2">
            Try Again
          </Button>
        </CardContent>
      </Card>
    )
  }

  if (!hasSearched) {
    return null
  }

  if (schemes.length === 0) {
    return (
      <Card className="shadow-sm">
        <CardContent className="py-12 text-center space-y-3">
          <FiInbox className="w-12 h-12 text-muted-foreground mx-auto" />
          <h3 className="font-serif text-lg font-semibold text-foreground">No matching schemes found</h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Try adjusting your filters such as income level, occupation, or categories to discover more schemes.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-lg font-semibold tracking-wide text-foreground">
          {schemes.length} Scheme{schemes.length !== 1 ? 's' : ''} Found
        </h2>
      </div>
      {message && (
        <p className="text-sm text-muted-foreground">{message}</p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {schemes.map((scheme, idx) => (
          <Card
            key={`${scheme?.scheme_name ?? ''}-${idx}`}
            className="shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer group border-border/30 hover:border-primary/30"
            onClick={() => onSelectScheme(scheme)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="font-serif text-base font-semibold leading-tight group-hover:text-primary transition-colors line-clamp-2">
                  {scheme?.scheme_name ?? 'Untitled Scheme'}
                </CardTitle>
                <FiArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-all group-hover:translate-x-0.5 flex-shrink-0 mt-1" />
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                {scheme?.scheme_summary ?? scheme?.description ?? ''}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <HiOutlineOfficeBuilding className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="line-clamp-1">{scheme?.ministry_department ?? 'Government of India'}</span>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {scheme?.category && (
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getCategoryColor(scheme.category)}`}>
                    {scheme.category}
                  </span>
                )}
                {scheme?.eligibility_match && (
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getEligibilityColor(scheme.eligibility_match)}`}>
                    {scheme.eligibility_match}
                  </span>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
