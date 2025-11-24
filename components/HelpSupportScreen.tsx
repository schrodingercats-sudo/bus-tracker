import React, { useState } from 'react';
import { ChevronLeft, Search, ChevronDown, ChevronUp, MessageCircle, Phone, FileText, Mail, ShieldCheck } from './ui/Icons';

interface HelpSupportScreenProps {
  onBack: () => void;
}

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-[#1A1B23] rounded-2xl border border-white/5 overflow-hidden transition-all duration-300">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-5 flex items-center justify-between text-left group"
      >
        <span className="font-semibold text-white group-hover:text-primary transition-colors pr-4">{question}</span>
        <div className={`text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary' : ''}`}>
          <ChevronDown size={20} />
        </div>
      </button>
      <div 
        className={`px-5 text-gray-400 text-sm leading-relaxed transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        {answer}
      </div>
    </div>
  );
};

const HelpSupportScreen: React.FC<HelpSupportScreenProps> = ({ onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const faqs = [
    {
      question: "How do I track my child's bus?",
      answer: "Go to the Dashboard and tap on the 'Track School Bus' card. You can also use the search bar to find a specific bus number."
    },
    {
      question: "Why is the bus location not updating?",
      answer: "This might be due to poor GPS signal in the area. The system will automatically update as soon as the signal is restored."
    },
    {
      question: "How do I change my notifications?",
      answer: "Currently, notifications are managed by the school administrator. Please contact your school admin for specific alert preferences."
    },
    {
      question: "Can I add another guardian?",
      answer: "Yes, you can request to add a secondary guardian by contacting support or visiting the school administration office."
    }
  ];

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background pt-8 pb-24 px-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 max-w-2xl mx-auto">
        <button 
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold text-white">Help & Support</h1>
        <div className="w-10"></div>
      </div>

      <div className="max-w-2xl mx-auto">
        
        {/* Search Bar */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
          <input 
            type="text" 
            placeholder="Search for help..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-12 bg-[#1A1B23] rounded-xl pl-12 pr-4 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 border border-white/5"
          />
        </div>

        {/* Contact Options */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button className="bg-primary rounded-2xl p-4 flex flex-col items-center justify-center gap-2 hover:bg-primary/90 transition-colors shadow-glow">
            <MessageCircle size={24} className="text-white" />
            <span className="text-white font-bold text-sm">Live Chat</span>
          </button>
          <button className="bg-[#1A1B23] rounded-2xl p-4 flex flex-col items-center justify-center gap-2 border border-white/5 hover:bg-white/5 transition-colors">
            <Phone size={24} className="text-white" />
            <span className="text-white font-bold text-sm">Call Us</span>
          </button>
        </div>

        {/* FAQs */}
        <h2 className="text-lg font-bold text-white mb-4">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, idx) => (
              <FAQItem key={idx} question={faq.question} answer={faq.answer} />
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">
              <p>No results found for "{searchQuery}"</p>
            </div>
          )}
        </div>

        {/* Footer Links */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col gap-3">
          <button className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors p-2">
            <FileText size={18} />
            <span className="text-sm font-medium">Terms of Service</span>
          </button>
          <button className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors p-2">
            <ShieldCheck size={18} />
            <span className="text-sm font-medium">Privacy Policy</span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default HelpSupportScreen;