import { NextResponse } from "next/server";
import jwt, { JwtPayload } from 'jsonwebtoken'
import UserAuthModel from "@/db/user";

const verifyToken = async (token: string) => {
    if (!token) return false;
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRETE as string);
        return decoded;
    } catch {
        return false;
    }
}

export function userAuth(handler: (req: Request, userId: string) => any) {
    return async (req: Request) => {
        const token = req.headers.get('authorization') as string;
        if (!token) {
            return NextResponse.json({ success: false, result: 'Unauthorized User' }, { status: 401 });
        }
        const decoded = await verifyToken(token);
        if (!decoded || typeof decoded === 'string') {
            return NextResponse.json({ success: false, result: 'Unauthorized User' }, { status: 401 });
        }
        const user = UserAuthModel.findOne({ _id: (decoded as JwtPayload).id });

        if (!user) {
            return NextResponse.json({ success: false, result: 'Unauthorized User' }, { status: 401 });
        }
        console.log('decoded', decoded)
        return handler(req, decoded.id);
    };
}

