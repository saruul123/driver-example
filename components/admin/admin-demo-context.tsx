"use client"

import { createContext, useContext, useMemo, useState, type ReactNode } from "react"

export type PaymentStatus = "paid" | "partial" | "unpaid"
export type ActiveStatus = "active" | "inactive"
export type PublishStatus = "draft" | "published"
export type ExamStatus = "scheduled" | "pending" | "completed"
export type NotificationStatus = "draft" | "scheduled" | "sent"

export interface StudentRecord {
  id: string
  name: string
  email: string
  phone: string
  avatar?: string
  enrolled: string
  branch: string
  course: string
  progress: number
  videosCompleted: number
  videosTotal: number
  testsCompleted: number
  testsTotal: number
  paymentStatus: PaymentStatus
  examEligible: boolean
  status: ActiveStatus
}

export interface InstructorRecord {
  id: string
  name: string
  email: string
  phone: string
  avatar?: string
  branch: string
  experience: string
  specialties: string[]
  activeStudents: number
  totalLessons: number
  rating: number
  bio: string
  status: ActiveStatus
}

export interface BranchRecord {
  id: string
  name: string
  location: string
  manager: string
  classrooms: number
  activeStudents: number
  status: ActiveStatus
}

export interface CourseRecord {
  id: string
  title: string
  category: string
  durationWeeks: number
  price: number
  theoryModules: number
  practicalLessons: number
  status: PublishStatus
}

export interface LessonRecord {
  id: string
  student: string
  instructor: string
  branch: string
  date: string
  time: string
  vehicle: string
  status: "scheduled" | "in_progress" | "completed" | "cancelled"
  note: string
}

export interface QuizQuestion {
  id: number
  question: string
  imageUrl?: string
  options: string[]
  correct: number
  explanation?: string
}

export interface TheoryItemRecord {
  id: string
  title: string
  module: string
  type: "video" | "text" | "file"
  duration: string
  status: PublishStatus
  audience: string
  description?: string
  thumbnailUrl?: string
  downloadable?: boolean
}

export interface TestRecord {
  id: string
  title: string
  module: string
  questionCount: number
  passingScore: number
  attempts: number
  status: PublishStatus
  questions?: QuizQuestion[]
}

export interface FinalExamRecord {
  id: string
  student: string
  scheduledDate: string | null
  scheduledTime: string | null
  classroom: string | null
  eligibilityStatus: "eligible" | "pending"
  examStatus: ExamStatus
  completedVideos: number
  totalVideos: number
  completedTests: number
  totalTests: number
}

export interface PaymentRecord {
  id: string
  student: string
  course: string
  amount: number
  dueDate: string
  method: "card" | "bank" | "cash"
  status: PaymentStatus
}

export interface AchievementRecord {
  id: string
  title: string
  description: string
  condition: string
  reward: string
  status: ActiveStatus
}

export interface NotificationRecord {
  id: string
  title: string
  audience: string
  channel: "push" | "email" | "sms"
  scheduledAt: string
  status: NotificationStatus
  message: string
}

interface AdminDemoContextValue {
  students: StudentRecord[]
  instructors: InstructorRecord[]
  branches: BranchRecord[]
  courses: CourseRecord[]
  lessons: LessonRecord[]
  theoryItems: TheoryItemRecord[]
  tests: TestRecord[]
  finalExams: FinalExamRecord[]
  payments: PaymentRecord[]
  achievements: AchievementRecord[]
  notifications: NotificationRecord[]
  addStudent: (student: Omit<StudentRecord, "id" | "progress" | "examEligible">) => void
  addInstructor: (instructor: Omit<InstructorRecord, "id">) => void
  addBranch: (branch: Omit<BranchRecord, "id">) => void
  addCourse: (course: Omit<CourseRecord, "id">) => void
  addLesson: (lesson: Omit<LessonRecord, "id">) => void
  updateLessonStatus: (lessonId: string, status: LessonRecord["status"]) => void
  addTheoryItem: (item: Omit<TheoryItemRecord, "id">) => void
  addTest: (test: Omit<TestRecord, "id">) => void
  addQuestionToTest: (testId: string, question: Omit<QuizQuestion, "id">) => void
  addFinalExam: (exam: Omit<FinalExamRecord, "id">) => void
  addPayment: (payment: Omit<PaymentRecord, "id">) => void
  addAchievement: (achievement: Omit<AchievementRecord, "id">) => void
  addNotification: (notification: Omit<NotificationRecord, "id">) => void
}

