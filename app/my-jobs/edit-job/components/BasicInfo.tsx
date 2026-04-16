

export function BasicInfo({ formData, handleChange }: any) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
                <input
                    type="text"
                    name="jobTitle"
                    defaultValue={formData.jobTitle}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
                    placeholder="Job Title"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                <input
                    type="text"
                    name="tags"
                    defaultValue={formData.tags}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
                    placeholder="Tags(separated by commas)"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Job Role</label>
                <select
                    name="jobRole"
                    value={formData.jobRole}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 bg-white"
                >
                    <option value="">Select</option>
                    <option value="developer">Developer</option>
                    <option value="designer">Designer</option>
                    <option value="manager">Manager</option>
                </select>
            </div>
        </div>
    )
}