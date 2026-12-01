/**
 * Image registry for the marketing pages.
 *
 * SCREENSHOTS are real captures of the running platform (local demo data),
 * stored as webp in /public/images/product.
 *
 * PHOTOS are documentary photographs (Egyptian classrooms, teachers, parents).
 * They are `null` until real image files are placed in /public/images/photos;
 * every slot has a screenshot fallback, so nothing renders empty.
 * Export photos at 1600px wide, webp, quality ~80, and set src + alt here.
 */

export interface SiteImage {
  src: string
  width: number
  height: number
  alt: string
}

/** A desktop screenshot, optionally with a real 390px-wide capture for phones. */
export interface Shot extends SiteImage {
  mobile?: SiteImage
}

const product = (file: string, width: number, height: number, alt: string, mobileFile?: string): Shot => ({
  src: `/images/product/${file}`,
  width,
  height,
  alt,
  ...(mobileFile ? { mobile: { src: `/images/product/${mobileFile}`, width: 780, height: 1520, alt } } : {}),
})

export const SCREENSHOTS = {
  teacherDashboard: product("teacher-dashboard.webp", 1280, 800, "لوحة المدرس: عدد الطلاب ومتوسط الدرجات والمصاريف المتأخرة وإجراءات سريعة", "m-teacher-dashboard.webp"),
  attendance: product("attendance.webp", 1280, 900, "كشف حضور حصة: عدد الحاضرين والمتأخرين والغائبين وتسجيل الحضور بالـ QR", "m-attendance.webp"),
  fees: product("fees.webp", 1280, 800, "مصاريف المجموعة الشهرية: من دفع ومن متأخر"),
  examResults: product("exam-results.webp", 1280, 800, "نتائج الطلاب في الامتحانات: المتفوقون ومن يحتاج متابعة بدرجات مصححة تلقائياً", "m-exam-results.webp"),
  questionBank: product("exam-builder.webp", 1280, 800, "بنك الأسئلة: أسئلة مصنفة بالمادة والوسوم تُعاد استخدامها في أي امتحان", "m-exam-builder.webp"),
  parentDashboard: product("parent-dashboard.webp", 1280, 800, "لوحة ولي الأمر: التقرير الأسبوعي على واتساب وبيانات الابن", "m-parent-dashboard.webp"),
  parentChild: product("parent-child.webp", 1280, 800, "صفحة الابن عند ولي الأمر: نسبة الحضور ومتوسط الاختبارات والمصاريف المستحقة"),
  studentDashboard: product("student-dashboard.webp", 1280, 800, "لوحة الطالب: النقاط والمستوى والأيام المتتالية والواجبات", "m-student-dashboard.webp"),
  leaderboard: product("student-leaderboard.webp", 1280, 800, "لوحة صدارة المجموعة: ترتيب الطلاب بالنقاط على منصة التتويج", "m-leaderboard.webp"),
  whatsappReport: product("whatsapp-report.webp", 880, 1240, "رسالة واتساب بالتقرير الأسبوعي لولي الأمر: الاختبارات والحضور ورابط التفاصيل"),
} as const

export interface Photo extends SiteImage {
  /** Layout aspect ratio, e.g. "4/3" */
  ratio: string
}

/**
 * Photo slots. Fill with real files (no hotlinking), e.g.
 *   { src: "/images/photos/classroom.webp", width: 1600, height: 1200, ratio: "4/3", alt: "..." }
 */
const photo = (file: string, width: number, height: number, ratio: string, alt: string): Photo => ({
  src: `/images/photos/${file}`,
  width,
  height,
  ratio,
  alt,
})

export const PHOTOS: {
  /** Teacher at the board in an Egyptian classroom. 4:3 */
  classroom: Photo | null
  /** Teacher at a desk with a laptop and paper registers. 3:2 */
  teacherDesk: Photo | null
  /** Two students with phones outside a tutoring center. 16:9 */
  studentsOutside: Photo | null
  /** Close-up of a parent reading a WhatsApp message. 16:9 */
  parentWhatsapp: Photo | null
} = {
  classroom: photo(
    "classroom.webp",
    1440,
    1080,
    "4/3",
    "مدرس واقف على السبورة في فصل سنتر، وطلاب قاعدين على مكاتب صغيرة"
  ),
  teacherDesk: photo(
    "teacher-desk.webp",
    1600,
    1067,
    "3/2",
    "مدرس قاعد على مكتبه قدام لاب توب وجانبه دفاتر حضور ورقية"
  ),
  studentsOutside: photo(
    "students-outside.webp",
    1600,
    900,
    "16/9",
    "طالبين واقفين على باب السنتر وبصّين على موبايل واحد"
  ),
  parentWhatsapp: photo(
    "parent-whatsapp.webp",
    1600,
    900,
    "16/9",
    "ولي أمر قاعد في البيت وبقرأ رسالة واتساب على موبايله"
  ),
}
