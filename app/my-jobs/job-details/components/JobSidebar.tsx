import { Icon } from "@iconify/react";

export default function JobSidebar({ job, isLoading }: any) {
  return (
    <>
      {job &&
        <div className="space-y-4">
          {/* Salary Card */}
          <div className="grid grid-cols-2 bg-white p-4 rounded-lg border border-(--border)">
            <div className="border-r border-(--border)">
              <p className="text-sm text-gray-500 mb-1">Salary (USD)</p>
              <h3 className="text-green-600 font-semibold text-lg">
                ${job.minSalary} - ${job.maxSalary}
              </h3>
              <p className="text-xs text-gray-500 mb-3">{job.salaryType} salary</p>
            </div>

            <div className="px-8 flex flex-col items-center">
              <figure>
                <Icon icon="streamline-flex:map-location" width="24" height="24" color="var(--primary)" />
              </figure>
              <p className="text-sm text-gray-500">Job Location</p>
              <p className="font-medium">{job.isRemote ? "Remote" : job.country + "/" + job.city}</p>
            </div>
          </div>

          {/* Overview Card */}
          <div className="bg-white p-4 rounded-lg border border-(--border)">
            <h3 className="font-semibold mb-4">Job Overview</h3>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Job Posted</p>
                <p>{new Date(job.createdAt).toLocaleDateString("en-IN", { dateStyle: "medium" })}</p>
              </div>

              <div>
                <p className="text-gray-500">Job Expires</p>
                <p>{new Date(job.expirationDate).toLocaleDateString("en-IN", { dateStyle: "medium" })}</p>
              </div>

              <div>
                <p className="text-gray-500">Job Level</p>
                <p>{job.jobLevel}</p>
              </div>

              <div>
                <p className="text-gray-500">Experience</p>
                <p>{job.experienceLevel} years</p>
              </div>

              <div>
                <p className="text-gray-500">Education</p>
                <p>{job.educationLevel}</p>
              </div>
            </div>
          </div>
        </div>
      }
    </>
  );
}