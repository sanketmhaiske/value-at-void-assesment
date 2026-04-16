
export function SalarySection({ formData, handleChange }: any) {
    return (
        <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Salary</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Min Salary</label>
                    <div className="flex">
                        <input
                            type="number"
                            name="minSalary"
                            defaultValue={formData.minSalary}
                            onChange={handleChange}
                            className="flex-1 px-4 py-3 border border-gray-300 rounded-l-xl focus:outline-none focus:border-blue-500"
                            placeholder="Min Salary"
                        />
                        <span className="px-4 py-3 bg-gray-100 border border-l-0 border-gray-300 rounded-r-xl text-gray-500">USD</span>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Max Salary</label>
                    <div className="flex">
                        <input
                            type="number"
                            name="maxSalary"
                            defaultValue={formData.maxSalary}
                            onChange={handleChange}
                            className="flex-1 px-4 py-3 border border-gray-300 rounded-l-xl focus:outline-none focus:border-blue-500"
                            placeholder="Max Salary"
                        />
                        <span className="px-4 py-3 bg-gray-100 border border-l-0 border-gray-300 rounded-r-xl text-gray-500">USD</span>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Salary Type</label>
                    <select
                        name="salaryType"
                        value={formData.salaryType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 bg-white"
                    >
                        <option value="">Select</option>
                        <option value="monthly">Monthly</option>
                        <option value="yearly">Yearly</option>
                        <option value="hourly">Yearly</option>
                    </select>
                </div>
            </div>
        </div>
    )

}