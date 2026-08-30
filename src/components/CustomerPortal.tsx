import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ServiceType, Priority } from '../types';
import { 
  Plus, VideoCamera, MagnifyingGlass, CreditCard, FileText, 
  Star, ChatCircleDots, PaperPlaneTilt, SealCheck, ShieldCheck, 
  X, DownloadSimple
} from '@phosphor-icons/react';

export const CustomerPortal: React.FC = () => {
  const { 
    lang, t, requests, cctvBookings, createServiceRequest, createCctvBooking, 
    approveQuotation, rejectQuotation, processPaystackPayment, submitReview,
    chatMessages, sendChatMessage, currentUser
  } = useApp();

  const [activeTab, setActiveTab] = useState<'track' | 'cctv_bookings' | 'warranties'>('track');
  const [selectedRequestId, setSelectedRequestId] = useState<string>(requests[0]?.id || '');
  const [showNewReportModal, setShowNewReportModal] = useState(false);
  const [showCctvModal, setShowCctvModal] = useState(false);
  const [showPayModal, setShowPayModal] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [lastPaymentRef, setLastPaymentRef] = useState<string>('');

  const [formService, setFormService] = useState<ServiceType>('computer_laptop');
  const [formBrand, setFormBrand] = useState('');
  const [formIssue, setFormIssue] = useState('');
  const [formPriority, setFormPriority] = useState<Priority>('standard');

  const [cctvProperty, setCctvProperty] = useState<'residential' | 'commercial' | 'industrial' | 'estate'>('residential');
  const [cctvCams, setCctvCams] = useState(4);
  const [cctvDate, setCctvDate] = useState('2026-03-30');
  const [cctvSlot, setCctvSlot] = useState<'09:00 AM - 12:00 PM' | '01:00 PM - 04:00 PM' | '04:00 PM - 07:00 PM'>('09:00 AM - 12:00 PM');
  const [cctvAddress, setCctvAddress] = useState('');

  const [ratingVal, setRatingVal] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [chatInput, setChatInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const activeRequest = requests.find(r => r.id === selectedRequestId) || requests[0];
  const myRequests = requests.filter(r => 
    r.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
    r.deviceBrand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formBrand || !formIssue) return;
    const newId = createServiceRequest({
      serviceType: formService,
      deviceBrand: formBrand,
      deviceModel: 'Standard Model',
      issueDescription: formIssue,
      priority: formPriority
    });
    setSelectedRequestId(newId);
    setShowNewReportModal(false);
    setFormBrand('');
    setFormIssue('');
  };

  const handleCreateCctv = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cctvAddress) return;
    createCctvBooking({
      propertyType: cctvProperty,
      cameraCount: cctvCams,
      storageDays: 14,
      requiresRemoteAccess: true,
      requiresSolarBackup: false,
      appointmentDate: cctvDate,
      timeSlot: cctvSlot,
      address: cctvAddress,
      notes: ''
    });
    setShowCctvModal(false);
    setActiveTab('cctv_bookings');
  };

  const handlePaystackExecute = async (channel: 'paystack_card' | 'paystack_transfer') => {
    if (!activeRequest) return;
    setIsProcessingPayment(true);
    try {
      const ref = await processPaystackPayment(activeRequest.id, channel);
      setLastPaymentRef(ref);
      setShowPayModal(false);
      setShowReceiptModal(true);
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const activeChat = chatMessages.filter(m => m.requestId === activeRequest?.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-3xl p-6 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold uppercase mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>{lang === 'ha' ? 'Dandalin Abokin Ciniki' : 'Customer Workspace'}</span>
          </div>
          <h1 className="text-2xl font-bold text-white">{currentUser.name}</h1>
          <p className="text-xs text-slate-400 mt-1">{t('tagline')}</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowNewReportModal(true)}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-2 shadow-lg"
          >
            <Plus className="w-4 h-4" weight="bold" />
            <span>{t('reportProblem')}</span>
          </button>
          <button
            onClick={() => setShowCctvModal(true)}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-400 border border-sky-800 text-xs font-semibold flex items-center gap-2"
          >
            <VideoCamera className="w-4 h-4" weight="bold" />
            <span>{t('bookCctv')}</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 border-b border-slate-800 mb-6 pb-2 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('track')}
          className={`px-4 py-2 rounded-xl transition-all ${activeTab === 'track' ? 'bg-slate-800 text-white border border-slate-700' : 'text-slate-400'}`}
        >
          {t('trackRepair')} ({myRequests.length})
        </button>
        <button
          onClick={() => setActiveTab('cctv_bookings')}
          className={`px-4 py-2 rounded-xl transition-all ${activeTab === 'cctv_bookings' ? 'bg-slate-800 text-white border border-slate-700' : 'text-slate-400'}`}
        >
          CCTV Surveys ({cctvBookings.length})
        </button>
        <button
          onClick={() => setActiveTab('warranties')}
          className={`px-4 py-2 rounded-xl transition-all ${activeTab === 'warranties' ? 'bg-slate-800 text-white border border-slate-700' : 'text-slate-400'}`}
        >
          {t('serviceWarranty')} ({requests.filter(r => r.status === 'completed').length})
        </button>
      </div>

      {activeTab === 'track' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="relative">
              <MagnifyingGlass className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder={t('searchTickets')}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white"
              />
            </div>

            <div className="space-y-3 max-h-[550px] overflow-y-auto pr-1">
              {myRequests.map((req) => (
                <div
                  key={req.id}
                  onClick={() => setSelectedRequestId(req.id)}
                  className={`p-4 rounded-2xl border cursor-pointer ${
                    req.id === selectedRequestId ? 'bg-slate-800 border-emerald-500' : 'bg-slate-900 border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-white">{req.id}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300 capitalize">{req.status}</span>
                  </div>
                  <div className="text-sm font-semibold text-slate-100">{req.deviceBrand}</div>
                  <div className="text-xs text-slate-400 mt-1 line-clamp-2">{req.issueDescription}</div>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-800 text-[11px] text-slate-400">
                    <span className="capitalize">{req.serviceType.replace('_', ' ')}</span>
                    <span className="font-mono text-emerald-400">
                      {req.quotation ? `₦${req.quotation.total.toLocaleString()}` : 'Diagnosing'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {activeRequest && (
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                  <div>
                    <span className="text-xs font-mono text-emerald-400 font-bold">{activeRequest.id}</span>
                    <h2 className="text-xl font-bold text-white">{activeRequest.deviceBrand}</h2>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-950 text-emerald-400 border border-emerald-800 uppercase font-mono">
                    {activeRequest.status}
                  </span>
                </div>

                {activeRequest.assignedTechnicianName && (
                  <div className="bg-slate-800/50 rounded-2xl p-3 border border-slate-700 flex items-center justify-between mb-6">
                    <div>
                      <div className="text-xs font-bold text-white">{activeRequest.assignedTechnicianName}</div>
                      <div className="text-[10px] text-slate-400">Assigned Certified Tech</div>
                    </div>
                    <span className="text-xs text-emerald-400 font-mono">Verified Lead</span>
                  </div>
                )}

                {activeRequest.quotation ? (
                  <div className="bg-slate-950 border border-emerald-900/60 rounded-2xl p-5 mb-6">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-emerald-400" />
                        <span className="text-xs font-bold text-white">Quotation ({activeRequest.quotation.id})</span>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-400 font-mono uppercase">{activeRequest.quotation.status}</span>
                    </div>

                    <div className="space-y-1.5 mb-4 text-xs text-slate-300">
                      {activeRequest.quotation.items.map((it, idx) => (
                        <div key={idx} className="flex justify-between">
                          <span>{it.quantity}x {it.description}</span>
                          <span className="font-mono text-white">₦{(it.quantity * it.unitPrice).toLocaleString()}</span>
                        </div>
                      ))}
                      <div className="flex justify-between pt-2 border-t border-slate-800 text-slate-400">
                        <span>Labor & Diagnostics</span>
                        <span className="font-mono">₦{(activeRequest.quotation.laborFee + activeRequest.quotation.diagnosticFee).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-slate-800">
                        <span>Total Payable</span>
                        <span className="font-mono text-emerald-400">₦{activeRequest.quotation.total.toLocaleString()}</span>
                      </div>
                    </div>

                    {activeRequest.paymentStatus === 'paid' ? (
                      <div className="bg-emerald-950 border border-emerald-800 text-emerald-300 p-3 rounded-xl text-xs flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <SealCheck className="w-5 h-5 text-emerald-400" weight="fill" />
                          <span>Paystack Verified ({activeRequest.paymentReference})</span>
                        </div>
                        <button
                          onClick={() => { setLastPaymentRef(activeRequest.paymentReference || ''); setShowReceiptModal(true); }}
                          className="px-2.5 py-1 rounded bg-emerald-600 text-white font-semibold text-[11px]"
                        >
                          Receipt
                        </button>
                      </div>
                    ) : activeRequest.quotation.status === 'pending' ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() => { approveQuotation(activeRequest.id); setShowPayModal(true); }}
                          className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                        >
                          {t('approveQuote')}
                        </button>
                        <button
                          onClick={() => rejectQuotation(activeRequest.id, 'Alternative parts requested')}
                          className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold"
                        >
                          {t('rejectQuote')}
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setShowPayModal(true)}
                        className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-2"
                      >
                        <CreditCard className="w-4 h-4" />
                        <span>{t('payWithPaystack')}</span>
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center text-xs text-slate-400 mb-6">
                    Technician is diagnosing hardware components. Quotation will appear here.
                  </div>
                )}

                {activeRequest.status === 'completed' && !activeRequest.rating && (
                  <div className="bg-slate-800/60 border border-slate-700 p-4 rounded-2xl mb-6">
                    <span className="text-xs font-bold text-white block mb-2">Rate Your Technician</span>
                    <div className="flex gap-1 mb-2">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button key={s} onClick={() => setRatingVal(s)}>
                          <Star className={`w-5 h-5 ${s <= ratingVal ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}`} />
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      placeholder="Feedback..."
                      value={reviewText}
                      onChange={e => setReviewText(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white mb-2"
                    />
                    <button
                      onClick={() => submitReview(activeRequest.id, ratingVal, reviewText)}
                      className="px-4 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold"
                    >
                      Submit Review
                    </button>
                  </div>
                )}

                <div className="border-t border-slate-800 pt-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-300 mb-3">
                    <ChatCircleDots className="w-4 h-4 text-sky-400" />
                    <span>Technician Chat</span>
                  </div>

                  <div className="space-y-2 max-h-32 overflow-y-auto bg-slate-950 p-3 rounded-xl border border-slate-800 mb-3 text-xs">
                    {activeChat.length === 0 ? (
                      <div className="text-slate-500 text-center py-1">No messages yet.</div>
                    ) : (
                      activeChat.map(m => (
                        <div key={m.id} className={`p-2 rounded-lg ${m.senderRole === 'customer' ? 'bg-emerald-950 text-emerald-200 ml-6' : 'bg-slate-800 text-slate-200 mr-6'}`}>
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
                      placeholder="Type a message..."
                      value={chatInput}
                      onChange={e => setChatInput(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter' && chatInput.trim()) {
                          sendChatMessage(activeRequest.id, chatInput.trim());
                          setChatInput('');
                        }
                      }}
                      className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                    <button
                      onClick={() => {
                        if (chatInput.trim()) {
                          sendChatMessage(activeRequest.id, chatInput.trim());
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
      )}

      {activeTab === 'cctv_bookings' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cctvBookings.map(b => (
            <div key={b.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-bold text-sky-400">{b.id}</span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-950 text-emerald-400 border border-emerald-800 capitalize">{b.status}</span>
              </div>
              <div className="text-sm font-bold text-white mb-1">{b.cameraCount}x Cameras ({b.propertyType})</div>
              <div className="text-xs text-slate-400 mb-2">{b.address}</div>
              <div className="text-xs text-emerald-400 font-mono font-bold">₦{b.estimatedCost.toLocaleString()}</div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'warranties' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {requests.filter(r => r.status === 'completed').map(r => (
            <div key={r.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
              <span className="text-xs font-mono text-emerald-400 font-bold">{r.id}</span>
              <h3 className="text-base font-bold text-white mt-1">{r.deviceBrand}</h3>
              <div className="mt-4 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
                <span className="text-slate-400 block">Warranty Valid Until:</span>
                <span className="text-emerald-400 font-bold font-mono text-sm">{r.warrantyValidUntil || '2026-06-30'}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {showNewReportModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 text-white">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
              <h3 className="text-base font-bold">{t('submitTicket')}</h3>
              <button onClick={() => setShowNewReportModal(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleCreateRequest} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Service Type</label>
                <select value={formService} onChange={e => setFormService(e.target.value as any)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white">
                  <option value="computer_laptop">Computer & Laptop Repair</option>
                  <option value="smartphone">Smartphone & Tablet Repair</option>
                  <option value="cctv">CCTV Installation & Service</option>
                  <option value="networking">Networking Setup & Troubleshooting</option>
                  <option value="satellite_dstv">Satellite & DSTV</option>
                  <option value="printer">Printer Repair</option>
                  <option value="other_electronic">Other Electronics</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Device Brand / Model</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dell XPS 15 9520"
                  value={formBrand}
                  onChange={e => setFormBrand(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">{t('issueDetails')}</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Describe failure..."
                  value={formIssue}
                  onChange={e => setFormIssue(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <button type="submit" className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-bold text-white text-xs mt-2">
                Submit Repair Ticket
              </button>
            </form>
          </div>
        </div>
      )}

      {showCctvModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 text-white">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
              <h3 className="text-base font-bold">{t('bookCctv')}</h3>
              <button onClick={() => setShowCctvModal(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleCreateCctv} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Property Type</label>
                  <select value={cctvProperty} onChange={e => setCctvProperty(e.target.value as any)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white">
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="industrial">Industrial</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Cameras ({cctvCams})</label>
                  <input type="number" min="2" max="32" value={cctvCams} onChange={e => setCctvCams(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white" />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Site Address</label>
                <input type="text" required placeholder="Plot, Street, City" value={cctvAddress} onChange={e => setCctvAddress(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white" />
              </div>

              <button type="submit" className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 font-bold text-white text-xs mt-2">
                Confirm Survey Booking
              </button>
            </form>
          </div>
        </div>
      )}

      {showPayModal && activeRequest?.quotation && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-emerald-500/50 rounded-3xl max-w-md w-full p-6 text-white">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <span className="font-bold text-sm">Paystack Checkout</span>
              <button onClick={() => setShowPayModal(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 mb-5 text-center">
              <span className="text-xs text-slate-400 block mb-1">Pay TechFix Hub</span>
              <div className="text-2xl font-bold text-emerald-400 font-mono">₦{activeRequest.quotation.total.toLocaleString()}</div>
            </div>

            <div className="space-y-3 mb-4">
              <button
                disabled={isProcessingPayment}
                onClick={() => handlePaystackExecute('paystack_card')}
                className="w-full p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center justify-between"
              >
                <span>Nigerian Debit Card (Mastercard/Visa/Verve)</span>
                <span className="text-emerald-400 font-mono">Pay</span>
              </button>
              <button
                disabled={isProcessingPayment}
                onClick={() => handlePaystackExecute('paystack_transfer')}
                className="w-full p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center justify-between"
              >
                <span>Bank Transfer (Virtual Account)</span>
                <span className="text-sky-400 font-mono">Transfer</span>
              </button>
            </div>

            {isProcessingPayment && <div className="text-center text-xs text-emerald-400 font-mono animate-pulse">Processing Paystack transaction...</div>}
          </div>
        </div>
      )}

      {showReceiptModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
            <button onClick={() => setShowReceiptModal(false)} className="absolute top-4 right-4 text-slate-400"><X className="w-5 h-5" /></button>
            <div className="text-center border-b border-slate-200 pb-4 mb-4">
              <SealCheck className="w-8 h-8 text-emerald-600 mx-auto mb-1" weight="fill" />
              <h3 className="text-lg font-bold">TechFix Hub Receipt</h3>
              <span className="text-xs text-emerald-700 font-mono font-semibold">Paystack Verified</span>
            </div>
            <div className="space-y-1.5 text-xs mb-6">
              <div className="flex justify-between py-1 border-b border-slate-100"><span className="text-slate-500">Ref:</span><span className="font-mono">{lastPaymentRef}</span></div>
              <div className="flex justify-between py-1 border-b border-slate-100"><span className="text-slate-500">Customer:</span><span>{currentUser.name}</span></div>
              <div className="flex justify-between py-1 border-b border-slate-100"><span className="text-slate-500">Amount:</span><span className="font-bold text-emerald-700 font-mono">₦{activeRequest?.quotation?.total.toLocaleString()}</span></div>
            </div>
            <button onClick={() => window.print()} className="w-full py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center justify-center gap-2">
              <DownloadSimple className="w-4 h-4" />
              <span>Print / Save Receipt</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
