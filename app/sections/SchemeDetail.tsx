'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { FiArrowLeft, FiExternalLink, FiPhone, FiMapPin } from 'react-icons/fi'
import { HiOutlineOfficeBuilding, HiOutlineCurrencyRupee, HiOutlineDocumentText, HiOutlineClock, HiOutlineClipboardList } from 'react-icons/hi'
import { BiCheckCircle } from 'react-icons/bi'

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

interface SchemeDetailProps {
  scheme: Scheme
  onBack: () => void
}

function getEligibilityColor(match: string) {
  const lower = (match ?? '').toLowerCase()
  if (lower.includes('high')) return 'bg-green-100 text-green-800 border-green-200'
  if (lower.includes('medium')) return 'bg-amber-100 text-amber-800 border-amber-200'
  if (lower.includes('low')) return 'bg-red-100 text-red-800 border-red-200'
  return 'bg-secondary text-secondary-foreground'
}

export default function SchemeDetail({ scheme, onBack }: SchemeDetailProps) {
  const benefits = Array.isArray(scheme?.financial_benefits) ? scheme.financial_benefits : []
  const documents = Array.isArray(scheme?.required_documents) ? scheme.required_documents : []
  const timeline = Array.isArray(scheme?.application_timeline) ? scheme.application_timeline : []
  const howToApply = Array.isArray(scheme?.how_to_apply) ? scheme.how_to_apply : []
  const contact = scheme?.contact_info

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Button variant="ghost" onClick={onBack} className="gap-2 text-muted-foreground hover:text-foreground -ml-2">
        <FiArrowLeft className="w-4 h-4" />
        Back to Results
      </Button>

      {/* Header Card */}
      <Card className="shadow-sm border-border/30">
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-3">
            <CardTitle className="font-serif text-2xl font-semibold tracking-wide leading-tight">
              {scheme?.scheme_name ?? 'Untitled Scheme'}
            </CardTitle>
            <div className="flex flex-wrap items-center gap-2">
              {scheme?.category && (
                <Badge variant="secondary" className="font-medium">{scheme.category}</Badge>
              )}
              {scheme?.eligibility_match && (
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getEligibilityColor(scheme.eligibility_match)}`}>
                  {scheme.eligibility_match} Match
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <HiOutlineOfficeBuilding className="w-4 h-4 flex-shrink-0" />
              <span>{scheme?.ministry_department ?? 'Government of India'}</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed text-foreground/90">
            {scheme?.description ?? scheme?.scheme_summary ?? ''}
          </p>
        </CardContent>
      </Card>

      {/* Financial Benefits */}
      {benefits.length > 0 && (
        <Card className="shadow-sm border-border/30">
          <CardHeader className="pb-3">
            <CardTitle className="font-serif text-lg tracking-wide flex items-center gap-2">
              <HiOutlineCurrencyRupee className="w-5 h-5 text-primary" />
              Financial Benefits
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <HiOutlineCurrencyRupee className="w-3.5 h-3.5 text-green-700" />
                  </span>
                  <span className="text-sm leading-relaxed">{benefit}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Required Documents */}
      {documents.length > 0 && (
        <Card className="shadow-sm border-border/30">
          <CardHeader className="pb-3">
            <CardTitle className="font-serif text-lg tracking-wide flex items-center gap-2">
              <HiOutlineDocumentText className="w-5 h-5 text-primary" />
              Required Documents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2.5">
              {documents.map((doc, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <BiCheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm leading-relaxed">{doc}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Application Timeline */}
      {timeline.length > 0 && (
        <Card className="shadow-sm border-border/30">
          <CardHeader className="pb-3">
            <CardTitle className="font-serif text-lg tracking-wide flex items-center gap-2">
              <HiOutlineClock className="w-5 h-5 text-primary" />
              Application Timeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative pl-6">
              {timeline.map((step, idx) => (
                <div key={idx} className="relative pb-6 last:pb-0">
                  {/* Vertical line */}
                  {idx < timeline.length - 1 && (
                    <div className="absolute left-[-16px] top-6 w-0.5 h-full bg-border" />
                  )}
                  {/* Step circle */}
                  <div className="absolute left-[-22px] top-1 w-[13px] h-[13px] rounded-full border-2 border-primary bg-background" />
                  <div className="text-sm leading-relaxed">
                    <span className="font-medium text-foreground">Step {idx + 1}:</span>{' '}
                    <span className="text-foreground/90">{step}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* How to Apply */}
      {howToApply.length > 0 && (
        <Card className="shadow-sm border-border/30">
          <CardHeader className="pb-3">
            <CardTitle className="font-serif text-lg tracking-wide flex items-center gap-2">
              <HiOutlineClipboardList className="w-5 h-5 text-primary" />
              How to Apply
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3">
              {howToApply.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 text-xs font-semibold mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-sm leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      )}

      {/* Contact Information */}
      {contact && (contact?.helpline || contact?.website || contact?.office) && (
        <Card className="shadow-sm border-border/30">
          <CardHeader className="pb-3">
            <CardTitle className="font-serif text-lg tracking-wide flex items-center gap-2">
              <FiPhone className="w-5 h-5 text-primary" />
              Contact Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {contact?.helpline && (
                <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                  <FiPhone className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Helpline</p>
                    <p className="text-sm font-medium mt-0.5">{contact.helpline}</p>
                  </div>
                </div>
              )}
              {contact?.website && (
                <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                  <FiExternalLink className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Website</p>
                    <a
                      href={contact.website.startsWith('http') ? contact.website : `https://${contact.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-primary hover:underline mt-0.5 block break-all"
                    >
                      {contact.website}
                    </a>
                  </div>
                </div>
              )}
              {contact?.office && (
                <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                  <FiMapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Office</p>
                    <p className="text-sm font-medium mt-0.5">{contact.office}</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
