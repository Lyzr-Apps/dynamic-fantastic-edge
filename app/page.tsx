'use client'

import { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogHeader } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { Menu, ChevronDown, DownloadCloud, Mail, Plus, Trash2, Edit2, Play, Filter, X, ChevronRight, TrendingUp, Calendar } from 'lucide-react'

// Sample Data Types
interface Competitor {
  id: string
  name: string
  website: string
  twitter?: string
  linkedin?: string
  keywords: string[]
}

interface ReportFinding {
  competitor: string
  category: 'news' | 'social' | 'website'
  headline: string
  date: string
  source: string
  summary: string
  significance: 'high' | 'medium' | 'low'
  sourceUrl?: string
  engagement?: number
  sentiment?: string
  messagingTheme?: string
  changeType?: string
  previousContent?: string
  currentContent?: string
}

interface Report {
  id: string
  date: string
  timestamp: string
  status: 'completed' | 'running' | 'scheduled'
  competitorsCount: number
  executiveSummary: string
  findings: ReportFinding[]
  recommendations: Array<{ priority: 'high' | 'medium' | 'low'; text: string; rationale: string }>
  type: 'scheduled' | 'ad-hoc'
}

// Sample Data
const SAMPLE_COMPETITORS: Competitor[] = [
  {
    id: '1',
    name: 'TechVision Inc',
    website: 'https://techvision.example.com',
    twitter: '@TechVisionInc',
    linkedin: 'techvision-inc',
    keywords: ['product launch', 'funding', 'AI', 'expansion'],
  },
  {
    id: '2',
    name: 'InnovateLabs',
    website: 'https://innovatelabs.example.com',
    twitter: '@InnovateLabs',
    linkedin: 'innovatelabs',
    keywords: ['enterprise software', 'partnerships', 'features'],
  },
  {
    id: '3',
    name: 'DataFlow Systems',
    website: 'https://dataflowsystems.example.com',
    twitter: '@DataFlowSys',
    linkedin: 'dataflow-systems',
    keywords: ['analytics', 'pricing', 'integration', 'API'],
  },
]

