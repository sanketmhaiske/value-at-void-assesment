export default function JobRow({ job }: any) {
  return (
    <div className="flex items-center justify-between border-b pb-3">
      <div>
        <h3 className="font-medium">{job.title}</h3>
        <p className="text-sm text-gray-500">
          Full time • 12 days remaining
        </p>
      </div>

      <span
        className={`text-sm ${
          job.status === "active"
            ? "text-green-600"
            : "text-red-500"
        }`}
      >
        {job.status === "active" ? "Active" : "Expired"}
      </span>

      <span className="text-sm text-gray-600">
        {job.apps} Applications
      </span>

      <button className="px-4 py-1 rounded-full bg-indigo-100 text-indigo-600">
        View Job
      </button>
    </div>
  );
}