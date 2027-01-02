import type { User, Student, AttendanceRecord, LittleStepsLog, FeeRecord, AdmissionInquiry,
              AdminNotification, PreTestRecord, StudentFeeRow, StaffSalaryRow,
              QuizQuestion, TestCategory, HomeworkEntry, LeaveApplication } from './types';

export const DEMO_USERS: Record<string, User> = {
  PARENT: {
    id: 'u-01',
    name: 'Mrs. Anjali Sharma',
    role: 'PARENT',
    phone: '98765 43210',
    email: 'anjali.sharma@gmail.com',
    subtitle: 'Parent of Aarav Sharma · Class 1-A · Blue House',
  },
  TEACHER: {
    id: 'u-02',
    name: 'Miss Priya Nair',
    role: 'TEACHER',
    phone: '91234 56789',
    email: 'priya.nair@stmarys.edu.in',
    subtitle: 'Class Teacher · Class 1-A · St. Mary\'s',
  },
  ADMIN: {
    id: 'u-03',
    name: 'Sister Mary',
    role: 'ADMIN',
    phone: '8766825119',
    email: 'admin@stmarys.edu.in',
    subtitle: 'Principal & Admissions Admin · St. Mary\'s',
  },
};

export const CLASS_1A_STUDENTS: Student[] = [
  { id: 'stu-01', admissionNo: 'STM-2026-001', rollNo: 1, name: 'Aarav Sharma',    className: 'Class 1', section: 'A', house: 'Blue',   bloodGroup: 'B+', allergies: 'None',      parentId: 'u-01', parentName: 'Mrs. Anjali Sharma' },
  { id: 'stu-02', admissionNo: 'STM-2026-002', rollNo: 2, name: 'Diya Nair',       className: 'Class 1', section: 'A', house: 'Red',    bloodGroup: 'O+', allergies: 'Peanuts',   parentId: 'p-02', parentName: 'Mr. Suresh Nair' },
  { id: 'stu-03', admissionNo: 'STM-2026-003', rollNo: 3, name: 'Kabir Verma',     className: 'Class 1', section: 'A', house: 'Green',  bloodGroup: 'A+', allergies: 'None',      parentId: 'p-03', parentName: 'Mrs. Rekha Verma' },
  { id: 'stu-04', admissionNo: 'STM-2026-004', rollNo: 4, name: 'Riya Patel',      className: 'Class 1', section: 'A', house: 'Yellow', bloodGroup: 'AB+','allergies': 'Dust',   parentId: 'p-04', parentName: 'Mr. Rajan Patel' },
  { id: 'stu-05', admissionNo: 'STM-2026-005', rollNo: 5, name: 'Arjun Mehta',     className: 'Class 1', section: 'A', house: 'Blue',   bloodGroup: 'O-', allergies: 'None',      parentId: 'p-05', parentName: 'Mrs. Sunita Mehta' },
  { id: 'stu-06', admissionNo: 'STM-2026-006', rollNo: 6, name: 'Ananya Iyer',     className: 'Class 1', section: 'A', house: 'Red',    bloodGroup: 'A-', allergies: 'Lactose',   parentId: 'p-06', parentName: 'Mr. Venkat Iyer' },
  { id: 'stu-07', admissionNo: 'STM-2026-007', rollNo: 7, name: 'Dev Krishnan',    className: 'Class 1', section: 'A', house: 'Green',  bloodGroup: 'B+', allergies: 'None',      parentId: 'p-07', parentName: 'Mrs. Latha Krishnan' },
  { id: 'stu-08', admissionNo: 'STM-2026-008', rollNo: 8, name: 'Pooja Singh',     className: 'Class 1', section: 'A', house: 'Yellow', bloodGroup: 'O+', allergies: 'None',      parentId: 'p-08', parentName: 'Mr. Harpal Singh' },
];

