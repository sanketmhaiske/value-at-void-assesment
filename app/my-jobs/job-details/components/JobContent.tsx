
export default function JobContent({ job, isLoading }: any) {

  return (
    <div className="space-y-6">
      {isLoading && <div className="text-sm text-gray-400">Loading Job Details...</div>}
      <div>
        <h2 className="text-2xl font-semibold mb-2">{job?.title}</h2>
        {/* <p className="text-gray-600 leading-relaxed">
          {job?.description}
        </p> */}
        <div
          className="text-gray-600 leading-relaxed job-details"
          dangerouslySetInnerHTML={{ __html: job?.description || "" }}
        />
      </div>
    </div>
  );
}