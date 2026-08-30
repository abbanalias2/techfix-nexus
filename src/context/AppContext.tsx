import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Role, Language, ServiceItem, Technician, ServiceRequest, 
  CctvBooking, Transaction, AuditLog, ChatMessage, NotificationItem,
  UserProfile, Priority, ServiceType, Quotation
} from '../types';
import { 
  SERVICES_CATALOG, TECHNICIANS_SEED, INITIAL_REQUESTS, 
  INITIAL_CCTV_BOOKINGS, INITIAL_TRANSACTIONS, INITIAL_AUDIT_LOGS, 
  INITIAL_CHAT, DICTIONARY 
} from '../data/mockData';
import { toast } from 'sonner';

interface AppContextType {
  role: Role;
  setRole: (role: Role) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  currentUser: UserProfile;
  setCurrentUser: (user: UserProfile) => void;
  services: ServiceItem[];
  technicians: Technician[];
  requests: ServiceRequest[];
  cctvBookings: CctvBooking[];
  transactions: Transaction[];
  auditLogs: AuditLog[];
  chatMessages: ChatMessage[];
  notifications: NotificationItem[];
  
  createServiceRequest: (params: {
    serviceType: ServiceType;
    deviceBrand: string;
    deviceModel: string;
    issueDescription: string;
    priority: Priority;
    images?: string[];
  }) => string;
  
  createCctvBooking: (params: {
    propertyType: 'residential' | 'commercial' | 'industrial' | 'estate';
    cameraCount: number;
    storageDays: number;
    requiresRemoteAccess: boolean;
    requiresSolarBackup: boolean;
    appointmentDate: string;
    timeSlot: '09:00 AM - 12:00 PM' | '01:00 PM - 04:00 PM' | '04:00 PM - 07:00 PM';
    address: string;
    notes: string;
  }) => string;

  approveQuotation: (requestId: string) => void;
  rejectQuotation: (requestId: string, reason: string) => void;
  processPaystackPayment: (requestId: string, channel?: 'paystack_card' | 'paystack_transfer' | 'paystack_ussd') => Promise<string>;
  submitReview: (requestId: string, rating: number, comment: string) => void;
  updateRequestStatus: (requestId: string, newStatus: ServiceRequest['status'], diagnosis?: string, parts?: string[]) => void;
  assignTechnician: (requestId: string, techId: string) => void;
  createQuotationForRequest: (requestId: string, quotation: Omit<Quotation, 'id' | 'requestId' | 'createdAt' | 'status'>) => void;
  updateServicePrice: (serviceId: ServiceType, updates: Partial<ServiceItem>) => void;
  sendChatMessage: (requestId: string, message: string) => void;
  markNotificationRead: (id: string) => void;
  exportAuditCsv: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const CURRENT_USERS: Record<Role, UserProfile> = {
  customer: {
    id: 'cust-101',
    name: 'Mallam Aliyu Mahmud',
    email: 'aliyu.m@gmail.com',
    phone: '+234 803 123 4567',
    role: 'customer',
    location: 'Zoo Road, Kano',
    state: 'Kano',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'
  },
  technician: {
    id: 'tech-001',
    name: 'Engr. Ibrahim Sanusi',
    email: 'ibrahim.s@techfixhub.ng',
    phone: '+234 803 492 8821',
    role: 'technician',
    location: 'Nassarawa GRA, Kano',
    state: 'Kano',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  },
  admin: {
    id: 'admin-001',
    name: 'Bilikisu Yusuf (Ops Lead)',
    email: 'ops@techfixhub.ng',
    phone: '+234 800 832 4349',
    role: 'admin',
    location: 'CBD, Abuja FCT',
    state: 'Abuja FCT',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80'
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<Role>(() => (localStorage.getItem('techfix_role') as Role) || 'customer');
  const [lang, setLangState] = useState<Language>(() => (localStorage.getItem('techfix_lang') as Language) || 'en');
  const [currentUser, setCurrentUser] = useState<UserProfile>(CURRENT_USERS[role]);
  
  const [services, setServices] = useState<ServiceItem[]>(() => {
    const cached = localStorage.getItem('techfix_services');
    return cached ? JSON.parse(cached) : SERVICES_CATALOG;
  });

  const [technicians] = useState<Technician[]>(() => {
    const cached = localStorage.getItem('techfix_techs');
    return cached ? JSON.parse(cached) : TECHNICIANS_SEED;
  });

  const [requests, setRequests] = useState<ServiceRequest[]>(() => {
    const cached = localStorage.getItem('techfix_requests');
    return cached ? JSON.parse(cached) : INITIAL_REQUESTS;
  });

  const [cctvBookings, setCctvBookings] = useState<CctvBooking[]>(() => {
    const cached = localStorage.getItem('techfix_cctv');
    return cached ? JSON.parse(cached) : INITIAL_CCTV_BOOKINGS;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const cached = localStorage.getItem('techfix_txns');
    return cached ? JSON.parse(cached) : INITIAL_TRANSACTIONS;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const cached = localStorage.getItem('techfix_logs');
    return cached ? JSON.parse(cached) : INITIAL_AUDIT_LOGS;
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const cached = localStorage.getItem('techfix_chat');
    return cached ? JSON.parse(cached) : INITIAL_CHAT;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif-1',
      title: 'Quotation Ready',
      message: 'New parts quotation waiting on ticket TFH-2026-9022',
      timestamp: '10 mins ago',
      read: false,
      type: 'info',
      linkToRequestId: 'TFH-2026-9022'
    },
    {
      id: 'notif-2',
      title: 'Payment Confirmed',
      message: 'Paystack verified ₦92,400 for Dell XPS repair TFH-2026-8491',
      timestamp: '2 hours ago',
      read: true,
      type: 'success',
      linkToRequestId: 'TFH-2026-8491'
    }
  ]);

  const setRole = (newRole: Role) => {
    setRoleState(newRole);
    setCurrentUser(CURRENT_USERS[newRole]);
    localStorage.setItem('techfix_role', newRole);
    toast.success(`Role switched to ${newRole.toUpperCase()}`);
  };

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('techfix_lang', newLang);
  };

