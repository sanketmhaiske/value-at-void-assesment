import { NextResponse } from "next/server";
import { connectMongoDB } from "@/lib/mongoose";
import bcrypt from 'bcrypt'
import UserAuthModel from "@/db/user";
import jwt from 'jsonwebtoken'


const validateCreds = (data: FormData) => {
    const username = data.get('username') as string;
    const fullName = data.get('fullName') as string;
    const email = data.get('email') as string;
    const password = data.get('password') as string;
    if (!username || !(password.length >= 8) || !fullName || !email)
        return false
    else
        return true
}

export async function POST(req: Request) {
    await connectMongoDB();
    const data = await req.formData();
    const fullName = data.get('fullName') as string;
    const email = data.get('email') as string;
    const username = data.get('username') as string;
    const password = data.get('password') as string;
    const reqType = data.get('reqType') as string;


    if (reqType === 'signup') {
        if (!validateCreds(data)) {
            return NextResponse.json({ message: 'Invalid Credentials - Check your inputs and choose strong password' }, { status: 400 });
        }
        const checkExists = await UserAuthModel.findOne({ username });

        if (checkExists) {
            return NextResponse.json({ message: 'Username already exists' }, { status: 400 });
        }

        const checkEmailExists = await UserAuthModel.findOne({ email });

        if (checkEmailExists) {
            return NextResponse.json({ message: 'Email already exists' }, { status: 400 });
        }

        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);
        const user = new UserAuthModel({ username, password: hash, fullName, email });
        await user.save();

        const token = jwt.sign(
            {
                id: user._id,
                username: username,
                email: email
            },
            process.env.JWT_SECRETE as string,
            { expiresIn: '1d' }
        )

        return NextResponse.json({ message: 'Signup Success', token }, { status: 200 });
    }

    if (reqType === 'login') {
        const user = await UserAuthModel.findOne({ username });
        if (!user) {
            return NextResponse.json({ message: 'Invalid Credentials' }, { status: 400 });
        }
        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
            return NextResponse.json({ message: 'Invalid Credentials' }, { status: 400 });
        }
        const token = jwt.sign(
            {
                id: user._id,
                username: user.username,
                email: user.email
            },
            process.env.JWT_SECRETE as string,
            { expiresIn: '1d' }
        )
        return NextResponse.json({ message: 'You have successfully logged in', token }, { status: 200 });
    }

    return NextResponse.json({ message: 'Invalid Request' }, { status: 400 });

}