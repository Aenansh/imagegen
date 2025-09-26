import { User } from "@/models/User";
import { dbConnect } from "@/utils/db";

export async function POST(request: Request) {
  try {
    const { username, email, password } = await request.json();
    if (
      [username, email, password].some((e: string) => !e || e.trim() === "")
    ) {
      return Response.json(
        { error: "All fields are required!" },
        { status: 400 }
      );
    }
    await dbConnect();
    const userExists = await User.findOne({ email });
    if (userExists) {
      return Response.json(
        { error: "User already exists! Try signing in." },
        { status: 409 }
      );
    }

    const newUser = await User.create({
      username,
      email,
      password,
    });

    if (!newUser) {
      throw new Error("");
    }
    return Response.json(
      { message: "Signed up successfully!" },
      { status: 201 }
    );
  } catch (error: any) {
    return Response.json(
      { error: "Failed to sign up the user!" + error.message },
      { status: 500 }
    );
  }
}
