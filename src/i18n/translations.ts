export type Language = 'ar' | 'en';

export interface SiteDictionary {
  about: {
    kicker: string;
    titlePrefix: string;
    titleHighlight: string;
    p1Bold: string;
    p1Rest: string;
    p2: string;
    services: {
      title: string;
      desc: string;
      icon: 'code' | 'smartphone' | 'palette' | 'cloud' | 'workflow' | 'brain';
    }[];
  };
  teamSection: {
    kicker: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    photoAltPrefix: string;
  };
}

export const translations: Record<Language, SiteDictionary> = {
  ar: {
    about: {
      kicker: 'عن فيارا تك',
      titlePrefix: 'هندسة برمجية تصنع',
      titleHighlight: 'تميّزًا رقميًا حقيقيًا.',
      p1Bold: 'فيارا تك (VIAARA TECH)',
      p1Rest:
        ' شركة متخصصة في تطوير الحلول البرمجية المؤسسية، نحول تحديات التشغيل المعقدة إلى منتجات رقمية سلسة وآمنة وقابلة للتوسع.',
      p2: 'نعمل منذ عام 2021 على بناء أنظمة تشغيل وتطبيقات مخصصة لكبرى الشركات والمطورين العقاريين، ونجمع بين الخبرة الهندسية العميقة وفهم تفاصيل العمل الميداني — من مرحلة التحليل والتصميم وحتى التشغيل والدعم المستمر.',
      services: [
        {
          title: 'برمجيات مخصصة للمشروعات',
          desc: 'أنظمة مرنة مصممة خصيصًا لتتوافق مع دورة العمل الفعلية داخل إدارات المبيعات والتسليم.',
          icon: 'code',
        },
        {
          title: 'تطبيقات الويب والموبايل',
          desc: 'تطبيقات سريعة تعمل بسلاسة على iOS وAndroid والويب لمتابعة الفرق الميدانية والمكتبية.',
          icon: 'smartphone',
        },
        {
          title: 'تصميم تجربة وواجهة المستخدم',
          desc: 'واجهات عربية واضحة ومريحة للعين ترفع سرعة الإنجاز وتقلل أخطاء الإدخال اليومية.',
          icon: 'palette',
        },
        {
          title: 'البنية السحابية والتكامل',
          desc: 'ربط آمن ومستقر مع أنظمة ERP وCRM وإدارة علاقات العملاء وقواعد البيانات الحالية.',
          icon: 'cloud',
        },
        {
          title: 'الأتمتة واستمرارية التشغيل',
          desc: 'بيئات نشر مؤتمتة وإدارة تشغيلية تضمن استقرار المنصة أثناء ذروة الإطلاقات العقارية.',
          icon: 'workflow',
        },
        {
          title: 'الذكاء الاصطناعي وتحليل البيانات',
          desc: 'تنبيهات استباقية ومؤشرات أداء ذكية تساعد الإدارة على رصد الاختناقات قبل حدوثها.',
          icon: 'brain',
        },
      ],
    },
    teamSection: {
      kicker: 'فريق الهندسة والتصميم',
      titlePrefix: 'شغف بالتنفيذ الدقيق،',
      titleHighlight: 'وتصميم يخدم الأعمال.',
      subtitle:
        'مهندسو برمجيات ومصممو تجربة مستخدم يعملون معًا لبناء منصات تشغيل موثوقة وسريعة الاستجابة لكبرى شركات التطوير العقاري.',
      photoAltPrefix: 'صورة',
    },
  },
  en: {
    about: {
      kicker: 'About VIAARA TECH',
      titlePrefix: 'Software engineering built for',
      titleHighlight: 'measurable operational impact.',
      p1Bold: 'VIAARA TECH',
      p1Rest:
        ' is an enterprise software engineering studio turning complex field and commercial workflows into fast, secure, and scalable digital products.',
      p2: 'Since 2021, we have architected bespoke operating platforms and mobile apps for leading enterprises and real estate developers—combining deep engineering rigor with practical field understanding from discovery to rollout and ongoing support.',
      services: [
        {
          title: 'Custom Enterprise Software',
          desc: 'Flexible platforms tailored to match the exact reservation, contract, and handover workflows inside your teams.',
          icon: 'code',
        },
        {
          title: 'Web & Mobile Applications',
          desc: 'High-speed iOS, Android, and web apps keeping site engineers and sales offices aligned on the move.',
          icon: 'smartphone',
        },
        {
          title: 'Product & UX Design',
          desc: 'Intuitive bilingual interfaces engineered for clarity, faster execution, and minimal input errors.',
          icon: 'palette',
        },
        {
          title: 'Cloud Infrastructure & Integrations',
          desc: 'Secure, resilient API integrations connecting seamlessly with your existing ERP, CRM, and client databases.',
          icon: 'cloud',
        },
        {
          title: 'Automation & Reliability',
          desc: 'Automated deployment pipelines and resilient cloud operations built to handle peak launch demand.',
          icon: 'workflow',
        },
        {
          title: 'AI & Operational Analytics',
          desc: 'Proactive bottleneck alerts and smart KPIs that help leadership spot delays before they affect handover.',
          icon: 'brain',
        },
      ],
    },
    teamSection: {
      kicker: 'Engineering & Design Team',
      titlePrefix: 'Driven by craft,',
      titleHighlight: 'engineered for scale.',
      subtitle:
        'Software engineers and product designers partnering closely to ship reliable, high-speed operational platforms for leading real estate developers.',
      photoAltPrefix: 'Portrait of',
    },
  },
};
