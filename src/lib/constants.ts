export const BUSINESS = {
  name: "Campus Root Consultancy",
  shortName: "Campus Root",
  tagline: "Rooted in Dreams. Driven by Success.",
  secondaryLine: "Educate. Grow. Flourish.",
  email: "campusrootconsultancy@gmail.com",
  phoneDisplay: "+91 7983582759",
  phoneHref: "tel:+917983582759",
  whatsappNumber: "917983582759",
  whatsappDefaultMessage:
    "Hello Campus Root Consultancy, I would like guidance regarding courses and admissions.",
  address: "Shastripuram, Agra, Uttar Pradesh – 282007",
  city: "Agra",
  state: "Uttar Pradesh",
  postalCode: "282007",
  country: "India",
  serviceArea: "Online + offline counselling, all India",
  privacyPolicyVersion: "draft-v1",
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage ?? BUSINESS.whatsappDefaultMessage);
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${text}`;
}

export const PUBLIC_NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/courses", label: "Courses" },
  { href: "/universities", label: "Universities" },
  { href: "/career-guidance", label: "Career Guidance" },
  { href: "/student-corner", label: "Student Corner" },
  { href: "/contact", label: "Contact" },
] as const;

export const LEAD_STATUSES = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "interested", label: "Interested" },
  { value: "follow_up", label: "Follow-up" },
  { value: "application", label: "Application" },
  { value: "admitted", label: "Admitted" },
  { value: "not_interested", label: "Not Interested" },
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number]["value"];

export const APPLICATION_STAGES = [
  { value: "preparing", label: "Preparing" },
  { value: "submitted", label: "Submitted" },
  { value: "under_review", label: "Under Review" },
  { value: "offer_received", label: "Offer Received" },
  { value: "enrolled", label: "Enrolled" },
  { value: "rejected", label: "Rejected" },
  { value: "withdrawn", label: "Withdrawn" },
] as const;

export const STUDY_MODES = ["Regular", "Online", "Distance", "Not Sure Yet"] as const;

export const QUALIFICATIONS = [
  "Class 10 / High School",
  "Class 12 / Intermediate (Arts / Humanities)",
  "Class 12 / Intermediate (Commerce)",
  "Class 12 / Intermediate (Science)",
  "Diploma",
  "Undergraduate (Pursuing / Completed)",
  "Postgraduate (Pursuing / Completed)",
  "Working Professional",
  "Other",
] as const;

export const PARTNER_UNIVERSITIES = [
  { name: "GLA University", location: "Mathura, UP", logo: "/images/partners/gla-university.png" },
  { name: "KM University", location: "Mathura, UP", logo: "/images/partners/km-university.png" },
  { name: "Agrawan Heritage University", location: "Agra, UP", logo: "/images/partners/agrawan-heritage-university.png" },
  { name: "Mangalayatan University", location: "Aligarh, UP", logo: "/images/partners/mangalayatan-university.png" },
  { name: "Study in Campus", location: "Educational Partner", logo: "/images/partners/study-in-campus.png" },
  { name: "NIU - Noida International University", location: "Greater Noida, Delhi NCR", logo: "/images/partners/niu-noida-international-university.png" },
  { name: "COER University", location: "Roorkee, Uttarakhand", logo: "/images/partners/coer-university.png" },
  { name: "Dev Bhoomi Uttarakhand University", location: "Dehradun, Uttarakhand", logo: "/images/partners/dev-bhoomi-uttarakhand-university.png" },
  { name: "Graphic Era University", location: "Dehradun, Uttarakhand", logo: "/images/partners/graphic-era-university.png" },
  { name: "IZEE Business School", location: "Bengaluru, Karnataka", logo: "/images/partners/izee-business-school.png" },
  { name: "IIMT University", location: "Meerut, UP", logo: "/images/partners/iimt-university.png" },
  { name: "Subharti University", location: "Meerut, UP", logo: "/images/partners/subharti-university.png" },
  { name: "Vidya University", location: "Meerut, UP", logo: "/images/partners/vidya-university.png" },
  { name: "JECRC University", location: "Jaipur, Rajasthan", logo: "/images/partners/jecrc-university.png" },
  { name: "Shekhawati University", location: "Sikar, Rajasthan", logo: "/images/partners/shekhawati-university.png" },
  { name: "VGU - Vivekananda Global University", location: "Jaipur, Rajasthan", logo: "/images/partners/vgu-vivekananda-global-university.png" },
] as const;

export const INDIAN_STATES_AND_UTS = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
] as const;
