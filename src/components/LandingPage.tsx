import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ServiceType } from '../types';
import { 
  Desktop, DeviceMobile, VideoCamera, WifiHigh, Broadcast, 
  Printer, Wrench, ShieldCheck, CheckCircle, ArrowRight, 
  Star, Sparkle
} from '@phosphor-icons/react';

interface LandingPageProps {
  onSelectService: (serviceId: ServiceType) => void;
  onOpenReportModal: (serviceId?: ServiceType) => void;
  onOpenCctvModal: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onOpenReportModal,
  onOpenCctvModal
}) => {
  const { lang, t, services } = useApp();

  const [estProperty, setEstProperty] = useState<'residential' | 'commercial' | 'industrial'>('residential');
  const [estCams, setEstCams] = useState<number>(4);
  const [estStorage, setEstStorage] = useState<number>(14);
  const [estSolar, setEstSolar] = useState<boolean>(true);

  const camCost = estCams * 32000;
  const storageCost = estStorage > 14 ? 45000 : 25000;
  const solarCost = estSolar ? 120000 : 0;
  const propertyMultiplier = estProperty === 'industrial' ? 1.3 : estProperty === 'commercial' ? 1.15 : 1.0;
  const totalEstimate = Math.round((camCost + storageCost + solarCost + 20000) * propertyMultiplier);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Desktop': return <Desktop className="w-7 h-7 text-emerald-400" weight="duotone" />;
      case 'DeviceMobile': return <DeviceMobile className="w-7 h-7 text-sky-400" weight="duotone" />;
      case 'VideoCamera': return <VideoCamera className="w-7 h-7 text-violet-400" weight="duotone" />;
      case 'WifiHigh': return <WifiHigh className="w-7 h-7 text-teal-400" weight="duotone" />;
      case 'Broadcast': return <Broadcast className="w-7 h-7 text-amber-400" weight="duotone" />;
      case 'Printer': return <Printer className="w-7 h-7 text-rose-400" weight="duotone" />;
      default: return <Wrench className="w-7 h-7 text-emerald-400" weight="duotone" />;
    }
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 md:pt-16 md:pb-24 border-b border-slate-800/80 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-6">
            <Sparkle className="w-4 h-4 text-emerald-400" weight="fill" />
            <span>{lang === 'ha' ? 'Ƙwararrun Injiniyoyin Najeriya' : 'Verified Technical Engineers in Kano, Abuja & Lagos'}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-6 max-w-4xl mx-auto">
            {lang === 'ha' ? (
              <>Gyaran Na’urori, <span className="text-emerald-400">Kyamarorin CCTV</span> & Yanar Gizo</>
            ) : (
              <>Precision Device Repairs, <span className="text-emerald-400">CCTV Surveillance</span> & Networks</>
            )}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            {t('slogan')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onOpenReportModal()}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-xl shadow-emerald-600/25 transition-all flex items-center justify-center gap-2"
            >
              <span>{t('reportProblem')}</span>
              <ArrowRight className="w-4 h-4" weight="bold" />
            </button>

            <button
              onClick={onOpenCctvModal}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-800/90 hover:bg-slate-800 text-sky-300 border border-slate-700 font-semibold text-sm transition-all flex items-center justify-center gap-2"
            >
              <VideoCamera className="w-4 h-4" weight="bold" />
              <span>{t('bookCctv')}</span>
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 pt-8 border-t border-slate-800/60 max-w-4xl mx-auto text-left">
            <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
              <div className="text-2xl font-bold text-white font-mono">1,840+</div>
              <div className="text-xs text-slate-400 mt-0.5">{t('completedRepairs')}</div>
            </div>
            <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
              <div className="text-2xl font-bold text-emerald-400 font-mono">99.4%</div>
              <div className="text-xs text-slate-400 mt-0.5">{t('satisfactionRate')}</div>
            </div>
            <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
              <div className="text-2xl font-bold text-sky-400 font-mono">180 {lang === 'ha' ? 'Kwanaki' : 'Days'}</div>
              <div className="text-xs text-slate-400 mt-0.5">{t('serviceWarranty')}</div>
            </div>
            <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
              <div className="text-2xl font-bold text-amber-400 font-mono">5 {lang === 'ha' ? 'Garuruwa' : 'States'}</div>
              <div className="text-xs text-slate-400 mt-0.5">{t('citiesCovered')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{t('serviceCategories')}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((srv) => (
            <div key={srv.id} className="bg-slate-900/80 rounded-2xl border border-slate-800 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center">
                    {getServiceIcon(srv.icon)}
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-400">{lang === 'ha' ? 'Farawa' : 'From'}</span>
                    <div className="text-lg font-bold text-emerald-400 font-mono">₦{srv.basePrice.toLocaleString()}</div>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-white mb-2">{lang === 'ha' ? srv.titleHa : srv.titleEn}</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">{lang === 'ha' ? srv.descriptionHa : srv.descriptionEn}</p>

                <div className="flex flex-wrap gap-2 text-[11px] text-slate-300 font-mono mb-6">
                  <span className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700">₦{srv.laborRatePerHour.toLocaleString()}/hr</span>
                  <span className="px-2.5 py-1 rounded bg-emerald-950 border border-emerald-800 text-emerald-300">{srv.warrantyDays}d Warranty</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-4 border-t border-slate-800">
                <button onClick={() => onOpenReportModal(srv.id)} className="flex-1 py-2 px-3 rounded-xl bg-slate-800 hover:bg-emerald-600 text-slate-200 hover:text-white text-xs font-semibold transition-colors text-center">
                  {t('reportProblem')}
                </button>
                {srv.id === 'cctv' && (
                  <button onClick={onOpenCctvModal} className="py-2 px-3 rounded-xl bg-sky-950 hover:bg-sky-900 text-sky-300 text-xs font-semibold border border-sky-800">
                    {t('bookCctv')}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive CCTV Configurator */}
      <section className="py-16 bg-slate-900/60 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">{t('cctvEstimatorTitle')}</h2>
              <p className="text-sm text-slate-300 mb-6">{t('cctvEstimatorSub')}</p>
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" weight="fill" />
                  <span>5MP ColorVu night-color cameras & weather-sealed IP67</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" weight="fill" />
                  <span>Free mobile app streaming via secure P2P cloud</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" weight="fill" />
                  <span>Solar UPS inverter backup prevents outage video loss</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8">
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-400 mb-2">{lang === 'ha' ? 'Nau’in Gini' : 'Property Environment'}</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { key: 'residential', en: 'Residential', ha: 'Gidan Zama' },
                      { key: 'commercial', en: 'Commercial', ha: 'Kanti / Plaza' },
                      { key: 'industrial', en: 'Industrial', ha: 'Masana’anta' },
                    ].map((p) => (
                      <button
                        key={p.key}
                        type="button"
                        onClick={() => setEstProperty(p.key as any)}
                        className={`p-2.5 rounded-xl text-xs font-medium border text-center transition-all ${
                          estProperty === p.key ? 'bg-emerald-950 border-emerald-500 text-emerald-300' : 'bg-slate-800 border-slate-700 text-slate-400'
                        }`}
                      >
                        {lang === 'ha' ? p.ha : p.en}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-semibold uppercase text-slate-400">
                      {t('cameras')}: <span className="text-white font-mono font-bold">{estCams} IP Channels</span>
                    </label>
                    <span className="text-xs text-emerald-400 font-mono">₦{(estCams * 32000).toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="24"
                    step="2"
                    value={estCams}
                    onChange={(e) => setEstCams(Number(e.target.value))}
                    className="w-full accent-emerald-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700">
                    <label className="block text-xs font-semibold text-slate-300 mb-2">{t('storage')}</label>
                    <select
                      value={estStorage}
                      onChange={(e) => setEstStorage(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
                    >
                      <option value="14">14 Days (1TB HDD)</option>
                      <option value="30">30 Days (2TB HDD)</option>
                      <option value="60">60 Days (4TB HDD)</option>
                    </select>
                  </div>

                  <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700 flex flex-col justify-center">
                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="text-xs font-semibold text-slate-300">{t('solarBackup')}</span>
                      <input
                        type="checkbox"
                        checked={estSolar}
                        onChange={(e) => setEstSolar(e.target.checked)}
                        className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
                      />
                    </label>
                    <span className="text-[11px] text-slate-400 mt-1">12V/200Ah Inverter setup</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-950 -mx-6 -mb-6 p-6 rounded-b-3xl">
                  <div>
                    <span className="text-xs text-slate-400 block">{t('instantEstimate')}</span>
                    <div className="text-3xl font-extrabold text-emerald-400 font-mono">
                      ₦{totalEstimate.toLocaleString()}
                    </div>
                  </div>

                  <button
                    onClick={onOpenCctvModal}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-all flex items-center justify-center gap-2"
                  >
                    <span>{t('bookThisSetup')}</span>
                    <ArrowRight className="w-4 h-4" weight="bold" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">
          {lang === 'ha' ? 'Mene ne Masu Ciniki Ke Cewa?' : 'Customer Reviews'}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: 'Balarabe Umar',
              loc: 'Lekki Phase 1, Lagos',
              commentEn: 'Fatima replaced my iPhone 14 Pro Max display in 3 hours. TrueTone is perfect!',
              commentHa: 'Fatima ta canja allon wayata ta iPhone cikin sauri. TrueTone yana aiki sumul!',
              service: 'Smartphone'
            },
            {
              name: 'Mallam Aliyu Mahmud',
              loc: 'Gidan Murtala, Kano',
              commentEn: 'Engr. Ibrahim diagnosed the Dell XPS DDR5 RAM issue immediately. Transparent quotation and seamless Paystack checkout.',
              commentHa: 'Injiniya Ibrahim ya gano matsalar RAM dina nan take. Na biya ta Paystack.',
              service: 'Laptop'
            },
            {
              name: 'Dr. Kabir Danbaba',
              loc: 'Gwarimpa, Abuja FCT',
              commentEn: 'Musa did a phenomenal CCTV 8-camera installation with remote viewing on all phones.',
              commentHa: 'Musa ya kafa kyamarorin CCTV tare da saita kallo a wayoyinmu.',
              service: 'CCTV'
            }
          ].map((rev, i) => (
            <div key={i} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-slate-300 italic mb-4 leading-relaxed">
                  "{lang === 'ha' ? rev.commentHa : rev.commentEn}"
                </p>
              </div>
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <div className="font-semibold text-white">{rev.name}</div>
                  <div className="text-[10px] text-slate-400">{rev.loc}</div>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 text-[10px] font-mono border border-emerald-800">
                  {rev.service}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 py-8 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span className="font-semibold text-slate-200">TechFix Hub Nigeria</span>
          </div>
          <div className="text-slate-500 text-[11px]">
            © {new Date().getFullYear()} TechFix Hub Platform. Licensed Technical Infrastructure.
          </div>
        </div>
      </footer>

    </div>
  );
};
