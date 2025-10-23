import {PrismaClient} from "@prisma/client";
import {NextRequest, NextResponse} from "next/server";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import {cookies} from "next/headers";

const prisma = new PrismaClient;
const JWT_SECRET = '123'
export async function POST(req: NextRequest) : Promise<NextResponse>{
    const {email, password} = (await req.json());
    console.log(email)
    console.log(password)
    const cookieStore = await cookies();

    try {
        const user = await prisma.user.findUnique({where: {email}});
        if(!user){
            return NextResponse.json({message: "Invalid credentials"}, {status: 401})
        }
        console.log(password + ' --- ' + user.password);
        const isPasswordValid = await bcrypt.compare(password,user.password);
        if(!isPasswordValid){
            return NextResponse.json({message: "Invalid credentials"}, {status: 401})
        }
        const token = jwt.sign(
            {
                userId: user.id,
                email: user.email,
            },
            JWT_SECRET,
            {expiresIn: '1d'}
        );
        const accessToken = cookieStore.set('accessToken',token, {
            httpOnly: true,
            secure: false,
            sameSite: 'strict',
            maxAge: 60 * 60 * 24,
            path: '/'
        });

        return NextResponse.json({
            message: "Signin successful",
        },{
            status: 200,
        })
    } catch (error){
      console.log(error);
      return NextResponse.json({message: "Internal server error"}, {status: 500})
    }

}