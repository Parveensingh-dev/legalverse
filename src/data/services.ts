export const megaMenuData = {
  businessRegistration: {
    title: "Business Registration",
    items: [
      { name: "Private Limited Company", href: "/service/pvt-ltd-company" },
      { name: "Limited Liability Partnership", href: "/service/llp-registration" },
      { name: "One Person Company", href: "/service/opc-registration" },
      { name: "Sole Proprietorship", href: "/service/sole-proprietorship" },
      { name: "Partnership Firm", href: "/service/partnership-firm" },
      { name: "Section 8 Company", href: "/service/section-8-company" },
      { name: "Nidhi Company", href: "/service/nidhi-company" },
      { name: "Producer Company", href: "/service/producer-company" }
    ]
  },
  taxCompliance: {
    title: "Tax & Compliance",
    items: [
      { name: "GST Registration", href: "/service/gst-registration" },
      { name: "GST Filing", href: "/service/gst-filing" },
      { name: "GST Annual Return", href: "/service/gst-annual-return" },
      { name: "Income Tax Filing", href: "/service/income-tax-filing" },
      { name: "TDS Return Filing", href: "/service/tds-filing" },
      { name: "Annual Filings", href: "/service/annual-filings" },
      { name: "Labour Compliance", href: "/service/labour-compliance" },
      { name: "HSN Code Search", href: "/service/hsn-code" }
    ]
  },
  trademarkIP: {
    title: "Trademark & IP",
    items: [
      { name: "Trademark Registration", href: "/service/trademark-registration" },
      { name: "Trademark Search", href: "/service/trademark-search" },
      { name: "Trademark Objection", href: "/service/trademark-objection" },
      { name: "Copyright Registration", href: "/service/copyright-registration" },
      { name: "Patent Registration", href: "/service/patent-registration" },
      { name: "Design Registration", href: "/service/design-registration" },
      { name: "Logo Design", href: "/service/logo-design" }
    ]
  },
  lawyerServices: {
    title: "Lawyer Services",
    items: [
      { name: "Corporate Lawyer", href: "/service/corporate-lawyer" },
      { name: "Family Lawyer", href: "/service/family-lawyer" },
      { name: "Criminal Lawyer", href: "/service/criminal-lawyer" },
      { name: "Property Lawyer", href: "/service/property-lawyer" },
      { name: "Tax Lawyer", href: "/service/tax-lawyer" },
      { name: "Labour Lawyer", href: "/service/labour-lawyer" },
      { name: "Intellectual Property Lawyer", href: "/service/ip-lawyer" },
      { name: "Consumer Court Lawyer", href: "/service/consumer-lawyer" }
    ]
  },
  documentation: {
    title: "Documentation",
    items: [
      { name: "Free Legal Documents", href: "/service/free-documents" },
      { name: "Business Agreements", href: "/service/business-agreements" },
      { name: "Employment Agreements", href: "/service/employment-agreements" },
      { name: "Rental Agreements", href: "/service/rental-agreements" },
      { name: "NDA Templates", href: "/service/nda-templates" },
      { name: "Partnership Deed", href: "/service/partnership-deed" },
      { name: "MOU Templates", href: "/service/mou-templates" }
    ]
  },
  others: {
    title: "Others",
    items: [
      { name: "GST Calculator", href: "/service/gst-calculator" },
      { name: "Income Tax Calculator", href: "/service/income-tax-calculator" },
      { name: "TDS Calculator", href: "/service/tds-calculator" },
      { name: "HRA Calculator", href: "/service/hra-calculator" },
      { name: "EMI Calculator", href: "/service/emi-calculator" },
      { name: "Gratuity Calculator", href: "/service/gratuity-calculator" }
    ]
  }
};

export const featuredServices = [
  {
    id: 1,
    title: "Private Limited Company",
    description: "Register your company with limited liability protection",
    price: "₹6,999",
    icon: "Building2",
    href: "/service/pvt-ltd-company"
  },
  {
    id: 2,
    title: "Trademark Registration",
    description: "Protect your brand identity with trademark registration",
    price: "₹4,999",
    icon: "Award",
    href: "/service/trademark-registration"
  },
  {
    id: 3,
    title: "GST Registration",
    description: "Get your GSTIN and start collecting GST",
    price: "₹999",
    icon: "FileText",
    href: "/service/gst-registration"
  },
  {
    id: 4,
    title: "Income Tax Filing",
    description: "File your income tax returns with expert assistance",
    price: "₹499",
    icon: "Calculator",
    href: "/service/income-tax-filing"
  }
];

export const serviceCategories = [
  {
    title: "Start Your Business",
    description: "Register and setup your business entity",
    services: ["Company Registration", "LLP Registration", "GST Registration", "Shop Act License"],
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Manage Your Business",
    description: "Compliance and annual filings",
    services: ["GST Filing", "Income Tax Filing", "Annual ROC Filing", "Accounting"],
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Protect Your Business",
    description: "Safeguard your intellectual property",
    services: ["Trademark", "Copyright", "Patent", "Legal Agreements"],
    color: "from-orange-500 to-red-500"
  }
];

export const serviceDetailData = {
  overview: "Complete online registration service with expert guidance throughout the process. Our team ensures 100% compliance with all legal requirements.",
  packages: [
    {
      name: "Basic",
      price: "₹4,999",
      features: [
        "Government fee included",
        "Expert consultation",
        "Document preparation",
        "Application filing",
        "Email support"
      ]
    },
    {
      name: "Standard",
      price: "₹7,999",
      features: [
        "Everything in Basic",
        "Priority processing",
        "Dedicated relationship manager",
        "Phone support",
        "Post-registration support (3 months)"
      ],
      popular: true
    },
    {
      name: "Premium",
      price: "₹12,999",
      features: [
        "Everything in Standard",
        "Same-day processing",
        "24/7 support",
        "Post-registration support (1 year)",
        "Free compliance reminders",
        "Annual filing assistance"
      ]
    }
  ],
  documentsRequired: [
    "PAN Card of all directors/partners",
    "Aadhaar Card of all directors/partners",
    "Passport size photographs",
    "Address proof (Latest utility bill)",
    "Bank statement (last 3 months)",
    "Rental agreement (if office is rented)"
  ],
  processSteps: [
    {
      step: 1,
      title: "Choose Package",
      description: "Select the package that best suits your requirements"
    },
    {
      step: 2,
      title: "Submit Documents",
      description: "Upload required documents through our secure portal"
    },
    {
      step: 3,
      title: "Expert Review",
      description: "Our team verifies and prepares your application"
    },
    {
      step: 4,
      title: "Government Filing",
      description: "We file your application with the relevant authorities"
    },
    {
      step: 5,
      title: "Receive Certificate",
      description: "Get your registration certificate delivered to you"
    }
  ],
  faqs: [
    {
      question: "What is the processing time?",
      answer: "Standard processing takes 7-14 working days. Priority processing is available for faster completion."
    },
    {
      question: "What are the eligibility criteria?",
      answer: "Any Indian citizen above 18 years with a valid PAN and Aadhaar can apply. NRIs are also eligible with additional documentation."
    },
    {
      question: "Is post-registration support included?",
      answer: "Yes, our Standard and Premium packages include post-registration support to help you with compliance and other queries."
    },
    {
      question: "What if my application gets rejected?",
      answer: "We offer 100% money-back guarantee if the application is rejected due to our error. We'll also help you reapply free of cost."
    }
  ]
};
