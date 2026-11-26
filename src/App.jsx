import React, { useState, useMemo } from 'react';
import {
  Building2,
  CreditCard,
  Send,
  Layers,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  QrCode,
  Link2,
  Calculator,
  FileSpreadsheet,
  ShieldCheck,
  KeyRound,
  Globe,
  IndianRupee,
  ArrowUpRight,
  ArrowDownLeft,
  Search,
  Filter,
  Download,
  RefreshCw,
  Plus,
  Eye,
  EyeOff,
  Check,
  Copy,
  Terminal,
  FileText,
  Landmark,
  Users,
  Wallet,
  ChevronRight,
  Sliders,
  Sparkles,
  BadgeCheck,
  Receipt,
  Scale,
  UploadCloud,
  Play,
  Menu,
  X,
  Info,
  HelpCircle,
  Lock
} from 'lucide-react';

// ============================================================================
// INITIAL ENTERPRISE DATA & CONSTANTS FOR PAYZONINDIA PRIVATE LIMITED
// ============================================================================

const COMPANY_PROFILE = {
  legalName: 'Payzonindia Private Limited',
  cin: 'U72900MP2019PTC049182',
  pan: 'AAJCP8492K',
  gstin: '23AAJCP8492K1Z5',
  tan: 'BPLP04821D',
  registeredAddress: 'B-1, Patel Nagar, Raisen Road, Bhopal, Madhya Pradesh - 462022, India',
  website: 'https://www.payzonindia.com',
  businessActivity:
    'Digital News Media Ad-Sales Aggregation, Syndication Collections & Multi-Channel Publisher/Stringer Payout Services (NIC 63912 / 64990)',
  authorizedSignatory: {
    name: 'Rajeshwar Singh Chouhan',
    designation: 'Managing Director & Principal Officer',
    din: '08492014',
    email: 'compliance@payzonindia.com',
    mobile: '+91 98260 44190',
    kycStatus: 'VERIFIED (e-Sign & Aadhaar Vault Linked)'
  },
  bankAccount: {
    accountName: 'Payzonindia Private limited',
    accountNumber: '510909010428799',
    ifsc: 'CIUB0000393',
    bankName: 'City Union Bank Ltd',
    branch: 'Bhopal Branch (127, M.P. Nagar Zone-II, Bhopal, MP - 462011)',
    accountType: 'Current Escrow & Nodal Settlement A/c',
    micr: '462054002',
    swiftCode: 'CIUBIN5M',
    pennyDropStatus: 'VERIFIED_ACTIVE',
    chequeRef: 'CHQ-CUB-510909-VERIFIED.PDF'
  },
  aggregatorLicense: {
    partner: 'Payzon India PA-PG Core Switch (RBI PA/PG Compliant Architecture)',
    merchantId: 'PZIN_MEDIA_8849201',
    settlementCycle: 'T+0 Instant / T+1 Nodal Sweep',
    riskCategory: 'Low Risk - Verified Media & News Enterprise'
  }
};

const FX_RATES = {
  USD: { rate: 84.35, markupPct: 1.25, swiftFeeInr: 1250, label: 'US Dollar (USD)' },
  EUR: { rate: 91.20, markupPct: 1.35, swiftFeeInr: 1350, label: 'Euro (EUR)' },
  GBP: { rate: 107.45, markupPct: 1.35, swiftFeeInr: 1400, label: 'British Pound (GBP)' },
  AED: { rate: 22.96, markupPct: 1.15, swiftFeeInr: 1100, label: 'UAE Dirham (AED)' }
};

const RBI_PURPOSE_CODES = [
  { code: 'P0802', desc: 'News agency services & syndicated editorial content' },
  { code: 'P1007', desc: 'Advertising, trade fair & media space buying' },
  { code: 'P0805', desc: 'Journalism, freelance stringer & reporting fees' },
  { code: 'P1004', desc: 'Audio-visual & digital broadcast production services' }
];

const TDS_SECTIONS = [
  { id: '194C_IND', label: 'Sec 194C (1% - Individual/HUF Contractor/Stringer)', rate: 0.01 },
  { id: '194C_CORP', label: 'Sec 194C (2% - Corporate/Agency Publisher)', rate: 0.02 },
  { id: '194J', label: 'Sec 194J (10% - Editorial/Professional/Consultancy)', rate: 0.10 },
  { id: '194H', label: 'Sec 194H (2% - Ad-Sales Agent Commission)', rate: 0.02 },
  { id: '195_INTL', label: 'Sec 195 (20.8% - Non-Resident / Foreign Wire DTAA)', rate: 0.208 },
  { id: 'EXEMPT', label: 'Lower/Nil Deduction Certificate (Sec 197 - 0%)', rate: 0.0 }
];

const MDR_SCHEDULE = [
  { method: 'UPI Intent / Collect', category: 'Domestic Collection', mdrPct: 0.00, fixedFee: 0, limit: '₹1,00,000 / txn', settlement: 'Instant / T+0' },
  { method: 'Dynamic / Static QR', category: 'Domestic Collection', mdrPct: 0.25, fixedFee: 0, limit: '₹2,00,000 / txn', settlement: 'T+0 Hourly' },
  { method: 'Payment Link (Cards/NB)', category: 'Domestic Collection', mdrPct: 1.75, fixedFee: 0, limit: '₹5,00,000 / link', settlement: 'T+1 Banking Day' },
  { method: 'IMPS Payout', category: 'Domestic Payout', mdrPct: 0.00, fixedFee: 5, limit: '₹100 – ₹5,00,000', settlement: 'Real-Time (24x7)' },
  { method: 'NEFT Payout', category: 'Domestic Payout', mdrPct: 0.00, fixedFee: 2.5, limit: '₹1 – ₹50,00,000', settlement: 'Half-Hourly Batches' },
  { method: 'RTGS Payout', category: 'Domestic Payout', mdrPct: 0.00, fixedFee: 15, limit: '₹2,00,000 – ₹2,00,00,000', settlement: 'Real-Time (24x7)' },
  { method: 'UPI VPA Payout', category: 'Domestic Payout', mdrPct: 0.00, fixedFee: 3, limit: '₹1 – ₹1,00,000', settlement: 'Instant (< 5 sec)' },
  { method: 'International SWIFT / IBAN', category: 'Cross-Border Payout', mdrPct: 1.25, fixedFee: 1250, limit: '$50 – $50,000 eqv.', settlement: 'T+1 to T+2 SWIFT' }
];

const INITIAL_BENEFICIARIES = [
  {
    id: 'BEN-1001',
    name: 'Dainik Malwa Prakashan Pvt Ltd',
    type: 'News Media Publisher',
    region: 'DOMESTIC',
    accountNo: '309481029481',
    ifsc: 'SBIN0001308',
    vpa: 'dainikmalwa@sbi',
    pan: 'AABCD4912F',
    tdsSection: '194C_CORP',
    verified: true
  },
  {
    id: 'BEN-1002',
    name: 'Anirudh Sharma (Senior Bureau Stringer)',
    type: 'Field Stringer / Journalist',
    region: 'DOMESTIC',
    accountNo: '918010048291044',
    ifsc: 'UTIB0000131',
    vpa: 'anirudh.press@okaxis',
    pan: 'BKLPS7410M',
    tdsSection: '194J',
    verified: true
  },
  {
    id: 'BEN-1003',
    name: 'Vindhya Ad-Space Media Solutions',
    type: 'Ad-Sales Channel Agent',
    region: 'DOMESTIC',
    accountNo: '50200048192011',
    ifsc: 'HDFC0000248',
    vpa: 'vindhyamedia@hdfcbank',
    pan: 'AAFFV8201P',
    tdsSection: '194H',
    verified: true
  },
  {
    id: 'BEN-2001',
    name: 'Reuters-Connect EMEA Syndicate Ltd',
    type: 'International News Wire',
    region: 'INTERNATIONAL',
    country: 'United Kingdom',
    currency: 'GBP',
    iban: 'GB29NWBK60161331926819',
    swift: 'NWBKGB2LXXX',
    pan: 'FOREIGN-DTAA-UK',
    tdsSection: '195_INTL',
    verified: true
  },
  {
    id: 'BEN-2002',
    name: 'Gulf Chronicle Media FZ-LLC',
    type: 'International Media Partner',
    region: 'INTERNATIONAL',
    country: 'United Arab Emirates',
    currency: 'AED',
    iban: 'AE070331234567890123456',
    swift: 'BOMLAEADXXX',
    pan: 'FOREIGN-DTAA-UAE',
    tdsSection: '195_INTL',
    verified: true
  }
];

const INITIAL_TRANSACTIONS = [
  {
    id: 'TXN-PZ-90841',
    date: '2026-11-21 13:42',
    direction: 'PAYOUT',
    region: 'DOMESTIC',
    beneficiary: 'Dainik Malwa Prakashan Pvt Ltd',
    beneficiaryType: 'Publisher',
    accountOrVpa: '309481029481 / SBIN0001308',
    mode: 'RTGS',
    grossAmount: 650000,
    mdrPct: 0,
    mdrAmount: 0,
    gatewayFee: 15,
    gstOnFee: 2.7,
    tdsSection: '194C (2%)',
    tdsAmount: 13000,
    netAmount: 636982.3,
    status: 'PENDING_APPROVAL',
    approvalLevel: 'Dual Checker (> ₹5L)',
    maker: 'Amit Verma (Ops Maker)',
    checker: 'Awaiting Checker',
    utr: 'PENDING-RTGS-8821'
  },
  {
    id: 'TXN-PZ-90840',
    date: '2026-11-21 12:18',
    direction: 'PAYOUT',
    region: 'INTERNATIONAL',
    beneficiary: 'Reuters-Connect EMEA Syndicate Ltd',
    beneficiaryType: 'International Wire',
    accountOrVpa: 'GB29NWBK60161331926819 (SWIFT)',
    mode: 'SWIFT',
    currency: 'GBP',
    fxRate: 108.90,
    foreignAmount: 2200,
    grossAmount: 239580,
    mdrPct: 1.25,
    mdrAmount: 2994.75,
    gatewayFee: 1400,
    gstOnFee: 791.05,
    tdsSection: '195 (20.8%)',
    tdsAmount: 49832.64,
    netAmount: 184561.56,
    status: 'PENDING_APPROVAL',
    approvalLevel: 'Compliance + Finance Checker',
    maker: 'Amit Verma (Ops Maker)',
    checker: 'Awaiting Compliance',
    utr: 'PENDING-SWIFT-4410'
  },
  {
    id: 'TXN-PZ-90839',
    date: '2026-11-21 11:05',
    direction: 'PAYOUT',
    region: 'DOMESTIC',
    beneficiary: 'Anirudh Sharma (Senior Bureau Stringer)',
    beneficiaryType: 'Stringer',
    accountOrVpa: 'anirudh.press@okaxis',
    mode: 'UPI',
    grossAmount: 18500,
    mdrPct: 0,
    mdrAmount: 0,
    gatewayFee: 3,
    gstOnFee: 0.54,
    tdsSection: '194J (10%)',
    tdsAmount: 1850,
    netAmount: 16646.46,
    status: 'SETTLED',
    approvalLevel: 'Auto-Approved (< ₹25K)',
    maker: 'System / API',
    checker: 'Auto-Rule #01',
    utr: '632519482011'
  },
  {
    id: 'TXN-PZ-90838',
    date: '2026-11-21 10:30',
    direction: 'COLLECTION',
    region: 'DOMESTIC',
    beneficiary: 'Bhopal Smart City Corp (Ad Release)',
    beneficiaryType: 'Advertiser Collection',
    accountOrVpa: 'QR-DYN-88219@cub',
    mode: 'Dynamic QR',
    grossAmount: 125000,
    mdrPct: 0.25,
    mdrAmount: 312.5,
    gatewayFee: 0,
    gstOnFee: 56.25,
    tdsSection: 'N/A (Inflow)',
    tdsAmount: 0,
    netAmount: 124631.25,
    status: 'SETTLED',
    approvalLevel: 'Gateway Captured',
    maker: 'Advertiser Scan',
    checker: 'Payzon Switch',
    utr: 'CUBR20261121009482'
  },
  {
    id: 'TXN-PZ-90837',
    date: '2026-11-20 17:45',
    direction: 'PAYOUT',
    region: 'DOMESTIC',
    beneficiary: 'Vindhya Ad-Space Media Solutions',
    beneficiaryType: 'Channel Agent',
    accountOrVpa: '50200048192011 / HDFC0000248',
    mode: 'IMPS',
    grossAmount: 84000,
    mdrPct: 0,
    mdrAmount: 0,
    gatewayFee: 5,
    gstOnFee: 0.9,
    tdsSection: '194H (2%)',
    tdsAmount: 1680,
    netAmount: 82314.1,
    status: 'SETTLED',
    approvalLevel: 'Single Checker',
    maker: 'Amit Verma',
    checker: 'Neha Kulkarni (Checker)',
    utr: '632418902145'
  },
  {
    id: 'TXN-PZ-90836',
    date: '2026-11-20 15:12',
    direction: 'PAYOUT',
    region: 'DOMESTIC',
    beneficiary: 'Bundelkhand News Network',
    beneficiaryType: 'Publisher',
    accountOrVpa: '44910294810 / PUNB0192800',
    mode: 'NEFT',
    grossAmount: 42000,
    mdrPct: 0,
    mdrAmount: 0,
    gatewayFee: 2.5,
    gstOnFee: 0.45,
    tdsSection: '194C (2%)',
    tdsAmount: 840,
    netAmount: 41157.05,
    status: 'FAILED',
    failureReason: 'Beneficiary Account Frozen / Dormant (NPCI Code: 52)',
    approvalLevel: 'Single Checker',
    maker: 'Amit Verma',
    checker: 'Neha Kulkarni',
    utr: 'CUBN26324991820'
  }
];

