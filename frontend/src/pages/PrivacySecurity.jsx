import React from "react";

export default function PrivacySecurity() {
  return (
    <div className="min-h-screen bg-[#04091A] flex justify-center py-10 px-4 text-white">
      <div className="max-w-3xl w-full bg-[#0A1840]/70 backdrop-blur-md shadow-xl rounded-xl p-8 border border-blue-900/40 shadow-blue-900/40">

        {/* Title */}
        <h1 className="text-3xl font-bold text-blue-200 mb-4 text-center drop-shadow">
          Privacy & Security
        </h1>
        <p className="text-blue-100/80 text-center mb-10">
          Your privacy and security are our top priorities. This page explains how your
          data is handled, stored, and protected.
        </p>

        {/* Privacy Section */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-blue-300 mb-3">
            🔒 Privacy Policy
          </h2>
          <p className="text-blue-100 leading-7 mb-4">
            We collect only the information necessary to provide and improve our
            services. Your personal data is never sold or shared with third-party
            advertisers.
          </p>
          <ul className="list-disc pl-6 text-blue-100 leading-7">
            <li>We store only essential user data (name, email, login records).</li>
            <li>Your resume content and feedback are securely saved in our database.</li>
            <li>You have full control of your data—delete your account anytime.</li>
          </ul>
        </section>

        {/* Security Section */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-blue-300 mb-3">
            🛡️ Security Measures
          </h2>
          <p className="text-blue-100 leading-7 mb-4">
            We use modern security technologies to protect your personal information
            from unauthorized access, modification, or disclosure.
          </p>
          <ul className="list-disc pl-6 text-blue-100 leading-7">
            <li>Encrypted data transmission using HTTPS/SSL.</li>
            <li>Secure backend authentication and password hashing.</li>
            <li>Regular security updates and vulnerability checks.</li>
            <li>Multi-layer access control for sensitive information.</li>
          </ul>
        </section>

        {/* Data Usage Section */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-blue-300 mb-3">
            📘 How We Use Your Data
          </h2>
          <ul className="list-disc pl-6 text-blue-100 leading-7">
            <li>To personalize your experience on the platform.</li>
            <li>To improve resume-generation quality and accuracy.</li>
            <li>To analyze performance and enhance future features.</li>
            <li>To provide a faster and smarter AI experience.</li>
          </ul>
        </section>

        {/* User Rights Section */}
        <section>
          <h2 className="text-2xl font-semibold text-blue-300 mb-3">
            👤 Your Rights
          </h2>
          <ul className="list-disc pl-6 text-blue-100 leading-7">
            <li>You may request access to your stored personal data.</li>
            <li>You can ask for correction or deletion of your information.</li>
            <li>You may opt out of analytics or data collection.</li>
            <li>You have full transparency and control over your information.</li>
          </ul>
        </section>

        {/* Footer */}
        <p className="text-center text-blue-200/70 text-sm mt-10">
          For any concerns, feel free to contact us at:
          <span className="font-semibold text-blue-300"> support@resumate.com</span>
        </p>
      </div>
    </div>
  );
}