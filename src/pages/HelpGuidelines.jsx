// pages/HelpGuidelines.jsx
import { ClipboardList, Truck, Clock, AlertTriangle, Phone } from 'lucide-react';

export default function HelpGuidelines() {
  const faqs = [
    {
      question: "How do I update the delivery status?",
      answer: "You can update the delivery status directly from the order details page. Select the appropriate status from the dropdown menu and it will be updated automatically."
    },
    {
      question: "What should I do if the customer is not available?",
      answer: "First, try calling the customer using the provided contact number. If they don't respond, wait for 5 minutes and then mark the order as 'Delivery Attempted'. You can try again later or the next day."
    },
    {
      question: "How are my earnings calculated?",
      answer: "Your earnings are based on the number of successful deliveries you complete. Each delivery has a fixed rate, and bonuses may apply for on-time deliveries during peak hours."
    },
    {
      question: "What if the package is damaged?",
      answer: "Do not deliver damaged packages. Take photos of the damage, contact support immediately, and return the package to the warehouse."
    },
    {
      question: "How can I view my performance metrics?",
      answer: "You can view your delivery statistics, on-time percentage, and customer ratings in the 'Performance' section of your dashboard."
    }
  ];

  const guidelines = [
    {
      title: "Delivery Protocol",
      icon: <Truck className="h-5 w-5 text-blue-500" />,
      items: [
        "Always verify the customer's identity before handing over the package",
        "Handle all packages with care to avoid damage",
        "Wear your delivery partner ID at all times",
        "Maintain a professional demeanor with customers"
      ]
    },
    {
      title: "Time Management",
      icon: <Clock className="h-5 w-5 text-purple-500" />,
      items: [
        "Plan your route efficiently to maximize deliveries",
        "Prioritize time-sensitive deliveries",
        "Update your status regularly for accurate tracking",
        "Report delays immediately"
      ]
    },
    {
      title: "Emergency Procedures",
      icon: <AlertTriangle className="h-5 w-5 text-red-500" />,
      items: [
        "In case of accident or injury, call emergency services first",
        "For non-urgent vehicle issues, contact the support hotline",
        "Report suspicious packages immediately",
        "Follow all local traffic laws and regulations"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-gray-900">Help & Guidelines</h1>
      </div>
      
      <main className="max-w-7xl mx-auto px-4 pb-8 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-gray-200 pb-4 last:border-0 last:pb-0">
                  <h3 className="text-lg font-medium text-gray-900">{faq.question}</h3>
                  <p className="mt-1 text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {guidelines.map((section, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  {section.icon}
                  <h3 className="ml-2 text-lg font-bold text-gray-800">{section.title}</h3>
                </div>
                <ul className="space-y-2">
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start">
                      <span className="flex-shrink-0 h-5 w-5 text-green-500">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </span>
                      <span className="ml-2 text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Contact Support</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2 flex items-center">
                  <Phone className="h-5 w-5 text-blue-500 mr-2" />
                  Immediate Assistance
                </h3>
                <p className="text-gray-600 mb-2">For urgent issues during deliveries:</p>
                <a href="tel:+18005551234" className="text-blue-600 font-medium hover:text-blue-800">
                  +1 (800) 555-1234
                </a>
                <p className="text-sm text-gray-500 mt-1">Available 24/7</p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2 flex items-center">
                  <ClipboardList className="h-5 w-5 text-purple-500 mr-2" />
                  Non-Urgent Inquiries
                </h3>
                <p className="text-gray-600 mb-2">For general questions and feedback:</p>
                <a href="mailto:support@clothstore.com" className="text-blue-600 font-medium hover:text-blue-800">
                  support@clothstore.com
                </a>
                <p className="text-sm text-gray-500 mt-1">Response within 24 hours</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