const INITIAL_BATCHES = [
  {
    id: 'BATCH-2026-1121-A',
    fileName: 'nov_edition_stringers_payout_42.csv',
    uploadedAt: '2026-11-21 12:55',
    totalRecords: 18,
    validRecords: 17,
    failedValidation: 1,
    totalGross: 342500,
    totalTds: 28450,
    totalNet: 313985,
    maker: 'Amit Verma',
    status: 'PENDING_APPROVAL',
    items: [
      { row: 1, name: 'Anirudh Sharma', account: '918010048291044', ifsc: 'UTIB0000131', mode: 'IMPS', gross: 25000, tds: 2500, net: 22494.1, state: 'VALID' },
      { row: 2, name: 'Prakash Tiwari', account: '33019482910', ifsc: 'SBIN0004120', mode: 'NEFT', gross: 18500, tds: 185, net: 18312.05, state: 'VALID' },
      { row: 3, name: 'Smita Deshmukh', account: 'smita.news@ybl', ifsc: 'UPI', mode: 'UPI', gross: 12000, tds: 1200, net: 10796.46, state: 'VALID' },
      { row: 4, name: 'Duplicate Entry Test', account: '918010048291044', ifsc: 'UTIB0000131', mode: 'IMPS', gross: 25000, tds: 2500, net: 22494.1, state: 'DUPLICATE_BLOCKED' }
    ]
  },
  {
    id: 'BATCH-2026-1119-B',
    fileName: 'mp_district_edition_publishers.xlsx',
    uploadedAt: '2026-11-19 16:20',
    totalRecords: 12,
    validRecords: 12,
    failedValidation: 0,
    totalGross: 890000,
    totalTds: 17800,
    totalNet: 872120,
    maker: 'Amit Verma',
    status: 'COMPLETED_PARTIAL',
    items: [
      { row: 1, name: 'Dainik Malwa Prakashan', account: '309481029481', ifsc: 'SBIN0001308', mode: 'NEFT', gross: 240000, tds: 4800, net: 235197.05, state: 'SETTLED' },
      { row: 2, name: 'Narmada Sandesh Press', account: '20194829104', ifsc: 'CBIN0281920', mode: 'NEFT', gross: 195000, tds: 3900, net: 191097.05, state: 'SETTLED' },
      { row: 3, name: 'Chambal Express Media', account: '88192049102', ifsc: 'BARB0GWALIO', mode: 'IMPS', gross: 95000, tds: 1900, net: 93094.1, state: 'FAILED_BANK_TIMEOUT' }
    ]
  }
];

const INITIAL_PAYMENT_LINKS = [
  {
    id: 'PLNK-PZ-7741',
    title: 'Front-Page Half Jacket Ad Release - MP Edition',
    advertiser: 'Central India Automobiles Pvt Ltd',
    linkedPublisher: 'Dainik Malwa Prakashan Pvt Ltd',
    type: 'DYNAMIC_QR_AND_LINK',
    amountMode: 'FIXED',
    amount: 145000,
    expiresAt: '2026-11-25 23:59',
    status: 'ACTIVE',
    url: 'https://pay.payzonindia.com/l/pz-7741-cia',
    upiString: 'upi://pay?pa=payzonmedia.7741@cub&pn=Payzonindia%20Private%20Limited&am=145000&cu=INR&tn=INV7741'
  },
  {
    id: 'PLNK-PZ-7740',
    title: 'Annual Digital Syndication & Press Wire Subscription',
    advertiser: 'Open Media Desk / Walk-in Agencies',
    linkedPublisher: 'Payzonindia Editorial Pool',
    type: 'STATIC_QR_AND_LINK',
    amountMode: 'CUSTOMER_DEFINED',
    amount: 25000,
    expiresAt: 'Perpetual / No Expiry',
    status: 'ACTIVE',
    url: 'https://pay.payzonindia.com/l/pz-syndicate-open',
    upiString: 'upi://pay?pa=payzon.syndicate@cub&pn=Payzonindia%20Private%20Limited&cu=INR&tn=SYNDICATE'
  }
];

// ============================================================================
// UTILITY HELPERS
// ============================================================================

const formatINR = (num) => {
  if (num === undefined || num === null || isNaN(num)) return '₹0.00';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(num);
};

