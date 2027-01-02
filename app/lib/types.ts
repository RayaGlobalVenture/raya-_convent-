export type Role = 'PARENT' | 'TEACHER' | 'ADMIN' | 'ACCOUNTANT';
export type House = 'Red' | 'Blue' | 'Green' | 'Yellow';
export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'LATE' | 'LEAVE';
export type FeeStatus = 'PAID' | 'PENDING';
export type InquiryStage = 'NEW_INQUIRY' | 'CAMPUS_VISIT' | 'DOC_VERIFICATION' | 'ENROLLED';

export interface User {
  id: string;
  name: string;
  role: Role;
  phone: string;
  email: string;
  subtitle: string;
  schoolId?: string;
}

export interface Student {
  id: string;
  admissionNo: string;
  rollNo: number;
  name: string;
  className: string;
  section: string;
  house: House;
  bloodGroup: string;
  allergies: string;
  parentId: string;
  parentName: string;
}

export interface AttendanceRecord {
  studentId: string;
  status: AttendanceStatus;
  time?: string;
  parentNotified: boolean;
}

export interface LittleStepsLog {
  id: string;
  studentId: string;
  time: string;
  tagTitle: string;
  description: string;
  housePointsAwarded: number;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  term: string;
  amountInr: number;
  status: FeeStatus;
  receiptNo: string;
  paidDate?: string;
}

export interface GatePass {
  id: string;
  studentId: string;
  guardianName: string;
  guardianRelation: string;
  guardianPhone: string;
  otpCode: string;
  validFrom: string;
  validUntil: string;
  status: 'ACTIVE' | 'USED' | 'EXPIRED';
}

export interface AdmissionInquiry {
  id: string;
  childName: string;
  applyingClass: string;
  parentName: string;
  parentPhone: string;
  source: 'Walk-in' | 'Phone' | 'Website' | 'Referral' | 'Social Media' | 'Exam Poster';
  stage: InquiryStage;
  date: string;
  docsVerified: boolean;
  registrationId?: string;
  inquiryType?: 'ADMISSION_INQUIRY' | 'EXAM_REGISTRATION';
  interestLevel?: 'HIGH' | 'MEDIUM' | 'EXPLORING';
  examDate?: string;
  locality?: string;
  email?: string;
}

// Notifications
export type NotificationAudience = 'ALL_PARENTS' | 'ALL_TEACHERS' | 'BOTH' | 'SPECIFIC_CLASS';
export type NotificationPriority = 'Normal' | 'High' | 'Urgent';

export interface AdminNotification {
  id: string;
  title: string;
  message: string;
  audience: NotificationAudience;
  targetClass?: string;
  priority: NotificationPriority;
  sentAt: string;
  status: 'Sent';
}

// Pre-Tests
export type PreTestCategory = 'STUDENT' | 'TEACHER';
export type FitnessStatus = 'Fit (Cleared)' | 'Needs Follow-up';
export type PreTestResult = 'PASSED' | 'REVIEW' | 'FAILED';
export type TestCategory = 'NURSERY_KG' | 'PRIMARY' | 'TEACHER';

export interface QuizQuestion {
  id: string;
  category: TestCategory;
  skill: string;
  question: string;
  options: { label: string; text: string; visual?: string }[];
  correctIndex: number;
}

export interface PreTestRecord {
  id: string;
  candidateName: string;
  category: PreTestCategory;
  applyingFor: string;
  iqScore: number;
  fitnessStatus: FitnessStatus;
  result: PreTestResult;
  scheduledDate: string;
  testCategory?: TestCategory;
}

export interface LeaveApplication {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  teacherName: string;
  fromDate: string;
  toDate: string;
  reason: string;
  parentName: string;
  submittedAt: string;
  status: 'SUBMITTED' | 'APPROVED' | 'REJECTED' | 'PENDING';
}

export interface HomeworkEntry {
  id: string;
  subject: string;
  description: string;
  teacherName: string;
  assignedDate: string;
  dueDate: string;
}

// Fees & Payroll
export interface StudentFeeRow {
  id: string;
  studentName: string;
  className: string;
  totalFees: number;
  pendingAmount: number;
  status: 'PAID' | 'PENDING';
}

export interface StaffSalaryRow {
  id: string;
  staffName: string;
  role: string;
  monthlySalary: number;
  paymentDate: string;
  status: 'PAID' | 'PENDING';
}
