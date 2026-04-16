
export function AdvanceInformation({ formData, handleChange }: any) {
    return (
        <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Advance Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Education Level</label>
                    <select name="educationLevel" value={formData.educationLevel} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 bg-white">
                        <option value="">Select</option>
                        <option value="high_school">High School</option>
                        <option value="diploma">Diploma</option>
                        <option value="bachelor">Bachelor’s Degree</option>
                        <option value="master">Master’s Degree</option>
                        <option value="phd">PhD</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
                    <select name="experienceLevel" value={formData.experienceLevel} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 bg-white">
                        <option value="">Select</option>
                        <option value="fresher">Fresher</option>
                        <option value="1-2">1 - 2 Years</option>
                        <option value="3-5">3 - 5 Years</option>
                        <option value="5-10">5 - 10 Years</option>
                        <option value="10+">10+ Years</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Job Type</label>
                    <select name="jobType" value={formData.jobType} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500 bg-white">
                        <option value="">Select</option>
                        <option value="full_time">Full Time</option>
                        <option value="part_time">Part Time</option>
                        <option value="contract">Contract</option>
                        <option value="internship">Internship</option>
                        <option value="freelance">Freelance</option>
                        <option value="remote">Remote</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Job Level</label>
                    <select name="jobLevel" value={formData.jobLevel} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 bg-white">
                        <option value="">Select</option>
                        <option value="entry">Entry Level</option>
                        <option value="junior">Junior</option>
                        <option value="mid">Mid Level</option>
                        <option value="senior">Senior</option>
                        <option value="lead">Lead</option>
                        <option value="manager">Manager</option>
                        <option value="director">Director</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expiration Date</label>
                    <input
                        type="date"
                        name="expirationDate"
                        defaultValue={
                            formData.expirationDate
                                ? new Date(formData.expirationDate).toLocaleDateString("en-CA")
                                : ""
                        }
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
                        placeholder="dd/mm/yyyy"
                    />
                </div>
            </div>
        </div>
    )
}