'use client'
import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import JobsTable from "./components/JobsTable";

export default function DashboardPage() {
    return (
        <div className="flex h-screen w-full">
            <div className="flex-1 p-6 bg-gray-50">
                <Header />
                <StatsCards />
                <JobsTable />
            </div>           
        </div>
    );
}