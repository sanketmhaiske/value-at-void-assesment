import { NextResponse } from 'next/server';
import JobPost from '@/db/postJob';
import { connectMongoDB } from '@/lib/mongoose';
import { userAuth } from '@/utils/authMiddleware';

async function handlePUT(req: Request, userId: string) {
    try {
        await connectMongoDB();
        const { body } = await req.json();
        const {
            _id,
            jobTitle,
            tags,
            jobRole,
            minSalary,
            maxSalary,
            salaryType,
            educationLevel,
            experienceLevel,
            jobType,
            jobLevel,
            expirationDate,
            country,
            city,
            isRemote,
            description,
        } = body;


        // 4. Basic validation
        if (!jobTitle || !jobRole || !minSalary || !maxSalary || !expirationDate || !description) {
            return NextResponse.json(
                { message: 'Missing required fields' },
                { status: 400 }
            );
        }

        // 5. Create new job
        const newJob = await JobPost.updateOne({ _id }, {
            employer: userId as string,
            jobTitle: jobTitle.trim(),
            tags: tags.trim(),
            jobRole,
            minSalary: Number(minSalary),
            maxSalary: Number(maxSalary),
            salaryType: salaryType || 'Monthly',
            educationLevel,
            experienceLevel,
            jobType,
            jobLevel,
            expirationDate: new Date(expirationDate),
            country,
            city,
            isRemote: Boolean(isRemote),
            description: description.trim(),
            status: 'Active',
        });

        return NextResponse.json({
            success: true,
            message: 'Job updated successfully!',
            job: newJob,
        }, { status: 201 });

    } catch (error: any) {
        console.error('Error updating job:', error);

        return NextResponse.json(
            { error: 'Failed to update job', details: error.message },
            { status: 500 }
        );
    }
}

export const PUT = userAuth(handlePUT)
