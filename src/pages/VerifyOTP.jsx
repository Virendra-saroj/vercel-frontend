import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';

const VerifyOTP = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state || {}; // { userId, email, otp }
  
  const [otp, setOtp] = useState(state.otp || '');
  const [error, setError] = useState('');

  const handleVerify = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/verify-otp`, { userId: state.userId, otp });
      navigate('/login', { state: { message: 'Verification successful! Please log in.' } });
    } catch (err) {
      setError(err.response?.data?.message || 'Verification failed');
    }
  };

  const handleResend = async () => {
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/resend-otp`, { userId: state.userId });
      setError('');
      setOtp(res.data.otp);
      alert('A new OTP has been sent. Your test OTP is: ' + res.data.otp);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to resend OTP');
    }
  };

  if (!state.userId) return <div className="text-center mt-20">Invalid session. Go back.</div>;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Verify OTP</h2>
        <p className="mt-2 text-center text-sm text-gray-600">Enter the 6-digit code sent to {state.email}</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleVerify}>
            {error && <div className="text-red-600 text-sm text-center bg-red-50 p-2 rounded">{error}</div>}
            <div>
              <label className="block text-sm font-medium text-gray-700">OTP Code</label>
              <input type="text" maxLength="6" required value={otp} onChange={(e) => setOtp(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md text-center text-2xl tracking-widest shadow-sm focus:ring-indigo-500 focus:border-indigo-500"/>
            </div>

            <div>
              <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700">
                Verify
              </button>
            </div>
          </form>
          <div className="mt-4 text-center">
            <button onClick={handleResend} className="text-sm font-medium text-indigo-600 hover:text-indigo-500">Resend OTP</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;
