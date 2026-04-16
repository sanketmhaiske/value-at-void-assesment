import { totalJobsAtom } from "@/recoil/atom";
import { Icon } from "@iconify/react";
import { useRecoilState } from "recoil";

export default function StatsCards() {
  const [totalJobs, setTotalJobs] = useRecoilState(totalJobsAtom);
  return (
    <div className="flex gap-4 mb-6">
      <div className="p-4 rounded-lg bg-[#E5E6FB] flex justify-between w-75">
        <div>
          <h2 className="text-xl font-semibold">{totalJobs}</h2>
          <p className="text-gray-600">Open Jobs</p>
        </div>
        <figure className="bg-white p-2 px-4 rounded flex justify-center items-center">
          <Icon icon="uit:bag" width="24" height="24" />
        </figure>
      </div>

      <div className="p-4 rounded-lg bg-[#FCF3E4] flex justify-between w-75">
        <div>
          <h2 className="text-xl font-semibold">200</h2>
          <p className="text-gray-600">Saved Candidates</p>
        </div>
        <figure className="bg-white p-2 px-4 rounded flex justify-center items-center">
          <Icon icon="teenyicons:id-outline" width="24" height="24" />
        </figure>
      </div>
    </div>
  );
}