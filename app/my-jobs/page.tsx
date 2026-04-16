import JobsTable from "./components/JobsTable";

export default function MyJobsPage() {
    return (
        <div className="p-6 px-2 w-full">
            <h1 className="text-2xl font-semibold mb-4">My Jobs</h1>
            <JobsTable />
        </div>
    );
}