import { NextResponse } from 'next/server';
import { connectMongoDB } from '@/lib/mongoose';
import { userAuth } from '@/utils/authMiddleware';
import JobPost from '@/db/postJob';


export async function handleDELETE(req: Request, userId: string) {
    await connectMongoDB();
    const { searchParams } = new URL(req.url);
    const jobId = searchParams.get('jobId');
    if (!jobId) {
        return NextResponse.json({ message: 'Job id not found' }, { status: 404 });
    }
    await JobPost.findOneAndDelete({ _id: jobId, employer: userId }).exec();
    return NextResponse.json({ message: 'Job deleted successfully' }, { status: 200 });

}

export const DELETE = userAuth(handleDELETE)