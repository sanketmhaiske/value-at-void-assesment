'use client';

import { ChangeEvent, useState } from 'react';
import { BasicInfo } from './components/BasicInfo';
import { SalarySection } from './components/SalarySection';
import { AdvanceInformation } from './components/AdvanceInformation';
import { Location } from './components/Location';
import { JobDescription } from './components/JobDescription';
import { useMutation } from '@tanstack/react-query';
import { jobService } from '@/services/job.service';
import { useRecoilState } from 'recoil';
import { alertAtom } from '@/recoil/atom';
import Spinner from '@/components/spinner/spinner';



export default function Page() {
  const [alertModel, setAlertModel] = useRecoilState(alertAtom);
  const [editorData, setEditorData] = useState('');
  const [formData, setFormData] = useState({
    jobTitle: '',
    tags: '',
    jobRole: '',
    minSalary: '',
    maxSalary: '',
    salaryType: '',
    educationLevel: '',
    experienceLevel: '',
    jobType: '',
    jobLevel: '',
    expirationDate: '',
    country: '',
    city: '',
    isRemote: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const postJobMutation = useMutation({
    mutationFn: async () => {
      return await jobService.postJob({...formData, description: editorData});
    },
    onSuccess: (data) => {
      setAlertModel({ type: 'success', message: data.message, show: true });
      setTimeout(() => {
        window.location.href = "/overview";
      }, 1500);
    },
    onError: (error: any) => {
      setAlertModel({ type: 'error', message: error.response.data.message, show: true });
    }
  })

  const handleSubmit = (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.jobTitle || !editorData || !formData.jobRole || !formData.minSalary || !formData.maxSalary || !formData.expirationDate) {
      setAlertModel({ type: 'error', message: 'Please fill in all required fields', show: true });
      return;
    }
    postJobMutation.mutate();
  };

  return (
    <div className="p-8 h-full w-full overflow-hidden overflow-y-auto">
      <h1 className="text-3xl font-semibold text-gray-900 mb-8">Post a job</h1>

      <form onSubmit={handleSubmit} className="space-y-10">

        {/* Basic Info */}
        <BasicInfo
          formData={formData}
          handleChange={handleChange}
        />

        {/* Salary Section */}
        <SalarySection
          formData={formData}
          handleChange={handleChange}
        />

        {/* Advance Information */}
        <AdvanceInformation
          formData={formData}
          handleChange={handleChange}
        />

        {/* Location */}
        <Location
          formData={formData}
          handleChange={handleChange}
        />

        {/* Job Description */}
        <JobDescription
          editorData={editorData}
          setEditorData={setEditorData}
        />

        {/* Submit Button */}
        <div className="">
          <button
            type="submit"
            className="bg-(--primary) text-white font-medium px-6 py-2 rounded-full transition w-40"
          >
            {postJobMutation.isPending ? <Spinner fill='white' /> : 'Post Job'}
          </button>
        </div>
      </form>
    </div>
  );
}