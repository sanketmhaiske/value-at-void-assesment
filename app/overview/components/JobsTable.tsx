'use client'
import { useMutation, useQuery } from "@tanstack/react-query";
import { jobService } from "@/services/job.service";
import { useRecoilState } from "recoil";
import { alertAtom, totalJobsAtom } from "@/recoil/atom";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { DeleteConfirmation } from "@/components/confirmation/DeleteConfirmation";


export default function JobsTable() {
  const [totalJobs, setTotalJobs] = useRecoilState(totalJobsAtom);
  const [random] = useState(() => Math.floor(Math.random() * 100));
  const [action, setAction] = useState('');
  const modalRef = useRef<HTMLDivElement>(null);
  const [, setAlertModal] = useRecoilState(alertAtom);
  const [deleteConfirmation, setDeleteConfirmation] = useState({
    isOpen: false,
    jobId: '',
  });

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['jobs'],
    queryFn: async () => {
      return await jobService.getJobs();
    }
  });

  const jobs = data?.jobs;
  useEffect(() => {
    setTotalJobs(jobs?.length);
  }, [jobs]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        setAction('');
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };

  }, []);


  const deleteMutation = useMutation({
    mutationFn: () => {
      return jobService.deleteJob(deleteConfirmation.jobId)
    },
    onSuccess: () => {
      setAlertModal({
        show: true,
        message: "Job post deleted successfully.",
        type: "success",
      });
      setTimeout(() => {
        setDeleteConfirmation({ isOpen: false, jobId: '' });
        refetch();
      }, 1500);
    },

    onError: () => {
      setAlertModal({
        show: true,
        message: "Failed to delete job post.",
        type: "error",
      });
    }
  })

  return (
    <div className="bg-white rounded-lg p-4">
      <DeleteConfirmation
        isOpen={deleteConfirmation.isOpen}
        onClose={() => setDeleteConfirmation({ isOpen: false, jobId: '' })}
        onDelete={() => deleteMutation.mutate()}
        loading={deleteMutation.isPending}
        heading="Delete Job"
        message={<>Are you sure you want to delete this job? </>}
      />

      <div className="flex justify-between mb-4">
        <h2 className="font-semibold text-2xl">Recently Posted Jobs</h2>
        <span className="text-sm text-gray-500 cursor-pointer">
          View all
        </span>
      </div>

      <div className="flex flex-col gap-4 overflow-hidden h-100 overflow-y-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-8 py-5 text-left text-sm font-medium text-gray-600">Jobs</th>
              <th className="px-6 py-5 text-left text-sm font-medium text-gray-600">Status</th>
              <th className="px-6 py-5 text-left text-sm font-medium text-gray-600">Applications</th>
              <th className="px-8 py-5 text-left text-sm font-medium text-gray-600">Actions</th>
            </tr>
          </thead>

          {!isLoading && jobs?.length > 0 && (
            <tbody className="divide-y divide-gray-100">
              {jobs.map((job: any) => (
                <tr key={job._id} className="hover:bg-gray-50 transition">
                  <td className="px-8 py-6">
                    <div>
                      <p className="font-semibold text-gray-900">{job.jobTitle}</p>
                      {job.isRemote && (
                        <span className="text-xs bg-green-100 text-green-700 px-2.5 py-0.5 rounded-md inline-block mt-1">
                          Remote
                        </span>
                      )}
                    </div>
                  </td>

                  <td className="px-6 py-6 flex items-center gap-2">
                    <span className={`flex w-2 h-2 rounded-full ${job.status === 'Active' ? 'bg-green-700' : 'bg-gray-600'}`}></span>
                    <span
                      className={`px-0 py-1.5 rounded-full text-sm font-medium ${job.status === 'Active'
                        ? ' text-green-700'
                        : ' text-gray-600'
                        }`}
                    >
                      {job.status}
                    </span>
                  </td>

                  <td className="px-6 pb-5 ">
                    <span className="px-0 py-1.5 rounded-full text-sm font-medium  text-gray-600">
                      {random} Applications
                    </span>
                  </td>

                  <td className="px-8 py-6">
                    <div className="flex  items-center gap-2">
                      <Link
                        href={`/my-jobs/job-details?jobId=${job._id}`}
                        className="bg-[#E5E6FB] rounded-full px-4 p-2 text-[#5D5FEF] text-sm font-medium">
                        View Job
                      </Link>
                      <figure className="relative cursor-pointer">
                        <Icon icon="qlementine-icons:menu-dots-16" width="20" height="20" onClick={() => setAction(job._id)} />
                        {action === job._id &&
                          <div ref={modalRef} className="absolute right-[-50%] top-[150%] w-40 p-4 gap-4 flex flex-col bg-white border rounded-xl border-(--border)">
                            <Link href={`/my-jobs/edit-job?jobId=${job._id}`} className="flex items-center gap-2">
                              <Icon icon="material-symbols:edit-outline" width="20" height="20" />
                              Edit Job
                            </Link>
                            <span
                              onClick={() => {
                                setDeleteConfirmation({
                                  isOpen: true,
                                  jobId: job._id,
                                })
                              }}
                              className="text-red-500 flex items-center gap-2">
                              <Icon icon="mingcute:delete-line" width="20" height="20" />
                              Delete Job
                            </span>
                          </div>
                        }
                      </figure>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          )}
        </table>
        {isLoading && (
          <div>
            <p>Loading...</p>
          </div>
        )}
        {jobs?.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            No jobs posted yet.
          </div>
        )}
      </div>
    </div>
  );
}