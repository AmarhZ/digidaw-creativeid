import type { Dict } from "./id";

/** Kamus bahasa Inggris. Harus memiliki kunci yang sama dengan id.ts (dicek oleh TypeScript). */
export const en: Dict = {
  htmlLang: "en",
  locale: "en_US",
  nav: {
    home: "Home", about: "About", services: "Services", works: "Works", contact: "Contact",
    cta: "Free Consultation", open: "Open menu", close: "Close menu", label: "Main navigation",
    switchTo: "Ganti ke Bahasa Indonesia", switchShort: "ID",
  },
  footer: {
    blurb: "Website and software development for businesses that want to grow.",
    contact: "Contact", menu: "Menu", follow: "Follow us", soon: "Coming soon",
    rights: (y, name) => `Copyright © ${y} ${name}. All rights reserved.`,
  },
  common: { backTop: "Back to top", whatsapp: "Chat on WhatsApp", noImage: "No image", all: "All" },
  cats: {
    website: { label: "Website", desc: "Company profiles, online stores, and landing pages." },
    "web-app": { label: "Web App", desc: "Information systems, dashboards, and web-based platforms." },
    "mobile-app": { label: "Mobile App", desc: "Android and iOS applications." },
    software: { label: "Custom Software", desc: "Software built specifically for your business processes." },
  },
  home: {
    heroAlt: "DIGIDAW owl logo",
    worksEy: "Featured Works", worksTitle: "Projects that brought our clients into the digital world.", allWorks: "View All Works", noWorks: "Our featured works will appear here soon.",
    servicesEy: "Our Services", servicesTitle: "Creative in every project, careful with budget and time.", learn: "Learn more →",
    expEy: "Our Expertise", expTitle: "Great dedication builds mature expertise.", expLead: "From design to launch, one team handles your project's entire lifecycle.",
    clientsEy: "Our Clients", clientsTitle: "Trusted across many industries.",
    testiEy: "Testimonials", testiTitle: "What people who worked with us say.",
    consultEy: "Free Consultation", consultTitle: "Let's take the first step of your digital business.",
    consultLead: "The initial consultation is free and with no obligation. We help you understand the details and needs of your project, then plan it with ease.",
  },
  about: {
    title: "About Us", ey: "About Us",
    whoEy: "Who We Are", whoTitle: "Wise as an owl, sharp in execution.",
    whoText: "DIGIDAW (Digital Development and Web) Creative ID builds websites and software. We help businesses reach their target audience through well-aimed digital solutions.",
    whyEy: "Why Choose Us", whyTitle: "Why businesses trust us.",
    specEy: "Our Specialty", specTitle: "Focused on what we do best.", specLead: "From design to launch, one team handles the whole project lifecycle.",
    teamEy: "Meet Our Team", teamTitle: "The people behind DIGIDAW.", cta: "Have a project idea? Let's talk.",
  },
  services: {
    title: "Services", ey: "Our Services", discuss: "Discuss Your Project",
    cta: "Not sure which service fits?", ctaLabel: "Free Consultation",
    priceEy: "Pricing", priceTitle: "Pick a plan that fits. Change it any time.", priceLead: "A transparent starting point. We tailor the final scope to your needs.",
    popular: "Most popular", choose: "Choose Plan",
    faqEy: "FAQ", faqTitle: "Frequently asked questions.",
    faq: [
      { q: "How long does it take to build a website?", a: "A company profile usually takes 2 to 4 weeks. Online stores and custom applications take longer depending on features. We give you a clear estimate after the consultation." },
      { q: "How much does it cost?", a: "Cost follows the project scope. We prepare a written quote once we understand your needs, so there are no hidden fees." },
      { q: "Can I manage the website myself?", a: "Yes. We provide a simple admin panel to edit text, images, and works, plus a short training session at handover." },
      { q: "Is there support after launch?", a: "Yes. We offer maintenance plans covering hosting, security, updates, and technical help." },
      { q: "How do I get started?", a: "Send us a message through the form or WhatsApp. The first consultation is free and with no obligation." },
    ],
  },
  works: {
    title: "Works", ey: "Our Works", none: "No works to show yet.",
    ctaTitle: "Want your project featured here?", ctaLabel: "Start a Project",
    detail: "View details →",
    back: "← All Works", about: "About the project", soon: "Project details will be added soon.",
    client: "Client", category: "Category", result: "Result", tech: "Technology", visit: "Visit project ↗", gallery: "Gallery",
    prev: "← Previous", next: "Next →", related: "More works", notFound: "Work not found",
    ctaDetail: "Have a similar project? Let's talk.", ctaDetailLabel: "Free Consultation", galleryAlt: "image",
  },
  contact: {
    title: "Contact", ey: "Contact", address: "Address", phone: "Phone", email: "Email", hours: "Working Hours",
    empty: "Contact details will be available soon. Please send us a message using the form.", formTitle: "Send a message",
  },
  form: {
    name: "Name", email: "Work Email", phone: "Phone / WhatsApp", company: "Company", message: "Message",
    send: "Send Message", sending: "Sending...", ok: "Thank you! We have received your message and will reply soon.", hp: "Leave empty",
    eRequired: "Name and message are required.", eEmail: "The email format is not valid.", eOff: "The form is not active yet. Connect Supabase first.",
    eFast: "Please review your entries and send again.", eRate: "Too many messages in a short time. Please try again later or contact us via WhatsApp.",
    eFail: "Message could not be sent. Please try again.",
  },
  notFound: { ey: "Error 404", title: "The page you are looking for was not found.", text: "The link may have changed or the page was removed. Let's get you back on track.", home: "Go Home", works: "View Works", meta: "Page not found" },
  meta: {
    about: "About Us | DIGIDAW Creative ID", services: "Services | DIGIDAW Creative ID", works: "Works | DIGIDAW Creative ID", contact: "Contact | DIGIDAW Creative ID",
  },
  list: {
    homeServices: [
      { icon: "web", title: "Website Development", text: "Company profiles, online stores, and landing pages that are responsive, fast, and SEO-friendly." },
      { icon: "code", title: "Custom Software", text: "Information systems, dashboards, and web apps built around your business workflow." },
      { icon: "design", title: "UI/UX Design", text: "User research, wireframes, and interface design that looks good and is easy to use." },
      { icon: "tool", title: "Maintenance and Support", text: "Hosting, security, updates, and ongoing technical help after your project goes live." },
    ],
    services: [
      { id: "website", title: "Website Development", text: "Company profile sites, online stores, and campaign landing pages. Responsive on every device, fast to load, and search-engine friendly.", points: ["Company profile and portfolio", "Online store (e-commerce)", "Landing pages and microsites", "Content management system (CMS)"] },
      { id: "webapp", title: "Web App Development", text: "Web-based applications built around your business workflow, from internal systems to customer-facing platforms.", points: ["Information systems and dashboards", "Data management and reports", "Integration with other systems", "User access control"] },
      { id: "mobile", title: "Mobile App Development", text: "User-friendly Android and iOS apps that help startups and companies deliver a better mobile experience.", points: ["Android and iOS apps", "Mobile interface design", "Notifications and API integration", "Maintenance and updates"] },
    ],
    expertise: ["UI/UX Design", "Responsive Websites", "CMS Systems", "Online Stores", "Custom Web Apps", "Mobile Apps"],
    process: [
      { t: "Consultation", d: "We listen to your goals, needs, and budget." },
      { t: "Design", d: "Wireframes and visual designs you approve before development." },
      { t: "Development", d: "Step-by-step building with clear progress reports." },
      { t: "Launch and Support", d: "Release, a short training session, and ongoing maintenance." },
    ],
    why: [
      { t: "We Listen First", d: "We understand your goals and needs before writing a single line of code." },
      { t: "Creative Design", d: "An attractive look that stays consistent with your brand identity." },
      { t: "On Budget", d: "The best result from the budget and time you have." },
      { t: "Ongoing Support", d: "We stay with you after the project is finished and launched." },
    ],
  },
};
