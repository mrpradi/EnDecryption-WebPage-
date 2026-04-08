import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Search, HelpCircle, ChevronDown, ChevronUp, Shield } from 'lucide-react';

export function HelpFAQScreen() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedItems, setExpandedItems] = useState<number[]>([]);

  const faqData = [
    {
      category: 'About the App',
      items: [
        {
          question: 'What is Secure File Encryption System?',
          answer: 'This app encrypts and decrypts files using AES-256-GCM encryption, RSA-4096 key protection, and SHA-3 integrity verification to ensure confidentiality and tamper detection.'
        },
        {
          question: 'Who is this app for?',
          answer: 'The app is designed for individuals, professionals, and organizations who want secure file protection with advanced cryptographic standards.'
        }
      ]
    },
    {
      category: 'Using the App',
      items: [
        {
          question: 'How does file encryption work?',
          answer: 'The app encrypts your file using AES-256-GCM, protects the encryption key using RSA-4096, and generates a SHA-3 integrity hash to detect tampering.'
        },
        {
          question: 'Why does decryption fail sometimes?',
          answer: 'Decryption may fail if the file was modified after encryption or if an incorrect decryption key was entered. Even a 1-bit change will trigger tamper detection.'
        },
        {
          question: 'Where are my encrypted files stored?',
          answer: 'Encrypted files are securely stored within the app\'s protected storage or the location selected by the user.'
        }
      ]
    },
    {
      category: 'Security & Keys',
      items: [
        {
          question: 'What happens if I lose my decryption key?',
          answer: 'If the decryption key is lost, the file cannot be recovered. Always store your key securely.'
        },
        {
          question: 'How does tamper detection work?',
          answer: 'The system compares the stored SHA-3 hash with a newly generated hash during decryption. If they do not match, the file is flagged as tampered.'
        }
      ]
    },
    {
      category: 'Privacy & Data',
      items: [
        {
          question: 'Is my data shared?',
          answer: 'No. Files are encrypted locally and are not shared externally. The app does not transmit encrypted file contents.'
        },
        {
          question: 'Can I delete all my data?',
          answer: 'Yes. You can remove all encrypted files and metadata from the Privacy Settings section.'
        }
      ]
    }
  ];

  const toggleItem = (index: number) => {
    setExpandedItems(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  let itemIndex = 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] pb-8">
      {/* Header */}
      <div className="bg-white/5 backdrop-blur-sm border-b border-white/10 px-6 py-6">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate('/settings')}
            className="text-teal-400 hover:text-teal-300 mb-4 flex items-center"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>
          <h1 className="text-white text-2xl font-bold">Help & FAQ</h1>
          <p className="text-teal-300 text-sm">Find answers to common questions</p>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="max-w-md mx-auto space-y-4">
          {/* FAQ Sections */}
          {faqData.map((section, sectionIdx) => (
            <div key={sectionIdx}>
              <h3 className="text-white/60 text-xs font-semibold mb-3 px-2 uppercase tracking-wider">
                {section.category}
              </h3>
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg overflow-hidden mb-4">
                {section.items.map((item, idx) => {
                  const currentIndex = itemIndex++;
                  const isExpanded = expandedItems.includes(currentIndex);
                  
                  return (
                    <div key={idx}>
                      <button
                        onClick={() => toggleItem(currentIndex)}
                        className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-all text-left"
                      >
                        <div className="flex items-center flex-1">
                          <div className="bg-blue-500/30 p-2 rounded-lg mr-3">
                            <HelpCircle className="w-4 h-4 text-blue-300" />
                          </div>
                          <p className="text-white font-medium text-sm">{item.question}</p>
                        </div>
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 text-teal-400 ml-2" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-white/50 ml-2" />
                        )}
                      </button>
                      {isExpanded && (
                        <div className="px-4 pb-4 border-t border-white/10 pt-3">
                          <p className="text-white/80 text-sm leading-relaxed pl-11">
                            {item.answer}
                          </p>
                        </div>
                      )}
                      {idx < section.items.length - 1 && <div className="border-b border-white/10" />}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Information Card */}
          <div className="bg-gradient-to-r from-blue-500 to-teal-500 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center mb-4">
              <Shield className="w-8 h-8 text-white mr-3" />
              <div>
                <h4 className="text-white font-semibold">Need Quick Assistance?</h4>
                <p className="text-white/80 text-sm">
                  Browse the FAQs above to quickly resolve common encryption, decryption, and security questions.
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate('/security-guide')}
              className="w-full bg-white/20 hover:bg-white/30 text-white py-3 rounded-full font-semibold transition-all duration-300"
            >
              Open Security Guide
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
