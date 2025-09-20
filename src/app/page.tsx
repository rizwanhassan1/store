"use client";

import React from "react";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-green-700 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">Rizwan Medical Store</h1>
          <p className="text-lg mb-6">
            Trusted Healthcare Partner – Medicines, Wellness & Personal Care.
          </p>
          <a
            href="/contact"
            className="bg-white text-green-700 px-6 py-3 rounded-lg shadow hover:bg-gray-100 transition"
          >
            Contact Us
          </a>
        </div>
      </section>

      {/* Image Section */}
      <section className="flex justify-center mt-10">
        <img
          src="/2.jpg"
          alt="Medical Store"
          className="w-40 max-w-4xl rounded-xl shadow-lg w-30"
        />
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-green-700 text-center mb-10">
            Our Services
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-green-700 mb-3">
                Medicines
              </h3>
              <p className="text-gray-700">
                Wide range of branded & generic medicines available at affordable prices.
              </p>
            </div>
            <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-green-700 mb-3">
                Health Products
              </h3>
              <p className="text-gray-700">
                Vitamins, supplements, and wellness products for your better health.
              </p>
            </div>
            <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-green-700 mb-3">
                Free Consultation
              </h3>
              <p className="text-gray-700">
                Get advice from our professional pharmacists about your medicines.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
