'use client'
import JobHeader from "./components/JobHeader";
import JobContent from "./components/JobContent";
import JobSidebar from "./components/JobSidebar";
import { useQuery } from "@tanstack/react-query";
import { jobService } from "@/services/job.service";
import { useSearchParams } from "next/navigation";

export default function JobDetailsPage() {
  const searchParams = useSearchParams();
  const id = searchParams.get("jobId");

  const { data, isLoading } = useQuery({
    queryKey: ['job', id],
    queryFn: async () => {
      return await jobService.getJobById(id as string);
    }
  });

  const job = data?.job;

  return (
    <section className="flex flex-col h-[calc(100vh-100px)] pb-8 px-6 w-full overflow-hidden overflow-y-auto">
      <JobHeader jobId={job?._id}/>
      <div className="grid grid-cols-[2fr_1fr] gap-6 mt-6">
        <JobContent
          job={job}
          isLoading={isLoading}
        />
        <JobSidebar
          job={job}
          isLoading={isLoading}
        />
      </div>
    </section>
  );
}