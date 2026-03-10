export default function ProfileHero({ profile }: any) {

  return (

    <section className="relative">

      {/* ORANGE BANNER */}
      <div className="h-60 md:h-64 bg-gradient-to-r from-orange-400 to-red-500 relative">

        {/* BACK BUTTON */}
        <div className="absolute top-4 left-4 md:top-6 md:left-6">

          <a
            href="/"
            className="
            px-3 py-1.5
            md:px-4 md:py-2
            bg-white
            text-orange-600
            rounded-lg
            text-xs md:text-sm
            shadow
            hover:bg-gray-100
            transition
            "
          >
            ← Back Home
          </a>

        </div>

        {/* CONTACT + RESUME */}
        <div
          className="
          absolute
          bottom-22
          w-full
          px-6 md:px-10
          flex
          flex-col md:flex-row
          items-center
          md:justify-between
          gap-4
          text-white
          text-sm
          "
        >

          <div className="flex gap-6">
            <span>✉ Email</span>
            <span>📞 Phone</span>
          </div>

          <a
            href={profile.resume}
            download
            className="
            border border-white
            px-5 py-2
            rounded-full
            hover:bg-white hover:text-orange-500
            transition
            "
          >
            ⬇ Download Resume
          </a>

        </div>

      </div>

      {/* PROFILE IMAGE */}
      <div className="absolute left-1/2 -translate-x-1/2 -bottom-12 md:-bottom-14">

        <div className="p-1 border-4 border-white rounded-full shadow-lg">

          <img
            src={profile.avatar}
            className="
            w-28 h-28
            md:w-36 md:h-36
            rounded-full
            object-cover
            "
          />

        </div>

      </div>

    </section>
  );
}