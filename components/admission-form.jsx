'use client';

import { useState } from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';

const subjects = {
  'UKG': ['General Awareness', 'Phonics'],
  'LKG': ['General Awareness', 'Phonics'],
  'KG': ['English', 'Math'],
  'Class 1': ['English', 'Math'],
  'Class 2': ['English', 'Math'],
  'Class 3': ['English', 'Math', 'Science'],
  'Class 4': ['English', 'Math', 'Science'],
  'Class 5': ['English', 'Math', 'Science'],
  'Class 6': ['English', 'Math', 'Science', 'Social Studies'],
  'Class 7': ['English', 'Math', 'Science', 'Social Studies'],
  'Class 8': ['English', 'Math', 'Science', 'Social Studies'],
};

export function AdmissionForm() {
  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    grade: '',
    subjects: [],
    phone: '',
    email: '',
    message: '',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubjectChange = (subject) => {
    setFormData((prev) => ({
      ...prev,
      subjects: prev.subjects.includes(subject)
        ? prev.subjects.filter((s) => s !== subject)
        : [...prev.subjects, subject],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (!formData.parentName || !formData.childName || !formData.grade || !formData.phone) {
        setError('Please fill in all required fields');
        setLoading(false);
        return;
      }

      const phoneRegex = /^[0-9]{10}$/;
      if (!phoneRegex.test(formData.phone.replace(/\D/g, ''))) {
        setError('Please enter a valid 10-digit phone number');
        setLoading(false);
        return;
      }

      const response = await fetch('/api/v1/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to submit form. Please try again.');
        setLoading(false);
        return;
      }

      setSuccess('Your enquiry has been submitted successfully! We will contact you soon.');
      setFormData({
        parentName: '',
        childName: '',
        grade: '',
        subjects: [],
        phone: '',
        email: '',
        message: '',
      });

      setTimeout(() => setSuccess(''), 5000);
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
            <AlertCircle className="text-red-600 flex-shrink-0" size={20} />
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {success && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex gap-3">
            <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
            <p className="text-green-800">{success}</p>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-foreground">
              Parent/Guardian Name *
            </label>
            <input
              type="text"
              name="parentName"
              value={formData.parentName}
              onChange={handleChange}
              placeholder="Full name"
              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-foreground">Child's Name *</label>
            <input
              type="text"
              name="childName"
              value={formData.childName}
              onChange={handleChange}
              placeholder="Full name"
              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-foreground">Current Grade *</label>
            <select
              name="grade"
              value={formData.grade}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
              <option value="">Select a grade</option>
              {Object.keys(subjects).map((grade) => (
                <option key={grade} value={grade}>
                  {grade}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-foreground">Phone *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="10-digit number"
              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold text-foreground">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your.email@example.com"
            className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        {formData.grade && (
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-foreground">
              Interested Subjects
            </label>
            <div className="grid grid-cols-2 gap-3">
              {subjects[formData.grade].map((subject) => (
                <label key={subject} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.subjects.includes(subject)}
                    onChange={() => handleSubjectChange(subject)}
                    className="w-4 h-4 rounded border-border text-primary"
                  />
                  <span className="text-foreground">{subject}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <label className="block text-sm font-semibold text-foreground">
            Message / Additional Details
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your child's learning needs, challenges, or any other information you'd like to share..."
            rows="4"
            className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Submitting...' : 'Submit Enquiry'}
        </button>

        <p className="text-xs text-foreground/60 text-center">
          We respect your privacy. We will contact you only regarding your enquiry.
        </p>
      </form>
    </div>
  );
}
