'use client'

import React, { useState } from 'react'
import { callAIAgent } from '@/lib/aiAgent'
import Header from './sections/Header'
import FilterPanel from './sections/FilterPanel'
import SchemeResults from './sections/SchemeResults'
import SchemeDetail from './sections/SchemeDetail'
import ChatPanel from './sections/ChatPanel'
import { FiActivity } from 'react-icons/fi'

// --- Types ---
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

interface FilterState {
  age: string
  gender: string
  income: string
  occupation: string
  caste: string
  state: string
  district: string
  categories: string[]
  disability: string
}

// --- Constants ---
const AGENT_ID = '69a29016e72641e0c6070b75'

const INITIAL_FILTERS: FilterState = {
  age: '',
  gender: '',
  income: '',
  occupation: '',
  caste: '',
  state: '',
  district: '',
  categories: [],
  disability: '',
}

const SAMPLE_SCHEMES: Scheme[] = [
  {
    scheme_name: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
    scheme_summary: 'Direct income support of Rs. 6,000 per year to eligible farmer families across India.',
    category: 'Agriculture',
    eligibility_match: 'High',
    ministry_department: 'Ministry of Agriculture & Farmers Welfare',
    description: 'PM-KISAN provides income support of Rs. 6,000 per year to all landholding farmer families. The amount is paid in three equal installments of Rs. 2,000 each, directly into the bank accounts of the beneficiaries. This scheme aims to supplement the financial needs of small and marginal farmers.',
    financial_benefits: ['Rs. 6,000 per year in 3 installments of Rs. 2,000', 'Direct bank transfer to beneficiary account', 'No intermediary involved'],
    required_documents: ['Aadhaar Card', 'Land ownership documents', 'Bank account details', 'Mobile number linked with Aadhaar'],
    application_timeline: ['Register on PM-KISAN portal or visit CSC center', 'Documents verified by state/district authority', 'Approval and first installment within 30-60 days'],
    contact_info: { helpline: '155261 / 011-24300606', website: 'https://pmkisan.gov.in', office: 'District Agriculture Office' },
    how_to_apply: ['Visit pmkisan.gov.in or nearest CSC center', 'Fill farmer registration form with personal and land details', 'Submit Aadhaar, bank, and land documents', 'Wait for verification by local revenue officer', 'Track application status on PM-KISAN portal'],
  },
  {
    scheme_name: 'Ayushman Bharat - Pradhan Mantri Jan Arogya Yojana',
    scheme_summary: 'Health insurance coverage of Rs. 5 lakh per family per year for secondary and tertiary hospitalization.',
    category: 'Health',
    eligibility_match: 'High',
    ministry_department: 'Ministry of Health and Family Welfare',
    description: 'Ayushman Bharat PM-JAY provides health coverage of Rs. 5 lakh per family per year for hospitalization. It covers over 1,500 medical procedures including surgery, medical and day care treatments, and diagnostics at empanelled hospitals.',
    financial_benefits: ['Rs. 5 lakh health coverage per family per year', 'Cashless treatment at empanelled hospitals', 'Covers pre and post hospitalization expenses'],
    required_documents: ['Aadhaar Card', 'Ration card or SECC data verification', 'Family details document'],
    application_timeline: ['Check eligibility on mera.pmjay.gov.in', 'Visit empanelled hospital or CSC for e-card', 'E-card generation within 24-48 hours'],
    contact_info: { helpline: '14555 / 1800-111-565', website: 'https://pmjay.gov.in', office: 'District Health Authority Office' },
    how_to_apply: ['Check eligibility at mera.pmjay.gov.in using mobile or Aadhaar', 'Visit nearest empanelled hospital with Aadhaar/ration card', 'Get Ayushman card generated at Pradhan Mantri Arogya Mitra desk', 'Use card for cashless treatment at any empanelled hospital'],
  },
  {
    scheme_name: 'Pradhan Mantri Awas Yojana - Gramin (PMAY-G)',
    scheme_summary: 'Financial assistance for construction of pucca houses for rural households living in kutcha/dilapidated structures.',
    category: 'Housing',
    eligibility_match: 'Medium',
    ministry_department: 'Ministry of Rural Development',
    description: 'PMAY-G provides financial assistance for constructing quality houses with basic amenities. The assistance is Rs. 1.20 lakh in plain areas and Rs. 1.30 lakh in hilly/difficult areas. This is complemented by Rs. 12,000 for toilet construction under Swachh Bharat Mission.',
    financial_benefits: ['Rs. 1.20 lakh in plain areas / Rs. 1.30 lakh in hilly areas', 'Rs. 12,000 additional for toilet construction', '90 days MGNREGA wage employment for construction'],
    required_documents: ['Aadhaar Card', 'BPL card or SECC data', 'Bank account details', 'Land ownership or allotment proof', 'Photograph of existing house'],
    application_timeline: ['Selection through SECC-2011 data and Gram Sabha approval', 'Sanction letter within 15-30 days', 'Construction completion within 12 months', '3 installment payments on milestone completion'],
    contact_info: { helpline: '1800-11-6446', website: 'https://pmayg.nic.in', office: 'Block Development Office' },
    how_to_apply: ['Automatic selection based on SECC-2011 housing deprivation data', 'Verification by Gram Sabha', 'Receive sanction letter and open bank account', 'Construct house as per approved design', 'Receive installments on completion of each milestone via geo-tagged photos'],
  },
]