export const INITIAL_ATTENDANCE: Record<string, AttendanceRecord> = {
  'stu-01': { studentId: 'stu-01', status: 'PRESENT', time: '8:25 AM', parentNotified: false },
  'stu-02': { studentId: 'stu-02', status: 'PRESENT', time: '8:22 AM', parentNotified: false },
  'stu-03': { studentId: 'stu-03', status: 'ABSENT',  time: undefined,  parentNotified: false },
  'stu-04': { studentId: 'stu-04', status: 'PRESENT', time: '8:30 AM', parentNotified: false },
  'stu-05': { studentId: 'stu-05', status: 'PRESENT', time: '8:27 AM', parentNotified: false },
  'stu-06': { studentId: 'stu-06', status: 'PRESENT', time: '8:20 AM', parentNotified: false },
  'stu-07': { studentId: 'stu-07', status: 'ABSENT',  time: undefined,  parentNotified: false },
  'stu-08': { studentId: 'stu-08', status: 'PRESENT', time: '8:35 AM', parentNotified: false },
};

export const LITTLE_STEPS_LOGS: LittleStepsLog[] = [
  { id: 'ls-01', studentId: 'stu-01', time: '8:35 AM', tagTitle: 'Morning Assembly',    description: 'Participated actively in morning prayer and assembly.',     housePointsAwarded: 0 },
  { id: 'ls-02', studentId: 'stu-01', time: '10:30 AM', tagTitle: 'Finished Tiffin',    description: 'Ate full tiffin. Drank water.',                            housePointsAwarded: 0 },
  { id: 'ls-03', studentId: 'stu-01', time: '12:15 PM', tagTitle: '+5 Blue House Points', description: 'Awarded for neat handwriting in English exercise.',        housePointsAwarded: 5 },
  { id: 'ls-04', studentId: 'stu-01', time: '2:00 PM', tagTitle: 'Homework Assigned',   description: 'Maths: Page 12, Q1-Q5. English: Write 5 sentences.',       housePointsAwarded: 0 },
];

export const FEE_RECORD: FeeRecord = {
  id: 'fee-01',
  studentId: 'stu-01',
  term: 'Term 1 (April – June 2026)',
  amountInr: 15000,
  status: 'PAID',
  receiptNo: 'STM-RCP-2026-0041',
  paidDate: '5 April 2026',
};

export const FEE_RECEIPT_DETAILS = {
  receiptNo:    'STM-RCP-2026-0041',
  paidDate:     '5 April 2026',
  academicYear: '2026 – 2027',
  term:         'Term 1 (April – June 2026)',
  studentName:  'Aarav Sharma',
  admissionNo:  'STM-2026-001',
  className:    'Class 1-A',
  rollNo:       '04',
  parentName:   'Mrs. Anjali Sharma',
  items: [
    { label: 'Tuition Fee',           amount: 12000 },
    { label: 'Transport Fee',         amount: 2000  },
    { label: 'Activity & Sports Fee', amount: 500   },
    { label: 'Library Fee',           amount: 300   },
    { label: 'Miscellaneous',         amount: 200   },
  ],
  total:       15000,
  paymentMode: 'Online Transfer',
  approvedBy:  'Mr. Joseph Thomas',
  approverRole: 'School Accountant',
};

export const SCHOOL_TEACHER_INFO: Record<string, { teacherName: string; className: string }> = {
  'stmarys':           { teacherName: 'Miss Priya Nair',     className: 'Class 1-A' },
  'holy-cross':        { teacherName: 'Mr. Thomas George',   className: 'Class 4-B' },
  'delhi-public':      { teacherName: 'Mrs. Sunita Kapoor',  className: 'Class 3-A' },
  'shri-vivekananda':  { teacherName: 'Mr. Rajan Deshmukh',  className: 'Class 2-C' },
};

export const HOMEWORK_ENTRIES: HomeworkEntry[] = [
  { id: 'hw-01', subject: 'Maths',   description: 'Page 12, Q1–Q5',                       teacherName: 'Miss Priya Nair', assignedDate: '2027-01-02', dueDate: '2027-01-03' },
  { id: 'hw-02', subject: 'English', description: 'Write 5 sentences about your pet',      teacherName: 'Miss Priya Nair', assignedDate: '2027-01-02', dueDate: '2027-01-03' },
  { id: 'hw-03', subject: 'EVS',     description: 'Draw and label the parts of a plant',   teacherName: 'Miss Priya Nair', assignedDate: '2027-01-02', dueDate: '2027-01-04' },
  { id: 'hw-04', subject: 'Hindi',   description: 'Write Barakhadi (क से ज्ञ)',             teacherName: 'Miss Priya Nair', assignedDate: '2027-01-02', dueDate: '2027-01-04' },
];

