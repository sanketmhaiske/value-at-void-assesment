import { DeleteConfirmation } from "@/components/confirmation/DeleteConfirmation";
import { alertAtom } from "@/recoil/atom";
import { jobService } from "@/services/job.service";
import { Icon } from "@iconify/react";
import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";
import { useRecoilState } from "recoil";

export default function JobHeader({ jobId }: any) {
  const [deleteConfirmation, setDeleteConfirmation] = useState({
    isOpen: false,
    jobId: '',
  });

  const [, setAlertModal] = useRecoilState(alertAtom);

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
        setTimeout(() => {
          window.location.href = "/my-jobs";
        }, 1000);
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
    <div className="flex justify-between items-start">
      <DeleteConfirmation
        isOpen={deleteConfirmation.isOpen}
        onClose={() => setDeleteConfirmation({ isOpen: false, jobId: '' })}
        onDelete={() => deleteMutation.mutate()}
        loading={deleteMutation.isPending}
        heading="Delete Job"
        message={<>Are you sure you want to delete this job? </>}
      />

      <h1 className="text-xl font-semibold">Job Details</h1>

      <div className="flex items-center gap-3">
        <button
          onClick={() => {
            setDeleteConfirmation({
              isOpen: true,
              jobId: jobId,
            })
          }}
          className="text-red-500 text-xl">
          <Icon icon="ant-design:delete-outlined" width="24" height="24" />
        </button>
        <Link
          href={`/my-jobs/edit-job?jobId=${jobId}`}
          className="px-5 py-2 rounded-full bg-(--primary) text-white">
          Edit Job
        </Link>
      </div>
    </div>
  );
}