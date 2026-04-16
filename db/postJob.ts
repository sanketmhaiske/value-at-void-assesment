import mongoose, { Schema, Document } from 'mongoose';

export interface IJob extends Document {
    employer: mongoose.Types.ObjectId;        // Reference to Employer/User
    jobTitle: string;
    tags: string;
    jobRole: string;

    // Salary
    minSalary: number;
    maxSalary: number;
    salaryType: 'monthly' | 'yearly' | 'hourly';

    // Advance Information
    educationLevel: string;
    experienceLevel: string;
    jobType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship' | 'Freelance';
    jobLevel: string;
    expirationDate: Date;

    // Location
    country: string;
    city: string;
    isRemote: boolean;

    // Description
    description: string;

    // Metadata
    status: 'Active' | 'Expired' | 'Draft' | 'Closed';
    createdAt: Date;
    updatedAt: Date;
}

const JobSchema = new Schema<IJob>(
    {
        employer: {
            type: Schema.Types.ObjectId,
            ref: 'User',           // or 'Employer' if you have separate collection
            required: true,
        },

        jobTitle: {
            type: String,
            required: true,
            trim: true,
        },

        tags: {
            type: String,
            trim: true,
        },
        jobRole: {
            type: String,
            required: true,
        },

        // Salary
        minSalary: {
            type: Number,
            required: true,
        },
        maxSalary: {
            type: Number,
            required: true,
        },
        salaryType: {
            type: String,
            enum: ['monthly', 'yearly', 'hourly'],
            default: 'monthly',
        },

        // Advance Info
        educationLevel: String,
        experienceLevel: String,
        jobType: {
            type: String,
            enum: ['full_time', 'part_time', 'contract', 'internship', 'freelance', 'remote'],
        },
        jobLevel: String,
        expirationDate: {
            type: Date,
            required: true,
        },

        // Location
        country: String,
        city: String,
        isRemote: {
            type: Boolean,
            default: false,
        },

        // Description
        description: {
            type: String,
            required: true,
        },

        status: {
            type: String,
            enum: ['Active', 'Expired', 'Draft', 'Closed'],
            default: 'Active',
        },
    },
    {
        timestamps: true,   // adds createdAt & updatedAt automatically
    }
);

// Index for better search performance
JobSchema.index({ jobTitle: 'text', description: 'text', tags: 'text' });

const JobPost = mongoose.models.Job || mongoose.model<IJob>('Job', JobSchema);

export default JobPost;