import { NextResponse } from "next/server";
import { OAuth2Client } from 'google-auth-library';
import user from "@/db/user";
import { connectMongoDB } from "@/lib/mongoose";
import jwt from 'jsonwebtoken'

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);


// require User Details from google
// -email
export async function GET(req: Request) {
    await connectMongoDB();
    const accessToken = req.headers.get('authorization') as string;
    try {
        const ticket = await client.verifyIdToken({
            idToken: accessToken as string,
            audience: process.env.GOOGLE_CLIENT_ID as string,
        });
        // payload received by google - user info
        const payload = ticket.getPayload();
        const existingUser = await user.findOne({ email: payload?.email });
        if (existingUser) {
            const token = jwt.sign(
                {
                    id: existingUser?._id,
                    email: existingUser?.email
                },
                process.env.JWT_SECRETE as string,
                { expiresIn: '1d' }
            )

            return NextResponse.json({ success: true, result: token }, { status: 200 });
        } else {
            const newUser = new user({
                email: payload?.email,
                sub: payload?.sub, //subject
                type: 'google'
            })
            await newUser.save();
            const existUser = await user.findOne({ email: payload?.email });
            const token = jwt.sign(
                {
                    id: existUser?._id,
                    email: existUser?.email
                },
                process.env.JWT_SECRETE as string,
                { expiresIn: '1d' }
            )
            // Set token in cookies 
            return NextResponse.json({ success: true, result: token }, { status: 200 })
        }

    } catch (error) {
        return NextResponse.json({ success: false, result: 'Invalid Token', error }, { status: 400 })
    }
}