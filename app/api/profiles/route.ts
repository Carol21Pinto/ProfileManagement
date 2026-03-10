import { connectDB } from "@/lib/mongodb";
import Profile from "@/models/Profile";

export async function GET() {
  try {

    await connectDB();

    const profiles = await Profile.find();

    return new Response(
      JSON.stringify(profiles),
      {
        status: 200,
        headers: { "Content-Type": "application/json" }
      }
    );

  } catch (error) {

    console.error("API ERROR:", error);

    return new Response(
      JSON.stringify({ error: "Failed to fetch profiles" }),
      { status: 500 }
    );
  }
}