
export const translations = {
  en: {
    brand: 'Alto Retail',
    support: 'Customer Service',
    navSubmit: 'Submit a complaint',
    navTrack: 'Track a complaint',
    language: 'العربية',

    title: 'How can we help?',
    description: 'Choose the service you need.',

    submitTitle: 'Submit a complaint',
    submitDescription:
      'Tell us about an issue with your order or shopping experience.',

    trackTitle: 'Track a complaint',
    trackDescription:
      'Online complaint tracking is not available yet.',

    open: 'Continue',
    footer: 'Powered by',
    returnToPortal: 'Back to main portal',

    unavailable: 'This service is not available yet.',

    submitPending:
      'Online complaint submission is not yet available.',

    trackPending:
      'Online complaint tracking is not yet available.',

    back: 'Back to customer service'
  },

  ar: {
    brand: 'ألتو',
    support: 'خدمة العملاء',
    navSubmit: 'تقديم شكوى',
    navTrack: 'متابعة شكوى',
    language: 'English',

    title: 'كيف يمكننا مساعدتك؟',
    description: 'اختر الخدمة التي تحتاج إليها.',

    submitTitle: 'تقديم شكوى',
    submitDescription:
      'أخبرنا عن أي مشكلة واجهتك أثناء التسوق أو مع طلبك.',

    trackTitle: 'متابعة شكوى',
    trackDescription:
      'متابعة الشكاوى إلكترونياً غير متاحة حالياً.',

    open: 'متابعة',
    footer: 'بدعم من',
    returnToPortal: 'العودة إلى البوابة الرئيسية',

    unavailable: 'هذه الخدمة غير متاحة حاليًا.',

    submitPending:
      'خدمة تقديم الشكاوى إلكترونيًا غير متاحة حاليًا.',

    trackPending:
      'خدمة متابعة الشكاوى إلكترونيًا غير متاحة حاليًا.',

    back: 'العودة إلى خدمة العملاء'
  }
} as const;

export type Locale = keyof typeof translations;
