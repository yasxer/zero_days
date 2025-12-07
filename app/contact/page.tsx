import { MapPin, Mail, Phone, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-12 text-center text-white">Contact Us</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact Form */}
        <div className="lg:col-span-2 bg-gray-900 p-8 rounded-lg border border-gray-800">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <Send className="mr-3 text-[#F4B000]" /> Send us a message
          </h2>
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Name</label>
              <input 
                type="text" 
                id="name" 
                className="w-full bg-[#111111] border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-[#F4B000] transition-colors"
                placeholder="Your Name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email</label>
              <input 
                type="email" 
                id="email" 
                className="w-full bg-[#111111] border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-[#F4B000] transition-colors"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
              <textarea 
                id="message" 
                rows={5}
                className="w-full bg-[#111111] border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-[#F4B000] transition-colors"
                placeholder="How can we help you?"
              ></textarea>
            </div>
            <button 
              type="submit" 
              className="w-full bg-[#F4B000] text-black font-bold py-3 px-6 rounded hover:bg-[#D72638] hover:text-white transition-colors duration-300 flex items-center justify-center"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              Contact Info
            </h3>
            <div className="space-y-6 text-gray-300">
              <div className="flex items-start">
                <MapPin className="mr-3 text-[#F4B000] mt-1 flex-shrink-0" />
                <div>
                  <strong className="block text-gray-500 text-sm mb-1">Address</strong>
                  123 Cyber Avenue<br />
                  Tech District, NY 10001
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="mr-3 text-[#F4B000] mt-1 flex-shrink-0" />
                <div>
                  <strong className="block text-gray-500 text-sm mb-1">Email</strong>
                  contact@zerodays.example.com
                </div>
              </div>
              <div className="flex items-start">
                <Phone className="mr-3 text-[#F4B000] mt-1 flex-shrink-0" />
                <div>
                  <strong className="block text-gray-500 text-sm mb-1">Phone</strong>
                  +1 (555) 000-ZERO
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <Clock className="mr-3 text-[#F4B000]" /> Office Hours
            </h3>
            <div className="space-y-2 text-gray-300">
              <div className="flex justify-between">
                <span>Mon - Fri</span>
                <span>24 Hours</span>
              </div>
              <div className="flex justify-between">
                <span>Sat - Sun</span>
                <span>24 Hours</span>
              </div>
              <p className="text-sm text-[#F4B000] mt-4 pt-4 border-t border-gray-800">
                * We are always open for emergencies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
