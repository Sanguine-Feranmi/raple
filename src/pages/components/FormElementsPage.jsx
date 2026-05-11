import { useState } from 'react';
import { Eye, EyeOff, Search, MapPin, Calendar, CheckCircle2, ChevronDown } from 'lucide-react';
import PageHeader  from '../../components/ui/PageHeader';
import ToggleSwitch from '../../components/ui/forms/ToggleSwitch';

const inputCls = 'border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400 w-full';
const labelCls = 'text-sm font-medium text-gray-700 mb-1.5 block';

function SectionCard({ title, children }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <p className="text-base font-semibold text-gray-900 mb-5">{title}</p>
      {children}
    </div>
  );
}

function PasswordInput({ placeholder = 'Password' }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input type={show ? 'text' : 'password'} placeholder={placeholder} className={`${inputCls} pr-10`} />
      <button onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors">
        {show ? <EyeOff size={16} className="text-gray-400 hover:text-gray-600" /> : <Eye size={16} className="text-gray-400 hover:text-gray-600" />}
      </button>
    </div>
  );
}

function BasicInputFieldCard() {
  return (
    <SectionCard title="Basic Input Field">
      <div className="space-y-4">
        <div><label className={labelCls}>Text Field</label><input type="text" className={inputCls} /></div>
        <div><label className={labelCls}>Email Field</label><input type="email" placeholder="Email address..." className={inputCls} /></div>
        <div><label className={labelCls}>Password Field</label><PasswordInput /></div>
        <div>
          <label className={labelCls}>Search Field</label>
          <div className="relative"><Search size={16} className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" /><input type="text" placeholder="Search..." className={`${inputCls} pl-9`} /></div>
        </div>
        <div>
          <label className={labelCls}>Left Icon Field</label>
          <div className="relative"><MapPin size={16} className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" /><input type="text" placeholder="Write down your location..." className={`${inputCls} pl-9`} /></div>
        </div>
        <div>
          <label className={labelCls}>Date Field</label>
          <div className="relative"><Calendar size={15} className="text-blue-400 absolute left-3 top-1/2 -translate-y-1/2" /><input type="text" placeholder="DD / MM / YY" className={`${inputCls} pl-9`} /></div>
        </div>
        <div>
          <label className={labelCls}>Message</label>
          <textarea rows={4} placeholder="Write your message, description..." className={`${inputCls} resize-none`} />
        </div>
      </div>
    </SectionCard>
  );
}

