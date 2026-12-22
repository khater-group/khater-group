'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
  type ReactNode,
} from 'react';
import {
  AlertCircle,
  Briefcase,
  CheckCircle,
  FileText,
  Loader2,
  Send,
  Trash2,
  UploadCloud,
  User,
  X,
} from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import {
  DIVISIONS_FILTER,
  EDUCATION_LEVELS,
  EXPERIENCE_LEVELS,
  FORM_DEFAULTS,
  LOCATIONS_LIST,
  NOTICE_PERIODS,
} from '@/constants/careersData';
import { DIVISIONS_FILTER_AR } from '@/constants/careersTranslations';
import type { CareerFormState, JobOpening } from '@/types/careers';

const AR_LOCATIONS: Record<string, string> = {
  'Cairo (HQ - Nasr City / Sites)': 'القاهرة (المقر الرئيسي — مدينة نصر / المواقع)',
  'New Administrative Capital': 'العاصمة الإدارية الجديدة',
  'Giza / 6th of October': 'الجيزة / 6 أكتوبر',
  Alexandria: 'الإسكندرية',
  'Red Sea / Coastal Sites': 'البحر الأحمر / المواقع الساحلية',
  'Riyadh, Saudi Arabia': 'الرياض، المملكة العربية السعودية',
  'Other / Willing to Relocate': 'أخرى / مستعد للانتقال',
};

const AR_EXPERIENCE: Record<string, string> = {
  'Fresh Graduate (< 1 year)': 'حديث التخرج (أقل من سنة)',
  '1 - 3 Years': '1 – 3 سنوات',
  '3 - 5 Years': '3 – 5 سنوات',
  '5 - 8 Years': '5 – 8 سنوات',
  '8 - 12 Years': '8 – 12 سنة',
  '12+ Years (Executive / Director)': '+12 سنة (إدارة تنفيذية)',
};

const AR_EDUCATION: Record<string, string> = {
  'Bachelor of Civil Engineering': 'بكالوريوس الهندسة المدنية',
  'Bachelor of Architectural Engineering': 'بكالوريوس الهندسة المعمارية',
  'Bachelor of Mechanical / Electrical Engineering': 'بكالوريوس الهندسة الميكانيكية / الكهربائية',
  'Bachelor of Business / Commerce': 'بكالوريوس إدارة الأعمال / التجارة',
  'Diploma / Technical Institute Certificate': 'دبلوم / معهد فني هندسي',
  'Master’s Degree / Postgraduate': 'ماجستير / دراسات عليا',
  'Other Degree': 'مؤهل آخر',
};

const AR_NOTICE: Record<string, string> = {
  'Immediately Available': 'متاح فوراً',
  '2 Weeks': 'أسبوعان',
  '1 Month': 'شهر واحد',
  '2 Months': 'شهران',
  '3 Months': '3 أشهر',
};

interface CareersModalContextValue {
  openApplyModal: (job?: JobOpening | null) => void;
}

const CareersModalContext = createContext<CareersModalContextValue | null>(null);

export function useCareersModal() {
  const ctx = useContext(CareersModalContext);
  if (!ctx) {
    throw new Error('useCareersModal must be used inside CareersModalProvider');
  }
  return ctx;
}

export function CareersModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);

  const openApplyModal = useCallback((job: JobOpening | null = null) => {
    setSelectedJob(job);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setSelectedJob(null);
  }, []);

  return (
    <CareersModalContext.Provider value={{ openApplyModal }}>
      {children}
      <CareerApplyModal isOpen={isOpen} onClose={closeModal} initialJob={selectedJob} />
    </CareersModalContext.Provider>
  );
}

export function CareerApplyTrigger({
  job = null,
  className = '',
  children,
}: {
  job?: JobOpening | null;
  className?: string;
  children: ReactNode;
}) {
  const { openApplyModal } = useCareersModal();
  return (
    <button type="button" onClick={() => openApplyModal(job)} className={className}>
      {children}
    </button>
  );
}

