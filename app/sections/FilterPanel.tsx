'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FiSearch } from 'react-icons/fi'
import { HiOutlineUser, HiOutlineCurrencyRupee, HiOutlineBriefcase, HiOutlineLocationMarker } from 'react-icons/hi'
import { BiCategory } from 'react-icons/bi'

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

interface FilterPanelProps {
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
  onSearch: () => void
  loading: boolean
}

const INCOME_LEVELS = ['Below 1 Lakh', '1-2.5 Lakhs', '2.5-5 Lakhs', '5-10 Lakhs', 'Above 10 Lakhs']
const OCCUPATIONS = ['Farmer', 'Daily Wage Worker', 'Self-Employed', 'Government Employee', 'Private Sector', 'Student', 'Unemployed', 'Homemaker', 'Other']
const CASTES = ['General', 'OBC', 'SC', 'ST', 'Other']
const STATES = ['Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu & Kashmir', 'Ladakh']
const CATEGORIES = ['Agriculture', 'Education', 'Health', 'Housing', 'Employment', 'Social Security', 'Women & Child', 'Skill Development', 'Financial Inclusion']

export default function FilterPanel({ filters, onFiltersChange, onSearch, loading }: FilterPanelProps) {
  const updateFilter = (key: keyof FilterState, value: string | string[]) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  const toggleCategory = (cat: string) => {
    const current = Array.isArray(filters.categories) ? filters.categories : []
    if (current.includes(cat)) {
      updateFilter('categories', current.filter(c => c !== cat))
    } else {
      updateFilter('categories', [...current, cat])
    }
  }

  return (
    <Card className="shadow-sm border-border/30">
      <CardHeader className="pb-4">
        <CardTitle className="font-serif text-lg tracking-wide flex items-center gap-2">
          <FiSearch className="w-5 h-5 text-primary" />
          Find Government Schemes
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Fill in your details to discover schemes you are eligible for
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Personal Info Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Age */}
          <div className="space-y-2">
            <Label className="flex items-center gap-1.5 text-sm font-medium">
              <HiOutlineUser className="w-4 h-4 text-primary" />
              Age
            </Label>
            <Input
              type="number"
              placeholder="Enter your age"
              value={filters.age}
              onChange={(e) => updateFilter('age', e.target.value)}
              min={1}
              max={120}
              className="bg-background"
            />
          </div>

          {/* Gender */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Gender</Label>
            <RadioGroup
              value={filters.gender}
              onValueChange={(val) => updateFilter('gender', val)}
              className="flex gap-4 pt-1"
            >
              {['Male', 'Female', 'Other'].map(g => (
                <div key={g} className="flex items-center gap-1.5">
                  <RadioGroupItem value={g} id={`gender-${g}`} />
                  <Label htmlFor={`gender-${g}`} className="text-sm cursor-pointer">{g}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Disability */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Disability Status</Label>
            <RadioGroup
              value={filters.disability}
              onValueChange={(val) => updateFilter('disability', val)}
              className="flex gap-4 pt-1"
            >
              {['Yes', 'No'].map(d => (
                <div key={d} className="flex items-center gap-1.5">
                  <RadioGroupItem value={d} id={`disability-${d}`} />
                  <Label htmlFor={`disability-${d}`} className="text-sm cursor-pointer">{d}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        </div>

        {/* Socio-economic Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Income Level */}
          <div className="space-y-2">
            <Label className="flex items-center gap-1.5 text-sm font-medium">
              <HiOutlineCurrencyRupee className="w-4 h-4 text-primary" />
              Income Level
            </Label>
            <Select value={filters.income} onValueChange={(val) => updateFilter('income', val)}>
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Select income level" />
              </SelectTrigger>
              <SelectContent>
                {INCOME_LEVELS.map(level => (
                  <SelectItem key={level} value={level}>{level}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Occupation */}
          <div className="space-y-2">
            <Label className="flex items-center gap-1.5 text-sm font-medium">
              <HiOutlineBriefcase className="w-4 h-4 text-primary" />
              Occupation
            </Label>
            <Select value={filters.occupation} onValueChange={(val) => updateFilter('occupation', val)}>
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Select occupation" />
              </SelectTrigger>
              <SelectContent>
                {OCCUPATIONS.map(occ => (
                  <SelectItem key={occ} value={occ}>{occ}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Caste/Category */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Caste / Category</Label>
            <Select value={filters.caste} onValueChange={(val) => updateFilter('caste', val)}>
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {CASTES.map(c => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Location Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* State */}
          <div className="space-y-2">
            <Label className="flex items-center gap-1.5 text-sm font-medium">
              <HiOutlineLocationMarker className="w-4 h-4 text-primary" />
              State
            </Label>
            <Select value={filters.state} onValueChange={(val) => updateFilter('state', val)}>
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Select state" />
              </SelectTrigger>
              <SelectContent>
                {STATES.map(s => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* District */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">District</Label>
            <Input
              placeholder="Enter your district"
              value={filters.district}
              onChange={(e) => updateFilter('district', e.target.value)}
              className="bg-background"
            />
          </div>
        </div>

        {/* Scheme Categories */}
        <div className="space-y-2">
          <Label className="flex items-center gap-1.5 text-sm font-medium">
            <BiCategory className="w-4 h-4 text-primary" />
            Scheme Categories (select all that apply)
          </Label>
          <div className="flex flex-wrap gap-2 pt-1">
            {CATEGORIES.map(cat => {
              const isSelected = Array.isArray(filters.categories) && filters.categories.includes(cat)
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 cursor-pointer ${isSelected ? 'bg-primary text-primary-foreground border-primary shadow-sm' : 'bg-background text-foreground border-border/50 hover:border-primary/50 hover:bg-secondary'}`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Search Button */}
        <Button
          onClick={onSearch}
          disabled={loading}
          size="lg"
          className="w-full text-base font-semibold tracking-wide py-6 gap-2"
        >
          {loading ? (
            <>
              <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              Searching Schemes...
            </>
          ) : (
            <>
              <FiSearch className="w-5 h-5" />
              Find Schemes
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