  const t = (key: string): string => {
    const currentDict = DICTIONARY[lang] || DICTIONARY.en;
    return currentDict[key] || DICTIONARY.en[key] || key;
  };

  useEffect(() => { localStorage.setItem('techfix_requests', JSON.stringify(requests)); }, [requests]);
  useEffect(() => { localStorage.setItem('techfix_cctv', JSON.stringify(cctvBookings)); }, [cctvBookings]);
  useEffect(() => { localStorage.setItem('techfix_services', JSON.stringify(services)); }, [services]);
  useEffect(() => { localStorage.setItem('techfix_txns', JSON.stringify(transactions)); }, [transactions]);
  useEffect(() => { localStorage.setItem('techfix_logs', JSON.stringify(auditLogs)); }, [auditLogs]);
  useEffect(() => { localStorage.setItem('techfix_chat', JSON.stringify(chatMessages)); }, [chatMessages]);

  const addLog = (action: string, details: string) => {
    const newLog: AuditLog = {
      id: `LOG-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
      user: currentUser.name,
      role,
      action,
      details,
      ip: '102.89.21.90'
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const createServiceRequest = (params: {
    serviceType: ServiceType;
    deviceBrand: string;
    deviceModel: string;
    issueDescription: string;
    priority: Priority;
    images?: string[];
  }) => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newId = `TFH-2026-${randomNum}`;
    const matchingTech = technicians.find(tc => tc.specialties.includes(params.serviceType) && tc.isAvailable) || technicians[0];

    const newRequest: ServiceRequest = {
      id: newId,
      customerId: currentUser.id,
      customerName: currentUser.name,
      customerPhone: currentUser.phone,
      customerLocation: currentUser.location,
      serviceType: params.serviceType,
      deviceBrand: params.deviceBrand,
      deviceModel: params.deviceModel,
      issueDescription: params.issueDescription,
      priority: params.priority,
      status: 'assigned',
      images: params.images && params.images.length > 0 ? params.images : [
        'https://storage.googleapis.com/dala-prod-public-storage/generated-images/bbb9cd26-ff31-49d2-aa54-689bc3a2ba2b/laptop-phone-repair-1cf73f08-1788002142683.webp'
      ],
      assignedTechnicianId: matchingTech?.id,
      assignedTechnicianName: matchingTech?.name,
      paymentStatus: 'unpaid',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      estimatedCompletion: new Date(Date.now() + 48 * 3600 * 1000).toISOString()
    };

    setRequests(prev => [newRequest, ...prev]);
    addLog('SERVICE_REQUEST_CREATED', `Customer ${currentUser.name} submitted ticket ${newId} (${params.deviceBrand})`);
    
    setNotifications(prev => [{
      id: `notif-${Date.now()}`,
      title: 'Ticket Submitted',
      message: `Your request ${newId} is assigned to ${matchingTech?.name}`,
      timestamp: 'Just now',
      read: false,
      type: 'success',
      linkToRequestId: newId
    }, ...prev]);

    toast.success(lang === 'ha' ? `An ƙirƙiri buƙatar gyara ${newId}!` : `Repair request ${newId} submitted!`);
    return newId;
  };

  const createCctvBooking = (params: {
    propertyType: 'residential' | 'commercial' | 'industrial' | 'estate';
    cameraCount: number;
    storageDays: number;
    requiresRemoteAccess: boolean;
    requiresSolarBackup: boolean;
    appointmentDate: string;
    timeSlot: '09:00 AM - 12:00 PM' | '01:00 PM - 04:00 PM' | '04:00 PM - 07:00 PM';
    address: string;
    notes: string;
  }) => {
    const conflict = cctvBookings.some(b => b.appointmentDate === params.appointmentDate && b.timeSlot === params.timeSlot && b.status !== 'cancelled');
    if (conflict) {
      toast.error('Selected slot is already booked! Please choose another slot.');
      throw new Error('Slot conflict');
    }

    const bookingId = `CCTV-BK-${Math.floor(500 + Math.random() * 400)}`;
    const baseCost = params.cameraCount * 32000 + (params.storageDays > 14 ? 45000 : 25000) + (params.requiresSolarBackup ? 120000 : 0) + (params.requiresRemoteAccess ? 20000 : 0);
    const cctvTech = technicians.find(tc => tc.specialties.includes('cctv')) || technicians[1];

    const newBooking: CctvBooking = {
      id: bookingId,
      customerId: currentUser.id,
      customerName: currentUser.name,
      customerPhone: currentUser.phone,
      propertyType: params.propertyType,
      cameraCount: params.cameraCount,
      storageDays: params.storageDays,
      requiresRemoteAccess: params.requiresRemoteAccess,
      requiresSolarBackup: params.requiresSolarBackup,
      appointmentDate: params.appointmentDate,
      timeSlot: params.timeSlot,
      address: params.address,
      notes: params.notes,
      status: 'confirmed',
      assignedTechnicianId: cctvTech.id,
      assignedTechnicianName: cctvTech.name,
      estimatedCost: baseCost,
      createdAt: new Date().toISOString()
    };

    setCctvBookings(prev => [newBooking, ...prev]);
    addLog('CCTV_SURVEY_BOOKED', `Booked CCTV survey ${bookingId} for ${params.appointmentDate}`);
    toast.success(lang === 'ha' ? `An tabbatar da ziyarar CCTV ${bookingId}!` : `CCTV Survey ${bookingId} booked!`);
    return bookingId;
  };

  const approveQuotation = (requestId: string) => {
    setRequests(prev => prev.map(req => {
      if (req.id === requestId && req.quotation) {
        return {
          ...req,
          status: 'quote_approved',
          quotation: { ...req.quotation, status: 'approved' },
          updatedAt: new Date().toISOString()
        };
      }
      return req;
    }));
    addLog('QUOTATION_APPROVED', `Customer approved quotation for ${requestId}`);
    toast.success(lang === 'ha' ? 'An amince da ƙididdigar kuɗi. Da fatan za a biya.' : 'Quotation approved. Proceed to Paystack payment.');
  };

  const rejectQuotation = (requestId: string, reason: string) => {
    setRequests(prev => prev.map(req => {
      if (req.id === requestId && req.quotation) {
        return {
          ...req,
          status: 'diagnosing',
          quotation: { ...req.quotation, status: 'rejected', rejectionReason: reason },
          updatedAt: new Date().toISOString()
        };
      }
      return req;
    }));
    addLog('QUOTATION_REJECTED', `Quotation rejected for ${requestId}: ${reason}`);
    toast.info('Quotation rejected. Technician will revise diagnosis.');
  };

  const processPaystackPayment = async (requestId: string, channel: 'paystack_card' | 'paystack_transfer' | 'paystack_ussd' = 'paystack_card'): Promise<string> => {
    const targetReq = requests.find(r => r.id === requestId);
    if (!targetReq || !targetReq.quotation) {
      toast.error('Quotation not found');
      throw new Error('Missing quotation');
    }

    const ref = `PSTK_TFH_${requestId.replace('TFH-2026-', '')}_${Math.floor(10000 + Math.random() * 90000)}`;
    const amount = targetReq.quotation.total;

    await new Promise(res => setTimeout(res, 1200));

    const newTxn: Transaction = {
      id: `TXN-${Math.floor(9000 + Math.random() * 999)}`,
      reference: ref,
      requestId,
      customerName: targetReq.customerName,
      serviceTitle: `${targetReq.deviceBrand} (${targetReq.serviceType})`,
      amount,
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      channel,
      status: 'success'
    };

    setTransactions(prev => [newTxn, ...prev]);

    setRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        return {
          ...req,
          paymentStatus: 'paid',
          paymentReference: ref,
          paymentAmount: amount,
          status: 'repairing',
          updatedAt: new Date().toISOString()
        };
      }
      return req;
    }));

    addLog('PAYSTACK_PAYMENT_SUCCESS', `Processed ₦${amount.toLocaleString()} for ${requestId} Ref: ${ref}`);
    toast.success(lang === 'ha' ? `An tabbatar da biya ta Paystack! Rasiti: ${ref}` : `Paystack payment verified! Reference: ${ref}`);
    return ref;
  };

  const submitReview = (requestId: string, rating: number, comment: string) => {
    setRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        return { ...req, rating, reviewComment: comment, updatedAt: new Date().toISOString() };
      }
      return req;
    }));
    addLog('REVIEW_SUBMITTED', `Customer rated ${rating} stars for ${requestId}`);
    toast.success('Thank you for your review!');
  };

  const updateRequestStatus = (requestId: string, newStatus: ServiceRequest['status'], diagnosis?: string, parts?: string[]) => {
    setRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        const warrantyDate = newStatus === 'completed' 
          ? new Date(Date.now() + 90 * 24 * 3600 * 1000).toISOString().split('T')[0] 
          : req.warrantyValidUntil;
        return {
          ...req,
          status: newStatus,
          diagnosisNotes: diagnosis !== undefined ? diagnosis : req.diagnosisNotes,
          partsUsed: parts !== undefined ? parts : req.partsUsed,
          warrantyValidUntil: warrantyDate,
          updatedAt: new Date().toISOString()
        };
      }
      return req;
    }));
    addLog('REQUEST_STATUS_UPDATED', `Technician updated ticket ${requestId} to ${newStatus}`);
    toast.success(`Ticket status updated: ${newStatus.replace('_', ' ').toUpperCase()}`);
  };

  const assignTechnician = (requestId: string, techId: string) => {
    const tech = technicians.find(t => t.id === techId);
    if (!tech) return;

    setRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        return {
          ...req,
          assignedTechnicianId: tech.id,
          assignedTechnicianName: tech.name,
          status: 'assigned',
          updatedAt: new Date().toISOString()
        };
      }
      return req;
    }));
    addLog('TECHNICIAN_ASSIGNED', `Assigned ${tech.name} to ticket ${requestId}`);
    toast.success(`Technician ${tech.name} assigned!`);
  };

  const createQuotationForRequest = (requestId: string, quoteData: Omit<Quotation, 'id' | 'requestId' | 'createdAt' | 'status'>) => {
    const quoteId = `QUO-${requestId.replace('TFH-2026-', '')}-01`;
    const newQuotation: Quotation = {
      ...quoteData,
      id: quoteId,
      requestId,
      createdAt: new Date().toISOString(),
      status: 'pending'
    };

    setRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        return {
          ...req,
          quotation: newQuotation,
          status: 'quote_pending',
          updatedAt: new Date().toISOString()
        };
      }
      return req;
    }));

    addLog('QUOTATION_ISSUED', `Created quote ${quoteId} (₦${quoteData.total.toLocaleString()}) for ${requestId}`);
    toast.success(`Quotation ${quoteId} sent to customer!`);
  };

  const updateServicePrice = (serviceId: ServiceType, updates: Partial<ServiceItem>) => {
    setServices(prev => prev.map(s => s.id === serviceId ? { ...s, ...updates } : s));
    addLog('SERVICE_PRICING_UPDATED', `Admin updated pricing for ${serviceId}`);
    toast.success('Service rate updated');
  };

  const sendChatMessage = (requestId: string, message: string) => {
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      requestId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: role,
      message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages(prev => [...prev, newMsg]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const exportAuditCsv = () => {
    const nl = String.fromCharCode(10);
    const headers = ['ID', 'Timestamp', 'User', 'Role', 'Action', 'Details', 'IP'].join(',') + nl;
    const rows = auditLogs.map(l => [l.id, l.timestamp, l.user, l.role, l.action, l.details.replace(/"/g, '""'), l.ip].map(c => `"${c}"`).join(',')).join(nl);
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TechFixHub_Audit_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    toast.success('CSV Audit Report exported!');
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        lang,
        setLang,
        t,
        currentUser,
        setCurrentUser,
        services,
        technicians,
        requests,
        cctvBookings,
        transactions,
        auditLogs,
        chatMessages,
        notifications,
        createServiceRequest,
        createCctvBooking,
        approveQuotation,
        rejectQuotation,
        processPaystackPayment,
        submitReview,
        updateRequestStatus,
        assignTechnician,
        createQuotationForRequest,
        updateServicePrice,
        sendChatMessage,
        markNotificationRead,
        exportAuditCsv
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};