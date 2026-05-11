import { useState, useEffect } from 'react'
import { X, ChevronDown, ArrowRight } from 'lucide-react'
import { useCalendar } from '../../../context/CalendarContext'

const COLOR_OPTIONS = [
  { label: 'Red',    value: '#EF4444', bg: '#FEF2F2' },
  { label: 'Amber',  value: '#F59E0B', bg: '#FEF3C7' },
  { label: 'Green',  value: '#10B981', bg: '#D1FAE5' },
  { label: 'Blue',   value: '#3B82F6', bg: '#EFF6FF' },
  { label: 'Purple', value: '#EC4899', bg: '#FDF4FF' },
]

export default function CreateLabelModal() {
  const { setShowLabelModal, setLabels } = useCalendar()
  const [colorVal, setColorVal] = useState('#EF4444')
  const [title, setTitle]       = useState('')

  const close = () => setShowLabelModal(false)

  const handleCreate = () => {
    if (!title.trim()) return
    const opt = COLOR_OPTIONS.find(c => c.value === colorVal) ?? COLOR_OPTIONS[0]
    setLabels(p => [...p, { id: Date.now(), name: title.trim(), color: opt.value, bg: opt.bg }])
    close()
  }

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') close() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
      onMouseDown={(e) => { if (e.target === e.currentTarget) close() }}
    >
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">Create New Label</h2>
          <button onClick={close} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
            <X size={18} className="text-gray-400" />
          </button>
        </div>

        {/* Form */}
        <div className="px-6 py-5">
          <div className="grid grid-cols-2 gap-3">

            {/* Label color */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Label</label>
              <div className="relative">
                <select
                  value={colorVal}
                  onChange={e => setColorVal(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 bg-white appearance-none cursor-pointer pl-7"
                >
                  {COLOR_OPTIONS.map(c => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
                <span
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full pointer-events-none"
                  style={{ backgroundColor: colorVal }}
                />
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Label title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Tittle</label>
              <input
                type="text"
                placeholder="Add label tittle"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400"
              />
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
          <button
            onClick={close}
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleCreate}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors flex items-center gap-2 cursor-pointer"
          >
            Create Label <ArrowRight size={14} />
          </button>
        </div>

      </div>
    </div>
  )
}
