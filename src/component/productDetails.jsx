import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";

const productData = {
  1: {
    title: "Dental Crown Kit",
    desc: "High-quality zirconia crowns for lasting smiles.",
    details:
      "Our Dental Crown Kit offers premium materials, ensuring strength, durability, and aesthetics. Perfect for restorative dental procedures.",
    banner: "https://source.unsplash.com/1200x400/?dental,crown",
  },
  2: {
    title: "Ortho Braces Set",
    desc: "Modern and aesthetic orthodontic solutions.",
    details:
      "Advanced orthodontic braces designed for comfort and efficiency. Includes self-ligating systems and invisible aligner options.",
    banner: "https://source.unsplash.com/1200x400/?orthodontic,braces",
  },
  3: {
    title: "Whitening Gel",
    desc: "Professional-grade whitening for brighter teeth.",
    details:
      "Achieve a dazzling smile with our professional-grade whitening gels, safe and effective for long-term brightness.",
    banner: "https://source.unsplash.com/1200x400/?teeth,whitening",
  },
  4: {
    title: "Implant Tools",
    desc: "Precision instruments for dental implant surgery.",
    details:
      "High-precision implant tools designed for safety and efficiency during complex dental implant procedures.",
    banner: "https://source.unsplash.com/1200x400/?dental,implant",
  },
  5: {
    title: "Digital Scanner",
    desc: "Accurate 3D scanning for dental impressions.",
    details:
      "Capture precise 3D impressions with our advanced digital scanner, enhancing workflow and accuracy.",
    banner: "https://source.unsplash.com/1200x400/?dental,scanner",
  },
  6: {
    title: "Dental Chair",
    desc: "Ergonomic and high-tech dental chair systems.",
    details:
      "Experience superior comfort and advanced control features with our ergonomic dental chairs.",
    banner: "https://source.unsplash.com/1200x400/?dental,chair",
  },
};

const ProductDetails = () => {
  const { id } = useParams();
  const product = productData[id];

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold text-gray-700">Product Not Found</h2>
        <Link to="/" className="text-blue-600 underline mt-4 block">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner */}
      <div
        className="w-full h-72 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${product.banner})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <h1 className="text-4xl font-bold text-white">{product.title}</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-semibold text-blue-600 mb-4">Overview</h2>
          <p className="text-gray-700 mb-8 leading-relaxed">{product.details}</p>
        </motion.div>

        {/* Mini Cards Section */}
        <div className="grid md:grid-cols-3 gap-8">
          {["Durability", "Comfort", "Innovation"].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition-all"
            >
              <h4 className="text-xl font-semibold text-blue-500 mb-2">{feature}</h4>
              <p className="text-gray-600">
                Our {product.title} emphasizes {feature.toLowerCase()} for better dental results and patient satisfaction.
              </p>
            </motion.div>
          ))}
        </div>

        <Link
          to="/"
          className="inline-block mt-10 bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700 transition-all"
        >
          Back to Products
        </Link>
      </div>
    </div>
  );
};

export default ProductDetails;