export const BUS_ROUTE_DETAIL = {
  routeNo:       'Route 4',
  stopName:      'Sector 12 Gate',
  pickupTime:    '7:45 AM',
  dropTime:      '2:30 PM',
  driverName:    'Mr. Ramesh Kumar',
  driverPhone:   '98100 55555',
  conductorName: 'Mr. Sunil Yadav',
  conductorPhone:'98200 66666',
  busNo:         'DL 3C 4521',
};

export const SAMPLE_LEAVE_HISTORY: LeaveApplication[] = [
  { id: 'lv-01', studentId: 'stu-01', studentName: 'Aarav Sharma', className: 'Class 1-A', teacherName: 'Miss Priya Nair', fromDate: '2026-12-15', toDate: '2026-12-16', reason: 'Family function',      parentName: 'Mrs. Anjali Sharma', submittedAt: '14 Dec 2026', status: 'APPROVED' },
  { id: 'lv-02', studentId: 'stu-01', studentName: 'Aarav Sharma', className: 'Class 1-A', teacherName: 'Miss Priya Nair', fromDate: '2027-01-10', toDate: '2027-01-10', reason: 'Medical appointment', parentName: 'Mrs. Anjali Sharma', submittedAt: '2 Jan 2027',  status: 'PENDING'   },
];

export const ADMISSION_INQUIRIES: AdmissionInquiry[] = [
  { id: 'inq-01', childName: 'Rohan Kapoor',   applyingClass: 'Nursery',  parentName: 'Mrs. Priya Kapoor',   parentPhone: '98100 22233', source: 'Walk-in',  stage: 'NEW_INQUIRY',      date: '18 Dec 2026', docsVerified: false },
  { id: 'inq-02', childName: 'Sia Joshi',       applyingClass: 'KG-1',    parentName: 'Mr. Amit Joshi',      parentPhone: '97200 44455', source: 'Phone',    stage: 'NEW_INQUIRY',      date: '19 Dec 2026', docsVerified: false },
  { id: 'inq-03', childName: 'Veer Malhotra',   applyingClass: 'Class 1', parentName: 'Mrs. Neha Malhotra',  parentPhone: '99300 66677', source: 'Website',  stage: 'CAMPUS_VISIT',     date: '15 Dec 2026', docsVerified: false },
  { id: 'inq-04', childName: 'Tara Reddy',      applyingClass: 'KG-2',    parentName: 'Mr. Suresh Reddy',    parentPhone: '96400 88899', source: 'Referral', stage: 'CAMPUS_VISIT',     date: '14 Dec 2026', docsVerified: false },
  { id: 'inq-05', childName: 'Ishaan Gupta',    applyingClass: 'Class 2', parentName: 'Mrs. Kavita Gupta',   parentPhone: '95500 11122', source: 'Walk-in',  stage: 'DOC_VERIFICATION', date: '10 Dec 2026', docsVerified: true  },
  { id: 'inq-06', childName: 'Mira Desai',      applyingClass: 'Nursery', parentName: 'Mr. Vishal Desai',    parentPhone: '94600 33344', source: 'Website',  stage: 'DOC_VERIFICATION', date: '8 Dec 2026',  docsVerified: false },
  { id: 'inq-07', childName: 'Krish Pillai',    applyingClass: 'KG-1',    parentName: 'Mrs. Deepa Pillai',   parentPhone: '93700 55566', source: 'Referral', stage: 'ENROLLED',         date: '1 Dec 2026',  docsVerified: true  },
  { id: 'inq-08', childName: 'Zara Khan',       applyingClass: 'Class 1', parentName: 'Mr. Faisal Khan',     parentPhone: '92800 77788', source: 'Walk-in',  stage: 'ENROLLED',         date: '28 Nov 2026', docsVerified: true  },
];

