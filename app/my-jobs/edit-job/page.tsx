'use client';

import { ChangeEvent, useEffect, useState } from 'react';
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
import { useSearchParams } from 'next/navigation';



export default function Page() {
  const searchParams = useSearchParams();
  const jobId = searchParams.get('jobId')
  const [alertModel, setAlertModel] = useRecoilState(alertAtom);
  const [editorData, setEditorData] = useState<string>('<p></p>');

  const [formData, setFormData] = useState({
    _id: '',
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

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const { job } = await jobService.getJobById(jobId as string);
        setFormData(job);
        setEditorData(job.description);
      } catch (error) {
        console.log(error);
      }
    };
    if (jobId) fetchJob();
  }, [jobId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const updateJobMutation = useMutation({
    mutationFn: async () => {
      return await jobService.updateJob({ ...formData, description: editorData });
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

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!formData.jobTitle || !editorData || !formData.jobRole || !formData.minSalary || !formData.maxSalary || !formData.expirationDate) {
      setAlertModel({ type: 'error', message: 'Please fill in all required fields', show: true });
      return;
    }
    updateJobMutation.mutate();
  };

  return (
    <div className="p-8 h-full w-full overflow-hidden overflow-y-auto">
      <div className='flex justify-between'>
        <h1 className="text-2xl font-semibold text-gray-900 mb-8">Edit Job Details</h1>
        {/* Submit Button */}
        <div className="">
          <button
            onClick={handleSubmit}
            type="submit"
            className="bg-(--primary) text-white font-medium px-6 py-2 rounded-full transition w-24"
          >
            {updateJobMutation.isPending ? <Spinner fill='white' /> : 'Save'}
          </button>
        </div>
      </div>


      <div className="space-y-10">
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
        {formData._id &&
          <JobDescription
            initialValue={editorData}
            setEditorData={setEditorData}
          />
        }
      </div>
    </div>
  );
}