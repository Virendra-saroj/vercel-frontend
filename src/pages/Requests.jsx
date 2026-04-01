import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Check, X, Clock } from 'lucide-react';

const Requests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/requests`);
      setRequests(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRespond = async (id, status, rejectReason = '', newDateTime = null) => {
    try {
      if (status === 'rejected' && !rejectReason) {
        rejectReason = prompt('Reason for rejection:');
        if (rejectReason === null) return;
      }
      
      const payload = { status, rejectReason };
      if (status === 'rescheduled') {
        const dateStr = prompt('Enter new date and time (YYYY-MM-DDTHH:mm):');
        if (!dateStr) return;
        payload.newDateTime = new Date(dateStr).toISOString();
      }

      await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/requests/${id}/respond`, payload);
      fetchRequests(); // refresh
    } catch (err) {
      alert('Failed to update request');
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading requests...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Schedule Requests</h2>
      <div className="space-y-4">
        {requests.map(req => {
          const isSentByMe = req.sender._id === user.userId;
          const otherPerson = isSentByMe ? req.receiver : req.sender;
          
          return (
            <div key={req._id} className="bg-white shadow rounded-lg p-6 border-l-4 border-indigo-500">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    {isSentByMe ? `Sent to: ${otherPerson.name}` : `From: ${otherPerson.name}`}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Date: {new Date(req.dateTime).toLocaleString()}
                  </p>
                  {req.message && <p className="text-gray-700 mt-2 bg-gray-50 p-3 rounded text-sm">"{req.message}"</p>}
                  <div className="mt-2 inline-flex items-center text-xs font-semibold px-2.5 py-0.5 rounded border">
                    Status: <span className="ml-1 uppercase tracking-wider">{req.status}</span>
                  </div>
                  {req.rejectReason && <p className="text-red-500 text-sm mt-1">Reason: {req.rejectReason}</p>}
                </div>
                
                {!isSentByMe && req.status === 'pending' && (
                  <div className="flex space-x-2">
                    <button onClick={() => handleRespond(req._id, 'accepted')} className="p-2 bg-green-100 text-green-700 hover:bg-green-200 rounded-full" title="Accept">
                      <Check className="w-5 h-5"/>
                    </button>
                    <button onClick={() => handleRespond(req._id, 'rejected')} className="p-2 bg-red-100 text-red-700 hover:bg-red-200 rounded-full" title="Reject">
                      <X className="w-5 h-5"/>
                    </button>
                    <button onClick={() => handleRespond(req._id, 'rescheduled')} className="p-2 bg-yellow-100 text-yellow-700 hover:bg-yellow-200 rounded-full" title="Reschedule">
                      <Clock className="w-5 h-5"/>
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
        {requests.length === 0 && <div className="text-gray-500 p-4 bg-white rounded shadow">No requests found.</div>}
      </div>
    </div>
  );
};

export default Requests;
