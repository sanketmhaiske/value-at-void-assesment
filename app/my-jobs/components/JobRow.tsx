export default function JobRow({ job }: any) {
  return (
    <div className="grid grid-cols-4 items-center px-4 py-4 border-b">
      {/* Job */}
      <div>
        <h3 className="font-medium">{job.title}</h3>
        <p className="text-sm text-gray-500">
          {job.type} • {job.days}
        </p>
      </div>

      {/* Status */}
      <div
        className={`text-sm flex items-center gap-2 ${
          job.status === "active"
            ? "text-green-600"
            : "text-red-500"
        }`}
      >
        <span>●</span>
        {job.status === "active" ? "Active" : "Expired"}
      </div>

      {/* Applications */}
      <div className="text-sm text-gray-600">
        {job.apps} Applications
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <button className="px-4 py-1 rounded-full bg-indigo-100 text-indigo-600">
          View Job
        </button>

        <div className="cursor-pointer">⋮</div>
      </div>
    </div>
  );
}