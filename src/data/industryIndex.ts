import { BilingualText, IndustryIconKey } from "../demo/demoTypes";

export interface IndustrySummary {
  slug: string;
  name: BilingualText;
  shortDesc: BilingualText;
  icon: IndustryIconKey;
  seo: {
    title: BilingualText;
    description: BilingualText;
    ogImage: string;
  };
  taskCount: number;
}

export const INDUSTRY_SUMMARIES: IndustrySummary[] = [
  {
    slug: 'real-estate',
    name: { ar: 'التطوير العقاري', en: 'Real Estate' },
    shortDesc: {
      ar: 'مبيعات الوحدات، التسليمات، معاينات المواقع، وخدمة العملاء.',
      en: 'Unit sales, handovers, site inspections, and customer care.',
    },
    icon: 'building2',
    seo: {
      title: {
        ar: 'فيارا تك — منصة إدارة المبيعات والتسليمات العقارية',
        en: 'Viaara Tech — Real Estate Sales & Handover Operations Demo',
      },
      description: {
        ar: 'تجربة تفاعلية لمنصة تشغيل فرق المبيعات العقارية، تسليم الفيلات، معاينة المواقع، ومتابعة العملاء لحظياً.',
        en: 'Interactive operations workspace for real estate sales, villa handovers, site inspections, and client follow-up.',
      },
      ogImage: '/og/real-estate.svg',
    },
    taskCount: 6,
  },
  {
    slug: 'cafes',
    name: { ar: 'المقاهي وسلاسل القهوة', en: 'Cafés & Coffee Chains' },
    shortDesc: {
      ar: 'معايرة الإسبريسو، سلامة الغذاء HACCP، FIFO، وطلبات الشركات.',
      en: 'Espresso calibration, HACCP hygiene, FIFO stock, and B2B orders.',
    },
    icon: 'coffee',
    seo: {
      title: {
        ar: 'فيارا تك — منصة تشغيل المقاهي وسلاسل القهوة',
        en: 'Viaara Tech — Cafés & Coffee Chains Operations Demo',
      },
      description: {
        ar: 'نظام تشغيل يومي لفروع القهوة: قوائم HACCP وFIFO، معايرة ماكينات الإسبريسو، طلبات المتجر الإلكتروني، وتوريدات الشركات.',
        en: 'Daily operations workspace for coffee chains: HACCP & FIFO audits, espresso calibration, e-store fulfillment, and corporate orders.',
      },
      ogImage: '/og/cafes.svg',
    },
    taskCount: 6,
  },
  {
    slug: 'clinics',
    name: { ar: 'المستشفيات والعيادات', en: 'Hospitals & Clinics' },
    shortDesc: {
      ar: 'تعقيم الأجهزة، متابعة المرضى، نتائج المعامل، ومكافحة العدوى.',
      en: 'Equipment sterilization, patient follow-up, lab results, infection control.',
    },
    icon: 'stethoscope',
    seo: {
      title: {
        ar: 'فيارا تك — منصة تشغيل المستشفيات وسلاسل العيادات',
        en: 'Viaara Tech — Hospitals & Clinic Chains Operations Demo',
      },
      description: {
        ar: 'إدارة يومية لفرق التمريض ومكافحة العدوى والمعامل ومتابعة المرضى عبر فروع العيادات في مصر.',
        en: 'Daily clinical operations for sterilization, infection control, lab turnaround, and patient follow-up across branches.',
      },
      ogImage: '/og/clinics.svg',
    },
    taskCount: 6,
  },
  {
    slug: 'salons',
    name: { ar: 'الصالونات ومراكز التجميل', en: 'Beauty Salons & Spas' },
    shortDesc: {
      ar: 'تأكيد المواعيد، مخزون المستحضرات، التعقيم، وجداول الخبيرات.',
      en: 'Appointment confirmations, product stock, hygiene checks, staff rosters.',
    },
    icon: 'sparkles',
    seo: {
      title: {
        ar: 'فيارا تك — منصة إدارة الصالونات النسائية ومراكز التجميل',
        en: 'Viaara Tech — Women’s Salons & Beauty Centers Operations Demo',
      },
      description: {
        ar: 'نظم حجوزات العميلات، جرد صبغات ومنتجات العناية، تعقيم الأدوات، وجداول خبيرات التجميل عبر فروعك.',
        en: 'Streamline client confirmations, hair & skincare stock, tool sanitization, and stylist schedules across salon branches.',
      },
      ogImage: '/og/salons.svg',
    },
    taskCount: 6,
  },
  {
    slug: 'restaurants',
    name: { ar: 'المطاعم والمطابخ السحابية', en: 'Restaurants & Cloud Kitchens' },
    shortDesc: {
      ar: 'نظافة المطبخ، تحضير الطلبات، استلام الموردين، وتقليل الهدر.',
      en: 'Kitchen hygiene, prep lines, supplier receiving, and waste tracking.',
    },
    icon: 'utensils',
    seo: {
      title: {
        ar: 'فيارا تك — منصة تشغيل المطاعم والمطابخ السحابية',
        en: 'Viaara Tech — Restaurants & Cloud Kitchens Operations Demo',
      },
      description: {
        ar: 'نظم خطوط تحضير المطبخ، فحص سلامة الغذاء، استلام الموردين، ومراقبة الهدر عبر فروعك والمطابخ السحابية.',
        en: 'Run kitchen hygiene checks, prep stations, supplier receiving, and food waste tracking across dine-in & cloud kitchens.',
      },
      ogImage: '/og/restaurants.svg',
    },
    taskCount: 6,
  },
  {
    slug: 'schools',
    name: { ar: 'المدارس ومراكز التدريب', en: 'Schools & Training' },
    shortDesc: {
      ar: 'القبول والتسجيل، الحضور، متابعة أولياء الأمور، والامتحانات.',
      en: 'Admissions, attendance, parent follow-up, exams, and maintenance.',
    },
    icon: 'graduationCap',
    seo: {
      title: {
        ar: 'فيارا تك — منصة تشغيل المدارس ومراكز التدريب',
        en: 'Viaara Tech — Schools & Training Centers Operations Demo',
      },
      description: {
        ar: 'تنسيق ملفات القبول، غياب الطلاب، تواصل أولياء الأمور، لجان الامتحانات، وطلبات الصيانة المدرسية.',
        en: 'Coordinate student admissions, attendance alerts, parent follow-up, exam prep, and campus facility requests.',
      },
      ogImage: '/og/schools.svg',
    },
    taskCount: 6,
  },
  {
    slug: 'hotels',
    name: { ar: 'الفنادق والمنتجعات', en: 'Hotels & Resorts' },
    shortDesc: {
      ar: 'تجهيز الغرف Housekeeping، فحص الغرف، طلبات النزلاء، والصيانة.',
      en: 'Housekeeping, room inspection, guest requests, and maintenance.',
    },
    icon: 'hotel',
    seo: {
      title: {
        ar: 'فيارا تك — منصة تشغيل الفنادق والمنتجعات السياحية',
        en: 'Viaara Tech — Hotels & Resorts Operations Demo',
      },
      description: {
        ar: 'تنسيق فوري بين الاستقبال والإشراف الداخلي Housekeeping والصيانة وتنفيذ طلبات النزلاء في فنادق مصر.',
        en: 'Instant sync between Front Desk, Housekeeping, Engineering, and Guest Services across Egyptian resorts.',
      },
      ogImage: '/og/hotels.svg',
    },
    taskCount: 6,
  },
  {
    slug: 'facility-management',
    name: { ar: 'إدارة المرافق والصيانة', en: 'Facility & Maintenance' },
    shortDesc: {
      ar: 'أوامر الشغل، الزيارات الميدانية، قطع الغيار، والالتزام بـ SLA.',
      en: 'Work orders, field visits, spare parts, and SLA compliance.',
    },
    icon: 'wrench',
    seo: {
      title: {
        ar: 'فيارا تك — منصة إدارة المرافق والصيانة الميدانية SLA',
        en: 'Viaara Tech — Facility & Maintenance Companies Operations Demo',
      },
      description: {
        ar: 'توزيع أوامر الشغل للمهندسين والفنيين، تتبع الزيارات الميدانية، صرف قطع الغيار، وضمان الالتزام بعقود الصيانة SLA.',
        en: 'Dispatch work orders, track field visits, manage spare parts, and enforce SLA compliance across commercial sites.',
      },
      ogImage: '/og/facility-management.svg',
    },
    taskCount: 6,
  },
  {
    slug: 'insurance-banking',
    name: { ar: 'التأمين والبنوك', en: 'Insurance & Banking' },
    shortDesc: {
      ar: 'معالجة المطالبات، متابعة العملاء، الشكاوى، ومراجعة الامتثال.',
      en: 'Claims processing, lead follow-up, complaints, and compliance checks.',
    },
    icon: 'landmark',
    seo: {
      title: {
        ar: 'فيارا تك — منصة تشغيل شركات التأمين والبنوك',
        en: 'Viaara Tech — Insurance & Banking Operations Demo',
      },
      description: {
        ar: 'إدارة ملفات التعويضات والمطالبات، متابعة طلبات التمويل، إغلاق شكاوى العملاء، ومراجعات الامتثال الرقابي KYC.',
        en: 'Streamline insurance claims, corporate/retail lead follow-up, complaint resolution SLAs, and KYC compliance checks.',
      },
      ogImage: '/og/insurance-banking.svg',
    },
    taskCount: 6,
  }
];

export function getIndustrySummaryBySlug(slug: string): IndustrySummary | undefined {
  return INDUSTRY_SUMMARIES.find((item) => item.slug === slug);
}