function SelectCard() {
  return (
    <SectionCard title="Select">
      <div className="space-y-4">
        <div>
          <label className={labelCls}>Basic Select</label>
          <div className="relative">
            <select className={`${inputCls} appearance-none pr-8`}>
              <option value="">Select...</option>
              <option>Option 1</option><option>Option 2</option><option>Option 3</option>
            </select>
            <ChevronDown size={14} className="text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
        <div>
          <label className={labelCls}>Country</label>
          <div className="relative">
            <select className={`${inputCls} appearance-none pr-8`}>
              <option value="">Select country...</option>
              <option>United States</option><option>United Kingdom</option><option>Canada</option><option>Australia</option>
            </select>
            <ChevronDown size={14} className="text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
        <div>
          <label className={labelCls}>Left Icon Select</label>
          <div className="relative">
            <MapPin size={16} className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select className={`${inputCls} appearance-none pl-9 pr-8`}>
              <option value="">Select location...</option>
              <option>New York</option><option>London</option><option>Tokyo</option>
            </select>
            <ChevronDown size={14} className="text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
        <div>
          <label className={labelCls}>Check Icon Select</label>
          <div className="relative">
            <select className={`${inputCls} appearance-none pr-8`}>
              <option value="">Select option...</option>
              <option>Option 1</option><option>Option 2</option>
            </select>
            <CheckCircle2 size={14} className="text-blue-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function CheckboxCard() {
  const [checked, setChecked] = useState([false, true, false]);
  return (
    <SectionCard title="Checkbox">
      <div className="space-y-2">
        {['Option 01', 'Option 02', 'Option 03'].map((label, i) => (
          <label key={i} className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={checked[i]} onChange={() => setChecked(p => p.map((v, j) => j === i ? !v : v))}
              className="accent-blue-500 w-4 h-4 rounded" />
            <span className="text-sm text-gray-700">{label}</span>
          </label>
        ))}
      </div>
    </SectionCard>
  );
}

function RadioCard() {
  const [selected, setSelected] = useState(2);
  return (
    <SectionCard title="Radio">
      <div className="space-y-2">
        {['Option 01', 'Option 02', 'Option 03'].map((label, i) => (
          <label key={i} className="flex items-center gap-2 cursor-pointer">
            <input type="radio" checked={selected === i} onChange={() => setSelected(i)}
              className="accent-blue-500 w-4 h-4" />
            <span className="text-sm text-gray-700">{label}</span>
          </label>
        ))}
      </div>
    </SectionCard>
  );
}

function ToggleSwitchCard() {
  const [states, setStates] = useState([true, false, false]);
  return (
    <SectionCard title="Toggle Switch">
      <div className="space-y-3">
        {['Option 01', 'Option 02', 'Option 03'].map((label, i) => (
          <ToggleSwitch key={i} checked={states[i]} label={label}
            onChange={v => setStates(p => p.map((s, j) => j === i ? v : s))} />
        ))}
      </div>
    </SectionCard>
  );
}

function BasicFormCard() {
  const [agreed, setAgreed] = useState(false);
  return (
    <SectionCard title="Basic Form">
      <div className="space-y-4">
        <div><label className={labelCls}>Email</label><input type="email" placeholder="Email address" className={inputCls} /></div>
        <div><label className={labelCls}>Password</label><PasswordInput /></div>
        <div>
          <label className={labelCls}>Company Size</label>
          <div className="relative">
            <select className={`${inputCls} appearance-none pr-8`}>
              <option value="">Select size...</option>
              <option>1–10</option><option>11–50</option><option>51–200</option><option>200+</option>
            </select>
            <ChevronDown size={14} className="text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={agreed} onChange={() => setAgreed(!agreed)} className="accent-blue-500 w-4 h-4" />
          <span className="text-sm text-gray-700">I'm agree with all of your terms &amp; conditions.</span>
        </label>
        <button className="bg-blue-500 text-white rounded-lg px-5 py-2.5 text-sm font-semibold hover:bg-blue-600 active:bg-blue-700 transition-colors mt-2">
          Submit
        </button>
      </div>
    </SectionCard>
  );
}

function HorizontalFormCard() {
  const [show, setShow] = useState(false);
  const [agreed, setAgreed] = useState(false);
  return (
    <SectionCard title="Horizontal Form">
      <div className="space-y-4">
        {[
          { label: 'Email', el: <input type="email" placeholder="Email address" className={inputCls} /> },
          { label: 'Password', el: (
            <div className="relative">
              <input type={show ? 'text' : 'password'} placeholder="Password" className={`${inputCls} pr-10`} />
              <button onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2">
                {show ? <EyeOff size={16} className="text-gray-400" /> : <Eye size={16} className="text-gray-400" />}
              </button>
            </div>
          )},
          { label: 'Company Size', el: (
            <div className="relative">
              <select className={`${inputCls} appearance-none pr-8`}><option>Select size...</option></select>
              <ChevronDown size={14} className="text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          )},
        ].map(({ label, el }) => (
          <div key={label} className="flex items-center gap-4">
            <label className="text-sm font-medium text-gray-600 w-28 flex-shrink-0 text-right">{label}</label>
            <div className="flex-1">{el}</div>
          </div>
        ))}
        <div className="flex items-center gap-4">
          <div className="w-28 flex-shrink-0" />
          <label className="flex items-center gap-2 cursor-pointer flex-1">
            <input type="checkbox" checked={agreed} onChange={() => setAgreed(!agreed)} className="accent-blue-500 w-4 h-4" />
            <span className="text-sm text-gray-700">I'm agree with all terms &amp; conditions.</span>
          </label>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-28 flex-shrink-0" />
          <button className="bg-blue-500 text-white rounded-lg px-5 py-2.5 text-sm font-semibold hover:bg-blue-600 transition-colors">Submit</button>
        </div>
      </div>
    </SectionCard>
  );
}

function AdvanceFormCard() {
  const [agreed, setAgreed] = useState(false);
  return (
    <SectionCard title="Advance Form">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><label className={labelCls}>Email</label><input type="email" placeholder="Email address" className={inputCls} /></div>
        <div><label className={labelCls}>Confirm Email</label><input type="email" placeholder="Confirm email" className={inputCls} /></div>
        <div><label className={labelCls}>Password</label><PasswordInput /></div>
        <div><label className={labelCls}>Confirm Password</label><PasswordInput placeholder="Confirm password" /></div>
        <div className="md:col-span-2"><label className={labelCls}>Address Line 01</label><input type="text" placeholder="Street address" className={inputCls} /></div>
        <div className="md:col-span-2"><label className={labelCls}>Address Line 02</label><input type="text" placeholder="Apt, suite, etc." className={inputCls} /></div>
        <div>
          <label className={labelCls}>Country</label>
          <div className="relative">
            <select className={`${inputCls} appearance-none pr-8`}><option value="">Select country...</option><option>United States</option><option>United Kingdom</option></select>
            <ChevronDown size={14} className="text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
        <div><label className={labelCls}>City</label><input type="text" placeholder="City" className={inputCls} /></div>
        <div><label className={labelCls}>Zip Code</label><input type="text" placeholder="Zip code" className={inputCls} /></div>
        <div className="md:col-span-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={agreed} onChange={() => setAgreed(!agreed)} className="accent-blue-500 w-4 h-4" />
            <span className="text-sm text-gray-700">I'm agree with all of your terms &amp; conditions.</span>
          </label>
        </div>
        <div className="md:col-span-2">
          <button className="bg-blue-500 text-white rounded-lg px-5 py-2.5 text-sm font-semibold hover:bg-blue-600 active:bg-blue-700 transition-colors">
            Submit
          </button>
        </div>
      </div>
    </SectionCard>
  );
}

export default function FormElementsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Form Elements" breadcrumb={['Home', 'Components', 'Form Elements']} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BasicInputFieldCard />
        <SelectCard />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <CheckboxCard />
        <RadioCard />
        <ToggleSwitchCard />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BasicFormCard />
        <HorizontalFormCard />
      </div>

      <AdvanceFormCard />
    </div>
  );
}