const SAMPLE_REPORTS: Report[] = [
  {
    id: '1',
    date: '2025-01-14',
    timestamp: '2025-01-14T06:00:00Z',
    status: 'completed',
    competitorsCount: 3,
    executiveSummary: 'TechVision Inc announced Series C funding of $50M led by Sequoia Capital, positioning aggressive market expansion. InnovateLabs launched enterprise tier with 40% higher pricing. DataFlow Systems announced API v3 with breaking changes.',
    findings: [
      {
        competitor: 'TechVision Inc',
        category: 'news',
        headline: 'TechVision Secures $50M Series C Funding',
        date: '2025-01-14',
        source: 'TechCrunch',
        summary: 'Series C funding round led by Sequoia Capital for AI-powered platform expansion into enterprise market. Plans to hire 100+ engineers.',
        significance: 'high',
        sourceUrl: 'https://techcrunch.com/example',
      },
      {
        competitor: 'TechVision Inc',
        category: 'social',
        headline: 'CEO announces hiring spree on LinkedIn',
        date: '2025-01-13',
        source: 'LinkedIn',
        summary: 'CEO post celebrating Series C and announcing aggressive hiring plans across engineering and sales teams.',
        significance: 'high',
        engagement: 2541,
        sentiment: 'positive',
        messagingTheme: 'growth and expansion',
      },
      {
        competitor: 'InnovateLabs',
        category: 'website',
        headline: 'New Enterprise Tier Pricing Launched',
        date: '2025-01-12',
        source: 'Website Pricing Page',
        summary: 'Enterprise tier pricing increased 40% with new features including priority support and custom integrations.',
        significance: 'high',
        changeType: 'pricing_update',
      },
      {
        competitor: 'DataFlow Systems',
        category: 'news',
        headline: 'DataFlow Announces API v3 Release',
        date: '2025-01-11',
        source: 'Product Blog',
        summary: 'Major API version with breaking changes, new authentication system, and improved rate limiting.',
        significance: 'medium',
        sourceUrl: 'https://blog.dataflow.example.com',
      },
    ],
    recommendations: [
      {
        priority: 'high',
        text: 'Assess TechVision competitive threat',
        rationale: 'Series C funding signals aggressive market push. New resources will accelerate product development.',
      },
      {
        priority: 'high',
        text: 'Review pricing strategy against InnovateLabs',
        rationale: '40% price increase suggests confidence in market position. Consider value proposition review.',
      },
      {
        priority: 'medium',
        text: 'Plan API compatibility for DataFlow v3',
        rationale: 'Breaking changes require migration planning if any integrations exist.',
      },
    ],
    type: 'scheduled',
  },
  {
    id: '2',
    date: '2025-01-13',
    timestamp: '2025-01-13T06:00:00Z',
    status: 'completed',
    competitorsCount: 3,
    executiveSummary: 'DataFlow Systems expanded partnerships with major cloud providers. TechVision launched new AI features. InnovateLabs quiet day with no major announcements.',
    findings: [
      {
        competitor: 'DataFlow Systems',
        category: 'social',
        headline: 'Partnership announcements with AWS and Azure',
        date: '2025-01-13',
        source: 'Twitter',
        summary: 'Announced integration partnerships with AWS and Microsoft Azure for simplified deployment.',
        significance: 'high',
        engagement: 1836,
        sentiment: 'positive',
        messagingTheme: 'enterprise reach',
      },
    ],
    recommendations: [
      {
        priority: 'medium',
        text: 'Explore cloud provider partnerships',
        rationale: 'Partnership strategy proving effective for competitor expansion and credibility.',
      },
    ],
    type: 'scheduled',
  },
]

const SAMPLE_DISTRIBUTION = ['ceo@company.com', 'vp-strategy@company.com', 'product@company.com']
const SAMPLE_SCHEDULE = { time: '06:00', timezone: 'UTC' }

