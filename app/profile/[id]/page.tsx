import { connectDB } from "@/lib/mongodb";
import Profile from "@/models/Profile";
import ProfileHero from "@/app/components/ProfileHero";
import SkillsSection from "@/app/components/SkillsSection";
import ProjectsSection from "@/app/components/ProjectsSection";
import VideoSection from "@/app/components/VideoSection";
import ConnectFooter from "@/app/components/ConnectFooter";

async function getProfile(id: string) {

  await connectDB();

  const profile = await Profile.findById(id);

  if (!profile) return null;

  return JSON.parse(JSON.stringify(profile));
}

export default async function ProfilePage(props: {
  params: Promise<{ id: string }>;
}) {

  const { id } = await props.params;

  const profile = await getProfile(id);

  if (!profile) {
    return <div>Profile not found</div>;
  }

  return (

    <main className="bg-gray-100 min-h-screen">

      <ProfileHero profile={profile} />

      <section className="text-center pt-20 md:pt-24 pb-4">

        <h1 className="text-2xl md:text-4xl font-bold text-gray-800">
          {profile.name}
        </h1>

        <p className="text-gray-600 mt-2 text-sm md:text-base">
          {profile.gender} | {profile.age} | {profile.pronouns}
        </p>

        <a
          href="#visual-resume"
          className="
          inline-flex
          items-center
          gap-2
          mt-6
          px-4 py-2
          md:px-6 md:py-3
          text-sm md:text-base
          bg-orange-500
          text-white
          rounded-full
          hover:bg-orange-600
          transition
          "
        >
          ▶ Watch my Visual Resume Now
        </a>

      </section>

      <div className="max-w-6xl mx-auto px-4 md:px-8 mt-6">
        <SkillsSection skills={profile.skills || []} />
      </div>

      <section className="
        max-w-4xl
        mx-auto
        text-center
        mt-8 md:mt-10
        text-gray-600
        leading-relaxed
        px-4 md:px-6
        text-sm md:text-base
      ">

        <p>{profile.about}</p>

        {profile.about2 && (
          <p className="mt-4 md:mt-6">
            {profile.about2}
          </p>
        )}

      </section>

      <div className="max-w-4xl mx-auto border-t border-gray-200 mt-10 md:mt-12"></div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 mt-12 md:mt-16">
        <ProjectsSection projects={profile.projects || []} />
      </div>

      {profile.video && (

        <div
          id="visual-resume"
          className="max-w-6xl mx-auto px-4 md:px-8 mt-12 md:mt-16"
        >

          <VideoSection video={profile.video} />

        </div>

      )}

      <ConnectFooter profile={profile} />

    </main>

  );
}