export const ADMIN_NOTIFICATIONS: AdminNotification[] = [
  { id: 'notif-01', title: 'Fee Due Reminder', message: 'Term 2 fees are due by 31 Dec 2026. Please pay at the school office or via UPI.', audience: 'ALL_PARENTS', priority: 'High', sentAt: '20 Dec 2026, 10:00 AM', status: 'Sent' },
  { id: 'notif-02', title: 'Staff Meeting – 24 Dec', message: 'All teaching staff must attend the year-end review meeting on 24 Dec at 3:00 PM in the conference room.', audience: 'ALL_TEACHERS', priority: 'Urgent', sentAt: '19 Dec 2026, 4:30 PM', status: 'Sent' },
  { id: 'notif-03', title: 'Winter Uniform Circular', message: 'Winter uniform is mandatory from 2 Jan 2027. Blue sweater + grey trousers/skirt. No exceptions.', audience: 'BOTH', priority: 'Normal', sentAt: '15 Dec 2026, 9:00 AM', status: 'Sent' },
];

export const PRE_TEST_RECORDS: PreTestRecord[] = [
  { id: 'pt-01', candidateName: 'Rohan Kapoor',    category: 'STUDENT', applyingFor: 'Nursery',              iqScore: 72, fitnessStatus: 'Fit (Cleared)',   result: 'PASSED', scheduledDate: '18 Dec 2026', testCategory: 'NURSERY_KG' },
  { id: 'pt-02', candidateName: 'Sia Joshi',        category: 'STUDENT', applyingFor: 'KG-1',                 iqScore: 65, fitnessStatus: 'Needs Follow-up', result: 'REVIEW', scheduledDate: '19 Dec 2026', testCategory: 'NURSERY_KG' },
  { id: 'pt-03', candidateName: 'Veer Malhotra',    category: 'STUDENT', applyingFor: 'Class 1',              iqScore: 81, fitnessStatus: 'Fit (Cleared)',   result: 'PASSED', scheduledDate: '15 Dec 2026', testCategory: 'PRIMARY'    },
  { id: 'pt-04', candidateName: 'Tara Reddy',       category: 'STUDENT', applyingFor: 'KG-2',                 iqScore: 48, fitnessStatus: 'Fit (Cleared)',   result: 'FAILED', scheduledDate: '14 Dec 2026', testCategory: 'NURSERY_KG' },
  { id: 'pt-05', candidateName: 'Mr. Aryan Kapoor', category: 'TEACHER', applyingFor: 'Primary Math Teacher', iqScore: 88, fitnessStatus: 'Fit (Cleared)',   result: 'PASSED', scheduledDate: '10 Dec 2026', testCategory: 'TEACHER'    },
  { id: 'pt-06', candidateName: 'Ms. Leena Sinha',  category: 'TEACHER', applyingFor: 'Primary English',      iqScore: 74, fitnessStatus: 'Needs Follow-up', result: 'REVIEW', scheduledDate: '11 Dec 2026', testCategory: 'TEACHER'    },
  { id: 'pt-07', candidateName: 'Mr. Rahul Bose',   category: 'TEACHER', applyingFor: 'PE Teacher',           iqScore: 70, fitnessStatus: 'Fit (Cleared)',   result: 'PASSED', scheduledDate: '12 Dec 2026', testCategory: 'TEACHER'    },
];

