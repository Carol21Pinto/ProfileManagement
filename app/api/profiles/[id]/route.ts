export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { connectDB } from "@/lib/mongodb";
import Profile from "@/models/Profile";
import mongoose from "mongoose";

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {

  try {

    await connectDB();

    const { id } = await context.params;

    /* Validate MongoDB ID */

    if (!mongoose.Types.ObjectId.isValid(id)) {

      return Response.json(
        { error: "Invalid profile id" },
        { status: 400 }
      );

    }

    const profile = await Profile.findById(id);

    if (!profile) {

      return Response.json(
        { error: "Profile not found" },
        { status: 404 }
      );

    }

    return Response.json(profile);

  } catch (error) {

    console.error(error);

    return Response.json(
      { error: "Server error" },
      { status: 500 }
    );

  }
}