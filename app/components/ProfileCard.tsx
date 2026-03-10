"use client";

import { useRouter } from "next/navigation";

export default function ProfileCard({ profile }: any) {

  const router = useRouter();

  return (

    <div
      onClick={() => router.push(`/profile/${profile._id}`)}
      className="
      bg-white
      rounded-2xl
      shadow-md
      overflow-hidden
      hover:shadow-xl
      transition
      cursor-pointer
      "
    >

      {/* Header */}
      <div className="bg-gradient-to-r from-orange-400 to-orange-500 h-24 md:h-28 relative">

        <img
          src={profile.avatar}
          alt={profile.name}
          className="
          w-20 h-20
          md:w-24 md:h-24
          rounded-full
          border-4 border-white
          absolute
          left-1/2
          -bottom-10 md:-bottom-12
          transform
          -translate-x-1/2
          shadow-md
          object-cover
          "
        />

      </div>

      {/* Content */}
      <div className="pt-14 md:pt-16 pb-6 text-center px-4 md:px-6">

        <h2 className="text-lg md:text-xl font-semibold text-gray-800">
          {profile.name}
        </h2>

        <p className="text-gray-500 text-xs md:text-sm mt-1">
          {profile.gender} | {profile.age} | {profile.pronouns}
        </p>

        {/* Resume Button */}
        <a
          href={profile.resume}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="
          inline-flex
          items-center
          gap-2
          mt-4
          px-4 py-2
          md:px-5 md:py-2
          bg-gray-100
          rounded-full
          text-xs md:text-sm
          hover:bg-gray-200
          transition
          "
        >
          ⬇ Download My Resume
        </a>

      </div>

    </div>

  );
}