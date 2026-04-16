import { NextResponse } from 'next/server';
import { connectMongoDB } from '@/lib/mongoose';
import { userAuth } from '@/utils/authMiddleware';
import JobPost from '@/db/postJob';


export async function handleGET(req: Request, userId: string) {
    await connectMongoDB();
    const { searchParams } = new URL(req.url);
    const reqType = searchParams.get('reqType');

    if (reqType === 'all') {
        const jobs = await JobPost.find({ employer: userId });
        return NextResponse.json({ jobs });
    }

    if (reqType === 'by-id') {
        const id = searchParams.get('id');
        const job = await JobPost.findById(id);
        if (!job) {
            return NextResponse.json({ message: 'Job not found' }, { status: 404 });
        }
        return NextResponse.json({ job });
    }
}

export const GET = userAuth(handleGET)