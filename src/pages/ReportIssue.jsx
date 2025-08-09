// pages/ReportIssue.jsx
import { useState } from 'react';
import { AlertCircle, CheckCircle, XCircle } from 'lucide-react';

export default function ReportIssue() {
  const [formData, setFormData] = useState({
    issueType: '',
    orderId: '',
    description: '',
    contactBack: false
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In a real app, you would call your backend API here
      // const response = await axios.post('/api/v1/delivery/report-issue', formData);
      
      setSubmitStatus('success');
      setFormData({
        issueType: '',
        orderId: '',
        description: '',
        contactBack: false
      });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit report');
      setSubmitStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-gray-900">Report an Issue</h1>
      </div>
      
      <main className="max-w-7xl mx-auto px-4 pb-8 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden p-6">
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
              {submitStatus === 'success' && (
                <div className="rounded-md bg-green-50 p-4 mb-6">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-green-800">
                        Your issue has been reported successfully. Our support team will review it shortly.
                      </p>
                    </div>
                  </div>
                </div>
              )}
              
              {error && (
                <div className="rounded-md bg-red-50 p-4 mb-6">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <XCircle className="h-5 w-5 text-red-400" />
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-red-800">
                        {error}
                      </p>
                    </div>
                  </div>
                </div>
              )}
              
              <div>
                <label htmlFor="issueType" className="block text-sm font-medium text-gray-700">
                  Issue Type <span className="text-red-500">*</span>
                </label>
                <select
                  id="issueType"
                  name="issueType"
                  value={formData.issueType}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm rounded-md"
                >
                  <option value="">Select an issue type</option>
                  <option value="delayed">Delivery Delayed</option>
                  <option value="address">Wrong Address</option>
                  <option value="damaged">Package Damaged</option>
                  <option value="missing">Missing Items</option>
                  <option value="customer">Customer Not Available</option>
                  <option value="other">Other Issue</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="orderId" className="block text-sm font-medium text-gray-700">
                  Order ID (if applicable)
                </label>
                <input
                  type="text"
                  id="orderId"
                  name="orderId"
                  value={formData.orderId}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
                />
              </div>
              
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  value={formData.description}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
                  placeholder="Please describe the issue in detail..."
                />
              </div>
              
              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="contactBack"
                    name="contactBack"
                    type="checkbox"
                    checked={formData.contactBack}
                    onChange={handleChange}
                    className="focus:ring-pink-500 h-4 w-4 text-pink-600 border-gray-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="contactBack" className="font-medium text-gray-700">
                    Request a call back from support
                  </label>
                  <p className="text-gray-500">Our team will contact you within 24 hours</p>
                </div>
              </div>
              
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    'Submit Report'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mt-8">
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Common Issues & Solutions</h2>
            <div className="space-y-4">
              <div className="border-l-4 border-yellow-400 bg-yellow-50 p-4 rounded-md">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <AlertCircle className="h-5 w-5 text-yellow-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-yellow-800">Customer Not Available</h3>
                    <div className="mt-2 text-sm text-yellow-700">
                      <p>If the customer is not available at the delivery address:</p>
                      <ul className="list-disc pl-5 mt-1 space-y-1">
                        <li>Call the customer using the contact number provided</li>
                        <li>Wait for 5 minutes after calling</li>
                        <li>If still unavailable, mark the order as 'Delivery Attempted'</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="border-l-4 border-red-400 bg-red-50 p-4 rounded-md">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <AlertCircle className="h-5 w-5 text-red-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">Package Damage</h3>
                    <div className="mt-2 text-sm text-red-700">
                      <p>If you notice the package is damaged:</p>
                      <ul className="list-disc pl-5 mt-1 space-y-1">
                        <li>Do not deliver the package</li>
                        <li>Take photos of the damage</li>
                        <li>Contact support immediately</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}