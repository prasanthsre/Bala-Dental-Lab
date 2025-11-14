import React from "react";
import { useParams, Link } from "react-router-dom";
import { useTheme } from "..//Contexts/ThemeContext.jsx";


// ------------------------------
// 🧩 Product Details Database
// ------------------------------
const productDetails = {
  1: {
    title: "Metal Ceramics DMLS",
    items: [
      {
        name: "Anatomy Metal Ceramic",
        image: "https://dentcareproducts.com/images/metal-ceramic-anatomy.jpg",
        description:
          "Anatomically designed metal-ceramic restoration using DMLS technology for precision fit, strength, and natural esthetics.",
      },
      {
        name: "Premium Metal Ceramic",
        image: "https://dentcareproducts.com/images/metal-ceramic-premium.jpg",
        description:
          "High-quality metal-ceramic restoration with excellent durability and esthetics, ideal for bridges and crowns.",
      },
      {
        name: "Classic Metal Ceramic",
        image: "https://dentcareproducts.com/images/classic-metal-ceramic.jpg",
        description:
          "Conventional PFM restoration providing long-term reliability and a natural tooth-like appearance.",
      },
    ],
  },

  2: {
    title: "Zirconia",
    items: [
      {
        name: "Anatomy Zirconia",
        image: "https://dentcareproducts.com/images/zirconia1.jpg",
        description:
          "Anatomically layered zirconia that replicates tooth morphology with superior strength and translucency.",
      },
      {
        name: "Premium Zirconia",
        image: "https://dentcareproducts.com/images/zirconia2.jpg",
        description:
          "Multilayer zirconia restoration offering natural shade gradation and exceptional mechanical properties.",
      },
      {
        name: "Classic Zirconia",
        image: "https://dentcareproducts.com/images/zirconia3.jpg",
        description:
          "Durable monolithic zirconia known for its high strength and balanced translucency for posterior crowns.",
      },
    ],
  },

  3: {
    title: "E-Max",
    items: [
      {
        name: "Lithium Disilicate",
        image: "https://dentcareproducts.com/images/emax1.jpg",
        description:
          "High-strength lithium disilicate glass-ceramic for natural translucency and durability in esthetic zones.",
      },
      {
        name: "E-Max Veneers",
        image: "https://dentcareproducts.com/images/emax2.jpg",
        description:
          "Ultra-thin E-max veneers providing lifelike beauty and strength for anterior restorations.",
      },
      {
        name: "916 Gold Teeth",
        image: "https://dentcareproducts.com/images/gold-tooth.jpg",
        description:
          "Custom-crafted 22K (916) gold crowns designed for luxury and long-lasting performance.",
      },
    ],
  },

  4: {
    title: "Titanium Metal Ceramic",
    items: [
      {
        name: "Premium Crown & Bridge",
        image: "https://dentcareproducts.com/images/titanium-ceramic.jpg",
        description:
          "Titanium-based metal-ceramic crowns and bridges offering biocompatibility and precision.",
      },
    ],
  },

  5: {
    title: "Implant Prosthesis",
    items: [
      {
        name: "Screw Retained Crown (Co-Cr)",
        image: "https://dentcareproducts.com/images/implant1.jpg",
        description:
          "Strong and precise Co-Cr screw-retained crown for long-lasting implant restorations.",
      },
      {
        name: "Cement Retained Crowns",
        image: "https://dentcareproducts.com/images/implant2.jpg",
        description:
          "Aesthetic and stable cement-retained crowns ensuring excellent marginal fit.",
      },
      {
        name: "Screw Retained Titanium Crowns",
        image: "https://dentcareproducts.com/images/implant3.jpg",
        description:
          "High-precision titanium crowns ensuring strength and tissue-friendly integration.",
      },
      {
        name: "Screw Retained Full Arch Bridge",
        image: "https://dentcareproducts.com/images/implant4.jpg",
        description:
          "Full arch implant-supported bridge providing exceptional functionality and esthetics.",
      },
    ],
  },

  6: {
    title: "Implant Prosthesis Zirconia",
    items: [
      {
        name: "Screw Retained Premium Zirconia",
        image: "https://dentcareproducts.com/images/zirconia-premium.jpg",
        description:
          "Premium screw-retained zirconia restoration offering superior esthetics and durability.",
      },
      {
        name: "Screw Retained Classic Zirconia",
        image: "https://dentcareproducts.com/images/zirconia-classic.jpg",
        description:
          "Classic zirconia screw-retained crown combining strength and translucency.",
      },
      {
        name: "Screw Retained Basal Zirconia",
        image: "https://dentcareproducts.com/images/zirconia-basal.jpg",
        description:
          "Basal zirconia crown for strong and stable implant-supported restorations.",
      },
    ],
  },

  7: {
    title: "Implant Hybrid Denture",
    items: [
      {
        name: "Hybrid Denture with Co-Cr Bar",
        image: "https://dentcareproducts.com/images/hybrid1.jpg",
        description:
          "Hybrid denture supported by Co-Cr bar ensuring strength and comfort.",
      },
      {
        name: "Hybrid Denture with Titanium Bar",
        image: "https://dentcareproducts.com/images/hybrid2.jpg",
        description:
          "Titanium-bar hybrid denture designed for lightweight durability and excellent retention.",
      },
      {
        name: "Hybrid Denture Ball Attachment",
        image: "https://dentcareproducts.com/images/hybrid3.jpg",
        description:
          "Hybrid denture with ball attachment system for improved stability and easy removal.",
      },
    ],
  },

  8: {
    title: "Implant Malo Bridge",
    items: [
      {
        name: "Co-Cr Malo Bridge with Zirconia",
        image: "https://dentcareproducts.com/images/malo1.jpg",
        description:
          "Co-Cr Malo bridge combined with zirconia for strength and esthetic perfection.",
      },
      {
        name: "Titanium Malo Bridge with Zirconia",
        image: "https://dentcareproducts.com/images/malo2.jpg",
        description:
          "Titanium Malo bridge with zirconia layering providing lightness and superior esthetics.",
      },
    ],
  },

  9: {
    title: "Implant I-BAR Concept",
    items: [
      {
        name: "Titanium I-BAR with Zirconia",
        image: "https://dentcareproducts.com/images/ibar1.jpg",
        description:
          "Titanium I-BAR design offering stability and zirconia esthetics for implant bridges.",
      },
      {
        name: "Co-Cr I-BAR with Zirconia",
        image: "https://dentcareproducts.com/images/ibar2.jpg",
        description:
          "Durable Co-Cr I-BAR structure combined with zirconia crowns for long-term use.",
      },
    ],
  },

  10: {
    title: "I-BAR Concept Bridge (Zirconia with Metal)",
    items: [
      {
        name: "Co-Cr I-BAR with Zirconia Crown & Bridge",
        image: "https://dentcareproducts.com/images/ibar3.jpg",
        description:
          "Aesthetic zirconia crowns supported by a Co-Cr I-BAR framework for strength and precision.",
      },
    ],
  },

  11: {
    title: "Aligners",
    items: [
      {
        name: "Custom Clear Aligners",
        image: "https://dentcareproducts.com/images/aligner.jpg",
        description:
          "Transparent orthodontic aligners offering comfort and predictable tooth movement.",
      },
    ],
  },

  12: {
    title: "Flexible Dentures",
    items: [
      {
        name: "Flexible ROD",
        image: "https://dentcareproducts.com/images/flexible.jpg",
        description:
          "Lightweight and comfortable flexible denture providing natural appearance and durability.",
      },
    ],
  },

  13: {
    title: "Cast Partial Denture",
    items: [
      {
        name: "Per Jaw & Units",
        image: "https://dentcareproducts.com/images/cast-partial.jpg",
        description:
          "Durable cast partial denture offering superior fit and strength for partial edentulism.",
      },
    ],
  },

  14: {
    title: "Maryland Bridge",
    items: [
      {
        name: "Metal with Acrylic",
        image: "https://dentcareproducts.com/images/maryland1.jpg",
        description:
          "Conservative bridge using metal framework with acrylic facing for cost-effective esthetics.",
      },
      {
        name: "Metal with Ceramic",
        image: "https://dentcareproducts.com/images/maryland2.jpg",
        description:
          "Aesthetic Maryland bridge combining metal support and ceramic veneer for superior appearance.",
      },
    ],
  },

  15: {
    title: "BPS Denture",
    items: [
      {
        name: "Upper & Lower (Ivoclar Teeth with Logo)",
        image: "https://dentcareproducts.com/images/bps1.jpg",
        description:
          "High-quality BPS denture with original Ivoclar teeth ensuring premium comfort and function.",
      },
      {
        name: "Upper & Lower (Acry Rock Teeth without Logo)",
        image: "https://dentcareproducts.com/images/bps2.jpg",
        description:
          "Durable and economical BPS denture using Acry Rock teeth for reliable performance.",
      },
      {
        name: "Upper & Lower (With Logo)",
        image: "https://dentcareproducts.com/images/bps3.jpg",
        description:
          "Certified BPS denture system ensuring optimal esthetics and long-term wear comfort.",
      },
    ],
  },

  16: {
    title: "Acrylic Denture",
    items: [
      {
        name: "Regular Complete Denture",
        image: "https://dentcareproducts.com/images/acrylic1.jpg",
        description:
          "Traditional acrylic denture offering affordability and functional replacement for missing teeth.",
      },
      {
        name: "Ivoclar Complete Denture",
        image: "https://dentcareproducts.com/images/acrylic2.jpg",
        description:
          "High-quality acrylic denture using Ivoclar material for improved esthetics and durability.",
      },
      {
        name: "Relining",
        image: "https://dentcareproducts.com/images/acrylic3.jpg",
        description:
          "Denture relining service restoring fit and comfort for existing prostheses.",
      },
    ],
  },

  17: {
    title: "Acrylic Appliance",
    items: [
      {
        name: "Hawley’s Appliance",
        image: "https://dentcareproducts.com/images/hawley1.jpg",
        description:
          "Removable orthodontic appliance used for minor tooth movements and retention.",
      },
      {
        name: "Hawley’s Appliance with Expansion Screw",
        image: "https://dentcareproducts.com/images/hawley2.jpg",
        description:
          "Modified Hawley’s appliance featuring an expansion screw for arch widening.",
      },
      {
        name: "Beggs Retainer",
        image: "https://dentcareproducts.com/images/beggs.jpg",
        description:
          "Orthodontic retainer designed to maintain alignment after active treatment.",
      },
    ],
  },

  18: {
    title: "Surgical Guide",
    items: [
      {
        name: "Full Model",
        image: "https://dentcareproducts.com/images/surgical1.jpg",
        description:
          "Full-arch surgical guide ensuring precise implant placement and alignment.",
      },
      {
        name: "Half Model",
        image: "https://dentcareproducts.com/images/surgical2.jpg",
        description:
          "Half-arch surgical guide providing accurate guidance for limited implant sites.",
      },
    ],
  },

  19: {
    title: "Molar Band Appliance",
    items: [
      {
        name: "Tongue Crib",
        image: "https://dentcareproducts.com/images/crib.jpg",
        description:
          "Orthodontic appliance preventing tongue thrusting and aiding habit correction.",
      },
      {
        name: "Space Maintainer",
        image: "https://dentcareproducts.com/images/space.jpg",
        description:
          "Maintains proper spacing after premature tooth loss to guide eruption.",
      },
      {
        name: "Expansion Appliance",
        image: "https://dentcareproducts.com/images/expansion.jpg",
        description:
          "Used to widen dental arches and correct crossbites efficiently.",
      },
      {
        name: "Lingual Arch",
        image: "https://dentcareproducts.com/images/lingual.jpg",
        description:
          "Maintains arch length and prevents tooth drifting in developing dentitions.",
      },
      {
        name: "TPA (Transpalatal Arch)",
        image: "https://dentcareproducts.com/images/tpa.jpg",
        description:
          "Fixed orthodontic device maintaining upper molar positions and stabilizing arch width.",
      },
    ],
  },
};

