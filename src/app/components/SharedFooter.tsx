import { useState } from 'react';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import logoImage from 'figma:asset/20902eb18834a1497124155021a66f5e9b82db79.png';

export default function SharedFooter() {
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const handleFeedbackSubmit = () => {
    if (feedbackText.trim()) {
      setFeedbackSubmitted(true);
      setTimeout(() => {
        setFeedbackOpen(false);
        setFeedbackSubmitted(false);
        setFeedbackText('');
      }, 2000);
    }
  };

  return (
    <>
      <footer className="bg-[#1A1A1A] text-white">
        <div className="border-b border-[#8B0000]">
          <div className="max-w-[1440px] mx-auto px-[88px] py-16">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
              {/* Museum Logo & Info */}
              <div className="md:col-span-4">
                <div className="flex items-center gap-3 mb-6">
                  <img
                    src={logoImage}
                    alt="UNC Museum"
                    className="w-[40px] h-[40px] object-contain"
                  />
                  <h3 className="font-['Roboto',sans-serif] text-[16px] font-bold text-white">
                    UNC Museum
                  </h3>
                </div>
                <p className="font-['Roboto',sans-serif] text-[14px] text-[#A0A0A0] leading-[22px] mb-6">
                  Preserving and sharing the rich cultural and historical heritage of the Bicol region since 1875.
                </p>
                {/* Social Icons */}
                <div className="flex items-center gap-3">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-[#2A2A2A] flex items-center justify-center text-white hover:bg-[#8B0000] transition-colors duration-200"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-[#2A2A2A] flex items-center justify-center text-white hover:bg-[#8B0000] transition-colors duration-200"
                    aria-label="Twitter"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-[#2A2A2A] flex items-center justify-center text-white hover:bg-[#8B0000] transition-colors duration-200"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div className="md:col-span-2">
                <h4 className="font-['Roboto',sans-serif] text-[14px] font-bold text-white mb-6 uppercase tracking-wider">
                  Quick Links
                </h4>
                <ul className="space-y-3">
                  <li>
                    <a href="/unc-museum" className="font-['Roboto',sans-serif] text-[14px] text-[#A0A0A0] hover:text-[#8B0000] transition-colors duration-200">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="/catalog" className="font-['Roboto',sans-serif] text-[14px] text-[#A0A0A0] hover:text-[#8B0000] transition-colors duration-200">
                      Catalog
                    </a>
                  </li>
                  <li>
                    <a href="/collections" className="font-['Roboto',sans-serif] text-[14px] text-[#A0A0A0] hover:text-[#8B0000] transition-colors duration-200">
                      Collections
                    </a>
                  </li>
                  <li>
                    <a href="/educational" className="font-['Roboto',sans-serif] text-[14px] text-[#A0A0A0] hover:text-[#8B0000] transition-colors duration-200">
                      Educational
                    </a>
                  </li>
                  <li>
                    <a href="/exclusive-collections" className="font-['Roboto',sans-serif] text-[14px] text-[#A0A0A0] hover:text-[#8B0000] transition-colors duration-200">
                      Exclusive
                    </a>
                  </li>
                </ul>
              </div>

              {/* Collections */}
              <div className="md:col-span-3">
                <h4 className="font-['Roboto',sans-serif] text-[14px] font-bold text-white mb-6 uppercase tracking-wider">
                  Collections
                </h4>
                <ul className="space-y-3">
                  <li>
                    <a href="#" className="font-['Roboto',sans-serif] text-[14px] text-[#A0A0A0] hover:text-[#8B0000] transition-colors duration-200">
                      Religious Artifacts
                    </a>
                  </li>
                  <li>
                    <a href="#" className="font-['Roboto',sans-serif] text-[14px] text-[#A0A0A0] hover:text-[#8B0000] transition-colors duration-200">
                      Archaeological
                    </a>
                  </li>
                  <li>
                    <a href="#" className="font-['Roboto',sans-serif] text-[14px] text-[#A0A0A0] hover:text-[#8B0000] transition-colors duration-200">
                      Academic Heritage
                    </a>
                  </li>
                  <li>
                    <a href="#" className="font-['Roboto',sans-serif] text-[14px] text-[#A0A0A0] hover:text-[#8B0000] transition-colors duration-200">
                      Historical Documents
                    </a>
                  </li>
                </ul>
              </div>

              {/* Contact */}
              <div className="md:col-span-3">
                <h4 className="font-['Roboto',sans-serif] text-[14px] font-bold text-white mb-6 uppercase tracking-wider">
                  Contact
                </h4>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#8B0000] flex-shrink-0 mt-0.5" />
                    <span className="font-['Roboto',sans-serif] text-[14px] text-[#A0A0A0] leading-[22px]">
                      J. Hernandez Avenue<br />
                      Naga City, Bicol 4400
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#8B0000] flex-shrink-0 mt-0.5" />
                    <a href="mailto:museum@unc.edu.ph" className="font-['Roboto',sans-serif] text-[14px] text-[#A0A0A0] hover:text-[#8B0000] transition-colors duration-200">
                      museum@unc.edu.ph
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#8B0000] flex-shrink-0 mt-0.5" />
                    <span className="font-['Roboto',sans-serif] text-[14px] text-[#A0A0A0]">
                      +63 (054) 473-3546
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="bg-[#141414]">
          <div className="max-w-[1440px] mx-auto px-[88px] py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="font-['Roboto',sans-serif] text-[13px] text-[#707070]">
                © 2025 University of Nueva Caceres Museum. All Rights Reserved.
              </p>
              <div className="flex items-center gap-6">
                <a href="#" className="font-['Roboto',sans-serif] text-[13px] text-[#707070] hover:text-[#8B0000] transition-colors duration-200">
                  Privacy Policy
                </a>
                <a href="#" className="font-['Roboto',sans-serif] text-[13px] text-[#707070] hover:text-[#8B0000] transition-colors duration-200">
                  Terms of Service
                </a>
                <a href="#" className="font-['Roboto',sans-serif] text-[13px] text-[#707070] hover:text-[#8B0000] transition-colors duration-200">
                  Accessibility
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Feedback Button */}
      {!feedbackOpen && (
        <button
          onClick={() => setFeedbackOpen(true)}
          className="fixed bottom-8 right-8 bg-[#8B0000] text-white px-6 py-3 rounded-full shadow-lg hover:bg-[#6D0000] transition-all flex items-center gap-2 z-50"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
          </svg>
          <span className="font-['Roboto',sans-serif] font-medium text-[14px]">Feedback</span>
        </button>
      )}

      {/* Feedback Modal */}
      {feedbackOpen && (
        <div className="fixed bottom-8 right-8 bg-white rounded-[12px] shadow-2xl p-6 w-[380px] z-50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-['Roboto',sans-serif] text-[18px] font-bold text-[#0a0a0a]">
              Share Your Feedback
            </h3>
            <button
              onClick={() => setFeedbackOpen(false)}
              className="w-8 h-8 flex items-center justify-center hover:bg-[#F7F7F7] rounded-full transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {!feedbackSubmitted ? (
            <>
              <textarea
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="Tell us what you think about the museum experience..."
                className="w-full h-[120px] p-3 border border-[#EBEBEB] rounded-[8px] font-['Roboto',sans-serif] text-[14px] resize-none focus:outline-none focus:ring-2 focus:ring-[#8B0000]"
              />
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => setFeedbackOpen(false)}
                  className="flex-1 h-[40px] border border-[#EBEBEB] rounded-[8px] font-['Roboto',sans-serif] font-medium text-[14px] hover:bg-[#F7F7F7] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleFeedbackSubmit}
                  className="flex-1 h-[40px] bg-[#8B0000] text-white rounded-[8px] font-['Roboto',sans-serif] font-medium text-[14px] hover:bg-[#6D0000] transition-colors"
                >
                  Submit
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="font-['Roboto',sans-serif] text-[14px] text-[#0a0a0a]">
                Thank you for your feedback!
              </p>
            </div>
          )}
        </div>
      )}
    </>
  );
}
