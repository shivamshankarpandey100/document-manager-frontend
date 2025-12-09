"use client";
import Image from "next/image";
import Link from "next/link";

// Define the structure for the feature cards
// Each feature object contains title, description, image source, and alt text for accessibility
const features = [
  {
    title: "Instant Upload & Indexing",
    description: "Effortlessly upload documents (PDF, DOCX, images) and have them indexed immediately using AI-powered text extraction.",
    imageSrc: "https://cdn-icons-png.flaticon.com/512/337/337946.png", // Document Icon
    imageAlt: "Document Upload Icon",
  },
  {
    title: "Advanced Document Processing", // Updated placeholder title for professionalism
    description: "Leverage cutting-edge AI to process and categorize documents automatically, ensuring efficient workflow management.", // Updated description
    imageSrc: "https://cdn-icons-png.flaticon.com/512/3676/3676451.png", // File/Paper Icon
    imageAlt: "File Icon",
  },
  {
    title: "AI-Powered Text Extraction",
    description: "Utilize Optical Character Recognition (OCR) to accurately extract text from all document types, including scanned images.",
    imageSrc: "https://cdn-icons-png.flaticon.com/512/2619/2619557.png", // AI/Brain Icon
    imageAlt: "AI Text Extraction Icon",
  },
  {
    title: "Secure Search Query",
    description: "Access your documents by searching securely with encrypted queries. This ensures privacy and data protection.", // Updated description for professionalism
    imageSrc: "https://cdn-icons-png.flaticon.com/512/6530/6530263.png", // Search Icon
    imageAlt: "Search Magnifier Icon",
  },
  {
    title: "Powerful Full-Text Search",
    description: "Search across thousands of documents instantly with a robust indexing system, finding keywords and phrases inside the content.",
    imageSrc: "https://cdn-icons-png.flaticon.com/512/1004/1004735.png", // Database/Storage Icon
    imageAlt: "Search Storage Icon",
  },
  {
    title: "Secure & Organized Storage",
    description: "Keep all your critical documents securely stored and easily categorized for quick retrieval and management.",
    imageSrc: "https://cdn-icons-png.flaticon.com/512/484/484573.png", // Vault/Secure Icon
    imageAlt: "Secure Storage Icon",
  },
];

// Helper component for a single feature card
// Renders a card with an icon, title, and description, styled with glassmorphism and hover effects
const FeatureCard = ({ title, description, imageSrc, imageAlt }) => {
  return (
    // Card container with glassmorphic styling, rounded corners, shadow, and smooth hover animation
    <div 
      className="flex items-start gap-4 p-6 transition-all duration-300 ease-in-out rounded-xl w-full 
                 bg-white/60 dark:bg-black/60 backdrop-blur-md shadow-lg 
                 border border-white/50 dark:border-white/10 
                 hover:scale-105 hover:shadow-2xl hover:bg-white/70 dark:hover:bg-black/70"
    >
      {/* Icon/Image Section - Displays the feature icon */}
      <div className="flex-shrink-0 mt-1">
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={50} // Increased size for better visibility
          height={50}
          className="drop-shadow-md rounded-md" // Added rounded corners for a polished look
        />
      </div>

      {/* Text Content Section - Contains title and description */}
      <div className="text-left">
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2 leading-tight">
          {title}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

// Main Home component - Renders the entire homepage with header, features, and footer
export default function Home() {
  return (
    // Root container with a professional gradient background and full-screen layout
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-200 via-blue-300 to-indigo-400 flex flex-col">
      
      {/* Main Content Area - Centered and padded for readability */}
      <main className="flex-1 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          
          {/* Header/Title Section - Glassmorphic header with title, description, and an added SVG icon for professionalism */}
          <header className="text-center mb-20 p-14 bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/60 dark:border-slate-600/20 relative overflow-hidden">
            {/* Added SVG icon for visual appeal - a simple document icon */}
            <div className="absolute top-4 right-4 opacity-20">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="16" y1="13" x2="8" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="16" y1="17" x2="8" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="10,9 9,9 8,9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h1 className="text-6xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight mb-6">
              ✨ Document Manager
            </h1>
            <p className="text-xl text-slate-700 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed">
              The ultimate **AI-powered solution** for seamless document management. Upload, process, and **search documents instantly** with cutting-edge technology.
            </p>
          </header>

          {/* Feature Cards Grid - Responsive two-column layout for features */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
            {features.map((feature, index) => (
              <FeatureCard 
                key={index}
                title={feature.title}
                description={feature.description}
                imageSrc={feature.imageSrc}
                imageAlt={feature.imageAlt}
              />
            ))}
          </section>

          {/* Footer Section - Professional footer bar with copyright and credits */}
          <footer className="p-10 bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-3xl shadow-xl border border-white/60 dark:border-slate-600/20 text-center">
            <p className="text-base text-slate-600 dark:text-slate-400 mb-2">
              © {new Date().getFullYear()} **Document Manager** | OCR + Search Automation System.
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-500">
              Built with ❤️ by **Shivam** using Next.js and Tailwind CSS.
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