// --- ErrorBoundary ---
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: '' }
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
          <div className="text-center p-8 max-w-md">
            <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
            <p className="text-muted-foreground mb-4 text-sm">{this.state.error}</p>
            <button onClick={() => this.setState({ hasError: false, error: '' })} className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm">
              Try again
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

// --- Main Page ---
export default function Page() {
  const [view, setView] = useState<'home' | 'detail'>('home')
  const [schemes, setSchemes] = useState<Scheme[]>([])
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [responseMessage, setResponseMessage] = useState('')
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS)
  const [showSample, setShowSample] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [activeAgent, setActiveAgent] = useState(false)
  const [sessionId] = useState(() => {
    if (typeof window !== 'undefined') {
      return crypto.randomUUID()
    }
    return 'session-fallback'
  })

  const displaySchemes = showSample ? SAMPLE_SCHEMES : schemes

  const handleSearch = async () => {
    const parts: string[] = []
    if (filters.age) parts.push(`Age: ${filters.age}`)
    if (filters.gender) parts.push(`Gender: ${filters.gender}`)
    if (filters.income) parts.push(`Income Level: ${filters.income}`)
    if (filters.occupation) parts.push(`Occupation: ${filters.occupation}`)
    if (filters.caste) parts.push(`Caste/Category: ${filters.caste}`)
    if (filters.state) parts.push(`State: ${filters.state}`)
    if (filters.district) parts.push(`District: ${filters.district}`)
    if (Array.isArray(filters.categories) && filters.categories.length > 0) {
      parts.push(`Categories: ${filters.categories.join(', ')}`)
    }
    if (filters.disability) parts.push(`Disability: ${filters.disability}`)

    if (parts.length === 0) {
      setError('Please fill in at least one filter to search for schemes.')
      return
    }

    const message = `Find government schemes for: ${parts.join(', ')}`

    setLoading(true)
    setError(null)
    setSchemes([])
    setResponseMessage('')
    setHasSearched(true)
    setActiveAgent(true)

    try {
      const result = await callAIAgent(message, AGENT_ID, { session_id: sessionId })

      if (result.success) {
        const data = result?.response?.result
        const foundSchemes = Array.isArray(data?.schemes) ? data.schemes : []
        const msg = data?.message || result?.response?.message || ''
        setSchemes(foundSchemes)
        setResponseMessage(typeof msg === 'string' ? msg : '')
      } else {
        setError(result?.error || 'Failed to search schemes. Please try again.')
      }
    } catch {
      setError('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
      setActiveAgent(false)
    }
  }

  const handleSelectScheme = (scheme: Scheme) => {
    setSelectedScheme(scheme)
    setView('detail')
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleNewSearch = () => {
    setView('home')
    setSelectedScheme(null)
    setSchemes([])
    setError(null)
    setResponseMessage('')
    setHasSearched(false)
    setFilters(INITIAL_FILTERS)
  }

  const handleBackToResults = () => {
    setView('home')
    setSelectedScheme(null)
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleToggleSample = (val: boolean) => {
    setShowSample(val)
    if (val) {
      setHasSearched(true)
      setError(null)
    }
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background text-foreground">
        <Header
          onNewSearch={handleNewSearch}
          showSample={showSample}
          onToggleSample={handleToggleSample}
          view={view}
        />

        <main className="max-w-7xl mx-auto px-6 py-8">
          {view === 'home' && (
            <div className="space-y-8">
              {/* Welcome section */}
              {!hasSearched && !showSample && (
                <div className="text-center py-4">
                  <h2 className="font-serif text-2xl font-semibold tracking-wide text-foreground mb-2">
                    Discover Government Schemes for You
                  </h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
                    Enter your profile details below to find central and state government schemes
                    that match your eligibility. We cover agriculture, health, education, housing, and more.
                  </p>
                </div>
              )}

              <FilterPanel
                filters={showSample ? { age: '35', gender: 'Male', income: 'Below 1 Lakh', occupation: 'Farmer', caste: 'OBC', state: 'Uttar Pradesh', district: 'Lucknow', categories: ['Agriculture', 'Health', 'Housing'], disability: 'No' } : filters}
                onFiltersChange={setFilters}
                onSearch={handleSearch}
                loading={loading}
              />

              <SchemeResults
                schemes={displaySchemes}
                loading={loading}
                error={error}
                message={showSample ? 'Showing sample data. Toggle off and search to see real results.' : responseMessage}
                onSelectScheme={handleSelectScheme}
                onRetry={handleSearch}
                hasSearched={hasSearched || showSample}
              />
            </div>
          )}

          {view === 'detail' && selectedScheme && (
            <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
              <div className="lg:col-span-7">
                <SchemeDetail scheme={selectedScheme} onBack={handleBackToResults} />
              </div>
              <div className="lg:col-span-3">
                <div className="lg:sticky lg:top-24">
                  <ChatPanel
                    schemeName={selectedScheme?.scheme_name ?? 'this scheme'}
                    sessionId={sessionId}
                    onActiveAgent={setActiveAgent}
                  />
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Agent Status */}
        <div className="fixed bottom-4 left-4 z-40">
          <div className="flex items-center gap-2 bg-card border border-border/30 rounded-full px-3 py-1.5 shadow-sm text-xs">
            <div className={`w-2 h-2 rounded-full ${activeAgent ? 'bg-green-500 animate-pulse' : 'bg-muted-foreground/40'}`} />
            <span className="text-muted-foreground">
              Scheme Discovery Agent
            </span>
            {activeAgent && (
              <FiActivity className="w-3 h-3 text-green-600 animate-pulse" />
            )}
          </div>
        </div>
      </div>
    </ErrorBoundary>
  )
}
