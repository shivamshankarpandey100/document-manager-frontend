// "use client";
// import Image from "next/image";
// import Link from "next/link";

// // Define the structure for the feature cards
// const features = [
//   {
//     title: "Instant Upload & Indexing",
//     description: "Effortlessly upload documents (PDF, DOCX, images) and have them indexed immediately using AI-powered text extraction.",
//     imageSrc: "https://cdn-icons-png.flaticon.com/512/337/337946.png", 
//     imageAlt: "Document Upload Icon",
//     alignment: "right", // Description on the right
//   },
//   {
//     title: "AI-Powered Text Extraction",
//     description: "Utilize Optical Character Recognition (OCR) to accurately extract text from all document types, including scanned images.",
//     imageSrc: "https://cdn-icons-png.flaticon.com/512/2619/2619557.png", 
//     imageAlt: "AI Text Extraction Icon",
//     alignment: "left", // Description on the left
//   },
//   {
//     title: "Powerful Full-Text Search",
//     description: "Search across thousands of documents instantly with a robust indexing system, finding keywords and phrases inside the content.",
//     imageSrc: "https://cdn-icons-png.flaticon.com/512/6530/6530263.png", 
//     imageAlt: "Search Magnifier Icon",
//     alignment: "right",
//   },
//   {
//     title: "Secure & Organized Storage",
//     description: "Keep all your critical documents securely stored and easily categorized for quick retrieval and management.",
//     imageSrc: "https://cdn-icons-png.flaticon.com/512/484/484573.png", 
//     imageAlt: "Secure Storage Icon",
//     alignment: "left",
//   },
//   {
//     title: "Cross-Device Accessibility",
//     description: "Access your document manager from any device, ensuring you can manage and search your files on the go.",
//     imageSrc: "https://cdn-icons-png.flaticon.com/512/337/337946.png", 
//     imageAlt: "Cross-Device Icon",
//     alignment: "right",
//   },
//   {
//     title: "Efficient Document Processing",
//     description: "Automate the processing and categorization of new uploads, saving valuable time and reducing manual effort.",
//     imageSrc: "https://cdn-icons-png.flaticon.com/512/2619/2619557.png", 
//     imageAlt: "Processing Gear Icon",
//     alignment: "left",
//   },
// ];

// // Helper component for a single feature block
// const FeatureBlock = ({ title, description, imageSrc, imageAlt, alignment }) => {
//   const isRight = alignment === "right";
  
//   // Outer container classes for the whole feature block
//   // Added a larger horizontal gap for the alternating layout
//   const blockClasses = "flex flex-col md:flex-row items-center gap-16 p-4 transition-all duration-300 rounded-xl";

//   // Order classes for alternating content (Image Card and Description)
//   const cardOrder = isRight ? "md:order-1" : "md:order-2";
//   const descriptionOrder = isRight ? "md:order-2" : "md:order-1";

//   // Text alignment for the description outside the card
//   const descriptionAlign = isRight ? "md:text-left" : "md:text-right";

//   return (
//     <div className={blockClasses}>
      
//       {/* Description Content (Outside Card) */}
//       <div className={`flex-1 ${descriptionOrder} w-full ${descriptionAlign} max-w-lg`}>
//         <h3 className="text-2xl font-extrabold text-indigo-900 dark:text-indigo-200 mb-2">
//           {title}
//         </h3>
//         <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
//           {description}
//         </p>
//       </div>

//       {/* Image Card */}
//       <div 
//         className={`flex-shrink-0 ${cardOrder} w-44 h-44 flex items-center justify-center p-6 
//                     bg-white/70 dark:bg-black/70 backdrop-blur-sm shadow-xl rounded-2xl 
//                     border border-white/50 dark:border-white/20 
//                     transition-transform duration-300 hover:scale-105 hover:shadow-2xl`}
//       >
//         <Image
//           src={imageSrc}
//           alt={imageAlt}
//           width={90}
//           height={90}
//           className="drop-shadow-lg"
//         />
//       </div>
//     </div>
//   );
// };

// export default function Home() {
//   return (
//     // Background Gradient: Same soft sky-indigo-purple as the original
//     <div className="min-h-screen w-full bg-gradient-to-br from-sky-200 via-indigo-200 to-purple-200 dark:from-sky-900 dark:via-indigo-900 dark:to-purple-900 flex flex-col">

//       {/* Main Content */}
//       <main className="flex-1 py-20 px-6">
//         <div className="max-w-6xl mx-auto">
          