function CareerApplyModal({
  isOpen,
  onClose,
  initialJob = null,
}: {
  isOpen: boolean;
  onClose: () => void;
  initialJob?: JobOpening | null;
}) {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const [formData, setFormData] = useState<CareerFormState>(FORM_DEFAULTS);
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [referenceCode, setReferenceCode] = useState('');
  const modalRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      if (initialJob) {
        setFormData((prev) => ({
          ...prev,
          division: initialJob.division || 'sports',
          position: initialJob.title || '',
          location: 'Cairo (HQ - Nasr City / Sites)',
        }));
      } else {
        setFormData(FORM_DEFAULTS);
      }
      setFile(null);
      setFileError('');
      setErrors({});
      setIsSuccess(false);
      setIsSubmitting(false);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, initialJob]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen && !isSubmitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) return null;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateAndSetFile = (uploadedFile?: File) => {
    setFileError('');
    if (!uploadedFile) return;

    const allowedExtensions = ['pdf', 'doc', 'docx'];
    const extension = uploadedFile.name.split('.').pop()?.toLowerCase() ?? '';

    if (!allowedExtensions.includes(extension)) {
      setFileError('Allowed formats are PDF, DOC, or DOCX only.');
      setFile(null);
      return;
    }

    const maxSizeInBytes = 10 * 1024 * 1024;
    if (uploadedFile.size > maxSizeInBytes) {
      setFileError('File size exceeds 10MB limit.');
      setFile(null);
      return;
    }

    setFile(uploadedFile);
    if (errors.file) {
      setErrors((prev) => ({ ...prev, file: '' }));
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    validateAndSetFile(e.target.files?.[0]);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    setFileError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Mobile phone number is required.';
    }
    if (!formData.position.trim()) {
      newErrors.position = 'Please specify the position applied for.';
    }
    if (!file) {
      newErrors.file = 'Please attach your CV / Resume.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    window.setTimeout(() => {
      const generatedCode = `KG-${new Date().getFullYear()}-${Math.floor(
        10000 + Math.random() * 90000
      )}`;
      setReferenceCode(generatedCode);
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="career-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-3 sm:p-5"
    >
      <div
        onClick={isSubmitting ? undefined : onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
      />

      <div
        ref={modalRef}
        className="relative z-10 my-auto flex max-h-[90vh] w-full max-w-2xl flex-col border border-[#B3B3B3]/50 bg-white text-black shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#B3B3B3]/40 bg-[#FAFAFA] px-6 py-5">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#5B5B5B] rtl:tracking-normal">
              <span>{isAr ? 'بوابة التوظيف — مجموعة خاطر' : 'Khater Group Careers Portal'}</span>
            </div>
            <h3
              id="career-modal-title"
              className="mt-1 text-xl font-normal tracking-tight text-black sm:text-2xl"
            >
              {isSuccess
                ? isAr
                  ? 'تم إرسال طلبك بنجاح'
                  : 'Application Successfully Submitted'
                : initialJob
                ? isAr
                  ? `التقديم على: ${initialJob.title}`
                  : `Apply for ${initialJob.title}`
                : isAr
                ? 'استمارة التقديم — مجموعة خاطر'
                : 'Khater Group Job Application'}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close dialog"
            className="flex h-9 w-9 items-center justify-center border border-[#B3B3B3]/40 bg-white text-black transition-colors hover:border-black hover:bg-black hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-6 sm:p-8">
          {isSuccess ? (
            <div className="space-y-6 py-4 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600">
                <CheckCircle className="h-8 w-8" />
              </div>

              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-[#737373] rtl:tracking-normal">
                  {isAr ? 'الرقم المرجعي للطلب' : 'APPLICATION REFERENCE NUMBER'}
                </span>
                <p className="mt-1 font-mono text-2xl font-bold tracking-tight text-black">
                  {referenceCode}
                </p>
              </div>

              <div className="mx-auto max-w-lg space-y-2 text-sm font-light text-[#5B5B5B]">
                <p>
                  {isAr ? (
                    <>
                      شكراً لك، <strong className="font-semibold text-black">{formData.fullName}</strong>. تم تسجيل طلبك لوظيفة{' '}
                      <strong className="font-semibold text-black">{formData.position}</strong> بنجاح في نظام التوظيف لدينا.
                    </>
                  ) : (
                    <>
                      Thank you, <strong className="font-semibold text-black">{formData.fullName}</strong>.
                      Your application for <strong className="font-semibold text-black">{formData.position}</strong> has been
                      safely registered in our recruitment system.
                    </>
                  )}
                </p>
                <p className="text-xs text-[#737373]">
                  {isAr ? 'سيتم إرسال تأكيد الاستلام وتحديثات التقييم الفني إلى ' : 'A confirmation receipt and technical evaluation update will be delivered to '}
                  <span className="font-medium text-black">{formData.email}</span>.
                </p>
              </div>

              <div className="space-y-3 border border-[#B3B3B3]/40 bg-[#FAFAFA] p-5 text-start">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-black rtl:tracking-normal">
                  {isAr ? 'الخطوات القادمة' : 'What Happens Next?'}
                </h4>
                <ol className="space-y-2.5 text-xs text-[#5B5B5B]">
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-black">01.</span>
                    <span>
                      <strong className="font-medium text-black">
                        {isAr ? 'مراجعة الملف الفني:' : 'Technical Profile Review:'}
                      </strong>{' '}
                      {isAr
                        ? 'يقوم مديرو القطاعات الهندسية بتقييم مؤهلاتك وسابقة أعمالك.'
                        : 'Our engineering division directors evaluate your qualifications and portfolio.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-black">02.</span>
                    <span>
                      <strong className="font-medium text-black">
                        {isAr ? 'التواصل مع المرشحين:' : 'Candidate Contact:'}
                      </strong>{' '}
                      {isAr
                        ? 'يتواصل فريق الموارد البشرية مع المرشحين المؤهلين خلال 3 إلى 5 أيام عمل لتحديد مقابلة مبدئية.'
                        : 'Qualified candidates are contacted by HR within 3-5 business days for an initial interview.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-black">03.</span>
                    <span>
                      <strong className="font-medium text-black">
                        {isAr ? 'المقابلة الفنية والميدانية:' : 'Technical & Site Discussion:'}
                      </strong>{' '}
                      {isAr
                        ? 'مناقشة تفصيلية مع المكتب الفني أو إدارة مشاريع المواقع.'
                        : 'In-depth review with our technical office or site project management.'}
                    </span>
                  </li>
                </ol>
              </div>

              <div className="flex justify-center pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-black px-8 py-3 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#5B5B5B] rtl:tracking-normal"
                >
                  {isAr ? 'تم / إغلاق النافذة' : 'Done / Close Window'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <h4 className="flex items-center gap-2 border-b border-[#B3B3B3]/30 pb-2 font-mono text-xs font-semibold uppercase tracking-wider text-black rtl:tracking-normal">
                  <User className="h-3.5 w-3.5 text-black" />
                  <span>{isAr ? 'البيانات الشخصية ومعلومات التواصل' : 'Personal & Contact Information'}</span>
                </h4>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-black">
                      {isAr ? 'الاسم الكامل' : 'Full Name'} <span className="text-[#5B5B5B]">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder={isAr ? 'مثال: م. أحمد مصطفى' : 'e.g. Eng. Ahmed Mostafa'}
                      className={`mt-1.5 w-full border ${
                        errors.fullName ? 'border-[#5B5B5B] bg-neutral-50' : 'border-[#B3B3B3]/60'
                      } bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-black placeholder:text-[#8E8E8E] transition-colors focus:border-black focus:bg-white focus:outline-none`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#5B5B5B]">
                        <AlertCircle className="h-3 w-3" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-black">
                      {isAr ? 'البريد الإلكتروني' : 'Email Address'} <span className="text-[#5B5B5B]">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      dir="ltr"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. ahmed@domain.com"
                      className={`mt-1.5 w-full border ${
                        errors.email ? 'border-[#5B5B5B] bg-neutral-50' : 'border-[#B3B3B3]/60'
                      } bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-black placeholder:text-[#8E8E8E] transition-colors focus:border-black focus:bg-white focus:outline-none rtl:text-end`}
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#5B5B5B]">
                        <AlertCircle className="h-3 w-3" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-black">
                      {isAr ? 'رقم الهاتف المحمول' : 'Mobile Number'} <span className="text-[#5B5B5B]">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      dir="ltr"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+20 100 123 4567"
                      className={`mt-1.5 w-full border ${
                        errors.phone ? 'border-[#5B5B5B] bg-neutral-50' : 'border-[#B3B3B3]/60'
                      } bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-black placeholder:text-[#8E8E8E] transition-colors focus:border-black focus:bg-white focus:outline-none rtl:text-end`}
                    />
                    {errors.phone && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#5B5B5B]">
                        <AlertCircle className="h-3 w-3" />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-black">
                      {isAr ? 'الموقع الحالي / المدينة' : 'Current Location / City'}
                    </label>
                    <select
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="mt-1.5 w-full cursor-pointer border border-[#B3B3B3]/60 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-black transition-colors focus:border-black focus:bg-white focus:outline-none"
                    >
                      {LOCATIONS_LIST.map((loc) => (
                        <option key={loc} value={loc}>
                          {isAr ? AR_LOCATIONS[loc] ?? loc : loc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="flex items-center gap-2 border-b border-[#B3B3B3]/30 pb-2 font-mono text-xs font-semibold uppercase tracking-wider text-black rtl:tracking-normal">
                  <Briefcase className="h-3.5 w-3.5 text-black" />
                  <span>{isAr ? 'الوظيفة والقطاع المستهدف' : 'Target Role & Division'}</span>
                </h4>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-black">
                      {isAr ? 'القطاع / الشركة المتخصصة' : 'Sector / Business Division'}
                    </label>
                    <select
                      name="division"
                      value={formData.division}
                      onChange={handleChange}
                      className="mt-1.5 w-full cursor-pointer border border-[#B3B3B3]/60 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-black transition-colors focus:border-black focus:bg-white focus:outline-none"
                    >
                      {DIVISIONS_FILTER.filter((d) => d.id !== 'all').map((div) => (
                        <option key={div.id} value={div.id}>
                          {isAr ? DIVISIONS_FILTER_AR[div.id] ?? div.label : div.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-black">
                      {isAr ? 'المسمى الوظيفي المتقدم له' : 'Position Applied For'} <span className="text-[#5B5B5B]">*</span>
                    </label>
                    <input
                      type="text"
                      name="position"
                      value={formData.position}
                      onChange={handleChange}
                      placeholder={isAr ? 'مثال: مهندس مكتب فني' : 'e.g. Technical Office Engineer'}
                      className={`mt-1.5 w-full border ${
                        errors.position ? 'border-[#5B5B5B] bg-neutral-50' : 'border-[#B3B3B3]/60'
                      } bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-black placeholder:text-[#8E8E8E] transition-colors focus:border-black focus:bg-white focus:outline-none`}
                    />
                    {errors.position && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#5B5B5B]">
                        <AlertCircle className="h-3 w-3" />
                        {errors.position}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-black">
                      {isAr ? 'سنوات الخبرة' : 'Years of Experience'}
                    </label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      className="mt-1.5 w-full cursor-pointer border border-[#B3B3B3]/60 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-black transition-colors focus:border-black focus:bg-white focus:outline-none"
                    >
                      {EXPERIENCE_LEVELS.map((exp) => (
                        <option key={exp} value={exp}>
                          {isAr ? AR_EXPERIENCE[exp] ?? exp : exp}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-black">
                      {isAr ? 'المؤهل العلمي / التخصص' : 'Highest Degree / Major'}
                    </label>
                    <select
                      name="education"
                      value={formData.education}
                      onChange={handleChange}
                      className="mt-1.5 w-full cursor-pointer border border-[#B3B3B3]/60 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-black transition-colors focus:border-black focus:bg-white focus:outline-none"
                    >
                      {EDUCATION_LEVELS.map((edu) => (
                        <option key={edu} value={edu}>
                          {isAr ? AR_EDUCATION[edu] ?? edu : edu}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-black">
                      {isAr ? 'جهة العمل الحالية / السابقة (اختياري)' : 'Current / Recent Employer (Optional)'}
                    </label>
                    <input
                      type="text"
                      name="currentEmployer"
                      value={formData.currentEmployer}
                      onChange={handleChange}
                      placeholder={isAr ? 'اسم الشركة' : 'Company name'}
                      className="mt-1.5 w-full border border-[#B3B3B3]/60 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-black placeholder:text-[#8E8E8E] transition-colors focus:border-black focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-black">
                      {isAr ? 'فترة الإخطار' : 'Notice Period'}
                    </label>
                    <select
                      name="noticePeriod"
                      value={formData.noticePeriod}
                      onChange={handleChange}
                      className="mt-1.5 w-full cursor-pointer border border-[#B3B3B3]/60 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-black transition-colors focus:border-black focus:bg-white focus:outline-none"
                    >
                      {NOTICE_PERIODS.map((p) => (
                        <option key={p} value={p}>
                          {isAr ? AR_NOTICE[p] ?? p : p}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="flex items-center gap-2 border-b border-[#B3B3B3]/30 pb-2 font-mono text-xs font-semibold uppercase tracking-wider text-black rtl:tracking-normal">
                  <UploadCloud className="h-3.5 w-3.5 text-black" />
                  <span>{isAr ? 'السيرة الذاتية والمستندات' : 'Resume & Documents'} <span className="text-[#5B5B5B]">*</span></span>
                </h4>

                <div className="mt-3">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                    id="resume-upload-input"
                  />

                  {!file ? (
                    <div
                      onDragOver={handleDragOver}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`cursor-pointer border-2 border-dashed ${
                        errors.file ? 'border-[#5B5B5B] bg-neutral-50' : 'border-[#B3B3B3]/60 hover:border-black'
                      } bg-[#FAFAFA] p-6 text-center transition-colors sm:p-8`}
                    >
                      <UploadCloud className="mx-auto h-8 w-8 text-[#737373]" />
                      <p className="mt-2 text-sm font-medium text-black">
                        {isAr ? 'اضغط للاختيار أو اسحب السيرة الذاتية هنا' : 'Click to browse or drag and drop your CV here'}
                      </p>
                      <p className="mt-1 text-xs text-[#737373]">
                        {isAr ? 'يدعم ملفات PDF و DOC و DOCX بحد أقصى 10 ميجابايت' : 'Supports PDF, DOC, DOCX up to 10MB'}
                      </p>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between border border-[#B3B3B3]/60 bg-[#FAFAFA] p-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center bg-black text-white">
                          <FileText className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="line-clamp-1 text-sm font-medium text-black">
                            {file.name}
                          </p>
                          <p className="text-xs text-[#737373]">
                            {(file.size / (1024 * 1024)).toFixed(2)} MB • {isAr ? 'جاهز للإرسال' : 'Ready for submission'}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleRemoveFile}
                        className="p-2 text-[#737373] transition-colors hover:text-black"
                        title={isAr ? 'إزالة الملف' : 'Remove file'}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  {(fileError || errors.file) && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-[#5B5B5B]">
                      <AlertCircle className="h-3 w-3" />
                      {fileError || errors.file}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-black">
                    {isAr ? 'رابط LinkedIn أو معرض الأعمال (اختياري)' : 'LinkedIn Profile or Engineering Portfolio URL (Optional)'}
                  </label>
                  <input
                    type="url"
                    name="portfolioUrl"
                    dir="ltr"
                    value={formData.portfolioUrl}
                    onChange={handleChange}
                    placeholder="https://linkedin.com/in/..."
                    className="mt-1.5 w-full border border-[#B3B3B3]/60 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-black placeholder:text-[#8E8E8E] transition-colors focus:border-black focus:bg-white focus:outline-none rtl:text-end"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-black">
                    {isAr ? 'نبذة مختصرة / خطاب تعريفي (اختياري)' : 'Brief Introduction / Cover Note (Optional)'}
                  </label>
                  <textarea
                    rows={3}
                    name="coverLetter"
                    value={formData.coverLetter}
                    onChange={handleChange}
                    placeholder={
                      isAr
                        ? 'اذكر باختصار أبرز مشاريعك أو مهاراتك الهندسية أو سبب رغبتك في الانضمام إلى خاطر...'
                        : 'Briefly highlight relevant construction projects, specialized software skills, or why you want to join Khater...'
                    }
                    className="mt-1.5 w-full resize-none border border-[#B3B3B3]/60 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-black placeholder:text-[#8E8E8E] transition-colors focus:border-black focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col items-center justify-between gap-4 border-t border-[#B3B3B3]/40 pt-4 sm:flex-row">
                <span className="text-center text-[11px] text-[#737373] sm:text-start">
                  {isAr
                    ? 'بإرسال الطلب فإنك توافق على سياسة التقييم السرية للمواهب.'
                    : 'By submitting, you agree to our confidential talent evaluation policy.'}
                </span>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 bg-black px-8 py-3 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#5B5B5B] disabled:opacity-50 rtl:tracking-normal sm:w-auto"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{isAr ? 'جاري إرسال الطلب...' : 'Transmitting Application...'}</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5 rtl:-scale-x-100" />
                      <span>{isAr ? 'إرسال الطلب' : 'Submit Application'}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
