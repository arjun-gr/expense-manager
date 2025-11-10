import prisma from "../PrismaClient/prisma.client";
import { makeResponse } from "../utils/makeResponse";
import bcrypt from "bcrypt";
import jwt, { JwtPayload } from "jsonwebtoken";

type UserPayload = {
    email: string,
    password: string
}

interface TokenPayload extends JwtPayload {
    userId: string;
    email: string;
}

export async function createUser(payload: UserPayload) {
    const { email, password } = payload;
    if (!email || !password) {
        return makeResponse(false, "Email and Password are required", []);
    }
    try {
        const hashPassword = await bcrypt.hash(password, 10);
        await prisma.users.create({
            data: {
                email,
                password: hashPassword,
            }
        })
        return makeResponse(true, "User created successfully", [])
    } catch (error: any) {
        if (error.code === 'P2002') {
            return makeResponse(false, "User with this email already exists", [])
        }
        return makeResponse(false, "Error creating user", [])
    }
}

export async function login(payload: UserPayload) {
    const { email, password } = payload;

    if (!email || !password) return makeResponse(false, "Email and password is required", []);

    try {
        const user = await prisma.users.findFirst({
            where: {
                email
            }
        })
        if (!user) return makeResponse(false, "Email dont exist", [])

        const isMatch = bcrypt.compare(password, user.password);
        if (!isMatch) return makeResponse(false, "Invalid email or password", []);

        const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET as string, { expiresIn: "1h" })

        return makeResponse(true, "Sign in successful", { token })
    } catch (error) {
        return makeResponse(false, "Something went wrong", [])
    }
}

export async function getUser(headers: any) {
    if (!headers.authorization) return makeResponse(false, "Token is missing", [])
    const token = headers.authorization.split(" ")[1]

    try {
        const validate = jwt.verify(token, process.env.JWT_SECRET as string) as TokenPayload;
        if (!validate) return makeResponse(false, "Invalid token", [])

        const user = await prisma.users.findFirst({
            where: {
                id: validate.id
            },
            select: {
                id: true,
                email: true,
                role:true
            }
        })

        if (!user) return makeResponse(false, "User dont exist", [])

        return makeResponse(true, "user data retrived successfully", user)
    } catch (error: any) {
        return makeResponse(false, "Invalid or expired token", [])
    }
}