export const PRE_TEST_QUESTIONS: Record<TestCategory, QuizQuestion[]> = {
  NURSERY_KG: [
    {
      id: 'nkg-01', category: 'NURSERY_KG', skill: 'Shapes',
      question: 'Which shape has 3 sides?',
      options: [{ label: 'A', text: 'Circle' }, { label: 'B', text: 'Triangle' }, { label: 'C', text: 'Square' }, { label: 'D', text: 'Star' }],
      correctIndex: 1,
    },
    {
      id: 'nkg-02', category: 'NURSERY_KG', skill: 'Colors',
      question: 'What color is a ripe banana?',
      options: [{ label: 'A', text: 'Red' }, { label: 'B', text: 'Yellow' }, { label: 'C', text: 'Blue' }, { label: 'D', text: 'Green' }],
      correctIndex: 1,
    },
    {
      id: 'nkg-03', category: 'NURSERY_KG', skill: 'Counting',
      question: 'Count the apples: 🍎🍎🍎',
      options: [{ label: 'A', text: '2' }, { label: 'B', text: '3' }, { label: 'C', text: '4' }, { label: 'D', text: '5' }],
      correctIndex: 1,
    },
    {
      id: 'nkg-04', category: 'NURSERY_KG', skill: 'Classification',
      question: 'Which one is an animal?',
      options: [{ label: 'A', text: 'Car' }, { label: 'B', text: 'Chair' }, { label: 'C', text: 'Dog' }, { label: 'D', text: 'Spoon' }],
      correctIndex: 2,
    },
    {
      id: 'nkg-05', category: 'NURSERY_KG', skill: 'Number Sequence',
      question: 'Which number comes after 5?',
      options: [{ label: 'A', text: '4' }, { label: 'B', text: '6' }, { label: 'C', text: '7' }, { label: 'D', text: '8' }],
      correctIndex: 1,
    },
  ],
  PRIMARY: [
    {
      id: 'pri-01', category: 'PRIMARY', skill: 'Number Series',
      question: 'What comes next in the series: 2, 4, 6, 8, ___?',
      options: [{ label: 'A', text: '9' }, { label: 'B', text: '10' }, { label: 'C', text: '11' }, { label: 'D', text: '12' }],
      correctIndex: 1,
    },
    {
      id: 'pri-02', category: 'PRIMARY', skill: 'Odd One Out',
      question: 'Which of the following does not belong in the group?',
      options: [{ label: 'A', text: 'Apple' }, { label: 'B', text: 'Mango' }, { label: 'C', text: 'Carrot' }, { label: 'D', text: 'Banana' }],
      correctIndex: 2,
    },
    {
      id: 'pri-03', category: 'PRIMARY', skill: 'Word Problem',
      question: 'Aarav has 12 pencils. He gives 5 to Diya and buys 3 more. How many does he have now?',
      options: [{ label: 'A', text: '8' }, { label: 'B', text: '9' }, { label: 'C', text: '10' }, { label: 'D', text: '11' }],
      correctIndex: 2,
    },
    {
      id: 'pri-04', category: 'PRIMARY', skill: 'Analogy',
      question: 'Bird is to Fly as Fish is to ___?',
      options: [{ label: 'A', text: 'Walk' }, { label: 'B', text: 'Swim' }, { label: 'C', text: 'Run' }, { label: 'D', text: 'Jump' }],
      correctIndex: 1,
    },
    {
      id: 'pri-05', category: 'PRIMARY', skill: 'Calendar Logic',
      question: 'If today is Tuesday, what day will it be 3 days later?',
      options: [{ label: 'A', text: 'Thursday' }, { label: 'B', text: 'Friday' }, { label: 'C', text: 'Saturday' }, { label: 'D', text: 'Sunday' }],
      correctIndex: 1,
    },
    {
      id: 'pri-06', category: 'PRIMARY', skill: 'Pattern',
      question: 'Complete the pattern: 5, 10, 20, 40, ___',
      options: [{ label: 'A', text: '50' }, { label: 'B', text: '60' }, { label: 'C', text: '70' }, { label: 'D', text: '80' }],
      correctIndex: 3,
    },
  ],
  TEACHER: [
    {
      id: 'tch-01', category: 'TEACHER', skill: 'Classroom Management',
      question: 'Two Class 1 students are arguing over a crayon. What do you do?',
      options: [
        { label: 'A', text: 'Take the crayon away from both' },
        { label: 'B', text: 'Ignore it and continue teaching' },
        { label: 'C', text: 'Calmly pause, acknowledge their feelings, and guide them through sharing or turn-taking' },
        { label: 'D', text: 'Send both students outside the classroom' },
      ],
      correctIndex: 2,
    },
    {
      id: 'tch-02', category: 'TEACHER', skill: 'Child Welfare',
      question: 'A Nursery child is crying at drop-off. What is the best approach?',
      options: [
        { label: 'A', text: 'Tell the parent to leave immediately' },
        { label: 'B', text: 'Give the child a warm welcome, offer a small comforting task, and reassure with a smile' },
        { label: 'C', text: 'Distract the child with loud music' },
        { label: 'D', text: 'Ask another student to handle the situation' },
      ],
      correctIndex: 1,
    },
    {
      id: 'tch-03', category: 'TEACHER', skill: 'Pedagogy',
      question: 'What is the best way to teach 4 + 3 to a Class 1 student?',
      options: [
        { label: 'A', text: 'Write it on the board and ask them to copy it' },
        { label: 'B', text: 'Give a written test' },
        { label: 'C', text: 'Use visual objects like counters or pencils to demonstrate' },
        { label: 'D', text: 'Ask them to memorise the answer at home' },
      ],
      correctIndex: 2,
    },
    {
      id: 'tch-04', category: 'TEACHER', skill: 'Parent Communication',
      question: 'A parent is concerned their child is reading slowly. How do you respond?',
      options: [
        { label: 'A', text: "Tell the parent not to worry, it will improve on its own" },
        { label: 'B', text: 'Share your observations and suggest a simple 10-minute daily reading plan they can follow at home' },
        { label: 'C', text: 'Refer the parent directly to the principal' },
        { label: 'D', text: 'Recommend enrolling the child in a different school' },
      ],
      correctIndex: 1,
    },
    {
      id: 'tch-05', category: 'TEACHER', skill: 'Child Safety',
      question: 'An unknown relative arrives to pick up a student at dismissal. What do you do?',
      options: [
        { label: 'A', text: 'Allow it since the relative seems friendly' },
        { label: 'B', text: 'Ask another student to inform the child' },
        { label: 'C', text: 'Hold the child safely and verify via Gate Pass OTP or confirm with Admin and the parent before release' },
        { label: 'D', text: 'Let the class monitor handle it' },
      ],
      correctIndex: 2,
    },
  ],
};