const AdminDemoContext = createContext<AdminDemoContextValue | null>(null)

const createId = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 9)}`

const calculateProgress = (videosCompleted: number, videosTotal: number, testsCompleted: number, testsTotal: number) => {
  const videoRate = videosTotal > 0 ? videosCompleted / videosTotal : 0
  const testRate = testsTotal > 0 ? testsCompleted / testsTotal : 0

  return Math.round(((videoRate + testRate) / 2) * 100)
}

const initialStudents: StudentRecord[] = [
  {
    id: "student-1",
    name: "Ануужин Бат",
    email: "anuujin@example.mn",
    phone: "9911 2233",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    enrolled: "2026-03-02",
    branch: "Төв салбар",
    course: "B ангилал - Стандарт",
    progress: 100,
    videosCompleted: 10,
    videosTotal: 10,
    testsCompleted: 6,
    testsTotal: 6,
    paymentStatus: "paid",
    examEligible: true,
    status: "active",
  },
  {
    id: "student-2",
    name: "Тэмүүлэн Ганболд",
    email: "temuulen@example.mn",
    phone: "8811 4433",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    enrolled: "2026-03-12",
    branch: "Төв салбар",
    course: "B ангилал - Эрчимжүүлсэн",
    progress: 70,
    videosCompleted: 7,
    videosTotal: 10,
    testsCompleted: 4,
    testsTotal: 6,
    paymentStatus: "partial",
    examEligible: false,
    status: "active",
  },
  {
    id: "student-3",
    name: "Солонго Энхтүвшин",
    email: "solongo@example.mn",
    phone: "9090 7788",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    enrolled: "2026-02-21",
    branch: "Зүүн салбар",
    course: "B ангилал - Стандарт",
    progress: 100,
    videosCompleted: 10,
    videosTotal: 10,
    testsCompleted: 6,
    testsTotal: 6,
    paymentStatus: "paid",
    examEligible: true,
    status: "active",
  },
  {
    id: "student-4",
    name: "Билгүүн Очир",
    email: "bilguun@example.mn",
    phone: "9500 1122",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    enrolled: "2026-03-25",
    branch: "Төв салбар",
    course: "B ангилал - Оройн анги",
    progress: 45,
    videosCompleted: 5,
    videosTotal: 10,
    testsCompleted: 3,
    testsTotal: 6,
    paymentStatus: "unpaid",
    examEligible: false,
    status: "inactive",
  },
]

const initialInstructors: InstructorRecord[] = [
  {
    id: "instructor-1",
    name: "Мөнх-Эрдэнэ Даваа",
    email: "munkh-erdene@driver.mn",
    phone: "9910 1001",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    branch: "Төв салбар",
    experience: "8 жил",
    specialties: ["Хотын зам", "Шалгалтын бэлтгэл", "Механик"],
    activeStudents: 8,
    totalLessons: 324,
    rating: 4.9,
    bio: "Анхан болон ахисан шатны сурагчтай ажиллах туршлагатай ахлах багш.",
    status: "active",
  },
  {
    id: "instructor-2",
    name: "Номин-Эрдэнэ Сүх",
    email: "nomin@driver.mn",
    phone: "8812 2255",
    avatar: "https://images.unsplash.com/photo-1487412912498-71f79b5f3f1b?w=100&h=100&fit=crop",
    branch: "Зүүн салбар",
    experience: "6 жил",
    specialties: ["Анхан шат", "Хамгаалалттай жолоодлого"],
    activeStudents: 6,
    totalLessons: 287,
    rating: 4.8,
    bio: "Сурагчийн айдас багасгах, итгэл нэмэх чиглэлээр сайн үнэлгээтэй багш.",
    status: "active",
  },
  {
    id: "instructor-3",
    name: "Батсайхан Алтангэрэл",
    email: "batsaihan@driver.mn",
    phone: "9501 5566",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    branch: "Төв салбар",
    experience: "10 жил",
    specialties: ["Ахисан шат", "Шөнийн жолоодлого"],
    activeStudents: 5,
    totalLessons: 412,
    rating: 4.9,
    bio: "Нарийн маршрут, ур чадварын үнэлгээ дээр төвлөрдөг ахлах багш.",
    status: "active",
  },
]

const initialBranches: BranchRecord[] = [
  { id: "branch-1", name: "Төв салбар", location: "Сүхбаатар дүүрэг, 1-р хороо", manager: "Оюунаа", classrooms: 4, activeStudents: 148, status: "active" },
  { id: "branch-2", name: "Зүүн салбар", location: "Баянзүрх дүүрэг, 26-р хороо", manager: "Төгөлдөр", classrooms: 2, activeStudents: 74, status: "active" },
]

const initialCourses: CourseRecord[] = [
  { id: "course-1", title: "B ангилал - Стандарт", category: "B ангилал", durationWeeks: 6, price: 850000, theoryModules: 10, practicalLessons: 12, status: "published" },
  { id: "course-2", title: "B ангилал - Эрчимжүүлсэн", category: "B ангилал", durationWeeks: 4, price: 980000, theoryModules: 10, practicalLessons: 14, status: "published" },
  { id: "course-3", title: "B ангилал - Оройн анги", category: "B ангилал", durationWeeks: 8, price: 780000, theoryModules: 10, practicalLessons: 10, status: "draft" },
]

const initialLessons: LessonRecord[] = [
  { id: "lesson-1", student: "Ануужин Бат", instructor: "Мөнх-Эрдэнэ Даваа", branch: "Төв салбар", date: "2026-04-08", time: "10:00", vehicle: "Prius 30", status: "completed", note: "Зогсоолын дасгал сайн хийсэн." },
  { id: "lesson-2", student: "Тэмүүлэн Ганболд", instructor: "Номин-Эрдэнэ Сүх", branch: "Төв салбар", date: "2026-04-08", time: "15:30", vehicle: "Elantra", status: "scheduled", note: "Хотын урсгалын маршрут." },
  { id: "lesson-3", student: "Солонго Энхтүвшин", instructor: "Батсайхан Алтангэрэл", branch: "Зүүн салбар", date: "2026-04-09", time: "09:00", vehicle: "Accent", status: "scheduled", note: "Шалгалтын бэлтгэл." },
]

const initialTheoryItems: TheoryItemRecord[] = [
  {
    id: "theory-1",
    title: "Замын тэмдэг ба тэмдэглэл",
    module: "Модуль 1",
    type: "video",
    duration: "18 мин",
    status: "published",
    audience: "Сурагч",
    description: "Монгол улсын замын хөдөлгөөний бүх тэмдэг, тэмдэглэлийг ангилалаар нь танилцуулна. Анхааруулах, хориглох, мэдээллийн тэмдгүүдийг жишээгээр тайлбарлана.",
    thumbnailUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=340&fit=crop",
    downloadable: true,
  },
  {
    id: "theory-2",
    title: "Анхан шатны жолоодлогын заавар",
    module: "Модуль 2",
    type: "text",
    duration: "12 хуудас",
    status: "published",
    audience: "Сурагч",
    description: "Жолоо барих зөв арга техник, нүдний байрлал, толины тохиргоо, хурдны хайрцагны зөв хэрэглээг алхам алхмаар тайлбарлана.",
    downloadable: true,
  },
  {
    id: "theory-3",
    title: "Шалгалтын бэлтгэлийн материал",
    module: "Модуль 5",
    type: "file",
    duration: "PDF · 4.2 MB",
    status: "draft",
    audience: "Сурагч",
    description: "Улсын шалгалтад бэлдэх 200 асуулт хариулт. Замын тэмдэг, дүрэм, онцгой нөхцөл, эрүүл мэнд гэх мэт бүх сэдвийг хамарна.",
    downloadable: true,
  },
]

const initialTests: TestRecord[] = [
  {
    id: "test-1",
    title: "Замын тэмдэг - Суурь тест",
    module: "Модуль 1",
    questionCount: 20,
    passingScore: 80,
    attempts: 186,
    status: "published",
    questions: [
      {
        id: 1,
        question: "Уг замын тэмдэг ямар утгатай вэ?",
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=480&h=280&fit=crop",
        options: ["Зогсох хориглоно", "Болгоомжтой яв — аюул байна", "Нэвтрэх хориглоно", "Тэргүүлэх эрхтэй"],
        correct: 1,
        explanation: "Гурвалжин улаан хүрээтэй тэмдэг нь анхааруулах тэмдэг бөгөөд аюул байгааг мэдэгдэж болгоомжтой явахыг хэлнэ.",
      },
      {
        id: 2,
        question: "Шар анивчдаг гэрлэн дохио юу гэсэн утгатай вэ?",
        options: ["Бүрэн зогсоно", "Болгоомжтой үргэлжлүүлнэ", "Уулзварыг хурдтай нэвтэрнэ", "Ногоон гэрэл хүлээнэ"],
        correct: 1,
        explanation: "Шар анивчдаг гэрэл нь болгоомжтой байхыг санааруулна. Зогсох шаардлагагүй ч аюулгүйгээр нэвтрэх ёстой.",
      },
      {
        id: 3,
        question: "Ердийн нөхцөлд аюулгүй дагах зай хэд байх вэ?",
        options: ["1 секунд", "2 секунд", "3–4 секунд", "5–6 секунд"],
        correct: 2,
        explanation: "Ердийн нөхцөлд 3–4 секундын зай барих нь аюулгүй. Цас, бороотой үед 6+ секунд барих шаардлагатай.",
      },
    ],
  },
  {
    id: "test-2",
    title: "Онцгой нөхцөл - Давтлага",
    module: "Модуль 4",
    questionCount: 15,
    passingScore: 75,
    attempts: 121,
    status: "published",
    questions: [
      {
        id: 1,
        question: "Манантай замд хурдаа хэрхэн зохицуулах ёстой вэ?",
        imageUrl: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=480&h=280&fit=crop",
        options: ["Хурдаа ихэсгэж хурдан гарна", "Хурдаа багасгаж, ойрын гэрэл асаана", "Гэрлээ унтрааж яваа хэвээр", "Зогсоод манан арилтал хүлээнэ"],
        correct: 1,
        explanation: "Манан үед ойрын гэрэл ашиглах нь зөв. Холын гэрэл туссан манантай агаарт тусна хэрэгсэхгүй болгодог.",
      },
      {
        id: 2,
        question: "Хэзээ холын гэрлээ ашиглах ёстой вэ?",
        options: ["Их түгжрэлтэй үед", "Манантай үед", "Урд зам чөлөөтэй, гэрэлтүүлэггүй үед", "Орон сууцны бүсэд"],
        correct: 2,
        explanation: "Холын гэрэл нь эсрэг чиглэлийн жолооч болон явганд саад болдог тул зөвхөн урд замд машин байхгүй, гэрэлгүй үед ашиглана.",
      },
      {
        id: 3,
        question: "Гулгамтгай замд гэнэт тормоздох нь яагаад аюултай вэ?",
        options: ["Дугуй муудна", "Машин эргэлдэж хяналтаа алдаж болно", "Хурд ихсэнэ", "Хөдөлгүүр унтарна"],
        correct: 1,
        explanation: "Гулгамтгай гадаргуу дээр гэнэт тормоздох нь дугуйг блоклож, машин эргэлдэж зам алдахад хүргэдэг. ABS системгүй машинд илүү аюултай.",
      },
    ],
  },
  {
    id: "test-3",
    title: "Эцсийн онолын сорил",
    module: "Финал",
    questionCount: 40,
    passingScore: 85,
    attempts: 64,
    status: "draft",
    questions: [],
  },
]

const initialFinalExams: FinalExamRecord[] = initialStudents.map((student, index) => ({
  id: `exam-${index + 1}`,
  student: student.name,
  scheduledDate: student.examEligible ? `2026-04-${20 + index}` : null,
  scheduledTime: student.examEligible ? `${10 + index}:00` : null,
  classroom: student.examEligible ? "А танхим - Төв салбар" : null,
  eligibilityStatus: student.examEligible ? "eligible" : "pending",
  examStatus: student.examEligible ? "scheduled" : "pending",
  completedVideos: student.videosCompleted,
  totalVideos: student.videosTotal,
  completedTests: student.testsCompleted,
  totalTests: student.testsTotal,
}))

const initialPayments: PaymentRecord[] = [
  { id: "payment-1", student: "Ануужин Бат", course: "B ангилал - Стандарт", amount: 850000, dueDate: "2026-04-05", method: "card", status: "paid" },
  { id: "payment-2", student: "Тэмүүлэн Ганболд", course: "B ангилал - Эрчимжүүлсэн", amount: 490000, dueDate: "2026-04-10", method: "bank", status: "partial" },
  { id: "payment-3", student: "Билгүүн Очир", course: "B ангилал - Оройн анги", amount: 780000, dueDate: "2026-04-14", method: "cash", status: "unpaid" },
]

const initialAchievements: AchievementRecord[] = [
  { id: "achievement-1", title: "Онолын мастер", description: "Бүх онолын тестээ 90%-иас дээш өгсөн.", condition: "6 тест дараалан 90%+", reward: "5000 оноо", status: "active" },
  { id: "achievement-2", title: "Тогтмол суралцагч", description: "7 хоног бүр дор хаяж 2 хичээл хийсэн.", condition: "3 долоо хоног дараалан идэвхтэй", reward: "Шуурхай захиалгын эрх", status: "active" },
]

const initialNotifications: NotificationRecord[] = [
  { id: "notification-1", title: "Шалгалтын эрх нээгдлээ", audience: "Шалгалтад бэлэн сурагчид", channel: "push", scheduledAt: "2026-04-08 09:00", status: "scheduled", message: "Таны төгсөх шалгалтын эрх нээгдсэн тул танхимын шалгалтаа сонгоно уу." },
  { id: "notification-2", title: "Шинэ видео контент нийтлэгдлээ", audience: "Бүх сурагчид", channel: "email", scheduledAt: "2026-04-07 18:00", status: "sent", message: "Замын тэмдэг ба тэмдэглэл модуль шинэчлэгдлээ." },
]

export function AdminDemoProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState(initialStudents)
  const [instructors, setInstructors] = useState(initialInstructors)
  const [branches, setBranches] = useState(initialBranches)
  const [courses, setCourses] = useState(initialCourses)
  const [lessons, setLessons] = useState(initialLessons)
  const [theoryItems, setTheoryItems] = useState(initialTheoryItems)
  const [tests, setTests] = useState(initialTests)
  const [finalExams, setFinalExams] = useState(initialFinalExams)
  const [payments, setPayments] = useState(initialPayments)
  const [achievements, setAchievements] = useState(initialAchievements)
  const [notifications, setNotifications] = useState(initialNotifications)

  const value = useMemo<AdminDemoContextValue>(() => ({
    students,
    instructors,
    branches,
    courses,
    lessons,
    theoryItems,
    tests,
    finalExams,
    payments,
    achievements,
    notifications,
    addStudent: (student) => {
      const progress = calculateProgress(student.videosCompleted, student.videosTotal, student.testsCompleted, student.testsTotal)
      const examEligible = student.videosCompleted >= student.videosTotal && student.testsCompleted >= student.testsTotal

      setStudents((current) => [{ ...student, id: createId("student"), progress, examEligible }, ...current])
      setFinalExams((current) => [
        {
          id: createId("exam"),
          student: student.name,
          scheduledDate: null,
          scheduledTime: null,
          classroom: null,
          eligibilityStatus: examEligible ? "eligible" : "pending",
          examStatus: "pending",
          completedVideos: student.videosCompleted,
          totalVideos: student.videosTotal,
          completedTests: student.testsCompleted,
          totalTests: student.testsTotal,
        },
        ...current,
      ])
    },
    addInstructor: (instructor) => setInstructors((current) => [{ ...instructor, id: createId("instructor") }, ...current]),
    addBranch: (branch) => setBranches((current) => [{ ...branch, id: createId("branch") }, ...current]),
    addCourse: (course) => setCourses((current) => [{ ...course, id: createId("course") }, ...current]),
    addLesson: (lesson) => setLessons((current) => [{ ...lesson, id: createId("lesson") }, ...current]),
    updateLessonStatus: (lessonId, status) => setLessons((current) =>
      current.map((l) => l.id === lessonId ? { ...l, status } : l)
    ),
    addTheoryItem: (item) => setTheoryItems((current) => [{ ...item, id: createId("theory") }, ...current]),
    addTest: (test) => setTests((current) => [{ ...test, id: createId("test") }, ...current]),
    addQuestionToTest: (testId, question) => setTests((current) =>
      current.map((test) =>
        test.id !== testId ? test : {
          ...test,
          questionCount: test.questionCount + 1,
          questions: [...(test.questions ?? []), { ...question, id: (test.questions?.length ?? 0) + 1 }],
        }
      )
    ),
    addFinalExam: (exam) => setFinalExams((current) => [{ ...exam, id: createId("exam") }, ...current]),
    addPayment: (payment) => setPayments((current) => [{ ...payment, id: createId("payment") }, ...current]),
    addAchievement: (achievement) => setAchievements((current) => [{ ...achievement, id: createId("achievement") }, ...current]),
    addNotification: (notification) => setNotifications((current) => [{ ...notification, id: createId("notification") }, ...current]),
  }), [achievements, branches, courses, finalExams, instructors, lessons, notifications, payments, students, tests, theoryItems])

  return <AdminDemoContext.Provider value={value}>{children}</AdminDemoContext.Provider>
}

export function useAdminDemo() {
  const context = useContext(AdminDemoContext)

  if (!context) {
    throw new Error("useAdminDemo must be used inside AdminDemoProvider")
  }

  return context
}
