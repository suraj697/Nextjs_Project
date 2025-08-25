import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const {emil, password} = await req.json()
    
    if (!emil || !password) {
      return NextResponse.json(
        { error: "Email and password are required" }, 
        { status: 400 }
    )
    }
  

      await connectToDatabase()

      const existingUser = await User.findOne({ email: emil })
      if (existingUser) {
        return NextResponse.json(
          { error: "User already registered" }, 
          { status: 409 }
        );
      }

     await User.create({ 
        email: emil, 
        password 
    })

    return NextResponse.json(
      { message: "User registered successfully" }, 
      { status: 400 }
    );

} catch(error) {
    console.error("Registration error:", error);
    return NextResponse.json(
        { error: "An error occurred during registration" }, 
        { status: 400 }
        );
}
}