export const STUDENT_FEES: StudentFeeRow[] = [
  { id: 'sf-01', studentName: 'Aarav Sharma',  className: 'Class 1-A', totalFees: 15000, pendingAmount: 0,    status: 'PAID'    },
  { id: 'sf-02', studentName: 'Kabir Verma',   className: 'Class 1-A', totalFees: 15000, pendingAmount: 5000, status: 'PENDING' },
  { id: 'sf-03', studentName: 'Diya Nair',     className: 'KG-1',      totalFees: 12000, pendingAmount: 0,    status: 'PAID'    },
  { id: 'sf-04', studentName: 'Rohan Kapoor',  className: 'Nursery',   totalFees: 10000, pendingAmount: 4000, status: 'PENDING' },
  { id: 'sf-05', studentName: 'Ishaan Gupta',  className: 'Class 2',   totalFees: 16000, pendingAmount: 0,    status: 'PAID'    },
  { id: 'sf-06', studentName: 'Riya Patel',    className: 'Class 1-A', totalFees: 15000, pendingAmount: 7500, status: 'PENDING' },
];

export const STAFF_SALARIES: StaffSalaryRow[] = [
  { id: 'sal-01', staffName: 'Miss Priya Nair',  role: 'Class Teacher – Class 1-A', monthlySalary: 35000, paymentDate: '1 Dec 2026', status: 'PAID'    },
  { id: 'sal-02', staffName: 'Mr. Aryan Kapoor', role: 'Primary Math Teacher',      monthlySalary: 32000, paymentDate: '1 Dec 2026', status: 'PAID'    },
  { id: 'sal-03', staffName: 'Ms. Leena Sinha',  role: 'Primary English Teacher',   monthlySalary: 32000, paymentDate: 'Pending',    status: 'PENDING' },
  { id: 'sal-04', staffName: 'Mr. Rahul Bose',   role: 'PE Teacher',                monthlySalary: 28000, paymentDate: '1 Dec 2026', status: 'PAID'    },
  { id: 'sal-05', staffName: 'Mrs. Kamla Devi',  role: 'Office Administrator',      monthlySalary: 22000, paymentDate: 'Pending',    status: 'PENDING' },
];
