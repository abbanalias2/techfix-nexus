import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ServiceType, Technician, ServiceItem } from '../types';
import { 
  ChartBar, CurrencyNgn, Users, Wrench, ShieldCheck, 
  DownloadSimple, FileText, CheckCircle, Warning, Gear, 
  MagnifyingGlass, Plus, SealCheck, CreditCard
} from '@phosphor-icons/react';
import { toast } from 'sonner';

export const AdminDashboard: React.FC = () => {
  const { 
    lang, t, services, technicians, requests, cctvBookings, 
    transactions, auditLogs, updateServicePrice, assignTechnician, 
    exportAuditCsv 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'metrics' | 'dispatch' | 'services' | 'audit'>('metrics');
  const [searchAudit, setSearchAudit] = useState('');
  const [editingServiceId, setEditingServiceId] = useState<ServiceType | null>(null);
  const [serviceEdits, setServiceEdits] = useState<{ basePrice: number; laborRate: number; warranty: number }>({
    basePrice: 0,
    laborRate: 0,
    warranty: 90
  });

  const totalRevenue = transactions.reduce((acc, tx) => acc + (tx.status === 'success' ? tx.amount : 0), 0);
  const totalCompleted = requests.filter(r => r.status === 'completed').length;
  const activeCount = requests.filter(r => r.status !== 'completed').length;

  const handleStartEditService = (srv: ServiceItem) => {
    setEditingServiceId(srv.id);
    setServiceEdits({
      basePrice: srv.basePrice,
      laborRate: srv.laborRatePerHour,
      warranty: srv.warrantyDays
    });
  };

  const handleSaveServicePrice = (srvId: ServiceType) => {
    updateServicePrice(srvId, {
      basePrice: serviceEdits.basePrice,
      laborRatePerHour: serviceEdits.laborRate,
      warrantyDays: serviceEdits.warranty
    });
    setEditingServiceId(null);
  };

  const filteredLogs = auditLogs.filter(l => 
    l.action.toLowerCase().includes(searchAudit.toLowerCase()) ||
    l.user.toLowerCase().includes(searchAudit.toLowerCase()) ||
    l.details.toLowerCase().includes(searchAudit.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-3xl p-6 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold uppercase mb-1">
            <Gear className="w-4 h-4" />
            <span>{lang === 'ha' ? 'Dakin Gudanarwa na Shugaba' : 'Executive Command Center'}</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Operations & Service Matrix</h1>
          <p className="text-xs text-slate-400 mt-1">Platform management, technician dispatching, pricing and audit logs.</p>
        </div>

        <button
          onClick={exportAuditCsv}
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-emerald-600/20"
        >
          <DownloadSimple className="w-4 h-4" />
          <span>{t('exportCsv')}</span>
        </button>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <span className="text-xs text-slate-400 font-medium">Total Revenue (Paystack)</span>
          <div className="text-2xl font-bold text-emerald-400 font-mono mt-1">₦{totalRevenue.toLocaleString()}</div>
          <div className="text-[10px] text-slate-500 mt-1 flex items-center gap-1">
            <SealCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>100% Verified settlements</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <span className="text-xs text-slate-400 font-medium">Active Repair Pipeline</span>
          <div className="text-2xl font-bold text-sky-400 font-mono mt-1">{activeCount} Tickets</div>
          <div className="text-[10px] text-slate-500 mt-1">{totalCompleted} repairs delivered</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <span className="text-xs text-slate-400 font-medium">CCTV Site Surveys</span>
          <div className="text-2xl font-bold text-violet-400 font-mono mt-1">{cctvBookings.length} Bookings</div>
          <div className="text-[10px] text-slate-500 mt-1">Kano, Abuja, Lagos, Kaduna</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <span className="text-xs text-slate-400 font-medium">Field Technicians</span>
          <div className="text-2xl font-bold text-amber-400 font-mono mt-1">{technicians.length} Accredited</div>
          <div className="text-[10px] text-emerald-400 mt-1">All active on grid</div>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 mb-6 pb-2 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('metrics')}
          className={`px-4 py-2 rounded-xl transition-all ${activeTab === 'metrics' ? 'bg-slate-800 text-white border border-slate-700' : 'text-slate-400'}`}
        >
          {t('adminMetrics')}
        </button>
        <button
          onClick={() => setActiveTab('dispatch')}
          className={`px-4 py-2 rounded-xl transition-all ${activeTab === 'dispatch' ? 'bg-slate-800 text-white border border-slate-700' : 'text-slate-400'}`}
        >
          {t('technicianDispatch')}
        </button>
        <button
          onClick={() => setActiveTab('services')}
          className={`px-4 py-2 rounded-xl transition-all ${activeTab === 'services' ? 'bg-slate-800 text-white border border-slate-700' : 'text-slate-400'}`}
        >
          {t('servicePricing')}
        </button>
        <button
          onClick={() => setActiveTab('audit')}
          className={`px-4 py-2 rounded-xl transition-all ${activeTab === 'audit' ? 'bg-slate-800 text-white border border-slate-700' : 'text-slate-400'}`}
        >
          {t('auditTrail')} ({auditLogs.length})
        </button>
      </div>

      {/* Tab 1: Metrics & Paystack Transactions */}
      {activeTab === 'metrics' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-emerald-400" />
              <span>Verified Paystack Transactions Log</span>
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-mono uppercase text-[10px]">
                    <th className="pb-3">Reference</th>
                    <th className="pb-3">Ticket / Customer</th>
                    <th className="pb-3">Service</th>
                    <th className="pb-3">Channel</th>
                    <th className="pb-3">Amount</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {transactions.map(tx => (
                    <tr key={tx.id} className="hover:bg-slate-800/40 font-mono">
                      <td className="py-3 text-sky-400 font-bold">{tx.reference}</td>
                      <td className="py-3 text-white font-sans">{tx.customerName} <span className="text-slate-500 text-xs">({tx.requestId})</span></td>
                      <td className="py-3 text-slate-300 font-sans">{tx.serviceTitle}</td>
                      <td className="py-3 text-slate-400 capitalize">{tx.channel.replace('paystack_', '')}</td>
                      <td className="py-3 text-emerald-400 font-bold">₦{tx.amount.toLocaleString()}</td>
                      <td className="py-3">
                        <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-bold">
                          SUCCESS
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Technician Dispatching */}
      {activeTab === 'dispatch' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {technicians.map(tech => (
            <div key={tech.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-950 border border-sky-600 flex items-center justify-center text-sky-400 font-bold text-sm">
                    {tech.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">{tech.name}</h3>
                    <span className="text-[11px] text-slate-400">{tech.location}</span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 text-xs font-mono font-bold">
                  {tech.rating} ★ ({tech.jobsCompleted} jobs)
                </span>
              </div>

              <div className="mb-4">
                <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1.5">Specialties</span>
                <div className="flex flex-wrap gap-1.5">
                  {tech.specialties.map(sp => (
                    <span key={sp} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] capitalize font-mono">
                      {sp.replace('_', ' ')}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">Current Load: <strong className="text-white">{tech.currentActiveJobs} active</strong></span>
                <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-400 text-[11px] font-semibold">
                  Available for Dispatch
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Service Catalogue Pricing Editor */}
      {activeTab === 'services' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
          <h2 className="text-lg font-bold text-white mb-4">Service Price & Rate Matrix (₦ NGN)</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map(srv => (
              <div key={srv.id} className="bg-slate-950 p-5 rounded-2xl border border-slate-800">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-sm font-bold text-white">{srv.titleEn}</h3>
                    <span className="text-[11px] text-slate-400">{srv.titleHa}</span>
                  </div>
                  {editingServiceId === srv.id ? (
                    <button
                      onClick={() => handleSaveServicePrice(srv.id)}
                      className="px-3 py-1 rounded-lg bg-emerald-600 text-white font-bold text-xs"
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() => handleStartEditService(srv)}
                      className="px-3 py-1 rounded-lg bg-slate-800 text-sky-400 hover:text-white font-semibold text-xs border border-slate-700"
                    >
                      Edit Rates
                    </button>
                  )}
                </div>

                {editingServiceId === srv.id ? (
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <label className="text-[10px] text-slate-400 block mb-1">Base (₦)</label>
                      <input
                        type="number"
                        value={serviceEdits.basePrice}
                        onChange={e => setServiceEdits({ ...serviceEdits, basePrice: Number(e.target.value) })}
                        className="w-full bg-slate-900 border border-slate-700 rounded p-1 text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 block mb-1">Labor/hr (₦)</label>
                      <input
                        type="number"
                        value={serviceEdits.laborRate}
                        onChange={e => setServiceEdits({ ...serviceEdits, laborRate: Number(e.target.value) })}
                        className="w-full bg-slate-900 border border-slate-700 rounded p-1 text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 block mb-1">Warranty (d)</label>
                      <input
                        type="number"
                        value={serviceEdits.warranty}
                        onChange={e => setServiceEdits({ ...serviceEdits, warranty: Number(e.target.value) })}
                        className="w-full bg-slate-900 border border-slate-700 rounded p-1 text-white font-mono"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-2 text-xs font-mono bg-slate-900 p-2.5 rounded-xl border border-slate-800/80">
                    <div>
                      <span className="text-[10px] text-slate-500 block">Base Price</span>
                      <span className="text-emerald-400 font-bold">₦{srv.basePrice.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block">Labor Rate</span>
                      <span className="text-white">₦{srv.laborRatePerHour.toLocaleString()}/hr</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block">Warranty</span>
                      <span className="text-sky-400 font-bold">{srv.warrantyDays} Days</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Audit Trail */}
      {activeTab === 'audit' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>Platform Activity & Audit Trail</span>
            </h2>

            <div className="relative w-full sm:w-64">
              <MagnifyingGlass className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search audit actions..."
                value={searchAudit}
                onChange={e => setSearchAudit(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-mono uppercase text-[10px]">
                  <th className="pb-3">Timestamp</th>
                  <th className="pb-3">User & Role</th>
                  <th className="pb-3">Action</th>
                  <th className="pb-3">Details</th>
                  <th className="pb-3">Client IP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {filteredLogs.map(log => (
                  <tr key={log.id} className="hover:bg-slate-800/40">
                    <td className="py-2.5 text-slate-400 text-[11px] whitespace-nowrap">{log.timestamp}</td>
                    <td className="py-2.5 text-white font-sans whitespace-nowrap">{log.user} <span className="text-[10px] text-emerald-400">({log.role})</span></td>
                    <td className="py-2.5 text-sky-400 font-bold">{log.action}</td>
                    <td className="py-2.5 text-slate-300 font-sans max-w-md">{log.details}</td>
                    <td className="py-2.5 text-slate-500 text-[10px]">{log.ip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
