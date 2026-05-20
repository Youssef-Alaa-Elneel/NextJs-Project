import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const usersFilePath = path.join(process.cwd(), "app/data/users.json");

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    let users = [];
    try {
      const fileData = await fs.readFile(usersFilePath, "utf8");
      users = JSON.parse(fileData);
    } catch (e) {
      // If file doesn't exist or is empty, we keep it as empty array
    }

    const userExists = users.some((user: any) => user.email === email);
    if (userExists) {
      return NextResponse.json(
        { error: "User already exists with this email" },
        { status: 400 }
      );
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // In a real production app we would hash this, but simple credentials is fine here
    };

    users.push(newUser);
    await fs.writeFile(usersFilePath, JSON.stringify(users, null, 2));

    return NextResponse.json(
      { message: "Registration successful" },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