// ------------------------------
// 🧠 Component
// ------------------------------
const ProductExplain = () => {
  const { id } = useParams();
  const productCategory = productDetails[id];
    const { theme } = useTheme(); // ✅ you forgot to destructure theme


const themeStyles = {
    section: theme === "dark" ? "bg-gray-900" : "bg-gray-50",
    title: theme === "dark" ? "text-white" : "text-gray-900",
    subtitle: theme === "dark" ? "text-gray-400" : "text-gray-700",
    card: theme === "dark" ? "bg-gray-800" : "bg-white",
    text: theme === "dark" ? "text-gray-300" : "text-gray-600",
  };


  if (!productCategory) {
   return (
      <div
        className={`min-h-screen flex flex-col justify-center items-center ${themeStyles.section} ${themeStyles.text}`}
      >
        <p className="text-lg mb-4">Product not found.</p>
   <Link
  to="/productPortfolio"
  className={`font-semibold text-sm transition-all duration-300 
    ${
      theme === "dark"
        ? "text-amber-400 hover:text-amber-300 hover:underline"
        : "text-blue-700 hover:text-blue-900 hover:underline"
    }`}
>
      ← Back to Products
</Link>

      </div>
    );
  }

  // ------------------------------
  // 🎨 Product Page Layout (Cards)
  // ------------------------------
  return (
    <div className={`min-h-screen ${themeStyles.section} p-25 sm:p-25`}>
      <div
        className={`${themeStyles.card} max-w-7xl mx-auto rounded-2xl shadow-md p-8 transition`}
      >
      <Link
        to="/productPortfolio"
        className={`inline-block px-4 py-2 rounded-lg text-sm font-semibold shadow transition ${
          theme === "dark"
            ? "bg-amber-500 text-black hover:bg-amber-400"
            : "bg-blue-600 text-white hover:bg-blue-700"
        }`}
      >
        ← Back to Products
      </Link>



        <h1
          className={`text-3xl font-bold ${themeStyles.title} mt-6 mb-10 text-center`}
        >
          {productCategory.title}
        </h1>

        {/* 🧩 Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 mt-5 md:mt-0">
          {productCategory.items.map((item, index) => (
            <div
              key={index}
              className={`${themeStyles.card} rounded-2xl overflow-hidden shadow hover:shadow-lg transition transform hover:-translate-y-1`}
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-5">
                <h2
                  className={`text-xl font-semibold ${
                    theme === "dark" ? "text-gray-100" : "text-gray-800"
                  } mb-3`}
                >
                  {item.name}
                </h2>
                <p className={`text-sm leading-relaxed ${themeStyles.text}`}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductExplain;
