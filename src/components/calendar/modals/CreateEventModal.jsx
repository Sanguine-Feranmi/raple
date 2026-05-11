import { useState, useEffect } from 'react'
import { X, Calendar, ArrowRight } from 'lucide-react'
import { useCalendar } from '../../../context/CalendarContext'

const EMPTY = { title: '', date: '', type: 'Events', labelId: '', description: '', url: '', member: '' }

const COLOR_MAP = {
  1: '#F59E0B', 2: '#10B981', 3: '#92400E', 4: '#38BDF8', 5: '#EF4444',
}

export default function CreateEventModal() {
  const { setShowCreateModal, setEvents, labels, advancedMode, setAdvancedMode } = useCalendar()
  const [form, setForm] = useState(EMPTY)

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const close = () => { setShowCreateModal(false); setAdvancedMode(false) }

  const save = () => {
    if (!form.title || !form.date) return
    const label = labels.find(l => l.id === Number(form.labelId))
    setEvents(p => [...p, {
      ...form,
      id: Date.now(),
      labelId: Number(form.labelId),
      color: label?.color ?? '#3B82F6',
    }])
    close()
  }

  // Escape key + overlay click close
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') close() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  const selectedLabel = labels.find(l => l.id === Number(form.labelId))
  const dotColor = selectedLabel?.color ?? '#EF4444'

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
      onMouseDown={(e) => { if (e.target === e.currentTarget) close() }}
    >
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">Create New</h2>
          <button onClick={close} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
            <X size={18} className="text-gray-400" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Tittle</label>
            <input
              type="text"
              placeholder="Add tittle"
              value={form.title}
              onChange={e => set('title', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400"
            />
          </div>

          {/* Type + Label */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Type</label>
              <select
                value={form.type}
                onChange={e => set('type', e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 bg-white appearance-none cursor-pointer"
              >
                <option>Events</option>
                <option>Task</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Label</label>
              <div className="relative">
                <select
                  value={form.labelId}
                  onChange={e => set('labelId', e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 bg-white appearance-none cursor-pointer pl-7"
                >
                  <option value="">Select label</option>
                  {labels.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                </select>
                <span
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full pointer-events-none"
                  style={{ backgroundColor: dotColor }}
                />
              </div>
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Date</label>
            <div className="relative">
              <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400" />
              <input
                type="text"
                placeholder="DD / MM / YY"
                value={form.date}
                onChange={e => set('date', e.target.value)}
                className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Advanced fields */}
          {advancedMode && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                <textarea
                  placeholder="Write something about your events..."
                  rows={3}
                  value={form.description}
                  onChange={e => set('description', e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Bookmark URL</label>
                <input
                  type="url"
                  placeholder="Meeting, file, zoom etc url..."
                  value={form.url}
                  onChange={e => set('url', e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Add Member</label>
                <input
                  type="email"
                  placeholder="Member email address"
                  value={form.member}
                  onChange={e => set('member', e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400"
                />
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
          <button
            onClick={close}
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setAdvancedMode(p => !p)}
              className="px-4 py-2 border border-blue-400 rounded-lg text-sm font-medium text-blue-500 hover:bg-blue-50 transition-colors cursor-pointer"
            >
              {advancedMode ? 'Hide Advance Option' : 'Advance Option'}
            </button>
            <button
              onClick={save}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors flex items-center gap-2 cursor-pointer"
            >
              Save <ArrowRight size={14} />
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}
