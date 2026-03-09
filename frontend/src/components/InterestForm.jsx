import { useState } from 'react';
import axios from 'axios';
import { stepsData } from '../data/strategySteps';

const InterestForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', selectedStep: '' });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const response = await axios.post('https://sniperthink-assignment-7ylw.onrender.com/api/interest', formData);
      setStatus('success');
      setMessage(response.data.message);
      setFormData({ name: '', email: '', selectedStep: '' }); // reset form
    } catch (err) {
      setStatus('error');
      setMessage(err.response?.data?.error || 'Something went wrong.');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-slate-800 p-8 rounded-2xl shadow-xl mt-20 mb-32 border border-slate-700">
      <h2 className="text-2xl font-bold text-center mb-6">Take the Next Step</h2>
      
      {status === 'success' ? (
        <div className="bg-green-500/20 border border-green-500 text-green-400 p-4 rounded-lg text-center">
          {message}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className="p-3 bg-slate-900 text-white rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
            className="p-3 bg-slate-900 text-white rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <select
            name="selectedStep"
            value={formData.selectedStep}
            onChange={handleChange}
            required
            className="p-3 bg-slate-900 text-white rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="" disabled>Select an area of interest...</option>
            {stepsData.map((step) => (
              <option key={step.id} value={step.title}>{step.title}</option>
            ))}
          </select>
          
          {status === 'error' && (
            <p className="text-red-400 text-sm">{message}</p>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
          >
            {status === 'loading' ? (
              <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : "I'm Interested"}
          </button>
        </form>
      )}
    </div>
  );
};

export default InterestForm;