import type { Locale } from './translations';

export const complaintTranslations: Record<Locale, {
  name: string; email: string; order: string; subject: string; description: string; attempts: string;
  namePlaceholder: string; emailPlaceholder: string; orderPlaceholder: string; subjectPlaceholder: string; descriptionPlaceholder: string;
  nameError: string; emailError: string; orderError: string; subjectError: string; descriptionError: string; attemptsError: string;
  submit: string; submitting: string; success: string; ticketLabel: string; copy: string; copied: string; copyError: string;
  returnCustomer: string; validationError: string; unavailable: string; storageError: string; unknown: string;
}> = {
  en: {
    name: 'Full name', email: 'Email address', order: 'Order ID', subject: 'Complaint subject', description: 'Complaint description', attempts: 'Previous contact attempts',
    namePlaceholder: 'Enter your full name', emailPlaceholder: 'name@example.com', orderPlaceholder: 'Enter your order ID', subjectPlaceholder: 'Briefly describe the issue', descriptionPlaceholder: 'Tell us what happened',
    nameError: 'Enter a name between 2 and 100 characters.', emailError: 'Enter a valid email address (up to 254 characters).', orderError: 'Enter an order ID of 4–30 characters without spaces.', subjectError: 'Enter a subject between 3 and 150 characters.', descriptionError: 'Enter a description between 10 and 5,000 characters.', attemptsError: 'Enter a whole number between 0 and 99.',
    submit: 'Submit complaint', submitting: 'Submitting…', success: 'Your complaint has been submitted.', ticketLabel: 'Your ticket ID', copy: 'Copy ticket ID', copied: 'Copied', copyError: 'Unable to copy. Please select and copy the ticket ID.', returnCustomer: 'Return to customer service', validationError: 'Please check your information and try again.', unavailable: 'We cannot process your complaint right now. Please try again later.', storageError: 'Your complaint could not be saved. Please try again later.', unknown: 'The request timed out or the response could not be confirmed. Your complaint may have been submitted. Please contact customer service before submitting again to avoid duplicates.',
  },
  ar: {
    name: 'الاسم الكامل', email: 'البريد الإلكتروني', order: 'رقم الطلب', subject: 'موضوع الشكوى', description: 'تفاصيل الشكوى', attempts: 'محاولات التواصل السابقة',
    namePlaceholder: 'أدخل اسمك الكامل', emailPlaceholder: 'name@example.com', orderPlaceholder: 'أدخل رقم الطلب', subjectPlaceholder: 'صف المشكلة بإيجاز', descriptionPlaceholder: 'أخبرنا بما حدث',
    nameError: 'أدخل اسماً يتراوح بين حرفين و100 حرف.', emailError: 'أدخل بريداً إلكترونياً صالحاً لا يزيد على 254 حرفاً.', orderError: 'أدخل رقم طلب من 4 إلى 30 حرفاً دون مسافات.', subjectError: 'أدخل موضوعاً يتراوح بين 3 و150 حرفاً.', descriptionError: 'أدخل وصفاً يتراوح بين 10 و5000 حرف.', attemptsError: 'أدخل عدداً صحيحاً بين 0 و99.',
    submit: 'إرسال الشكوى', submitting: 'جارٍ الإرسال…', success: 'تم إرسال شكواك بنجاح.', ticketLabel: 'رقم الشكوى', copy: 'نسخ رقم الشكوى', copied: 'تم النسخ', copyError: 'تعذر النسخ. يرجى تحديد رقم الشكوى ونسخه.', returnCustomer: 'العودة إلى خدمة العملاء', validationError: 'يرجى التحقق من البيانات والمحاولة مرة أخرى.', unavailable: 'لا يمكن معالجة شكواك حالياً. يرجى المحاولة لاحقاً.', storageError: 'تعذر حفظ شكواك. يرجى المحاولة لاحقاً.', unknown: 'انتهت مهلة الطلب أو تعذر تأكيد الاستجابة، وقد تكون شكواك أُرسلت. يرجى التواصل مع خدمة العملاء قبل إعادة الإرسال لتجنب التكرار.',
  },
};
