export type Role = 'customer' | 'technician' | 'admin';
export type Language = 'en' | 'ha';

export type ServiceType = 
  | 'computer_laptop'
  | 'smartphone'
  | 'cctv'
  | 'satellite_dstv'
  | 'networking'
  | 'printer'
  | 'other_electronic';

export type Priority = 'standard' | 'high' | 'urgent';

export type RequestStatus = 
  | 'submitted'
  | 'assigned'
  | 'diagnosing'
  | 'quote_pending'
  | 'quote_approved'
  | 'repairing'
  | 'testing'
  | 'completed'
  | 'cancelled';

export type PaymentStatus = 'unpaid' | 'pending' | 'paid' | 'refunded';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  avatar?: string;
  location: string;
  state: 'Kano' | 'Abuja FCT' | 'Lagos' | 'Kaduna' | 'Port Harcourt';
}

export interface ServiceItem {
  id: ServiceType;
  titleEn: string;
  titleHa: string;
  descriptionEn: string;
  descriptionHa: string;
  basePrice: number;
  laborRatePerHour: number;
  emergencyFee: number;
  warrantyDays: number;
  image: string;
  icon: string;
}

export interface QuotationItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface Quotation {
  id: string;
  requestId: string;
  createdAt: string;
  items: QuotationItem[];
  subtotal: number;
  laborFee: number;
  diagnosticFee: number;
  discount: number;
  tax: number;
  total: number;
  status: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
  technicianNotes?: string;
}

export interface ServiceRequest {
  id: string; // e.g. TFH-2026-8491
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerLocation: string;
  serviceType: ServiceType;
  deviceBrand: string;
  deviceModel: string;
  issueDescription: string;
  priority: Priority;
  status: RequestStatus;
  images: string[];
  assignedTechnicianId?: string;
  assignedTechnicianName?: string;
  quotation?: Quotation;
  paymentStatus: PaymentStatus;
  paymentReference?: string;
  paymentAmount?: number;
  createdAt: string;
  updatedAt: string;
  estimatedCompletion?: string;
  diagnosisNotes?: string;
  partsUsed?: string[];
  beforeImage?: string;
  afterImage?: string;
  rating?: number;
  reviewComment?: string;
  warrantyValidUntil?: string;
}

export interface CctvBooking {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  propertyType: 'residential' | 'commercial' | 'industrial' | 'estate';
  cameraCount: number;
  storageDays: number;
  requiresRemoteAccess: boolean;
  requiresSolarBackup: boolean;
  appointmentDate: string;
  timeSlot: '09:00 AM - 12:00 PM' | '01:00 PM - 04:00 PM' | '04:00 PM - 07:00 PM';
  address: string;
  notes: string;
  status: 'confirmed' | 'technician_en_route' | 'survey_done' | 'completed' | 'cancelled';
  assignedTechnicianId?: string;
  assignedTechnicianName?: string;
  estimatedCost: number;
  createdAt: string;
}

export interface Technician {
  id: string;
  name: string;
  phone: string;
  email: string;
  specialties: ServiceType[];
  location: string;
  state: string;
  rating: number;
  jobsCompleted: number;
  currentActiveJobs: number;
  isAvailable: boolean;
  avatar: string;
}

export interface Transaction {
  id: string;
  reference: string;
  requestId: string;
  customerName: string;
  serviceTitle: string;
  amount: number;
  date: string;
  channel: 'paystack_card' | 'paystack_transfer' | 'paystack_ussd';
  status: 'success' | 'failed' | 'pending';
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  role: Role;
  action: string;
  details: string;
  ip: string;
}

export interface ChatMessage {
  id: string;
  requestId: string;
  senderId: string;
  senderName: string;
  senderRole: Role;
  message: string;
  timestamp: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'alert';
  linkToRequestId?: string;
}
