import ProfileCard from "./components/ProfileCard";

async function getProfiles() {

  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    "http://localhost:3000";

  const res = await fetch(
    `${baseUrl}/api/profiles`,
    { cache: "no-store" }
  );

  return res.json();
}

export default async function Home() {

  const profiles = await getProfiles();

  return (

    <main className="px-4 py-8 md:p-10 bg-gray-100 min-h-screen">

      <h1 className="text-2xl md:text-4xl font-bold text-center mb-8 md:mb-10">
        Student Profiles
      </h1>

      <div
        className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        gap-6 md:gap-8
        max-w-6xl
        mx-auto
        "
      >

        {profiles.map((profile: any) => (

          <ProfileCard
            key={profile._id}
            profile={profile}
          />

        ))}

      </div>

    </main>

  );
}