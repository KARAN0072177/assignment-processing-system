import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import connectDB from "@/lib/db";
import User from "@/models/User";
import { publishUserEvent } from "@/lib/aws/sns";

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();
    const { name, email, password, role } = body;

    // 1️⃣ Basic validation
    if (!name || !email || !password || !role) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    if (!["STUDENT", "TEACHER"].includes(role)) {
      return NextResponse.json(
        { message: "Invalid role" },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { message: "Password must be at least 8 characters" },
        { status: 400 }
      );
    }

    // 2️⃣ Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 409 }
      );
    }

    // 3️⃣ Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // 4️⃣ Create user
    const user = await User.create({
      name,
      email,
      passwordHash,
      role,
      isVerified: false,
    });

    // 5️⃣ Generate verification token
    const verificationToken = jwt.sign(
      {
        userId: user._id.toString(),
        purpose: "EMAIL_VERIFICATION",
      },
      process.env.JWT_SECRET as string,
      { expiresIn: "30m" }
    );

    // 6️⃣ Publish SNS event
    await publishUserEvent({
      eventType: "USER_REGISTERED",
      payload: {
        email: user.email,
        verificationToken,
      },
    });

    // 7️⃣ Response
    return NextResponse.json(
      {
        message: "Account created. Please verify your email.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}