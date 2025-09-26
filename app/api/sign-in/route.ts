import { User } from "@/models/User";
import { dbConnect } from "@/utils/db";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    if ([email, password].some((e: string) => !e || e.trim() === "")) {
      return Response.json(
        { error: "All fields are required!" },
        { status: 400 }
      );
    }
    await dbConnect();
    const userExists = await User.findOne({ email });
    if (!userExists) {
      return Response.json(
        { error: "New user detected. Try signing up." },
        { status: 409 }
      );
    }
    return Response.json(
      { message: "Signed in successfully!" },
      { status: 201 }
    );
  } catch (error: any) {
    return Response.json(
      { error: "Failed to sign up the user!" + error.message },
      { status: 500 }
    );
  }
}
