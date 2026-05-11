import { useState } from 'react';
import { X, Plus } from 'lucide-react';
import ModalOverlay from '../../ui/ModalOverlay';
import { useSettings } from '../../../context/SettingsContext';

export default function AddCardModal({ onClose }) {
  const [cardNumber, setCardNumber] = useState('');
  const [cardName,   setCardName]   = useState('');
  const [cvc,        setCvc]        = useState('');
  const [expiry,     setExpiry]     = useState('');
  const [error,      setError]      = useState('');
  const { darkMode } = useSettings();

  const inputCls = `w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 ${
    darkMode
      ? 'bg-slate-700 border-slate-600 text-slate-200 placeholder:text-slate-500'
      : 'bg-white border-gray-200 text-gray-900 placeholder:text-gray-400'
  }`;

  const handleAdd = () => {
    if (!cardNumber || !cardName || !cvc || !expiry) { setError('All fields are required.'); return; }
    onClose();
  };

  return (
    <ModalOverlay onClose={onClose}>
      <div className={`rounded-2xl shadow-xl w-full max-w-md ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
        <div className={`flex items-center justify-between px-6 py-4 border-b ${darkMode ? 'border-slate-700' : 'border-gray-100'}`}>
          <h2 className={`text-base font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Add new Card</h2>
          <button type="button" onClick={onClose} className={`p-1.5 rounded-lg transition-colors ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-100'}`}>
            <X size={18} className={darkMode ? 'text-slate-400' : 'text-gray-400'} />
          </button>
        </div>

        <div className="px-6 py-5 space-y-4">
          {error && <p className="text-sm text-red-500">{error}</p>}
          <div>
            <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>Card Number</label>
            <input type="text" placeholder="card number..." maxLength={19} value={cardNumber}
              onChange={e => { setCardNumber(e.target.value); setError(''); }} className={`${inputCls} font-mono`} />
          </div>
          <div>
            <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>Name on Card</label>
            <input type="text" placeholder="Name" value={cardName}
              onChange={e => { setCardName(e.target.value); setError(''); }} className={inputCls} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>CVC</label>
              <input type="password" placeholder="****" maxLength={4} value={cvc}
                onChange={e => { setCvc(e.target.value); setError(''); }} className={inputCls} />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>Expire Date</label>
              <input type="text" placeholder="MM / YY" maxLength={5} value={expiry}
                onChange={e => { setExpiry(e.target.value); setError(''); }} className={inputCls} />
            </div>
          </div>
        </div>

        <div className={`flex items-center justify-between px-6 py-4 border-t ${darkMode ? 'border-slate-700' : 'border-gray-100'}`}>
          <button type="button" onClick={onClose}
            className={`px-4 py-2 border rounded-lg text-sm font-medium transition-colors ${darkMode ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
            Cancel
          </button>
          <button type="button" onClick={handleAdd}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors flex items-center gap-2">
            <Plus size={15} /> Add Card
          </button>
        </div>
      </div>
    </ModalOverlay>
  );
}