const downloadCSV = (filename, rows) => {
  if (!rows || !rows.length) return;
  const headers = Object.keys(rows[0]);
  const csvContent = [
    headers.join(','),
    ...rows.map((row) =>
      headers
        .map((fieldName) => {
          const val = row[fieldName] ?? '';
          return `"${String(val).replace(/"/g, '""')}"`;
        })
        .join(',')
    )
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Global Workspace State
  const [activeTab, setActiveTab] = useState('overview');
  const [environment, setEnvironment] = useState('PRODUCTION'); // SANDBOX | PRODUCTION
  const [userRole, setUserRole] = useState('CHECKER'); // MAKER | CHECKER | FINANCE_ADMIN
  const [walletBalance, setWalletBalance] = useState(4875400.0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Core Data State
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [batches, setBatches] = useState(INITIAL_BATCHES);
  const [beneficiaries, setBeneficiaries] = useState(INITIAL_BENEFICIARIES);
  const [paymentLinks, setPaymentLinks] = useState(INITIAL_PAYMENT_LINKS);

  // Top-up Modal State
  const [topupModalOpen, setTopupModalOpen] = useState(false);
  const [topupAmount, setTopupAmount] = useState('500000');

  // Receipt / Drilldown Modals
  const [selectedReceiptTxn, setSelectedReceiptTxn] = useState(null);
  const [selectedBatchModal, setSelectedBatchModal] = useState(null);

  const triggerToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4200);
  };

  // Derived KPI Metrics
  const metrics = useMemo(() => {
    const pendingTxns = transactions.filter((t) => t.status === 'PENDING_APPROVAL');
    const pendingBatches = batches.filter((b) => b.status === 'PENDING_APPROVAL');
    const collections = transactions.filter((t) => t.direction === 'COLLECTION' && t.status === 'SETTLED');
    const payouts = transactions.filter((t) => t.direction === 'PAYOUT' && t.status === 'SETTLED');

    const totalCollected = collections.reduce((acc, t) => acc + t.grossAmount, 0);
    const totalDisbursed = payouts.reduce((acc, t) => acc + t.netAmount, 0);
    const totalTds = transactions
      .filter((t) => t.direction === 'PAYOUT' && t.status !== 'REJECTED')
      .reduce((acc, t) => acc + (t.tdsAmount || 0), 0);
    const totalMdrAndFees = transactions.reduce(
      (acc, t) => acc + (t.mdrAmount || 0) + (t.gatewayFee || 0) + (t.gstOnFee || 0),
      0
    );

    return {
      pendingCount: pendingTxns.length + pendingBatches.length,
      pendingValue:
        pendingTxns.reduce((a, b) => a + b.grossAmount, 0) +
        pendingBatches.reduce((a, b) => a + b.totalGross, 0),
      totalCollected,
      totalDisbursed,
      totalTds,
      totalMdrAndFees
    };
  }, [transactions, batches]);

  // Wallet Top-Up Handler
  const handleWalletTopup = (e) => {
    e.preventDefault();
    const amt = parseFloat(topupAmount);
    if (isNaN(amt) || amt <= 0) return;
    setWalletBalance((prev) => prev + amt);
    const newTxn = {
      id: `TXN-PZ-${Math.floor(90850 + Math.random() * 900)}`,
      date: '2026-11-21 14:54',
      direction: 'COLLECTION',
      region: 'DOMESTIC',
      beneficiary: 'Payzonindia Nodal Escrow Prefund (CUB)',
      beneficiaryType: 'Escrow Top-Up',
      accountOrVpa: '510909010428799 / CIUB0000393',
      mode: 'RTGS',
      grossAmount: amt,
      mdrPct: 0,
      mdrAmount: 0,
      gatewayFee: 0,
      gstOnFee: 0,
      tdsSection: 'N/A',
      tdsAmount: 0,
      netAmount: amt,
      status: 'SETTLED',
      approvalLevel: 'Treasury Auto-Credit',
      maker: 'Treasury Desk',
      checker: 'CUB Core Banking',
      utr: `CIUBR26325${Math.floor(100000 + Math.random() * 899999)}`
    };
    setTransactions((prev) => [newTxn, ...prev]);
    setTopupModalOpen(false);
    triggerToast(`Prefunded Wallet credited with ${formatINR(amt)} via City Union Bank RTGS.`);
  };

  // Maker-Checker Approval / Rejection Actions
  const handleApproveTransaction = (txnId) => {
    if (userRole === 'MAKER') {
      triggerToast('Access Denied: Makers cannot approve their own payouts. Switch role to Checker or Finance Admin.', 'error');
      return;
    }
    const target = transactions.find((t) => t.id === txnId);
    if (!target) return;

    const totalDebit = target.netAmount + target.tdsAmount + target.gatewayFee + target.gstOnFee + target.mdrAmount;
    if (walletBalance < totalDebit) {
      triggerToast(`Insufficient Prefunded Balance! Required ${formatINR(totalDebit)}, Available ${formatINR(walletBalance)}.`, 'error');
      return;
    }

    setWalletBalance((prev) => prev - totalDebit);
    setTransactions((prev) =>
      prev.map((t) =>
        t.id === txnId
          ? {
              ...t,
              status: 'SETTLED',
              checker: userRole === 'FINANCE_ADMIN' ? 'Finance Head (Admin)' : 'Neha Kulkarni (Checker)',
              utr: `${t.mode === 'SWIFT' ? 'SWIFT' : 'CIUB'}${Math.floor(1000000000 + Math.random() * 8999999999)}`
            }
          : t
      )
    );
    triggerToast(`Transaction ${txnId} approved and dispatched. Wallet debited ${formatINR(totalDebit)}.`);
  };

  const handleRejectTransaction = (txnId, reason = 'Rejected by Checker during compliance audit') => {
    if (userRole === 'MAKER') {
      triggerToast('Switch role to Checker or Finance Admin to reject transactions.', 'error');
      return;
    }
    setTransactions((prev) =>
      prev.map((t) =>
        t.id === txnId
          ? {
              ...t,
              status: 'REJECTED',
              failureReason: reason,
              checker: userRole === 'FINANCE_ADMIN' ? 'Finance Head (Admin)' : 'Neha Kulkarni (Checker)'
            }
          : t
      )
    );
    triggerToast(`Transaction ${txnId} rejected and returned to Maker queue.`, 'warning');
  };

  const handleApproveBatch = (batchId) => {
    if (userRole === 'MAKER') {
      triggerToast('Switch role to Checker or Finance Admin to authorize bulk batches.', 'error');
      return;
    }
    const target = batches.find((b) => b.id === batchId);
    if (!target) return;

    if (walletBalance < target.totalGross) {
      triggerToast(`Insufficient Prefunded Wallet Balance for Batch ${batchId}.`, 'error');
      return;
    }

    setWalletBalance((prev) => prev - target.totalGross);
    setBatches((prev) =>
      prev.map((b) =>
        b.id === batchId
          ? {
              ...b,
              status: 'SETTLED',
              items: b.items.map((item) =>
                item.state === 'VALID' ? { ...item, state: 'SETTLED' } : item
              )
            }
          : b
      )
    );
    triggerToast(`Bulk Batch ${batchId} authorized! ${target.validRecords} payouts released.`);
  };

  // Navigation Menu Items
  const navItems = [
    { id: 'overview', label: 'Executive Overview & Flow', icon: Layers },
    { id: 'single-payout', label: 'Single Payouts (Dom / Intl)', icon: Send },
    { id: 'bulk-payout', label: 'Bulk Payouts & Batches', icon: FileSpreadsheet },
    {
      id: 'approvals',
      label: 'Maker-Checker Queue',
      icon: ShieldCheck,
      badge: metrics.pendingCount > 0 ? metrics.pendingCount : null
    },
    { id: 'qr-links', label: 'QR & Payment Links (Sales)', icon: QrCode },
    { id: 'tax-mdr', label: 'Taxation, MDR & Charges', icon: Calculator },
    { id: 'reports', label: 'Reports & Bank Recon', icon: Receipt },
    { id: 'kyc-api', label: 'Company KYC & API Docs', icon: Building2 }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col lg:flex-row font-sans antialiased">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 max-w-md px-4 py-3 rounded-xl shadow-xl border flex items-center gap-3 transition-all ${
            toast.type === 'error'
              ? 'bg-rose-950 text-rose-50 border-rose-800'
              : toast.type === 'warning'
              ? 'bg-amber-950 text-amber-50 border-amber-800'
              : 'bg-slate-900 text-white border-slate-700'
          }`}
        >
          {toast.type === 'error' ? (
            <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
          ) : toast.type === 'warning' ? (
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          )}
          <p className="text-sm font-medium leading-snug">{toast.message}</p>
        </div>
      )}

      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Left Enterprise Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-72 bg-slate-950 text-slate-200 flex flex-col border-r border-slate-800 transition-transform duration-200 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/20">
              PZ
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-white tracking-tight text-base">Payzonindia</span>
                <BadgeCheck className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-[11px] text-slate-400 font-medium">Media Sales & Payout Core</p>
            </div>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden p-1.5 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nodal Account Pill */}
        <div className="px-4 pt-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3">
            <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
              <span className="flex items-center gap-1">
                <Landmark className="w-3.5 h-3.5 text-indigo-400" /> City Union Bank
              </span>
              <span className="text-emerald-400 font-semibold">ESCROW ACTIVE</span>
            </div>
            <p className="text-xs font-mono text-slate-200 font-semibold">A/C: 510909010428799</p>
            <p className="text-[11px] font-mono text-slate-400">IFSC: CIUB0000393 • Bhopal</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-950/50'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </span>
                {item.badge && (
                  <span
                    className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                      active ? 'bg-white text-indigo-700' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer Legal Info */}
        <div className="p-4 border-t border-slate-800/80 text-[11px] text-slate-400 space-y-1">
          <div className="flex items-center justify-between">
            <span>PAN: {COMPANY_PROFILE.pan}</span>
            <span>GST: 23AAJCP...1Z5</span>
          </div>
          <p className="text-slate-500 truncate">B-1 Patel Nagar, Bhopal, MP</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Operational Bar */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200 px-4 lg:px-8 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-base sm:text-lg font-bold text-slate-900">
                    Payzonindia Private Limited
                  </h1>
                  <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
                    News Media & Payout Hub
                  </span>
                </div>
                <p className="text-xs text-slate-500 hidden sm:block">
                  Merchant ID: <span className="font-mono font-medium text-slate-700">{COMPANY_PROFILE.aggregatorLicense.merchantId}</span> • Nodal Settlement: City Union Bank Bhopal
                </p>
              </div>
            </div>

            {/* Right Controls: Prefunded Wallet, Role Switcher, Environment Toggle */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {/* Prefunded Wallet Pill */}
              <div className="flex items-center gap-2.5 bg-emerald-50/90 border border-emerald-200 px-3 py-1.5 rounded-xl">
                <div>
                  <p className="text-[10px] uppercase tracking-wider font-semibold text-emerald-700">
                    Prefunded Escrow Balance
                  </p>
                  <p className="text-sm font-bold text-emerald-950 font-mono">
                    {formatINR(walletBalance)}
                  </p>
                </div>
                <button
                  onClick={() => setTopupModalOpen(true)}
                  className="p-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-sm"
                  title="Add Prefunded Balance"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Role Switcher (Maker / Checker / Finance Admin) */}
              <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
                <span className="text-[11px] font-semibold text-slate-500 px-2 hidden md:inline">
                  Role:
                </span>
                {[
                  { id: 'MAKER', label: 'Maker' },
                  { id: 'CHECKER', label: 'Checker' },
                  { id: 'FINANCE_ADMIN', label: 'Admin' }
                ].map((r) => (
                  <button
                    key={r.id}
                    onClick={() => {
                      setUserRole(r.id);
                      triggerToast(`Switched active workspace persona to ${r.label}`);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                      userRole === r.id
                        ? 'bg-white text-indigo-700 shadow-sm border border-slate-200/80'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>

              {/* Sandbox / Production Toggle */}
              <button
                onClick={() => {
                  const next = environment === 'PRODUCTION' ? 'SANDBOX' : 'PRODUCTION';
                  setEnvironment(next);
                  triggerToast(`Switched Payzon Gateway API environment to ${next}`);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all ${
                  environment === 'PRODUCTION'
                    ? 'bg-slate-900 text-emerald-400 border-slate-800'
                    : 'bg-amber-100 text-amber-900 border-amber-300'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    environment === 'PRODUCTION' ? 'bg-emerald-400 animate-pulse' : 'bg-amber-600'
                  }`}
                />
                {environment}
              </button>
            </div>
          </div>
        </header>

        {/* Main Workspace Body */}
        <main className="flex-1 p-4 lg:p-8 max-w-[1600px] w-full mx-auto space-y-6">
          {activeTab === 'overview' && (
            <OverviewModule
              walletBalance={walletBalance}
              metrics={metrics}
              transactions={transactions}
              onNavigate={setActiveTab}
              onOpenReceipt={setSelectedReceiptTxn}
            />
          )}

          {activeTab === 'single-payout' && (
            <SinglePayoutModule
              beneficiaries={beneficiaries}
              walletBalance={walletBalance}
              userRole={userRole}
              onCreatePayout={(newTxn, autoApproved) => {
                setTransactions((prev) => [newTxn, ...prev]);
                if (autoApproved) {
                  const totalDebit =
                    newTxn.netAmount + newTxn.tdsAmount + newTxn.gatewayFee + newTxn.gstOnFee + newTxn.mdrAmount;
                  setWalletBalance((prev) => prev - totalDebit);
                  triggerToast(
                    `Payout ${newTxn.id} auto-approved (< ₹25,000 rule) and settled instantly via ${newTxn.mode}!`
                  );
                } else {
                  triggerToast(
                    `Payout ${newTxn.id} created and routed to Maker-Checker Approval Queue (${newTxn.approvalLevel}).`
                  );
                }
              }}
            />
          )}

          {activeTab === 'bulk-payout' && (
            <BulkPayoutModule
              batches={batches}
              onUploadBatch={(newBatch) => {
                setBatches((prev) => [newBatch, ...prev]);
                triggerToast(
                  `Batch ${newBatch.id} validated (${newBatch.validRecords} valid, ${newBatch.failedValidation} blocked) and queued for Checker approval.`
                );
              }}
              onOpenBatch={setSelectedBatchModal}
            />
          )}

          {activeTab === 'approvals' && (
            <ApprovalsModule
              transactions={transactions}
              batches={batches}
              userRole={userRole}
              walletBalance={walletBalance}
              onApproveTxn={handleApproveTransaction}
              onRejectTxn={handleRejectTransaction}
              onApproveBatch={handleApproveBatch}
              onOpenBatch={setSelectedBatchModal}
            />
          )}

          {activeTab === 'qr-links' && (
            <QrAndLinksModule
              links={paymentLinks}
              onCreateLink={(newLink) => {
                setPaymentLinks((prev) => [newLink, ...prev]);
                triggerToast(`Generated ${newLink.type.replace(/_/g, ' ')} (${newLink.id}) for ${newLink.advertiser}.`);
              }}
              onSimulatePayment={(link, paidAmount) => {
                const mdrPct = link.type.includes('QR') ? 0.25 : 1.75;
                const mdrAmt = +(paidAmount * (mdrPct / 100)).toFixed(2);
                const gst = +(mdrAmt * 0.18).toFixed(2);
                const net = +(paidAmount - mdrAmt - gst).toFixed(2);

                const colTxn = {
                  id: `TXN-PZ-${Math.floor(90850 + Math.random() * 900)}`,
                  date: '2026-11-21 14:54',
                  direction: 'COLLECTION',
                  region: 'DOMESTIC',
                  beneficiary: `${link.advertiser} → ${link.linkedPublisher}`,
                  beneficiaryType: 'Media Ad Collection',
                  accountOrVpa: link.id,
                  mode: link.type.includes('QR') ? 'Dynamic QR' : 'Payment Link',
                  grossAmount: paidAmount,
                  mdrPct,
                  mdrAmount: mdrAmt,
                  gatewayFee: 0,
                  gstOnFee: gst,
                  tdsSection: 'N/A (Collection)',
                  tdsAmount: 0,
                  netAmount: net,
                  status: 'SETTLED',
                  approvalLevel: 'Webhook Captured',
                  maker: 'Customer Payment',
                  checker: 'Payzon PA Switch',
                  utr: `PZCOL${Math.floor(10000000 + Math.random() * 89999999)}`
                };

                setTransactions((prev) => [colTxn, ...prev]);
                setWalletBalance((prev) => prev + net);
                triggerToast(
                  `Webhook payment.captured: ${formatINR(paidAmount)} collected! Net ${formatINR(net)} credited to Escrow.`
                );
              }}
            />
          )}

          {activeTab === 'tax-mdr' && <TaxAndMdrModule />}

          {activeTab === 'reports' && (
            <ReportsAndReconModule
              transactions={transactions}
              walletBalance={walletBalance}
              onOpenReceipt={setSelectedReceiptTxn}
            />
          )}

          {activeTab === 'kyc-api' && (
            <KycAndApiModule
              environment={environment}
              onTriggerWebhookTest={(eventType) =>
                triggerToast(`Simulated ${eventType} webhook dispatched to https://api.payzonindia.com/webhooks/payouts (HTTP 200 OK).`)
              }
            />
          )}
        </main>
      </div>

      {/* Prefunded Wallet Top-Up Modal */}
      {topupModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">Prefund Escrow Wallet</h3>
              <button onClick={() => setTopupModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs space-y-1">
              <p className="font-semibold text-slate-700">Virtual Escrow / Nodal Account Details:</p>
              <p className="font-mono text-slate-900">A/C Name: Payzonindia Private limited</p>
              <p className="font-mono text-slate-900">A/C No: 510909010428799 • IFSC: CIUB0000393</p>
              <p className="text-slate-500">City Union Bank Ltd, Bhopal Branch</p>
            </div>
            <form onSubmit={handleWalletTopup} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Simulate RTGS / NEFT Top-Up Amount (INR)
                </label>
                <input
                  type="number"
                  min="1000"
                  step="100"
                  value={topupAmount}
                  onChange={(e) => setTopupAmount(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-base font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
                <div className="flex gap-2 mt-2">
                  {[100000, 500000, 1500000].map((preset) => (
                    <button
                      type="button"
                      key={preset}
                      onClick={() => setTopupAmount(String(preset))}
                      className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                    >
                      +{formatINR(preset)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setTopupModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm"
                >
                  Credit Escrow Balance
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Statutory Tax & Payout Receipt Modal */}
      {selectedReceiptTxn && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-slate-200 pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 mb-1">
                  OFFICIAL PAYOUT & TAX ADVICE
                </span>
                <h3 className="text-lg font-bold text-slate-900">{COMPANY_PROFILE.legalName}</h3>
                <p className="text-xs text-slate-500">
                  PAN: {COMPANY_PROFILE.pan} • TAN: {COMPANY_PROFILE.tan} • GSTIN: {COMPANY_PROFILE.gstin}
                </p>
              </div>
              <button
                onClick={() => setSelectedReceiptTxn(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <p className="text-slate-500">Transaction Reference</p>
                <p className="font-mono font-bold text-slate-900">{selectedReceiptTxn.id}</p>
              </div>
              <div>
                <p className="text-slate-500">Bank UTR / SWIFT Ref</p>
                <p className="font-mono font-bold text-indigo-700">{selectedReceiptTxn.utr}</p>
              </div>
              <div>
                <p className="text-slate-500">Beneficiary / Counterparty</p>
                <p className="font-semibold text-slate-900">{selectedReceiptTxn.beneficiary}</p>
              </div>
              <div>
                <p className="text-slate-500">Account / VPA / IBAN</p>
                <p className="font-mono text-slate-800">{selectedReceiptTxn.accountOrVpa}</p>
              </div>
              <div>
                <p className="text-slate-500">Channel & Region</p>
                <p className="font-semibold text-slate-800">
                  {selectedReceiptTxn.mode} ({selectedReceiptTxn.region})
                </p>
              </div>
              <div>
                <p className="text-slate-500">Timestamp & Status</p>
                <p className="font-semibold text-emerald-700">
                  {selectedReceiptTxn.date} • {selectedReceiptTxn.status}
                </p>
              </div>
            </div>

            {/* Accounting Breakdown */}
            <div className="border border-slate-200 rounded-xl overflow-hidden text-sm">
              <div className="bg-slate-100 px-4 py-2 font-semibold text-slate-700 text-xs uppercase tracking-wider">
                Financial & Statutory Tax Breakdown
              </div>
              <div className="p-4 space-y-2.5">
                <div className="flex justify-between">
                  <span className="text-slate-600">Gross Invoice / Payout Amount</span>
                  <span className="font-mono font-semibold">{formatINR(selectedReceiptTxn.grossAmount)}</span>
                </div>
                {selectedReceiptTxn.currency && (
                  <div className="flex justify-between text-xs text-indigo-700 bg-indigo-50 px-2.5 py-1.5 rounded-lg">
                    <span>Cross-Border FX Conversion</span>
                    <span className="font-mono font-semibold">
                      {selectedReceiptTxn.currency} {selectedReceiptTxn.foreignAmount} @ ₹{selectedReceiptTxn.fxRate}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-rose-700">
                  <span>Less: TDS Deducted ({selectedReceiptTxn.tdsSection})</span>
                  <span className="font-mono">- {formatINR(selectedReceiptTxn.tdsAmount)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Less: MDR / Bank Channel Fee</span>
                  <span className="font-mono">
                    - {formatINR((selectedReceiptTxn.mdrAmount || 0) + (selectedReceiptTxn.gatewayFee || 0))}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Less: GST @ 18% on Service Charges</span>
                  <span className="font-mono">- {formatINR(selectedReceiptTxn.gstOnFee || 0)}</span>
                </div>
                <div className="border-t border-slate-200 pt-2.5 flex justify-between font-bold text-base text-slate-900">
                  <span>Net Disbursed / Settled Amount</span>
                  <span className="font-mono text-emerald-700">{formatINR(selectedReceiptTxn.netAmount)}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <p className="text-[11px] text-slate-500">
                Debited from City Union Bank A/C 510909010428799 (IFSC: CIUB0000393)
              </p>
              <button
                onClick={() => {
                  window.print();
                }}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> Print / Save PDF Advice
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Batch Drill-Down Modal */}
      {selectedBatchModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Batch Reconciliation: {selectedBatchModal.id}
                </h3>
                <p className="text-xs text-slate-500 font-mono">{selectedBatchModal.fileName}</p>
              </div>
              <button
                onClick={() => setSelectedBatchModal(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xs text-slate-500">Total Records</p>
                <p className="text-lg font-bold text-slate-900">{selectedBatchModal.totalRecords}</p>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                <p className="text-xs text-emerald-700">Valid / Disbursed</p>
                <p className="text-lg font-bold text-emerald-900">{selectedBatchModal.validRecords}</p>
              </div>
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200">
                <p className="text-xs text-rose-700">Failed / Blocked</p>
                <p className="text-lg font-bold text-rose-900">{selectedBatchModal.failedValidation}</p>
              </div>
              <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200">
                <p className="text-xs text-indigo-700">Net Batch Payout</p>
                <p className="text-base font-bold font-mono text-indigo-950">
                  {formatINR(selectedBatchModal.totalNet)}
                </p>
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-600 font-semibold">
                  <tr>
                    <th className="p-3">Row</th>
                    <th className="p-3">Beneficiary</th>
                    <th className="p-3">Account / IFSC</th>
                    <th className="p-3">Mode</th>
                    <th className="p-3 text-right">Gross</th>
                    <th className="p-3 text-right">TDS</th>
                    <th className="p-3 text-right">Net Payable</th>
                    <th className="p-3">Row Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {selectedBatchModal.items.map((item) => (
                    <tr key={item.row} className="hover:bg-slate-50">
                      <td className="p-3 font-mono">#{item.row}</td>
                      <td className="p-3 font-semibold text-slate-900">{item.name}</td>
                      <td className="p-3 font-mono text-slate-600">
                        {item.account} ({item.ifsc})
                      </td>
                      <td className="p-3 font-semibold">{item.mode}</td>
                      <td className="p-3 text-right font-mono">{formatINR(item.gross)}</td>
                      <td className="p-3 text-right font-mono text-rose-600">-{formatINR(item.tds)}</td>
                      <td className="p-3 text-right font-mono font-bold text-slate-900">
                        {formatINR(item.net)}
                      </td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            item.state === 'SETTLED' || item.state === 'VALID'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {item.state}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => downloadCSV(`${selectedBatchModal.id}_recon.csv`, selectedBatchModal.items)}
                className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> Export Batch Recon CSV
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 1. EXECUTIVE OVERVIEW & NEWS MEDIA BUSINESS FLOW MODULE
// ============================================================================

function OverviewModule({ walletBalance, metrics, transactions, onNavigate, onOpenReceipt }) {
  return (
    <div className="space-y-6">
      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Escrow Balance</span>
            <Wallet className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-xl font-bold font-mono text-slate-900">{formatINR(walletBalance)}</p>
          <p className="text-xs text-emerald-600 font-medium mt-1">CUB A/C ••••8799 Prefunded</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Media Sales Inflow</span>
            <ArrowDownLeft className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="text-xl font-bold font-mono text-slate-900">
            {formatINR(metrics.totalCollected)}
          </p>
          <p className="text-xs text-slate-500 mt-1">Via Dynamic QR & Ad Links</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Disbursed Volume</span>
            <ArrowUpRight className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-xl font-bold font-mono text-slate-900">
            {formatINR(metrics.totalDisbursed)}
          </p>
          <p className="text-xs text-slate-500 mt-1">Publishers, Stringers & SWIFT</p>
        </div>

        <div
          onClick={() => onNavigate('approvals')}
          className="bg-amber-50/70 p-5 rounded-2xl border border-amber-200 shadow-xs cursor-pointer hover:bg-amber-50 transition-colors"
        >
          <div className="flex items-center justify-between text-amber-800 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Pending Approvals</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-xl font-bold font-mono text-amber-950">
            {metrics.pendingCount} Queued
          </p>
          <p className="text-xs text-amber-800 font-medium mt-1">
            Value: {formatINR(metrics.pendingValue)} → Review
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">TDS & MDR Retained</span>
            <Scale className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-xl font-bold font-mono text-slate-900">{formatINR(metrics.totalTds)}</p>
          <p className="text-xs text-slate-500 mt-1">
            MDR + GST: {formatINR(metrics.totalMdrAndFees)}
          </p>
        </div>
      </div>

      {/* End-to-End News Media Collection & Payout Architecture Flow */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              End-to-End News Media Sales & Beneficiary Payout Flow
            </h2>
            <p className="text-xs text-slate-500">
              Dual-rail Payzon India Gateway architecture: Advertiser Collections → Statutory Split → Multi-Channel Disbursement
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onNavigate('qr-links')}
              className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-semibold hover:bg-indigo-100"
            >
              + Generate Ad Payment Link
            </button>
            <button
              onClick={() => onNavigate('single-payout')}
              className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
            >
              + Initiate Payout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            {
              step: 'STAGE 01 • COLLECTION',
              title: 'Advertiser / Reader Inflow',
              desc: 'Ad agencies & subscribers pay via Dynamic/Static UPI QR, Payment Links, NetBanking, or Cards.',
              meta: 'Payzon PA Switch • Instant Webhook',
              color: 'border-indigo-200 bg-indigo-50/40'
            },
            {
              step: 'STAGE 02 • TAX & MDR SPLIT',
              title: 'Automated Statutory Engine',
              desc: 'Deducts Platform MDR + 18% GST, and computes TDS u/s 194C (1%/2%), 194J (10%), 194H (2%) or 195.',
              meta: 'City Union Bank Nodal Escrow',
              color: 'border-purple-200 bg-purple-50/40'
            },
            {
              step: 'STAGE 03 • GOVERNANCE',
              title: 'Maker-Checker Workflow',
              desc: '< ₹25K auto-approved; ₹25K–₹5L Single Checker; > ₹5L & SWIFT require Dual/Compliance sign-off.',
              meta: 'Audit Trail & Duplicate Guard',
              color: 'border-amber-200 bg-amber-50/40'
            },
            {
              step: 'STAGE 04 • DISBURSEMENT',
              title: 'Multi-Rail Beneficiary Payout',
              desc: 'Instant settlement to News Publishers, Field Stringers, Ad Agents (IMPS/NEFT/RTGS/UPI) & Intl Wire (SWIFT).',
              meta: 'UTR & Form 16A Advice',
              color: 'border-emerald-200 bg-emerald-50/40'
            }
          ].map((item, idx) => (
            <div key={idx} className={`p-4 rounded-xl border ${item.color} flex flex-col justify-between`}>
              <div>
                <span className="text-[10px] font-bold tracking-wider uppercase text-slate-500">
                  {item.step}
                </span>
                <h3 className="text-sm font-bold text-slate-900 mt-1">{item.title}</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.desc}</p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-slate-200/70 text-[11px] font-semibold text-slate-700">
                {item.meta}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Banking Channel Health & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Banking Rail Status */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Banking & Gateway Rails</h3>
            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              99.98% Uptime
            </span>
          </div>
          <div className="space-y-2.5 text-xs">
            {[
              { rail: 'NPCI IMPS (24x7 Instant)', bank: 'City Union Bank', latency: '1.8 sec', status: 'OPERATIONAL' },
              { rail: 'NPCI UPI Intent / VPA', bank: 'Payzon PA Core', latency: '1.2 sec', status: 'OPERATIONAL' },
              { rail: 'RBI NEFT (Half-Hourly)', bank: 'City Union Bank', latency: 'Batch #28', status: 'OPERATIONAL' },
              { rail: 'RBI RTGS (₹2L+ High Value)', bank: 'City Union Bank', latency: 'Real-Time', status: 'OPERATIONAL' },
              { rail: 'SWIFT / FEMA Cross-Border', bank: 'CUB Nostro Corresp.', latency: 'T+1 Value', status: 'OPERATIONAL' }
            ].map((r, i) => (
              <div key={i} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                <div>
                  <p className="font-semibold text-slate-800">{r.rail}</p>
                  <p className="text-[11px] text-slate-500">
                    {r.bank} • {r.latency}
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-800">
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Ledger Feed */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-900">Recent Collections & Payouts</h3>
              <button
                onClick={() => onNavigate('reports')}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
              >
                View Full Master Ledger →
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-semibold border-y border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3">Txn ID / Date</th>
                    <th className="py-2.5 px-3">Counterparty</th>
                    <th className="py-2.5 px-3">Mode</th>
                    <th className="py-2.5 px-3 text-right">Net Amount</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3 text-right">Advice</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {transactions.slice(0, 5).map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3">
                        <p className="font-mono font-bold text-slate-900">{t.id}</p>
                        <p className="text-[11px] text-slate-400">{t.date}</p>
                      </td>
                      <td className="py-2.5 px-3">
                        <p className="font-semibold text-slate-800 truncate max-w-[200px]">{t.beneficiary}</p>
                        <p className="text-[11px] text-slate-500">{t.direction}</p>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded bg-slate-100 font-semibold text-slate-700">
                          {t.mode}
                        </span>
                      </td>
                      <td
                        className={`py-2.5 px-3 text-right font-mono font-bold ${
                          t.direction === 'COLLECTION' ? 'text-emerald-700' : 'text-slate-900'
                        }`}
                      >
                        {t.direction === 'COLLECTION' ? '+' : '-'}
                        {formatINR(t.netAmount)}
                      </td>
                      <td className="py-2.5 px-3">
                        <StatusBadge status={t.status} />
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <button
                          onClick={() => onOpenReceipt(t)}
                          className="text-indigo-600 hover:text-indigo-800 font-semibold"
                        >
                          Receipt
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. SINGLE PAYOUTS MODULE (DOMESTIC INDIA & INTERNATIONAL SWIFT/IBAN)
// ============================================================================

function SinglePayoutModule({ beneficiaries, walletBalance, userRole, onCreatePayout }) {
  const [region, setRegion] = useState('DOMESTIC'); // DOMESTIC | INTERNATIONAL
  const [selectedBenId, setSelectedBenId] = useState('BEN-1001');
  const [customBenName, setCustomBenName] = useState('');
  const [accountOrVpa, setAccountOrVpa] = useState('309481029481');
  const [ifscOrSwift, setIfscOrSwift] = useState('SBIN0001308');
  const [mode, setMode] = useState('IMPS'); // IMPS | NEFT | RTGS | UPI | SWIFT
  const [amountInput, setAmountInput] = useState('45000');
  const [currency, setCurrency] = useState('USD');
  const [purposeCode, setPurposeCode] = useState('P0802');
  const [tdsSectionId, setTdsSectionId] = useState('194C_CORP');
  const [remarks, setRemarks] = useState('Editorial & Ad-Space Settlement Nov 2026');
  const [pennyDropResult, setPennyDropResult] = useState(null);
  const [femaDeclaration, setFemaDeclaration] = useState(true);

  const filteredBeneficiaries = beneficiaries.filter((b) => b.region === region);

  // Handle Beneficiary Selection Preset
  const handleSelectBeneficiary = (benId) => {
    setSelectedBenId(benId);
    setPennyDropResult(null);
    if (benId === 'NEW') {
      setCustomBenName('');
      setAccountOrVpa('');
      setIfscOrSwift('');
      return;
    }
    const found = beneficiaries.find((b) => b.id === benId);
    if (found) {
      setCustomBenName(found.name);
      setTdsSectionId(found.tdsSection);
      if (found.region === 'DOMESTIC') {
        setAccountOrVpa(found.accountNo);
        setIfscOrSwift(found.ifsc);
      } else {
        setAccountOrVpa(found.iban);
        setIfscOrSwift(found.swift);
        setCurrency(found.currency || 'USD');
      }
    }
  };

  // Switch Region Handler
  const switchRegion = (nextRegion) => {
    setRegion(nextRegion);
    setPennyDropResult(null);
    if (nextRegion === 'DOMESTIC') {
      setMode('IMPS');
      handleSelectBeneficiary('BEN-1001');
    } else {
      setMode('SWIFT');
      handleSelectBeneficiary('BEN-2001');
      setTdsSectionId('195_INTL');
    }
  };

  // Live Tax, FX & Fee Calculation Engine
  const calc = useMemo(() => {
    const rawAmt = parseFloat(amountInput) || 0;
    const tdsObj = TDS_SECTIONS.find((s) => s.id === tdsSectionId) || TDS_SECTIONS[0];

    if (region === 'DOMESTIC') {
      const grossInr = rawAmt;
      let fee = 5;
      if (mode === 'NEFT') fee = 2.5;
      if (mode === 'RTGS') fee = 15;
      if (mode === 'UPI') fee = 3;
      const gst = +(fee * 0.18).toFixed(2);
      const tds = +(grossInr * tdsObj.rate).toFixed(2);
      const net = Math.max(0, +(grossInr - tds - fee - gst).toFixed(2));
      return {
        grossInr,
        foreignAmount: 0,
        effectiveFxRate: 1,
        fxMarkupAmt: 0,
        fee,
        gst,
        tds,
        tdsLabel: tdsObj.label,
        net
      };
    } else {
      const fx = FX_RATES[currency] || FX_RATES.USD;
      const effectiveFxRate = +(fx.rate * (1 + fx.markupPct / 100)).toFixed(4);
      const grossInr = +(rawAmt * effectiveFxRate).toFixed(2);
      const fxMarkupAmt = +(rawAmt * fx.rate * (fx.markupPct / 100)).toFixed(2);
      const fee = fx.swiftFeeInr;
      const gst = +(fee * 0.18).toFixed(2);
      const tds = +(grossInr * tdsObj.rate).toFixed(2);
      const net = Math.max(0, +(grossInr - tds - fee - gst).toFixed(2));
      return {
        grossInr,
        foreignAmount: rawAmt,
        effectiveFxRate,
        fxMarkupAmt,
        fee,
        gst,
        tds,
        tdsLabel: tdsObj.label,
        net
      };
    }
  }, [amountInput, region, mode, currency, tdsSectionId]);

  // Penny Drop / VPA Validation Simulation
  const handleVerifyBeneficiary = () => {
    if (!accountOrVpa) return;
    const ben = beneficiaries.find((b) => b.id === selectedBenId);
    const verifiedName = ben ? ben.name : customBenName || 'VERIFIED BENEFICIARY ACCOUNT';
    setPennyDropResult({
      status: 'MATCH_CONFIRMED',
      registeredName: verifiedName.toUpperCase(),
      ref: `NPCI-PD-${Math.floor(100000 + Math.random() * 899999)}`,
      timestamp: 'Verified Just Now (₹1.00 Penny Drop)'
    });
  };

  // Submit Payout
  const handleSubmit = (e) => {
    e.preventDefault();
    if (calc.grossInr <= 0) return;

    const ben = beneficiaries.find((b) => b.id === selectedBenId);
    const benName = ben ? ben.name : customBenName || 'Ad-Hoc Media Beneficiary';

    // Determine Governance Rule
    const isAutoApproved = region === 'DOMESTIC' && calc.grossInr < 25000;
    let approvalLevel = 'Auto-Approved (< ₹25K)';
    if (!isAutoApproved) {
      if (region === 'INTERNATIONAL') approvalLevel = 'Compliance + Finance Checker (SWIFT)';
      else if (calc.grossInr > 500000) approvalLevel = 'Dual Checker (> ₹5L)';
      else approvalLevel = 'Single Checker (₹25K – ₹5L)';
    }

    const newTxn = {
      id: `TXN-PZ-${Math.floor(90850 + Math.random() * 900)}`,
      date: '2026-11-21 14:54',
      direction: 'PAYOUT',
      region,
      beneficiary: benName,
      beneficiaryType: ben ? ben.type : 'Media Vendor',
      accountOrVpa: `${accountOrVpa} (${ifscOrSwift})`,
      mode,
      ...(region === 'INTERNATIONAL'
        ? { currency, fxRate: calc.effectiveFxRate, foreignAmount: calc.foreignAmount }
        : {}),
      grossAmount: calc.grossInr,
      mdrPct: region === 'INTERNATIONAL' ? FX_RATES[currency].markupPct : 0,
      mdrAmount: calc.fxMarkupAmt,
      gatewayFee: calc.fee,
      gstOnFee: calc.gst,
      tdsSection: calc.tdsLabel.split('(')[0].trim(),
      tdsAmount: calc.tds,
      netAmount: calc.net,
      status: isAutoApproved ? 'SETTLED' : 'PENDING_APPROVAL',
      approvalLevel,
      maker: `${userRole} User`,
      checker: isAutoApproved ? 'Auto-Rule #01' : 'Awaiting Approval',
      utr: isAutoApproved
        ? `CIUB${Math.floor(1000000000 + Math.random() * 8999999999)}`
        : `QUEUED-${Math.floor(1000 + Math.random() * 8999)}`
    };

    onCreatePayout(newTxn, isAutoApproved);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left 2 Columns: Payout Initiation Form */}
      <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Initiate Single Beneficiary Payout</h2>
            <p className="text-xs text-slate-500">
              Debit Source: City Union Bank Escrow A/C 510909010428799 (IFSC: CIUB0000393)
            </p>
          </div>

          {/* Domestic vs International Toggle */}
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => switchRegion('DOMESTIC')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                region === 'DOMESTIC'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <IndianRupee className="w-3.5 h-3.5" /> Domestic (India)
            </button>
            <button
              type="button"
              onClick={() => switchRegion('INTERNATIONAL')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                region === 'INTERNATIONAL'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Globe className="w-3.5 h-3.5" /> International (SWIFT/IBAN)
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Step 1: Select or Enter Beneficiary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Select Registered Beneficiary
              </label>
              <select
                value={selectedBenId}
                onChange={(e) => handleSelectBeneficiary(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {filteredBeneficiaries.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} ({b.type})
                  </option>
                ))}
                <option value="NEW">+ Enter New Ad-Hoc Beneficiary</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Beneficiary Legal Name (As per Bank)
              </label>
              <input
                type="text"
                value={
                  selectedBenId === 'NEW'
                    ? customBenName
                    : beneficiaries.find((b) => b.id === selectedBenId)?.name || ''
                }
                onChange={(e) => setCustomBenName(e.target.value)}
                disabled={selectedBenId !== 'NEW'}
                placeholder="Enter registered beneficiary name"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm disabled:bg-slate-50 disabled:text-slate-700"
                required
              />
            </div>
          </div>

          {/* Step 2: Payout Channel Mode */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Settlement Rail / Payout Mode
            </label>
            {region === 'DOMESTIC' ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: 'IMPS', label: 'IMPS Instant', sub: 'Up to ₹5L • ₹5 Fee' },
                  { id: 'NEFT', label: 'NEFT 24x7', sub: 'No Min • ₹2.50 Fee' },
                  { id: 'RTGS', label: 'RTGS High-Val', sub: '₹2L+ • ₹15 Fee' },
                  { id: 'UPI', label: 'UPI VPA / QR', sub: 'Up to ₹1L • ₹3 Fee' }
                ].map((m) => (
                  <button
                    type="button"
                    key={m.id}
                    onClick={() => {
                      setMode(m.id);
                      const ben = beneficiaries.find((b) => b.id === selectedBenId);
                      if (ben && m.id === 'UPI') setAccountOrVpa(ben.vpa);
                      else if (ben) setAccountOrVpa(ben.accountNo);
                    }}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      mode === m.id
                        ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <p className="text-xs font-bold text-slate-900">{m.label}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{m.sub}</p>
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-3.5 rounded-xl border border-indigo-200 bg-indigo-50/50 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-indigo-950">
                    International Wire Transfer (SWIFT / IBAN Cross-Border)
                  </p>
                  <p className="text-[11px] text-indigo-700">
                    Processed via City Union Bank Nostro Correspondents • FEMA LRS/Current A/C Compliant
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-bold">
                  SWIFT MT103
                </span>
              </div>
            )}
          </div>

          {/* Step 3: Account / VPA / IBAN & Live Penny-Drop Verification */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {region === 'INTERNATIONAL'
                  ? 'Beneficiary IBAN / Foreign Account No.'
                  : mode === 'UPI'
                  ? 'Beneficiary UPI ID (VPA)'
                  : 'Beneficiary Bank Account Number'}
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={accountOrVpa}
                  onChange={(e) => setAccountOrVpa(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-sm"
                  required
                />
                <button
                  type="button"
                  onClick={handleVerifyBeneficiary}
                  className="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 shrink-0"
                >
                  Verify A/C
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {region === 'INTERNATIONAL'
                  ? 'SWIFT / BIC Routing Code'
                  : mode === 'UPI'
                  ? 'NPCI Handle / PSP'
                  : 'Bank IFSC Code'}
              </label>
              <input
                type="text"
                value={mode === 'UPI' && region === 'DOMESTIC' ? 'NPCI-UPI-SWITCH' : ifscOrSwift}
                onChange={(e) => setIfscOrSwift(e.target.value.toUpperCase())}
                disabled={mode === 'UPI' && region === 'DOMESTIC'}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-sm disabled:bg-slate-50"
                required
              />
            </div>
          </div>

          {pennyDropResult && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <span className="font-bold text-emerald-900">
                    Penny-Drop Verified: {pennyDropResult.registeredName}
                  </span>
                  <p className="text-emerald-700 text-[11px]">
                    {pennyDropResult.timestamp} • Ref: {pennyDropResult.ref}
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-200/70 text-emerald-900 font-bold">
                100% NAME MATCH
              </span>
            </div>
          )}

          {/* Step 4: Amount, Currency (if Intl) & TDS Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {region === 'DOMESTIC' ? (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Gross Invoice / Payout Amount (INR)
                </label>
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-base font-bold"
                  required
                />
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Foreign Currency & Remittance Amount
                </label>
                <div className="flex gap-2">
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="px-3 py-2.5 rounded-xl border border-slate-300 font-bold text-sm bg-white"
                  >
                    {Object.keys(FX_RATES).map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min="10"
                    step="0.01"
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-base font-bold"
                    required
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Applicable Income Tax TDS Section
              </label>
              <select
                value={tdsSectionId}
                onChange={(e) => setTdsSectionId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-medium bg-white"
              >
                {TDS_SECTIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* International FEMA & Purpose Code Block */}
          {region === 'INTERNATIONAL' && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-indigo-600" /> RBI FEMA & Form 15CA/15CB Compliance
                </span>
                <span className="text-[11px] font-mono text-slate-500">
                  Live Rate: 1 {currency} = ₹{FX_RATES[currency].rate} (+{FX_RATES[currency].markupPct}% FX Margin)
                </span>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  RBI Purpose Code (Current Account Media Remittance)
                </label>
                <select
                  value={purposeCode}
                  onChange={(e) => setPurposeCode(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                >
                  {RBI_PURPOSE_CODES.map((p) => (
                    <option key={p.code} value={p.code}>
                      {p.code} — {p.desc}
                    </option>
                  ))}
                </select>
              </div>
              <label className="flex items-start gap-2 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={femaDeclaration}
                  onChange={(e) => setFemaDeclaration(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-indigo-600"
                  required
                />
                <span>
                  I confirm Form 15CA / CA Certificate 15CB & TRC (Tax Residency Certificate for DTAA) are attached in the compliance vault for this remittance.
                </span>
              </label>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Payment Narration / Invoice Reference
            </label>
            <input
              type="text"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              {region === 'DOMESTIC' && calc.grossInr < 25000
                ? 'Eligible for Instant Auto-Approval (< ₹25,000 threshold).'
                : 'Will route to Maker-Checker Approval Queue upon submission.'}
            </p>
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700 shadow-md shadow-indigo-600/20 flex items-center gap-2"
            >
              <Send className="w-4 h-4" /> Submit Payout Instruction
            </button>
          </div>
        </form>
      </div>

      {/* Right Column: Live Statutory Tax, Fee & Governance Summary */}
      <div className="space-y-5">
        <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold">Live Settlement & Tax Sheet</h3>
            <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[11px] font-mono">
              {region}
            </span>
          </div>

          <div className="space-y-3 text-xs">
            {region === 'INTERNATIONAL' && (
              <>
                <div className="flex justify-between text-slate-300">
                  <span>Foreign Remittance</span>
                  <span className="font-mono font-bold text-white">
                    {currency} {calc.foreignAmount.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Effective FX Rate (incl. margin)</span>
                  <span className="font-mono">₹{calc.effectiveFxRate}</span>
                </div>
              </>
            )}

            <div className="flex justify-between text-slate-300">
              <span>Gross INR Equivalent</span>
              <span className="font-mono font-bold text-white">{formatINR(calc.grossInr)}</span>
            </div>

            <div className="flex justify-between text-rose-300">
              <span>Less: Income Tax TDS</span>
              <span className="font-mono">- {formatINR(calc.tds)}</span>
            </div>

            <div className="flex justify-between text-slate-300">
              <span>Less: {mode} Channel Fee</span>
              <span className="font-mono">- {formatINR(calc.fee)}</span>
            </div>

            <div className="flex justify-between text-slate-300">
              <span>Less: GST (18% on Fee)</span>
              <span className="font-mono">- {formatINR(calc.gst)}</span>
            </div>

            <div className="border-t border-slate-800 pt-3 flex items-baseline justify-between">
              <span className="text-sm font-semibold text-slate-200">Net Beneficiary Payout</span>
              <span className="text-xl font-bold font-mono text-emerald-400">
                {formatINR(calc.net)}
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-800/80 text-[11px] text-slate-300 space-y-1">
            <div className="flex justify-between">
              <span>Available Escrow Wallet:</span>
              <span className="font-mono font-semibold text-white">{formatINR(walletBalance)}</span>
            </div>
            <div className="flex justify-between">
              <span>Approval Routing:</span>
              <span className="text-amber-300 font-semibold">
                {region === 'INTERNATIONAL'
                  ? 'Compliance + Finance'
                  : calc.grossInr < 25000
                  ? 'Auto-Approve'
                  : calc.grossInr > 500000
                  ? 'Dual Checker'
                  : 'Single Checker'}
              </span>
            </div>
          </div>
        </div>

        {/* Operating Limits Quick Reference */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 text-xs space-y-2.5">
          <h4 className="font-bold text-slate-900">Channel Limits & SLA Matrix</h4>
          <div className="flex justify-between py-1 border-b border-slate-100">
            <span className="text-slate-500">IMPS Instant</span>
            <span className="font-semibold">₹100 – ₹5,00,000 (24x7)</span>
          </div>
          <div className="flex justify-between py-1 border-b border-slate-100">
            <span className="text-slate-500">NEFT Batch</span>
            <span className="font-semibold">₹1 – ₹50,00,000 (30m cycles)</span>
          </div>
          <div className="flex justify-between py-1 border-b border-slate-100">
            <span className="text-slate-500">RTGS High Value</span>
            <span className="font-semibold">₹2,00,000 – ₹2 Cr (Real-Time)</span>
          </div>
          <div className="flex justify-between py-1">
            <span className="text-slate-500">UPI VPA Payout</span>
            <span className="font-semibold">₹1 – ₹1,00,000 (&lt; 5 secs)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 3. BULK PAYOUTS & BATCH ENGINE MODULE
// ============================================================================

function BulkPayoutModule({ batches, onUploadBatch, onOpenBatch }) {
  const [simulatedFileName, setSimulatedFileName] = useState('dec_edition_publishers_stringers_24.csv');
  const [rawCsvInput, setRawCsvInput] = useState(
    `Beneficiary_Name,Account_or_VPA,IFSC_Code,Mode,PAN,TDS_Section,Gross_Amount\nNarmada Sandesh Press,20194829104,CBIN0281920,NEFT,AABCN4819K,194C_CORP,125000\nRaghavendra Joshi (Stringer),raghav.press@okicici,UPI,UPI,AFKPJ9201L,194J,18000\nMalwa Ad Associates,502000192831,HDFC0000248,IMPS,AAEFM7412P,194H,64000\nNarmada Sandesh Press,20194829104,CBIN0281920,NEFT,AABCN4819K,194C_CORP,125000`
  );

  // Download Sample CSV Template
  const handleDownloadTemplate = () => {
    const sampleRows = [
      {
        Beneficiary_Name: 'Dainik Malwa Prakashan Pvt Ltd',
        Account_or_VPA: '309481029481',
        IFSC_Code: 'SBIN0001308',
        Mode: 'NEFT',
        PAN: 'AABCD4912F',
        TDS_Section: '194C_CORP',
        Gross_Amount: 150000
      },
      {
        Beneficiary_Name: 'Anirudh Sharma (Stringer)',
        Account_or_VPA: 'anirudh.press@okaxis',
        IFSC_Code: 'UPI',
        Mode: 'UPI',
        PAN: 'BKLPS7410M',
        TDS_Section: '194J',
        Gross_Amount: 22000
      },
      {
        Beneficiary_Name: 'Vindhya Ad-Space Media Solutions',
        Account_or_VPA: '50200048192011',
        IFSC_Code: 'HDFC0000248',
        Mode: 'IMPS',
        PAN: 'AAFFV8201P',
        TDS_Section: '194H',
        Gross_Amount: 85000
      }
    ];
    downloadCSV('Payzonindia_Bulk_Payout_Template.csv', sampleRows);
  };

  // Parse & Validate CSV Batch
  const handleProcessCsvBatch = (e) => {
    e.preventDefault();
    const lines = rawCsvInput.trim().split('\n');
    if (lines.length < 2) return;

    const seenKeys = new Set();
    const items = [];
    let totalGross = 0;
    let totalTds = 0;
    let totalNet = 0;
    let validRecords = 0;
    let failedValidation = 0;

    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(',').map((c) => c.trim());
      if (cols.length < 7) continue;
      const [name, account, ifsc, mode, pan, tdsSec, amtStr] = cols;
      const gross = parseFloat(amtStr) || 0;
      const dupKey = `${account}-${gross}`;

      const tdsObj = TDS_SECTIONS.find((s) => s.id === tdsSec) || TDS_SECTIONS[0];
      const tds = +(gross * tdsObj.rate).toFixed(2);
      const fee = mode === 'RTGS' ? 15 : mode === 'IMPS' ? 5 : mode === 'UPI' ? 3 : 2.5;
      const net = Math.max(0, +(gross - tds - fee * 1.18).toFixed(2));

      let state = 'VALID';
      if (!name || !account || gross <= 0 || !pan) {
        state = 'MISSING_MANDATORY_FIELD';
        failedValidation++;
      } else if (seenKeys.has(dupKey)) {
        state = 'DUPLICATE_BLOCKED';
        failedValidation++;
      } else {
        seenKeys.add(dupKey);
        validRecords++;
        totalGross += gross;
        totalTds += tds;
        totalNet += net;
      }

      items.push({
        row: i,
        name,
        account,
        ifsc,
        mode,
        gross,
        tds,
        net,
        state
      });
    }

    const newBatch = {
      id: `BATCH-2026-${Math.floor(1130 + Math.random() * 850)}`,
      fileName: simulatedFileName || 'bulk_media_payout.csv',
      uploadedAt: '2026-11-21 14:54',
      totalRecords: items.length,
      validRecords,
      failedValidation,
      totalGross: +totalGross.toFixed(2),
      totalTds: +totalTds.toFixed(2),
      totalNet: +totalNet.toFixed(2),
      maker: 'Amit Verma (Ops Maker)',
      status: 'PENDING_APPROVAL',
      items
    };

    onUploadBatch(newBatch);
  };

  return (
    <div className="space-y-6">
      {/* Top Upload & Validation Engine */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Bulk Payout Upload & Pre-Validation Engine</h2>
              <p className="text-xs text-slate-500">
                Supports CSV / XLSX up to 2,500 beneficiaries & ₹2.00 Cr per batch • Auto-deduplication enabled
              </p>
            </div>
            <button
              type="button"
              onClick={handleDownloadTemplate}
              className="px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold hover:bg-emerald-100 flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" /> Download Sample CSV Template
            </button>
          </div>

          <form onSubmit={handleProcessCsvBatch} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Batch File Name (.csv / .xlsx)
                </label>
                <input
                  type="text"
                  value={simulatedFileName}
                  onChange={(e) => setSimulatedFileName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 font-mono text-xs"
                />
              </div>
              <div className="flex items-end">
                <label className="w-full cursor-pointer px-4 py-2 rounded-xl border border-dashed border-indigo-300 bg-indigo-50/50 text-indigo-700 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-indigo-50">
                  <UploadCloud className="w-4 h-4" /> Choose Local CSV File (or edit payload below)
                  <input
                    type="file"
                    accept=".csv"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      setSimulatedFileName(file.name);
                      const reader = new FileReader();
                      reader.onload = (ev) => {
                        if (typeof ev.target?.result === 'string') {
                          setRawCsvInput(ev.target.result);
                        }
                      };
                      reader.readAsText(file);
                    }}
                  />
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                CSV Batch Payload (Includes intentional duplicate Row #4 to demonstrate duplicate prevention)
              </label>
              <textarea
                rows={6}
                value={rawCsvInput}
                onChange={(e) => setRawCsvInput(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 font-mono text-xs bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 shadow-sm flex items-center gap-2"
              >
                <FileSpreadsheet className="w-4 h-4" /> Validate & Submit Batch to Checker Queue
              </button>
            </div>
          </form>
        </div>

        {/* Bulk Governance & Rules Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4 text-xs">
          <h3 className="text-sm font-bold text-slate-900">Bulk Batch Controls & SLAs</h3>
          <div className="space-y-3 text-slate-600">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="font-bold text-slate-800">1. Batch Ceiling & Row Caps</p>
              <p className="mt-0.5">Max 2,500 beneficiaries per upload; Max ₹2,00,00,000 aggregate batch value.</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="font-bold text-slate-800">2. Duplicate Prevention Guard</p>
              <p className="mt-0.5">
                Blocks identical (Account/VPA + Gross Amount) pairs within the same batch or within a 24-hour cooling window.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="font-bold text-slate-800">3. Partial Success & Auto-Retry</p>
              <p className="mt-0.5">
                Valid rows disburse immediately upon Checker approval; failed rows isolate into a downloadable exception CSV.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Batch History & Tracker Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <h3 className="text-base font-bold text-slate-900 mb-4">Batch Processing & Reconciliation Tracker</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-y border-slate-200">
              <tr>
                <th className="p-3">Batch ID / Timestamp</th>
                <th className="p-3">File Name</th>
                <th className="p-3">Records (Valid / Blocked)</th>
                <th className="p-3 text-right">Gross Batch</th>
                <th className="p-3 text-right">TDS Deducted</th>
                <th className="p-3 text-right">Net Payable</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Drill-Down</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {batches.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50">
                  <td className="p-3">
                    <p className="font-mono font-bold text-slate-900">{b.id}</p>
                    <p className="text-[11px] text-slate-400">{b.uploadedAt}</p>
                  </td>
                  <td className="p-3 font-mono text-slate-700">{b.fileName}</td>
                  <td className="p-3">
                    <span className="font-bold text-slate-900">{b.totalRecords} Total</span>{' '}
                    <span className="text-emerald-700 font-semibold">({b.validRecords} OK</span>
                    {b.failedValidation > 0 && (
                      <span className="text-rose-600 font-semibold">, {b.failedValidation} Err</span>
                    )}
                    <span>)</span>
                  </td>
                  <td className="p-3 text-right font-mono">{formatINR(b.totalGross)}</td>
                  <td className="p-3 text-right font-mono text-rose-600">-{formatINR(b.totalTds)}</td>
                  <td className="p-3 text-right font-mono font-bold text-slate-900">
                    {formatINR(b.totalNet)}
                  </td>
                  <td className="p-3">
                    <StatusBadge status={b.status} />
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => onOpenBatch(b)}
                      className="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-semibold hover:bg-indigo-100"
                    >
                      Inspect Rows
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 4. MAKER-CHECKER APPROVAL WORKFLOW MODULE
// ============================================================================

function ApprovalsModule({
  transactions,
  batches,
  userRole,
  walletBalance,
  onApproveTxn,
  onRejectTxn,
  onApproveBatch,
  onOpenBatch
}) {
  const pendingTxns = transactions.filter((t) => t.status === 'PENDING_APPROVAL');
  const pendingBatches = batches.filter((b) => b.status === 'PENDING_APPROVAL');

  return (
    <div className="space-y-6">
      {/* Role Warning Banner if logged in as Maker */}
      {userRole === 'MAKER' && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-amber-700 shrink-0" />
            <div className="text-xs text-amber-900">
              <p className="font-bold">Maker View Active (Segregation of Duties Enforced)</p>
              <p>
                Per RBI & internal audit policy, Makers cannot self-authorize payouts. Switch the topbar Role Switcher to{' '}
                <strong>Checker</strong> or <strong>Admin</strong> to approve or reject pending items.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Configurable Threshold Rule Matrix */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <h2 className="text-base font-bold text-slate-900 mb-3">
          Payzonindia Treasury Governance & Approval Matrix
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/50">
            <span className="font-bold text-emerald-800">TIER 1 • &lt; ₹25,000 (Domestic)</span>
            <p className="font-semibold text-slate-900 mt-1">Auto-Approved (Straight-Through)</p>
            <p className="text-slate-600 mt-1">Instant IMPS/UPI release for verified stringers & petty expenses.</p>
          </div>
          <div className="p-3.5 rounded-xl border border-indigo-200 bg-indigo-50/50">
            <span className="font-bold text-indigo-800">TIER 2 • ₹25,000 – ₹5,00,000</span>
            <p className="font-semibold text-slate-900 mt-1">1 Maker + 1 Checker Sign-Off</p>
            <p className="text-slate-600 mt-1">Standard publisher & vendor payouts require Operations Checker verification.</p>
          </div>
          <div className="p-3.5 rounded-xl border border-purple-200 bg-purple-50/50">
            <span className="font-bold text-purple-800">TIER 3 • Above ₹5,00,000</span>
            <p className="font-semibold text-slate-900 mt-1">Dual Checker + Finance Head</p>
            <p className="text-slate-600 mt-1">High-value RTGS & bulk batches require two independent authorizers.</p>
          </div>
          <div className="p-3.5 rounded-xl border border-amber-200 bg-amber-50/50">
            <span className="font-bold text-amber-800">TIER 4 • International SWIFT</span>
            <p className="font-semibold text-slate-900 mt-1">Mandatory FEMA Compliance Checker</p>
            <p className="text-slate-600 mt-1">Verifies Purpose Code, Form 15CA/15CB & Sec 195 withholding before SWIFT MT103.</p>
          </div>
        </div>
      </div>

      {/* Pending Single Payouts Queue */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900">
            Pending Single Payout Authorizations ({pendingTxns.length})
          </h3>
          <span className="text-xs text-slate-500">
            Available Escrow: <strong className="font-mono text-slate-900">{formatINR(walletBalance)}</strong>
          </span>
        </div>

        {pendingTxns.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            All single payout instructions have been processed. Queue is clear!
          </div>
        ) : (
          <div className="space-y-3">
            {pendingTxns.map((txn) => (
              <div
                key={txn.id}
                className="p-4 rounded-xl border border-slate-200 hover:border-indigo-300 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-bold text-sm text-slate-900">{txn.id}</span>
                    <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 text-[11px] font-bold">
                      {txn.mode} • {txn.region}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[11px] font-semibold">
                      {txn.approvalLevel}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-800">{txn.beneficiary}</p>
                  <p className="text-xs text-slate-500 font-mono">
                    {txn.accountOrVpa} • Initiated by {txn.maker} ({txn.date})
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div className="text-right">
                    <p className="text-xs text-slate-500">
                      Gross: {formatINR(txn.grossAmount)} | TDS: -{formatINR(txn.tdsAmount)}
                    </p>
                    <p className="text-base font-bold font-mono text-slate-900">
                      Net Payable: {formatINR(txn.netAmount)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onRejectTxn(txn.id)}
                      className="px-3.5 py-2 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-bold hover:bg-rose-100"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => onApproveTxn(txn.id)}
                      className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-xs flex items-center gap-1.5"
                    >
                      <Check className="w-4 h-4" /> Authorize & Release
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pending Bulk Batches Queue */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900">
          Pending Bulk Payout Batches ({pendingBatches.length})
        </h3>
        {pendingBatches.length === 0 ? (
          <div className="p-6 text-center text-sm text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            No pending bulk batches awaiting authorization.
          </div>
        ) : (
          <div className="space-y-3">
            {pendingBatches.map((b) => (
              <div
                key={b.id}
                className="p-4 rounded-xl border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-sm text-slate-900">{b.id}</span>
                    <span className="text-xs font-mono text-slate-500">({b.fileName})</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    {b.validRecords} Valid Payouts • {b.failedValidation} Duplicates Blocked • Uploaded by {b.maker}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="text-right mr-2">
                    <p className="text-xs text-slate-500">Total Batch Debit</p>
                    <p className="text-base font-bold font-mono text-slate-900">
                      {formatINR(b.totalGross)}
                    </p>
                  </div>
                  <button
                    onClick={() => onOpenBatch(b)}
                    className="px-3 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50"
                  >
                    Audit Rows
                  </button>
                  <button
                    onClick={() => onApproveBatch(b.id)}
                    className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700"
                  >
                    Approve Bulk Batch
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Exception, Pending & Reversal Handling SOP */}
      <div className="bg-slate-900 text-slate-200 rounded-2xl p-6 text-xs grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <h4 className="font-bold text-white mb-1">Insufficient Escrow Balance Handling</h4>
          <p className="text-slate-400 leading-relaxed">
            Transactions exceeding live City Union Bank Escrow balance are automatically placed in{' '}
            <span className="text-amber-300 font-semibold">INSUFFICIENT_FUNDS_HOLD</span> without failing API calls, and auto-resume once treasury top-up settles.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-white mb-1">Pending / Deemed Approved SLA</h4>
          <p className="text-slate-400 leading-relaxed">
            If NPCI/RBI returns <code className="text-indigo-300">PENDING</code>, Payzon Poller queries status at T+5m, T+30m, and T+2h. Unconfirmed IMPS/UPI auto-reconciles at T+1 banking cycle.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-white mb-1">Failed Transaction & Reversal Resolution</h4>
          <p className="text-slate-400 leading-relaxed">
            On bank rejection (e.g., Frozen Account / Invalid IFSC), net amount + fee is auto-credited back to Prefunded Wallet within 15 minutes with webhook <code className="text-emerald-300">payout.reversed</code>.
          </p>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. QR CODES & PAYMENT LINKS MODULE (NEWS MEDIA COLLECTIONS)
// ============================================================================

function QrAndLinksModule({ links, onCreateLink, onSimulatePayment }) {
  const [title, setTitle] = useState('Classified & Display Ad Campaign - MP Edition');
  const [advertiser, setAdvertiser] = useState('Narmada Valley Developers');
  const [linkedPublisher, setLinkedPublisher] = useState('Dainik Malwa Prakashan Pvt Ltd');
  const [type, setType] = useState('DYNAMIC_QR_AND_LINK');
  const [amountMode, setAmountMode] = useState('FIXED');
  const [amount, setAmount] = useState('55000');
  const [expiryHours, setExpiryHours] = useState('48');

  const handleCreate = (e) => {
    e.preventDefault();
    const id = `PLNK-PZ-${Math.floor(7750 + Math.random() * 200)}`;
    const amtNum = parseFloat(amount) || 10000;
    const newLink = {
      id,
      title,
      advertiser,
      linkedPublisher,
      type,
      amountMode,
      amount: amtNum,
      expiresAt: amountMode === 'CUSTOMER_DEFINED' ? 'Perpetual / Static QR' : `In ${expiryHours} Hours`,
      status: 'ACTIVE',
      url: `https://pay.payzonindia.com/l/${id.toLowerCase()}`,
      upiString: `upi://pay?pa=payzon.${id.toLowerCase()}@cub&pn=Payzonindia%20Private%20Limited&am=${amtNum}&cu=INR&tn=${id}`
    };
    onCreateLink(newLink);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Link & QR Generator Form */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Generate Media Ad-Collection QR & Payment Link
            </h2>
            <p className="text-xs text-slate-500">
              Collect advertiser & subscription payments directly into Payzonindia Nodal Escrow with auto-publisher tagging
            </p>
          </div>

          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Campaign / Invoice Purpose
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Advertiser / Payer Name
                </label>
                <input
                  type="text"
                  value={advertiser}
                  onChange={(e) => setAdvertiser(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Collection Instrument Type
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold bg-white"
                >
                  <option value="DYNAMIC_QR_AND_LINK">Dynamic QR + Payment Link</option>
                  <option value="STATIC_QR_AND_LINK">Static QR (Multi-Use Desk)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Amount Rule
                </label>
                <select
                  value={amountMode}
                  onChange={(e) => setAmountMode(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold bg-white"
                >
                  <option value="FIXED">Fixed Invoice Amount</option>
                  <option value="CUSTOMER_DEFINED">Customer-Defined Amount</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {amountMode === 'FIXED' ? 'Invoice Amount (INR)' : 'Suggested Default (INR)'}
                </label>
                <input
                  type="number"
                  min="10"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 font-mono text-sm font-bold"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Target News Publisher / Settlement Tag
                </label>
                <input
                  type="text"
                  value={linkedPublisher}
                  onChange={(e) => setLinkedPublisher(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Link Expiration Window (Hours)
                </label>
                <input
                  type="number"
                  value={expiryHours}
                  onChange={(e) => setExpiryHours(e.target.value)}
                  disabled={amountMode === 'CUSTOMER_DEFINED'}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm disabled:bg-slate-50"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 shadow-sm flex items-center gap-2"
              >
                <QrCode className="w-4 h-4" /> Generate Dynamic QR & Link
              </button>
            </div>
          </form>
        </div>

        {/* Live Rendered BharatQR / UPI Graphic Card */}
        <div className="bg-slate-950 text-white rounded-2xl p-6 flex flex-col items-center justify-between text-center border border-slate-800">
          <div className="w-full flex items-center justify-between text-xs">
            <span className="font-bold text-emerald-400">BHARAT QR / UPI INTENT</span>
            <span className="font-mono text-slate-400">MDR: 0.25%</span>
          </div>

          <div className="my-4 bg-white p-4 rounded-2xl shadow-lg">
            {/* Crisp Deterministic Vector QR Matrix */}
            <svg viewBox="0 0 100 100" className="w-36 h-36 text-slate-900">
              <rect x="0" y="0" width="100" height="100" fill="#ffffff" />
              <path
                fill="currentColor"
                d="M10,10 h25 v25 h-25 z M15,15 v15 h15 v-15 z M19,19 h7 v7 h-7 z
                   M65,10 h25 v25 h-25 z M70,15 v15 h15 v-15 z M74,19 h7 v7 h-7 z
                   M10,65 h25 v25 h-25 z M15,70 v15 h15 v-15 z M19,74 h7 v7 h-7 z
                   M42,12 h6 v6 h-6 z M52,18 h6 v12 h-6 z M42,32 h10 v6 h-10 z
                   M12,44 h12 v6 h-12 z M30,42 h8 v14 h-8 z M46,46 h12 v12 h-12 z
                   M66,44 h10 v6 h-10 z M82,42 h8 v14 h-8 z M44,66 h6 v12 h-6 z
                   M56,64 h14 v6 h-14 z M76,66 h14 v8 h-14 z M58,78 h10 v12 h-10 z
                   M74,80 h16 v10 h-16 z"
              />
            </svg>
          </div>

          <div className="space-y-1">
            <p className="text-sm font-bold">{COMPANY_PROFILE.legalName}</p>
            <p className="text-xs font-mono text-indigo-300">payzonmedia.7741@cub</p>
            <p className="text-[11px] text-slate-400">
              Auto-reconciles via UTR callback to Escrow A/C 510909010428799
            </p>
          </div>
        </div>
      </div>

      {/* Active Links & QR Registry with Payment Simulator */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900">Active Payment Links & QR Registry</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {links.map((l) => (
            <div key={l.id} className="p-4 rounded-xl border border-slate-200 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-indigo-700">{l.id}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                    {l.status} • {l.expiresAt}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 mt-1">{l.title}</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Advertiser: <strong className="text-slate-700">{l.advertiser}</strong> • Tag: {l.linkedPublisher}
                </p>
                <p className="text-[11px] font-mono text-slate-500 bg-slate-50 px-2.5 py-1.5 rounded-lg mt-2 truncate">
                  {l.url}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <div>
                  <span className="text-[11px] text-slate-400 block">{l.amountMode}</span>
                  <span className="font-mono font-bold text-sm text-slate-900">
                    {formatINR(l.amount)}
                  </span>
                </div>
                <button
                  onClick={() => onSimulatePayment(l, l.amount)}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5" /> Simulate Customer Payment
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. TAXATION, MDR & CHARGES CALCULATOR MODULE
// ============================================================================

function TaxAndMdrModule() {
  const [simAmount, setSimAmount] = useState('100000');
  const [simChannel, setSimChannel] = useState('Payment Link (Cards/NB)');
  const [simTds, setSimTds] = useState('194C_CORP');

  const simulation = useMemo(() => {
    const gross = parseFloat(simAmount) || 0;
    const mdrRule = MDR_SCHEDULE.find((m) => m.method === simChannel) || MDR_SCHEDULE[0];
    const tdsRule = TDS_SECTIONS.find((t) => t.id === simTds) || TDS_SECTIONS[0];

    const mdrAmt = +(gross * (mdrRule.mdrPct / 100) + mdrRule.fixedFee).toFixed(2);
    const gstOnMdr = +(mdrAmt * 0.18).toFixed(2);
    const tdsAmt = +(gross * tdsRule.rate).toFixed(2);
    const netSettlement = Math.max(0, +(gross - mdrAmt - gstOnMdr - tdsAmt).toFixed(2));

    return {
      gross,
      mdrRule,
      tdsRule,
      mdrAmt,
      gstOnMdr,
      tdsAmt,
      netSettlement
    };
  }, [simAmount, simChannel, simTds]);

  return (
    <div className="space-y-6">
      {/* Interactive Net Settlement & Statutory Simulator */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-900">
            Interactive MDR, GST & TDS Net Settlement Simulator
          </h2>
          <p className="text-xs text-slate-500">
            Verify exact statutory deductions, GST @ 18% on gateway/bank service fees, and net payable calculation
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Transaction Gross Amount (INR)
              </label>
              <input
                type="number"
                min="1"
                value={simAmount}
                onChange={(e) => setSimAmount(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-base font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Payment / Payout Channel
              </label>
              <select
                value={simChannel}
                onChange={(e) => setSimChannel(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold bg-white"
              >
                {MDR_SCHEDULE.map((m) => (
                  <option key={m.method} value={m.method}>
                    {m.method} ({m.mdrPct}% + ₹{m.fixedFee})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Applicable TDS Section
              </label>
              <select
                value={simTds}
                onChange={(e) => setSimTds(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold bg-white"
              >
                {TDS_SECTIONS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1.5">
              <p className="font-bold text-slate-800">Indian Statutory Tax Rules Applied:</p>
              <p>
                • <strong>GST (18%):</strong> Levied strictly on Payzon MDR / Bank channel fee (SAC 997159), eligible for Input Tax Credit (ITC) under GSTIN {COMPANY_PROFILE.gstin}.
              </p>
              <p>
                • <strong>Income Tax TDS:</strong> Computed on Gross Invoice Value prior to fee deduction per CBDT guidelines; Form 16A generated quarterly under TAN {COMPANY_PROFILE.tan}.
              </p>
            </div>
          </div>

          {/* Calculated Output Card */}
          <div className="bg-slate-900 text-white rounded-2xl p-5 space-y-2.5 text-xs">
            <p className="text-[11px] uppercase tracking-wider text-indigo-300 font-bold">
              Computed Accounting Voucher
            </p>
            <div className="flex justify-between py-1">
              <span className="text-slate-300">Gross Transaction</span>
              <span className="font-mono font-bold">{formatINR(simulation.gross)}</span>
            </div>
            <div className="flex justify-between py-1 text-slate-300">
              <span>
                MDR / Fee ({simulation.mdrRule.mdrPct}% + ₹{simulation.mdrRule.fixedFee})
              </span>
              <span className="font-mono">- {formatINR(simulation.mdrAmt)}</span>
            </div>
            <div className="flex justify-between py-1 text-slate-300">
              <span>GST @ 18% on MDR/Fee</span>
              <span className="font-mono">- {formatINR(simulation.gstOnMdr)}</span>
            </div>
            <div className="flex justify-between py-1 text-rose-300">
              <span>TDS ({(simulation.tdsRule.rate * 100).toFixed(1)}%)</span>
              <span className="font-mono">- {formatINR(simulation.tdsAmt)}</span>
            </div>
            <div className="border-t border-slate-800 pt-2.5 flex justify-between items-baseline">
              <span className="font-bold text-sm">Net Settlement</span>
              <span className="font-mono font-bold text-lg text-emerald-400">
                {formatINR(simulation.netSettlement)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Complete MDR & Channel Tariff Schedule */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <h3 className="text-base font-bold text-slate-900 mb-4">
          Payzonindia Commercial MDR, Payout Charges & Settlement Schedule
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-y border-slate-200">
              <tr>
                <th className="p-3">Payment / Payout Mode</th>
                <th className="p-3">Flow Category</th>
                <th className="p-3 text-right">MDR %</th>
                <th className="p-3 text-right">Fixed Charge</th>
                <th className="p-3 text-right">GST on Fee</th>
                <th className="p-3">Transaction Limit</th>
                <th className="p-3">Settlement Cycle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MDR_SCHEDULE.map((row) => (
                <tr key={row.method} className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-slate-900">{row.method}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                        row.category.includes('Collection')
                          ? 'bg-emerald-50 text-emerald-700'
                          : row.category.includes('Cross-Border')
                          ? 'bg-purple-50 text-purple-700'
                          : 'bg-indigo-50 text-indigo-700'
                      }`}
                    >
                      {row.category}
                    </span>
                  </td>
                  <td className="p-3 text-right font-mono font-semibold">{row.mdrPct.toFixed(2)}%</td>
                  <td className="p-3 text-right font-mono">{formatINR(row.fixedFee)}</td>
                  <td className="p-3 text-right font-mono text-slate-500">18.00%</td>
                  <td className="p-3 font-mono text-slate-700">{row.limit}</td>
                  <td className="p-3 font-semibold text-slate-700">{row.settlement}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 7. REPORTS, MDR STATEMENT & BANK RECONCILIATION MODULE
// ============================================================================

function ReportsAndReconModule({ transactions, walletBalance, onOpenReceipt }) {
  const [reportFilter, setReportFilter] = useState('ALL'); // ALL | PAYOUT | COLLECTION | INTERNATIONAL | TDS | FAILED
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTxns = useMemo(() => {
    return transactions.filter((t) => {
      if (reportFilter === 'PAYOUT' && t.direction !== 'PAYOUT') return false;
      if (reportFilter === 'COLLECTION' && t.direction !== 'COLLECTION') return false;
      if (reportFilter === 'INTERNATIONAL' && t.region !== 'INTERNATIONAL') return false;
      if (reportFilter === 'TDS' && (!t.tdsAmount || t.tdsAmount <= 0)) return false;
      if (reportFilter === 'FAILED' && t.status !== 'FAILED' && t.status !== 'REJECTED') return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          t.id.toLowerCase().includes(q) ||
          t.beneficiary.toLowerCase().includes(q) ||
          (t.utr && t.utr.toLowerCase().includes(q)) ||
          t.mode.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [transactions, reportFilter, searchQuery]);

  // Export Full MDR & Statutory Report CSV with all requested columns
  const handleExportMdrReport = () => {
    const exportRows = filteredTxns.map((t) => ({
      Transaction_ID: t.id,
      Transaction_Date: t.date,
      Direction: t.direction,
      Region: t.region,
      Beneficiary_Or_Payer: t.beneficiary,
      Payment_Method: t.mode,
      Gross_Transaction_Amount: t.grossAmount,
      MDR_Percentage: `${t.mdrPct || 0}%`,
      MDR_Amount: t.mdrAmount || 0,
      Gateway_Bank_Fee: t.gatewayFee || 0,
      GST_on_MDR_and_Fee: t.gstOnFee || 0,
      TDS_Section: t.tdsSection,
      TDS_Deduction: t.tdsAmount || 0,
      Net_Settlement_Amount: t.netAmount,
      Settlement_Status: t.status,
      Bank_UTR_Ref: t.utr
    }));
    downloadCSV(`Payzonindia_MDR_Tax_Ledger_${reportFilter}.csv`, exportRows);
  };

  return (
    <div className="space-y-6">
      {/* Bank Reconciliation Summary Banner (City Union Bank) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-700">
            <Landmark className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900">
                City Union Bank Escrow Reconciliation
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
                RECONCILED • ZERO VARIANCE
              </span>
            </div>
            <p className="text-xs text-slate-500 font-mono">
              A/C: 510909010428799 • IFSC: CIUB0000393 (Bhopal Branch) • Live Bank Feed Synced
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 text-xs">
          <div>
            <p className="text-slate-500">CUB Closing Ledger</p>
            <p className="font-mono font-bold text-sm text-slate-900">{formatINR(walletBalance)}</p>
          </div>
          <div>
            <p className="text-slate-500">Payzon Switch Balance</p>
            <p className="font-mono font-bold text-sm text-emerald-700">{formatINR(walletBalance)}</p>
          </div>
          <div>
            <p className="text-slate-500">Unreconciled Diff</p>
            <p className="font-mono font-bold text-sm text-slate-900">₹0.00</p>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search Controls */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'ALL', label: 'Master Ledger' },
              { id: 'PAYOUT', label: 'Single & Bulk Payouts' },
              { id: 'COLLECTION', label: 'QR & Link Collections' },
              { id: 'INTERNATIONAL', label: 'International SWIFT' },
              { id: 'TDS', label: 'TDS Deduction Report' },
              { id: 'FAILED', label: 'Failed / Reversals' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setReportFilter(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  reportFilter === tab.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Txn ID, UTR, Name..."
                className="pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs w-52 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <button
              onClick={handleExportMdrReport}
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" /> Export MDR & Tax CSV
            </button>
          </div>
        </div>

        {/* Full MDR & Statutory Ledger Table */}
        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3">Txn ID & Date</th>
                <th className="p-3">Beneficiary / Payer</th>
                <th className="p-3">Method</th>
                <th className="p-3 text-right">Gross Amt</th>
                <th className="p-3 text-right">MDR % / Amt</th>
                <th className="p-3 text-right">GST (18%)</th>
                <th className="p-3 text-right">TDS Deduction</th>
                <th className="p-3 text-right">Net Settlement</th>
                <th className="p-3">Status / UTR</th>
                <th className="p-3 text-right">Voucher</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTxns.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50">
                  <td className="p-3">
                    <p className="font-mono font-bold text-slate-900">{t.id}</p>
                    <p className="text-[11px] text-slate-400">{t.date}</p>
                  </td>
                  <td className="p-3">
                    <p className="font-semibold text-slate-900 max-w-[190px] truncate">{t.beneficiary}</p>
                    <p className="text-[11px] text-slate-500">
                      {t.direction} • {t.region}
                    </p>
                  </td>
                  <td className="p-3 font-semibold text-slate-700">{t.mode}</td>
                  <td className="p-3 text-right font-mono">{formatINR(t.grossAmount)}</td>
                  <td className="p-3 text-right font-mono text-slate-600">
                    {t.mdrPct}% ({formatINR((t.mdrAmount || 0) + (t.gatewayFee || 0))})
                  </td>
                  <td className="p-3 text-right font-mono text-slate-600">
                    {formatINR(t.gstOnFee || 0)}
                  </td>
                  <td className="p-3 text-right font-mono text-rose-600">
                    {t.tdsAmount > 0 ? `-${formatINR(t.tdsAmount)}` : '₹0.00'}
                  </td>
                  <td className="p-3 text-right font-mono font-bold text-slate-900">
                    {formatINR(t.netAmount)}
                  </td>
                  <td className="p-3">
                    <StatusBadge status={t.status} />
                    <p className="text-[10px] font-mono text-slate-400 mt-0.5">{t.utr}</p>
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => onOpenReceipt(t)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-50 text-indigo-700 font-semibold"
                    >
                      PDF/View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 8. COMPANY KYC DOCUMENTATION & PAYZON API / WEBHOOK CONSOLE MODULE
// ============================================================================

function KycAndApiModule({ environment, onTriggerWebhookTest }) {
  const [showSecretKey, setShowSecretKey] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState('https://erp.payzonindia.com/api/v2/payzon/callback');
  const [selectedPayloadType, setSelectedPayloadType] = useState('payout.processed');

  const apiKey =
    environment === 'PRODUCTION'
      ? 'pz_live_9948201948201948a8f92c11'
      : 'pz_test_sandbox_4410928410f92b01';
  const apiSecret =
    environment === 'PRODUCTION'
      ? 'sk_live_CUB510909010428799_SEC9921'
      : 'sk_test_SANDBOX_MOCK_SECRET_7741';

  const webhookPayloads = {
    'payment.captured': {
      event: 'payment.captured',
      environment,
      merchant_id: COMPANY_PROFILE.aggregatorLicense.merchantId,
      timestamp: '2026-11-21T14:54:12+05:30',
      data: {
        txn_id: 'TXN-PZ-90838',
        instrument: 'DYNAMIC_QR',
        gross_amount_inr: 125000.0,
        mdr_pct: 0.25,
        mdr_amount_inr: 312.5,
        gst_on_mdr_inr: 56.25,
        net_escrow_credit_inr: 124631.25,
        bank_utr: 'CUBR20261121009482',
        escrow_account: '510909010428799'
      }
    },
    'payout.processed': {
      event: 'payout.processed',
      environment,
      merchant_id: COMPANY_PROFILE.aggregatorLicense.merchantId,
      timestamp: '2026-11-21T14:54:19+05:30',
      data: {
        payout_id: 'TXN-PZ-90839',
        beneficiary_name: 'Anirudh Sharma',
        mode: 'UPI',
        vpa: 'anirudh.press@okaxis',
        gross_amount_inr: 18500.0,
        tds_section: '194J',
        tds_deducted_inr: 1850.0,
        gateway_fee_incl_gst_inr: 3.54,
        net_disbursed_inr: 16646.46,
        utr: '632519482011',
        status: 'SETTLED'
      }
    },
    'payout.reversed': {
      event: 'payout.reversed',
      environment,
      merchant_id: COMPANY_PROFILE.aggregatorLicense.merchantId,
      timestamp: '2026-11-21T14:54:25+05:30',
      data: {
        payout_id: 'TXN-PZ-90836',
        beneficiary_name: 'Bundelkhand News Network',
        mode: 'NEFT',
        refunded_to_escrow_inr: 41157.05,
        npci_reason_code: '52',
        reason_desc: 'Beneficiary Account Frozen / Dormant',
        escrow_account: '510909010428799'
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Verified Corporate & Banking KYC Dossier */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                Corporate KYC & Settlement Bank Dossier
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1">
                <BadgeCheck className="w-3.5 h-3.5" /> RBI PA-PG KYC VERIFIED
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Registered entity records onboarded with Payzon India Switch & City Union Bank
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <p className="text-[11px] font-bold uppercase text-indigo-700">1. Corporate Registration</p>
            <p className="font-bold text-sm text-slate-900">{COMPANY_PROFILE.legalName}</p>
            <p className="text-slate-600">
              CIN: <span className="font-mono font-semibold text-slate-800">{COMPANY_PROFILE.cin}</span>
            </p>
            <p className="text-slate-600">COI Certificate: <span className="text-emerald-700 font-semibold">Verified (MCA21)</span></p>
            <p className="text-slate-600">Website: <span className="text-indigo-600">{COMPANY_PROFILE.website}</span></p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <p className="text-[11px] font-bold uppercase text-indigo-700">2. Tax & Statutory IDs</p>
            <p className="text-slate-600">
              Corporate PAN: <span className="font-mono font-bold text-slate-900">{COMPANY_PROFILE.pan}</span>
            </p>
            <p className="text-slate-600">
              GSTIN (MP): <span className="font-mono font-bold text-slate-900">{COMPANY_PROFILE.gstin}</span>
            </p>
            <p className="text-slate-600">
              TDS TAN: <span className="font-mono font-bold text-slate-900">{COMPANY_PROFILE.tan}</span>
            </p>
            <p className="text-emerald-700 font-semibold">NSDL & GSTN Active Status Confirmed</p>
          </div>

          <div className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-200 space-y-1.5">
            <p className="text-[11px] font-bold uppercase text-indigo-800">3. Primary Escrow Bank A/C</p>
            <p className="font-bold text-sm text-slate-900">{COMPANY_PROFILE.bankAccount.accountName}</p>
            <p className="text-slate-700">
              A/C No: <span className="font-mono font-bold text-slate-950">{COMPANY_PROFILE.bankAccount.accountNumber}</span>
            </p>
            <p className="text-slate-700">
              IFSC: <span className="font-mono font-bold text-indigo-800">{COMPANY_PROFILE.bankAccount.ifsc}</span> • {COMPANY_PROFILE.bankAccount.bankName}
            </p>
            <p className="text-slate-600">{COMPANY_PROFILE.bankAccount.branch}</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <p className="text-[11px] font-bold uppercase text-indigo-700">4. Registered Office</p>
            <p className="font-semibold text-slate-800">{COMPANY_PROFILE.registeredAddress}</p>
            <p className="text-slate-500">Electricity Bill & Rent/Ownership Deed Verified</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <p className="text-[11px] font-bold uppercase text-indigo-700">5. Authorized Signatory</p>
            <p className="font-bold text-slate-900">{COMPANY_PROFILE.authorizedSignatory.name}</p>
            <p className="text-slate-600">
              {COMPANY_PROFILE.authorizedSignatory.designation} (DIN: {COMPANY_PROFILE.authorizedSignatory.din})
            </p>
            <p className="text-emerald-700 font-semibold">{COMPANY_PROFILE.authorizedSignatory.kycStatus}</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <p className="text-[11px] font-bold uppercase text-indigo-700">6. Cancelled Cheque & PA Agreement</p>
            <p className="text-slate-700 font-mono">{COMPANY_PROFILE.bankAccount.chequeRef}</p>
            <p className="text-slate-600">{COMPANY_PROFILE.aggregatorLicense.partner}</p>
            <p className="text-emerald-700 font-semibold">Board Resolution & Master Service Agreement Signed</p>
          </div>
        </div>
      </div>

      {/* Payzon India API Credentials & Webhook Console */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-indigo-600" /> Payzon India API Credentials ({environment})
            </h3>
            <span className="text-[11px] font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-700">
              Auth: HMAC-SHA256 + mTLS
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-600 mb-1">Base API Endpoint</label>
              <input
                type="text"
                readOnly
                value={
                  environment === 'PRODUCTION'
                    ? 'https://api.payzonindia.com/v2/payouts'
                    : 'https://sandbox-api.payzonindia.com/v2/payouts'
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-800"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-600 mb-1">Merchant Client Key (X-PZ-KEY)</label>
              <input
                type="text"
                readOnly
                value={apiKey}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-800"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-600 mb-1">API Secret Key (X-PZ-SIGNATURE)</label>
              <div className="flex gap-2">
                <input
                  type={showSecretKey ? 'text' : 'password'}
                  readOnly
                  value={apiSecret}
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-800"
                />
                <button
                  type="button"
                  onClick={() => setShowSecretKey(!showSecretKey)}
                  className="px-3 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50"
                >
                  {showSecretKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-600 mb-1">Webhook Callback URL</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={webhookUrl}
                  onChange={(e) => setWebhookUrl(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-300 font-mono text-slate-800"
                />
                <button
                  type="button"
                  onClick={() => onTriggerWebhookTest(selectedPayloadType)}
                  className="px-3.5 py-2 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 shrink-0"
                >
                  Test Webhook
                </button>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600">
              <strong>Whitelisted Server IPs:</strong> 103.148.22.14, 103.148.22.15 •{' '}
              <strong>Tech Support Escalation:</strong> integration-support@payzonindia.com (24x7 NOC)
            </div>
          </div>
        </div>

        {/* Live Webhook & Settlement JSON Inspector */}
        <div className="bg-slate-950 text-slate-200 rounded-2xl p-6 border border-slate-800 flex flex-col justify-between space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-white flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-emerald-400" /> Webhook Callback Payload Spec
            </span>
            <div className="flex gap-1">
              {Object.keys(webhookPayloads).map((ev) => (
                <button
                  key={ev}
                  onClick={() => setSelectedPayloadType(ev)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold ${
                    selectedPayloadType === ev
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  {ev}
                </button>
              ))}
            </div>
          </div>

          <pre className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
            {JSON.stringify(webhookPayloads[selectedPayloadType], null, 2)}
          </pre>

          <p className="text-[11px] text-slate-400">
            All callbacks include <code className="text-indigo-300">X-Payzon-Signature</code> HMAC-SHA256 header and retry exponentially (1m, 5m, 15m, 1h) until HTTP 200 OK is acknowledged.
          </p>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SHARED STATUS BADGE COMPONENT
// ============================================================================

function StatusBadge({ status }) {
  const styles = {
    SETTLED: 'bg-emerald-100 text-emerald-800',
    PENDING_APPROVAL: 'bg-amber-100 text-amber-800',
    FAILED: 'bg-rose-100 text-rose-800',
    REJECTED: 'bg-rose-100 text-rose-800',
    COMPLETED_PARTIAL: 'bg-indigo-100 text-indigo-800'
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
        styles[status] || 'bg-slate-100 text-slate-700'
      }`}
    >
      {status.replace(/_/g, ' ')}
    </span>
  );
}