// Dashboard Component
function Dashboard({
  reports,
  competitors,
  onRunResearch,
}: {
  reports: Report[]
  competitors: Competitor[]
  onRunResearch: () => void
}) {
  const todayReport = reports[0]

  return (
    <div className="space-y-6">
      {/* Hero Report Card */}
      {todayReport && (
        <Card className="border-2 border-gray-200">
          <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-2xl text-gray-900 mb-2">
                  Daily Competitive Intelligence
                </CardTitle>
                <p className="text-sm text-gray-600">
                  Generated: {new Date(todayReport.timestamp).toLocaleString()}
                </p>
              </div>
              <Badge className="bg-green-100 text-green-800 px-3 py-1">Completed</Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-gray-700 mb-6 leading-relaxed">{todayReport.executiveSummary}</p>

            {/* Competitor Findings */}
            <div className="space-y-4 mb-6">
              {Array.from(new Set(todayReport.findings.map((f) => f.competitor))).map(
                (competitor) => {
                  const compFindings = todayReport.findings.filter(
                    (f) => f.competitor === competitor
                  )
                  return (
                    <div key={competitor} className="border-l-4 border-blue-500 pl-4 py-2">
                      <h4 className="font-semibold text-gray-900 mb-2">{competitor}</h4>
                      <ul className="space-y-1 text-sm text-gray-700">
                        {compFindings.slice(0, 2).map((f, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-blue-500 mr-2">•</span>
                            <span>
                              {f.headline}
                              {f.significance === 'high' && (
                                <Badge className="ml-2 text-xs bg-red-100 text-red-800">
                                  High Priority
                                </Badge>
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )
                }
              )}
            </div>

            <div className="flex gap-2">
              <Button className="bg-blue-600 hover:bg-blue-700">View Full Report</Button>
              <Button variant="outline">Export PDF</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Competitor Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {competitors.map((comp) => {
          const compFindings = reports[0]?.findings.filter((f) => f.competitor === comp.name) || []
          return (
            <Card key={comp.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-gray-900">{comp.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-3">
                  {compFindings.length > 0
                    ? compFindings[0].headline
                    : 'No recent updates'}
                </p>
                {compFindings.length > 0 && (
                  <div className="flex gap-2">
                    {compFindings.map((f) => (
                      <Badge
                        key={f.headline}
                        className={
                          f.significance === 'high'
                            ? 'bg-red-100 text-red-800'
                            : f.significance === 'medium'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-gray-100 text-gray-800'
                        }
                      >
                        {f.category}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Schedule Status Panel */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Schedule & Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm font-semibold text-gray-900">Next Scheduled Research</p>
              <p className="text-2xl font-bold text-blue-600 mt-2">06:00 AM UTC</p>
              <p className="text-sm text-gray-600 mt-1">Tomorrow morning</p>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Recent Activity</h4>
              <div className="space-y-2">
                {reports.slice(0, 5).map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                    <div className="text-sm">
                      <p className="font-medium text-gray-900">
                        {new Date(report.date).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-gray-600">{report.competitorsCount} competitors</p>
                    </div>
                    <Badge
                      className={
                        report.status === 'completed'
                          ? 'bg-green-100 text-green-800'
                          : report.status === 'running'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-gray-100 text-gray-800'
                      }
                    >
                      {report.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            <Button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              onClick={onRunResearch}
            >
              <Play className="w-4 h-4 mr-2" />
              Run Research Now
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Report Archive Component
function ReportArchive({ reports, competitors }: { reports: Report[]; competitors: Competitor[] }) {
  const [selectedCompetitors, setSelectedCompetitors] = useState<string[]>([])
  const [dateRange, setDateRange] = useState<'7' | '30' | '90'>('30')
  const [reportType, setReportType] = useState<'all' | 'scheduled' | 'ad-hoc'>('all')
  const [expandedReports, setExpandedReports] = useState<string[]>([])

  const filteredReports = reports.filter((report) => {
    const reportDate = new Date(report.date)
    const now = new Date()
    const daysBack = parseInt(dateRange)
    const cutoffDate = new Date(now.getTime() - daysBack * 24 * 60 * 60 * 1000)

    const typeMatch = reportType === 'all' || report.type === reportType
    const dateMatch = reportDate >= cutoffDate
    const competitorMatch =
      selectedCompetitors.length === 0 ||
      selectedCompetitors.some((comp) =>
        report.findings.some((f) =>
          competitors.find((c) => c.name === f.competitor && c.name === comp)
        )
      )

    return typeMatch && dateMatch && competitorMatch
  })

  return (
    <div className="space-y-6">
      {/* Filter Panel */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filter Reports
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
              <Select value={dateRange} onValueChange={(v) => setDateRange(v as '7' | '30' | '90')}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">Last 7 days</SelectItem>
                  <SelectItem value="30">Last 30 days</SelectItem>
                  <SelectItem value="90">Last 90 days</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
              <Select value={reportType} onValueChange={(v) => setReportType(v as any)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Reports</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="ad-hoc">Ad-Hoc</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Competitors</label>
              <div className="space-y-2">
                {competitors.map((comp) => (
                  <div key={comp.id} className="flex items-center gap-2">
                    <Checkbox
                      checked={selectedCompetitors.includes(comp.name)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setSelectedCompetitors([...selectedCompetitors, comp.name])
                        } else {
                          setSelectedCompetitors(
                            selectedCompetitors.filter((c) => c !== comp.name)
                          )
                        }
                      }}
                    />
                    <label className="text-sm text-gray-700 cursor-pointer">{comp.name}</label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Report List */}
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          {filteredReports.length} Reports Found
        </h3>
        {filteredReports.map((report) => (
          <Card
            key={report.id}
            className="hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => {
              setExpandedReports(
                expandedReports.includes(report.id)
                  ? expandedReports.filter((id) => id !== report.id)
                  : [...expandedReports, report.id]
              )
            }}
          >
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <p className="font-semibold text-gray-900">
                      {new Date(report.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                    <Badge
                      className={
                        report.type === 'scheduled'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-purple-100 text-purple-800'
                      }
                    >
                      {report.type}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {report.executiveSummary}
                  </p>
                  <div className="flex gap-2 mb-3">
                    {report.findings.slice(0, 3).map((f, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {f.competitor}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{report.competitorsCount}</p>
                    <p className="text-xs text-gray-600">competitors</p>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 text-gray-400 transition-transform ${
                      expandedReports.includes(report.id) ? 'rotate-90' : ''
                    }`}
                  />
                </div>
              </div>

              {/* Expanded Content */}
              {expandedReports.includes(report.id) && (
                <div className="mt-4 pt-4 border-t space-y-3">
                  <div className="space-y-2">
                    <h4 className="font-medium text-gray-900 text-sm">Key Findings</h4>
                    {report.findings.map((finding, i) => (
                      <div key={i} className="text-sm p-2 bg-gray-50 rounded">
                        <p className="font-medium text-gray-800">
                          {finding.competitor} - {finding.headline}
                        </p>
                        <p className="text-gray-600 text-xs mt-1">{finding.summary}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <DownloadCloud className="w-4 h-4 mr-1" />
                      Download PDF
                    </Button>
                    <Button size="sm" variant="outline">
                      <Mail className="w-4 h-4 mr-1" />
                      Share
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

// Settings Component
function Settings({
  competitors,
  onAddCompetitor,
  onRemoveCompetitor,
  onSaveSettings,
}: {
  competitors: Competitor[]
  onAddCompetitor: (comp: Competitor) => void
  onRemoveCompetitor: (id: string) => void
  onSaveSettings: (settings: any) => void
}) {
  const [newCompetitor, setNewCompetitor] = useState<Partial<Competitor>>({
    keywords: [],
  })
  const [showAddModal, setShowAddModal] = useState(false)
  const [distribution, setDistribution] = useState(SAMPLE_DISTRIBUTION)
  const [newEmail, setNewEmail] = useState('')
  const [scheduleTime, setScheduleTime] = useState('06:00')
  const [scheduleTimezone, setScheduleTimezone] = useState('UTC')
  const [removeConfirm, setRemoveConfirm] = useState<string | null>(null)

  const handleAddCompetitor = () => {
    if (newCompetitor.name && newCompetitor.website) {
      onAddCompetitor({
        id: Date.now().toString(),
        name: newCompetitor.name,
        website: newCompetitor.website,
        twitter: newCompetitor.twitter,
        linkedin: newCompetitor.linkedin,
        keywords: newCompetitor.keywords || [],
      })
      setNewCompetitor({ keywords: [] })
      setShowAddModal(false)
    }
  }

  const handleAddEmail = () => {
    if (
      newEmail &&
      newEmail.includes('@') &&
      !distribution.includes(newEmail)
    ) {
      setDistribution([...distribution, newEmail])
      setNewEmail('')
    }
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="competitors" className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-6">
          <TabsTrigger value="competitors">Competitors</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="distribution">Distribution</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
        </TabsList>

        {/* Competitors Tab */}
        <TabsContent value="competitors" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-gray-900">Tracked Competitors</h3>
            <Button
              className="bg-blue-600 hover:bg-blue-700"
              onClick={() => setShowAddModal(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Competitor
            </Button>
          </div>

          <div className="space-y-2">
            {competitors.map((comp) => (
              <Card key={comp.id} className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{comp.name}</h4>
                    <p className="text-xs text-gray-600 mt-1">{comp.website}</p>
                    {comp.twitter && (
                      <p className="text-xs text-gray-600">{comp.twitter}</p>
                    )}
                    <div className="mt-2 flex gap-1 flex-wrap">
                      {comp.keywords.map((kw) => (
                        <Badge key={kw} variant="outline" className="text-xs">
                          {kw}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button size="sm" variant="outline">
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-red-600 hover:text-red-700"
                      onClick={() => setRemoveConfirm(comp.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Add Competitor Modal */}
          <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Competitor</DialogTitle>
                <DialogDescription>
                  Enter competitor details and tracking keywords
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Company Name
                  </label>
                  <Input
                    placeholder="e.g., TechVision Inc"
                    value={newCompetitor.name || ''}
                    onChange={(e) =>
                      setNewCompetitor({ ...newCompetitor, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Website URL
                  </label>
                  <Input
                    placeholder="https://example.com"
                    value={newCompetitor.website || ''}
                    onChange={(e) =>
                      setNewCompetitor({ ...newCompetitor, website: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Twitter Handle (optional)
                  </label>
                  <Input
                    placeholder="@company"
                    value={newCompetitor.twitter || ''}
                    onChange={(e) =>
                      setNewCompetitor({ ...newCompetitor, twitter: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    LinkedIn Profile (optional)
                  </label>
                  <Input
                    placeholder="company-name"
                    value={newCompetitor.linkedin || ''}
                    onChange={(e) =>
                      setNewCompetitor({ ...newCompetitor, linkedin: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tracking Keywords
                  </label>
                  <Textarea
                    placeholder="Enter keywords separated by commas (e.g., product launch, funding, expansion)"
                    value={(newCompetitor.keywords || []).join(', ')}
                    onChange={(e) =>
                      setNewCompetitor({
                        ...newCompetitor,
                        keywords: e.target.value
                          .split(',')
                          .map((k) => k.trim())
                          .filter(Boolean),
                      })
                    }
                    rows={3}
                  />
                </div>
                <div className="flex gap-2 justify-end">
                  <Button variant="outline" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </Button>
                  <Button
                    className="bg-blue-600 hover:bg-blue-700"
                    onClick={handleAddCompetitor}
                  >
                    Add Competitor
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Remove Confirmation */}
          <AlertDialog open={!!removeConfirm} onOpenChange={() => setRemoveConfirm(null)}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Remove Competitor</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to stop tracking this competitor? This action cannot be
                  undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <div className="flex gap-2 justify-end">
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  className="bg-red-600 hover:bg-red-700"
                  onClick={() => {
                    if (removeConfirm) {
                      onRemoveCompetitor(removeConfirm)
                      setRemoveConfirm(null)
                    }
                  }}
                >
                  Remove
                </AlertDialogAction>
              </div>
            </AlertDialogContent>
          </AlertDialog>
        </TabsContent>

        {/* Schedule Tab */}
        <TabsContent value="schedule" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Research Schedule</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Daily Research Time
                  </label>
                  <Input
                    type="time"
                    value={scheduleTime}
                    onChange={(e) => setScheduleTime(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Timezone
                  </label>
                  <Select value={scheduleTimezone} onValueChange={setScheduleTimezone}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UTC">UTC</SelectItem>
                      <SelectItem value="EST">EST</SelectItem>
                      <SelectItem value="CST">CST</SelectItem>
                      <SelectItem value="PST">PST</SelectItem>
                      <SelectItem value="GMT">GMT</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-gray-700">
                  Reports will be generated daily at{' '}
                  <span className="font-semibold">{scheduleTime}</span> {scheduleTimezone}
                </p>
              </div>

              <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => onSaveSettings({scheduleTime, scheduleTimezone})}>
                Save Schedule
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Distribution Tab */}
        <TabsContent value="distribution" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Email Distribution List</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter email address"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddEmail()}
                />
                <Button className="bg-blue-600 hover:bg-blue-700" onClick={handleAddEmail}>
                  Add
                </Button>
              </div>

              <div className="space-y-2">
                {distribution.map((email) => (
                  <div
                    key={email}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <span className="text-sm text-gray-700">{email}</span>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-red-600 hover:text-red-700"
                      onClick={() => setDistribution(distribution.filter((e) => e !== email))}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>

              <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={() => onSaveSettings({distribution})}>
                Save Distribution List
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Preferences Tab */}
        <TabsContent value="preferences" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Report Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                  <label className="text-sm font-medium text-gray-700">Include News Articles</label>
                  <Checkbox defaultChecked />
                </div>
                <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                  <label className="text-sm font-medium text-gray-700">Monitor Social Media</label>
                  <Checkbox defaultChecked />
                </div>
                <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                  <label className="text-sm font-medium text-gray-700">Track Website Changes</label>
                  <Checkbox defaultChecked />
                </div>
                <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                  <label className="text-sm font-medium text-gray-700">Include Recommendations</label>
                  <Checkbox defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Main App Component
export default function CompetitiveIntelligenceApp() {
  const [currentScreen, setCurrentScreen] = useState<'dashboard' | 'archive' | 'settings'>(
    'dashboard'
  )
  const [reports, setReports] = useState<Report[]>(SAMPLE_REPORTS)
  const [competitors, setCompetitors] = useState<Competitor[]>(SAMPLE_COMPETITORS)
  const [researchRunning, setResearchRunning] = useState(false)

  const handleRunResearch = () => {
    setResearchRunning(true)
    setTimeout(() => {
      // Simulate research completion
      setResearchRunning(false)
    }, 3000)
  }

  const handleAddCompetitor = (comp: Competitor) => {
    setCompetitors([...competitors, comp])
  }

  const handleRemoveCompetitor = (id: string) => {
    setCompetitors(competitors.filter((c) => c.id !== id))
  }

  const handleSaveSettings = (settings: any) => {
    console.log('Settings saved:', settings)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Navigation */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white font-bold">
              CI
            </div>
            <h1 className="text-xl font-bold text-gray-900">Competitive Intelligence</h1>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            <Button
              variant={currentScreen === 'dashboard' ? 'default' : 'ghost'}
              onClick={() => setCurrentScreen('dashboard')}
              className={
                currentScreen === 'dashboard'
                  ? 'bg-blue-600 hover:bg-blue-700'
                  : 'text-gray-700 hover:bg-gray-100'
              }
            >
              Dashboard
            </Button>
            <Button
              variant={currentScreen === 'archive' ? 'default' : 'ghost'}
              onClick={() => setCurrentScreen('archive')}
              className={
                currentScreen === 'archive'
                  ? 'bg-blue-600 hover:bg-blue-700'
                  : 'text-gray-700 hover:bg-gray-100'
              }
            >
              Report Archive
            </Button>
            <Button
              variant={currentScreen === 'settings' ? 'default' : 'ghost'}
              onClick={() => setCurrentScreen('settings')}
              className={
                currentScreen === 'settings'
                  ? 'bg-blue-600 hover:bg-blue-700'
                  : 'text-gray-700 hover:bg-gray-100'
              }
            >
              Settings
            </Button>
          </nav>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {researchRunning && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-900">
              Research in progress... Analyzing competitors across all sources.
            </p>
          </div>
        )}

        {currentScreen === 'dashboard' && (
          <Dashboard
            reports={reports}
            competitors={competitors}
            onRunResearch={handleRunResearch}
          />
        )}

        {currentScreen === 'archive' && (
          <ReportArchive reports={reports} competitors={competitors} />
        )}

        {currentScreen === 'settings' && (
          <Settings
            competitors={competitors}
            onAddCompetitor={handleAddCompetitor}
            onRemoveCompetitor={handleRemoveCompetitor}
            onSaveSettings={handleSaveSettings}
          />
        )}
      </main>
    </div>
  )
}
