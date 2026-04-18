import { LearningModule } from "@/lib/types";

export const modules: LearningModule[] = [
  {
    id: "m1",
    title: "HTML for AP Invoice Intake Forms",
    slug: "html-ap-forms",
    description: "Build structured intake forms for invoice entry and validation queues.",
    level: "Beginner",
    duration: "90 min",
    locked: false,
    progress: 72,
    lessons: [
      {
        id: "l1",
        title: "Invoice Intake Form Builder",
        content: "Create semantic form fields for invoice number, vendor ID, due date, amount and tax code.",
        objectives: ["Use semantic HTML", "Apply required fields", "Capture AP critical fields"],
        apScenario: "Daily invoice intake from shared mailbox must be standardized before validation.",
        steps: [
          "Create form layout with grouped sections",
          "Add validation attributes for required AP fields",
          "Preview capture flow for AP specialist"
        ],
        expectedOutput: "A complete intake form prototype that captures AP required metadata consistently."
      }
    ]
  },
  {
    id: "m2",
    title: "CSS for AP Dashboard Views",
    slug: "css-ap-dashboard",
    description: "Design dashboard cards and aging visuals for open invoices and blocked items.",
    level: "Beginner",
    duration: "110 min",
    locked: false,
    progress: 46,
    lessons: []
  },
  {
    id: "m3",
    title: "JavaScript for Approval Workflow Interactivity",
    slug: "javascript-approval-workflow",
    description: "Validate invoice fields and manage rejected vs pending approval status transitions.",
    level: "Intermediate",
    duration: "120 min",
    locked: false,
    progress: 33,
    lessons: []
  },
  {
    id: "m4",
    title: "SQL for AP Aging and Overdue Reporting",
    slug: "sql-ap-reporting",
    description: "Write queries for overdue invoices, pending approvals and vendor balances.",
    level: "Intermediate",
    duration: "150 min",
    locked: false,
    progress: 12,
    lessons: []
  },
  {
    id: "m5",
    title: "Python for Vendor Reconciliation",
    slug: "python-vendor-reconciliation",
    description: "Clean vendor files, reconcile invoice exports and summarize payment readiness.",
    level: "Intermediate",
    duration: "160 min",
    locked: true,
    progress: 0,
    lessons: []
  },
  {
    id: "m6",
    title: "Shell for AP File Automation",
    slug: "shell-ap-file-workflows",
    description: "Automate invoice export renaming and folder organization for daily AP operations.",
    level: "Advanced",
    duration: "95 min",
    locked: true,
    progress: 0,
    lessons: []
  }
];

export const sampleScenarios = [
  "Approval workflow tracker",
  "AP aging dashboard",
  "Vendor reconciliation practice",
  "Blocked invoice monitoring",
  "Payment readiness dashboard",
  "Overdue invoice query",
  "Invoice exception review",
  "Rejected vs pending mismatch scenario",
  "Daily AP operations summary"
];