//           {/* Header/Title Section - Replicating the large, rounded header box */}
//           <header className="text-center mb-24 p-12 bg-white/40 dark:bg-black/40 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/50 dark:border-white/10">
//             <h1 className="text-6xl font-extrabold text-indigo-900 dark:text-indigo-200 tracking-tight mb-4">
//               ✨ Document Manager
//             </h1>
//             <p className="text-xl text-gray-800 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
//               The ultimate **AI-powered solution** for seamless document management. Upload, process, and **search documents instantly** with cutting-edge technology.
//             </p>
//           </header>

//           {/* Feature Blocks Section */}
//           <section className="flex flex-col gap-16">
//             {features.map((feature, index) => (
//               <FeatureBlock 
//                 key={index}
//                 title={feature.title}
//                 description={feature.description}
//                 imageSrc={feature.imageSrc}
//                 imageAlt={feature.imageAlt}
//                 alignment={feature.alignment}
//               />
//             ))}
//           </section>

//         </div>
//       </main>
      
//       {/* Footer - Replicating the bottom rounded bar */}
//       <footer className="p-6 bg-white/50 dark:bg-black/50 backdrop-blur-lg mt-auto shadow-inner border-t border-white/40 dark:border-white/10">
//         <div className="max-w-6xl mx-auto text-center">
//           <p className="text-sm text-gray-700 dark:text-gray-400">
//             © {new Date().getFullYear()} **Document Manager** | OCR + Search Automation System.
//           </p>
//           <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
//             Built with ❤️ by **Shivam** using Next.js and Tailwind CSS.
//           </p>
//         </div>
//       </footer>
//     </div>
//   );
// }


"use client";
import Image from "next/image";
import Link from "next/link";

// Define the structure for the feature cards
const features = [
  {
    title: "Instant Upload & Indexing",
    description: "Effortlessly upload documents (PDF, DOCX, images) and have them indexed immediately using AI-powered text extraction.",
    imageSrc: "https://cdn-icons-png.flaticon.com/512/337/337946.png", // Document Icon
    imageAlt: "Document Upload Icon",
  },
  {
    title: "Title Placeholder",
    description: "Replace this with your custom feature description. This card serves as a placeholder for the second column item.",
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
    description: "Access your documents by searching securely. This card is a placeholder for the fourth grid item.",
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
const FeatureCard = ({ title, description, imageSrc, imageAlt }) => {
  return (
    // Card styling to match the image: rounded, semi-transparent, shadow, with a subtle hover effect
    <div 
      className="flex items-start gap-4 p-5 transition-all duration-300 rounded-xl w-full 
                 bg-white/50 dark:bg-black/50 backdrop-blur-md shadow-lg 
                 border border-white/40 dark:border-white/10 
                 hover:scale-[1.03] hover:shadow-2xl"
    >
      {/* Icon/Image Section */}
      <div className="flex-shrink-0 mt-1">
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={45} // Slightly larger icon size
          height={45}
          className="drop-shadow-md"
        />
      </div>

      {/* Text Content Section */}
      <div className="text-left">
        <h3 className="text-lg font-bold text-indigo-800 dark:text-indigo-300 mb-1">
          {title}
        </h3>
        <p className="text-sm text-gray-700 dark:text-gray-300 leading-snug">
          {description}
        </p>
      </div>
    </div>
  );
};

export default function Home() {
  return (
    // Background Gradient: Exact soft sky-indigo-purple gradient
    <div className="min-h-screen w-full bg-gradient-to-br from-sky-500 via-indigo-500 to-purple-600 flex flex-col">

      {/* Main Content Area */}
      <main className="flex-1 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          
          {/* Header/Title Section - Replicating the large, rounded, glassmorphic header box */}
          <header className="text-center mb-16 p-12 bg-white/40 dark:bg-black/40 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/50 dark:border-white/10">
            <h1 className="text-5xl font-extrabold text-indigo-900 dark:text-indigo-200 tracking-tight mb-4">
              ✨ Document Manager
            </h1>
            <p className="text-lg text-gray-800 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              The ultimate **AI-powered solution** for seamless document management. Upload, process, and **search documents instantly** with cutting-edge technology.
            </p>
          </header>

          {/* Feature Cards Grid - Two-column layout as seen in the image */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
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

          {/* Footer Card - Replicating the bottom rounded bar/card */}
          <footer className="p-8 bg-white/40 dark:bg-black/40 backdrop-blur-lg rounded-3xl shadow-xl border border-white/50 dark:border-white/10 text-center">
            <p className="text-sm text-gray-700 dark:text-gray-400">
              © {new Date().getFullYear()} **Document Manager** | OCR + Search Automation System.
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
              Built with ❤️ by **Shivam** using Next.js and Tailwind CSS.
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}