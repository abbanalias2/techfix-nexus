import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ServiceRequest, QuotationItem } from '../types';
import { 
  Wrench, CheckCircle, Clock, FileText, Phone, MapPin, 
  ChatCircleDots, PaperPlaneTilt, Plus, Trash, SealCheck, 
  Sparkle, MagnifyingGlass
} from '@phosphor-icons/react';
import { toast } from 'sonner';

export const TechnicianPortal: React.FC = () => {
  const { 
    lang, t, requests, updateRequestStatus, createQuotationForRequest, 
    chatMessages, sendChatMessage, currentUser 
  } = useApp();

  const [filter, setFilter] = useState<'all' | 'assigned' | 'diagnosing' | 'repairing' | 'completed'>('all');
  const [selectedId, setSelectedId] = useState<string>(requests[0]?.id || '');
  const [search, setSearch] = useState('');

  // Diagnosis logger state
  const [diagnosisText, setDiagnosisText] = useState('');
  const [quotationItems, setQuotationItems] = useState<QuotationItem[]>([
    { description: 'Replacement Component IC', quantity: 1, unitPrice: 25000 }
  ]);
  const [laborFee, setLaborFee] = useState<number>(10000);
  const [diagFee, setDiagFee] = useState<number>(5000);
  const [chatInput, setChatInput] = useState('');

  const assignedJobs = requests.filter(r => 
    (filter === 'all' || r.status === filter) &&
    (r.id.toLowerCase().includes(search.toLowerCase()) || r.deviceBrand.toLowerCase().includes(search.toLowerCase()))
  );

  const activeJob = requests.find(r => r.id === selectedId) || assignedJobs[0];

  const handleAddQuotationItem = () => {
    setQuotationItems(prev => [...prev, { description: '', quantity: 1, unitPrice: 0 }]);
  };

  const handleRemoveQuotationItem = (index: number) => {
    setQuotationItems(prev => prev.filter((_, idx) => idx !== index));
  };

  const handleUpdateItem = (index: number, field: keyof QuotationItem, val: any) => {
    setQuotationItems(prev => prev.map((it, idx) => idx === index ? { ...it, [field]: val } : it));
  };

  const calculateTotal = () => {
    const subtotal = quotationItems.reduce((acc, it) => acc + (it.quantity * it.unitPrice), 0);
    const tax = Math.round((subtotal + laborFee) * 0.075);
    return { subtotal, tax, total: subtotal + laborFee + diagFee + tax };
  };

  const handleGenerateQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeJob) return;
    const { subtotal, tax, total } = calculateTotal();
    createQuotationForRequest(activeJob.id, {
      items: quotationItems,
      subtotal,
      laborFee,
      diagnosticFee: diagFee,
      discount: 0,
      tax,
      total,
      technicianNotes: diagnosisText || 'Diagnosis completed and replacement parts sourced.'
    });
    updateRequestStatus(activeJob.id, 'quote_pending', diagnosisText);
  };

  const activeChat = chatMessages.filter(m => m.requestId === activeJob?.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Technician Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-sky-950 border border-sky-600 flex items-center justify-center text-sky-400 font-bold text-lg">
            <Wrench className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white">{currentUser.name}</h1>
              <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 text-[10px] font-mono border border-emerald-800">
                Active Field Tech
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {lang === 'ha' ? 'Filin Aiki na Kano & Abuja • Kwarewa: Kwamfuta, Wayoyi, CCTV' : 'Kano & Abuja Engineering Grid • Certified Hardware & Security Specialist'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <div className="bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 text-center">
            <div className="text-sky-400 font-bold text-base">{requests.filter(r => r.status !== 'completed').length}</div>
            <div className="text-[10px] text-slate-500">Active Queue</div>
          </div>
          <div className="bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 text-center">
            <div className="text-emerald-400 font-bold text-base">4.92 ★</div>
            <div className="text-[10px] text-slate-500">Rating</div>
          </div>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Job Queue */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="relative flex-1">
              <MagnifyingGlass className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search jobs..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white"
              />
            </div>
          </div>

          <div className="flex gap-1 overflow-x-auto pb-1 text-[11px] font-semibold">
            {(['all', 'assigned', 'diagnosing', 'repairing', 'completed'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-3 py-1.5 rounded-lg capitalize whitespace-nowrap transition-all ${
                  filter === tab ? 'bg-sky-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
            {assignedJobs.map(job => (
              <div
                key={job.id}
                onClick={() => setSelectedId(job.id)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  job.id === selectedId ? 'bg-slate-800 border-sky-500 shadow-lg' : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-mono font-bold text-sky-400">{job.id}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    job.priority === 'urgent' ? 'bg-rose-950 text-rose-400 border border-rose-800' : 'bg-slate-800 text-slate-300'
                  }`}>
                    {job.priority}
                  </span>
                </div>
                <div className="text-sm font-bold text-white">{job.deviceBrand}</div>
                <div className="text-xs text-slate-400 line-clamp-1 mt-0.5">{job.issueDescription}</div>
                <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-800 text-[11px] text-slate-400 font-mono">
                  <span>{job.customerName}</span>
                  <span className="text-emerald-400 uppercase">{job.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Work Bench & Diagnosis Tool */}
        {activeJob && (
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
              
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between border-b border-slate-800 pb-4 mb-6">
                <div>
                  <span className="text-xs font-mono text-sky-400 font-bold">{activeJob.id}</span>
                  <h2 className="text-xl font-bold text-white">{activeJob.deviceBrand}</h2>
                  <span className="text-xs text-slate-400">{activeJob.deviceModel}</span>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${activeJob.customerPhone}`}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 text-xs font-semibold flex items-center gap-1.5 border border-slate-700"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Customer</span>
                  </a>
                </div>
              </div>

              {/* Status Progression Selector */}
              <div className="mb-6">
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Advance Job Stage
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {(['diagnosing', 'quote_pending', 'repairing', 'completed'] as const).map(st => (
                    <button
                      key={st}
                      onClick={() => updateRequestStatus(activeJob.id, st)}
                      className={`py-2 px-1 rounded-xl text-xs font-semibold capitalize border transition-all ${
                        activeJob.status === st
                          ? 'bg-sky-600 text-white border-sky-400 shadow-md'
                          : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                      }`}
                    >
                      {st.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Customer Reported Fault Details */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 mb-6 text-xs">
                <span className="text-slate-500 font-bold uppercase tracking-wider block mb-1">Customer Reported Symptoms:</span>
                <p className="text-slate-300 leading-relaxed">{activeJob.issueDescription}</p>
                <div className="mt-2 text-slate-400 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Location: {activeJob.customerLocation}</span>
                </div>
              </div>

              {/* Diagnosis & Quotation Creator Form */}
              <div className="border border-slate-800 bg-slate-950/60 rounded-2xl p-5 mb-6">
                <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
                  <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-sky-400" />
                    <span>Itemized Parts & Labor Quotation</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleAddQuotationItem}
                    className="px-2.5 py-1 rounded-lg bg-sky-950 hover:bg-sky-900 text-sky-300 text-[11px] font-semibold border border-sky-800 flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Item</span>
                  </button>
                </div>

                <form onSubmit={handleGenerateQuote} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Diagnosis Findings & Technical Report</label>
                    <textarea
                      rows={2}
                      value={diagnosisText}
                      onChange={e => setDiagnosisText(e.target.value)}
                      placeholder="e.g. Ultrasonic board clean required. Damaged power IC replaced."
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                    />
                  </div>

                  {/* Dynamic Items */}
                  <div className="space-y-2">
                    {quotationItems.map((item, idx) => (
                      <div key={idx} className="flex gap-2 items-center">
                        <input
                          type="text"
                          placeholder="Part Description"
                          value={item.description}
                          onChange={e => handleUpdateItem(idx, 'description', e.target.value)}
                          className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white text-xs"
                        />
                        <input
                          type="number"
                          placeholder="Qty"
                          min="1"
                          value={item.quantity}
                          onChange={e => handleUpdateItem(idx, 'quantity', Number(e.target.value))}
                          className="w-14 bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-white text-xs font-mono"
                        />
                        <input
                          type="number"
                          placeholder="Price (₦)"
                          value={item.unitPrice}
                          onChange={e => handleUpdateItem(idx, 'unitPrice', Number(e.target.value))}
                          className="w-28 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white text-xs font-mono"
                        />
                        {quotationItems.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveQuotationItem(idx)}
                            className="p-1.5 text-rose-400 hover:bg-rose-950 rounded"
                          >
                            <Trash className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div>
                      <label className="block text-slate-400 text-[11px] mb-1">Labor Fee (₦)</label>
                      <input
                        type="number"
                        value={laborFee}
                        onChange={e => setLaborFee(Number(e.target.value))}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[11px] mb-1">Diagnostic Fee (₦)</label>
                      <input
                        type="number"
                        value={diagFee}
                        onChange={e => setDiagFee(Number(e.target.value))}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white font-mono"
                      />
                    </div>
                  </div>

                  <div className="bg-slate-900 p-3 rounded-xl flex items-center justify-between font-mono text-xs">
                    <span className="text-slate-400">Calculated Quote Total:</span>
                    <span className="text-emerald-400 font-bold text-sm">₦{calculateTotal().total.toLocaleString()}</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 font-bold text-white text-xs flex items-center justify-center gap-2 shadow-md"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Issue Quotation to Customer</span>
                  </button>
                </form>
              </div>

              {/* Customer Chat */}
              <div className="border-t border-slate-800 pt-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-300 mb-3">
                  <ChatCircleDots className="w-4 h-4 text-emerald-400" />
                  <span>Customer Support Channel</span>
                </div>

                <div className="space-y-2 max-h-32 overflow-y-auto bg-slate-950 p-3 rounded-xl border border-slate-800 mb-3 text-xs">
                  {activeChat.length === 0 ? (
                    <div className="text-slate-500 text-center py-1">No active conversation.</div>
                  ) : (
                    activeChat.map(m => (
                      <div key={m.id} className={`p-2 rounded-lg ${m.senderRole === 'technician' ? 'bg-sky-950 text-sky-200 ml-6' : 'bg-slate-800 text-slate-200 mr-6'}`}>
                        <div className="text-[10px] text-slate-400 flex justify-between font-semibold">
                          <span>{m.senderName}</span>
                          <span>{m.timestamp}</span>
                        </div>
                        <p>{m.message}</p>
                      </div>
                    ))
                  )}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Message customer..."
                    value={chatInput}
                    onChange={e => setChatInput(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter' && chatInput.trim()) {
                        sendChatMessage(activeJob.id, chatInput.trim());
                        setChatInput('');
                      }
                    }}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                  <button
                    onClick={() => {
                      if (chatInput.trim()) {
                        sendChatMessage(activeJob.id, chatInput.trim());
                        setChatInput('');
                      }
                    }}
                    className="p-2.5 rounded-xl bg-sky-600 text-white"
                  >
                    <PaperPlaneTilt className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
