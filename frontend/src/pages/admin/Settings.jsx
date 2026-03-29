import React, { useState, useEffect, useRef } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { adminGetSettings, adminUpdateSettingsWithFiles } from '../../api/admin'
import { Save, Upload, Plus, X, User } from 'lucide-react'
import toast from 'react-hot-toast'

const TABS = ['General', 'Theme', 'Contact', 'Payment', 'SEO', 'Team']

export default function Settings() {
  const [activeTab, setActiveTab] = useState('General')
  const [settings, setSettings] = useState({})
  const [logoFile, setLogoFile] = useState(null)
  const [logoPreview, setLogoPreview] = useState('')
  const [team, setTeam] = useState([])
  const logoRef = useRef(null)
  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'settings'],
    queryFn: adminGetSettings,
  })

  useEffect(() => {
    if (data?.settings) {
      setSettings(data.settings)
      setLogoPreview(data.settings.logo || '')
      setTeam(data.settings.team || [])
    }
  }, [data])

  const mutation = useMutation({
    mutationFn: adminUpdateSettingsWithFiles,
    onSuccess: () => { toast.success('Settings saved!'); queryClient.invalidateQueries(['admin', 'settings']) },
    onError: () => toast.error('Failed to save settings'),
  })

  const handleSave = () => {
    const formData = new FormData()
    const s = { ...settings, team }
    formData.append('settings', JSON.stringify(s))
    if (logoFile) formData.append('logo', logoFile)
    mutation.mutate(formData)
  }

  const update = (path, value) => {
    setSettings(prev => {
      const keys = path.split('.')
      const newSettings = { ...prev }
      let current = newSettings
      for (let i = 0; i < keys.length - 1; i++) {
        current[keys[i]] = { ...current[keys[i]] }
        current = current[keys[i]]
      }
      current[keys[keys.length - 1]] = value
      return newSettings
    })
  }

  const Input = ({ label, path, type = 'text', placeholder = '' }) => (
    <div>
      <label className="block text-xs font-jost font-medium text-gray-600 mb-1.5">{label}</label>
      <input type={type} value={path.split('.').reduce((obj, key) => obj?.[key] ?? '', settings) || ''}
        onChange={e => update(path, e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400" />
    </div>
  )

  const Toggle = ({ label, path }) => {
    const value = path.split('.').reduce((obj, key) => obj?.[key] ?? false, settings)
    return (
      <label className="flex items-center justify-between p-3 rounded-xl border cursor-pointer"
        style={{ borderColor: value ? '#D4AF37' : '#e5e7eb', background: value ? 'rgba(212,175,55,0.05)' : 'white' }}>
        <span className="text-sm font-jost font-medium text-gray-700">{label}</span>
        <div className="w-10 h-5 rounded-full relative transition-colors"
          style={{ background: value ? '#D4AF37' : '#e5e7eb' }}
          onClick={() => update(path, !value)}>
          <div className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all"
            style={{ left: value ? 'calc(100% - 18px)' : '2px' }} />
        </div>
      </label>
    )
  }

  if (isLoading) return (
    <div className="flex justify-center py-20">
      <div className="w-8 h-8 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-bodoni font-semibold text-2xl text-gray-900">Settings</h1>
        <button onClick={handleSave} disabled={mutation.isLoading}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-jost font-semibold text-white disabled:opacity-50"
          style={{ background: 'linear-gradient(135deg, #D4AF37, #FFD700)' }}>
          {mutation.isLoading ? (
            <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
          ) : <Save size={16} />}
          Save Changes
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-gray-100 p-1 rounded-xl overflow-x-auto">
        {TABS.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className="px-4 py-2 rounded-lg text-sm font-jost font-medium whitespace-nowrap transition-all"
            style={{
              background: activeTab === tab ? 'white' : 'transparent',
              color: activeTab === tab ? '#1a4a2e' : '#6b7280',
              boxShadow: activeTab === tab ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
            }}>
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        {activeTab === 'General' && (
          <div className="space-y-4 max-w-xl">
            <div className="flex items-center gap-4 mb-4">
              {logoPreview && <img src={logoPreview} alt="Logo" className="h-12 object-contain" />}
              <button type="button" onClick={() => logoRef.current?.click()}
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-sm font-jost hover:bg-gray-50">
                <Upload size={14} className="text-gray-500" />
                Upload Logo
              </button>
              <input ref={logoRef} type="file" accept="image/*" className="hidden"
                onChange={e => {
                  const file = e.target.files[0]
                  if (file) { setLogoFile(file); setLogoPreview(URL.createObjectURL(file)) }
                }} />
            </div>
            <Input label="Site Name" path="siteName" placeholder="MB Pure" />
            <Input label="Tagline" path="tagline" placeholder="Pure Flavors, Pure Life" />
          </div>
        )}

        {activeTab === 'Contact' && (
          <div className="space-y-4 max-w-xl">
            <Input label="Phone" path="contact.phone" placeholder="+91 XXXXX XXXXX" />
            <Input label="Email" path="contact.email" type="email" placeholder="info@mbpure.com" />
            <Input label="Address" path="contact.address" placeholder="Full address" />
            <div className="border-t border-gray-100 pt-4">
              <p className="text-xs font-jost font-semibold text-gray-500 uppercase tracking-wider mb-3">Social Links</p>
              {['instagram', 'facebook', 'twitter', 'youtube'].map(platform => (
                <Input key={platform} label={platform.charAt(0).toUpperCase() + platform.slice(1)} path={`social.${platform}`}
                  placeholder={`https://${platform}.com/...`} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Payment' && (
          <div className="space-y-3 max-w-sm">
            <Toggle label="Enable Razorpay" path="payment.razorpay" />
            <Toggle label="Enable Cash on Delivery" path="payment.cod" />
          </div>
        )}

        {activeTab === 'SEO' && (
          <div className="space-y-4 max-w-xl">
            <Input label="Meta Title" path="seo.metaTitle" placeholder="MB Pure - Pure Flavors, Pure Life" />
            <div>
              <label className="block text-xs font-jost font-medium text-gray-600 mb-1.5">Meta Description</label>
              <textarea value={settings.seo?.metaDescription || ''} onChange={e => update('seo.metaDescription', e.target.value)}
                rows={3} placeholder="Site description for search engines..."
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400 resize-none" />
            </div>
          </div>
        )}

        {activeTab === 'Theme' && (
          <div className="space-y-4 max-w-xl">
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Primary Color', path: 'theme.primaryColor' },
                { label: 'Accent Color', path: 'theme.accentColor' },
              ].map(({ label, path }) => (
                <div key={path}>
                  <label className="block text-xs font-jost font-medium text-gray-600 mb-1.5">{label}</label>
                  <div className="flex items-center gap-2">
                    <input type="color" value={path.split('.').reduce((obj, key) => obj?.[key] ?? '#000', settings)}
                      onChange={e => update(path, e.target.value)}
                      className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer" />
                    <input value={path.split('.').reduce((obj, key) => obj?.[key] ?? '', settings) || ''}
                      onChange={e => update(path, e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Team' && (
          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {team.map((member, i) => (
                <div key={i} className="relative p-4 rounded-xl border border-gray-200">
                  <button onClick={() => setTeam(prev => prev.filter((_, j) => j !== i))}
                    className="absolute top-2 right-2 p-1 text-red-400 hover:bg-red-50 rounded-lg">
                    <X size={14} />
                  </button>
                  {member.image && (
                    <img src={member.image} alt={member.name}
                      className="w-16 h-16 rounded-full object-cover mb-3 mx-auto" />
                  )}
                  <input value={member.name || ''} onChange={e => setTeam(prev => prev.map((m, j) => j === i ? {...m, name: e.target.value} : m))}
                    placeholder="Name" className="w-full px-2 py-1.5 text-sm font-jost border border-gray-200 rounded-lg mb-2 focus:outline-none" />
                  <input value={member.designation || ''} onChange={e => setTeam(prev => prev.map((m, j) => j === i ? {...m, designation: e.target.value} : m))}
                    placeholder="Designation" className="w-full px-2 py-1.5 text-sm font-jost border border-gray-200 rounded-lg focus:outline-none" />
                </div>
              ))}
              <button onClick={() => setTeam(prev => [...prev, { name: '', designation: '', image: '' }])}
                className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 border-dashed border-gray-200 hover:border-yellow-400 transition-colors min-h-[120px]">
                <Plus size={20} className="text-gray-400" />
                <span className="text-sm font-jost text-gray-500">Add Member</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
