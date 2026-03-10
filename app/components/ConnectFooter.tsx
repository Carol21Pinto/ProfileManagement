export default function ConnectFooter({ profile }: any) {

  return (

    <section className="bg-gray-100 py-20">

      <div className="max-w-5xl mx-auto">

        {/* ORANGE GRADIENT BOX */}
        <div className="bg-gradient-to-r from-orange-400 to-red-500 rounded-2xl text-white py-16 text-center shadow-lg">

          <h2 className="text-3xl font-bold">
            Connect with {profile.name}
          </h2>

          <a
            href={profile.resume}
            download
            className="
            inline-flex
            items-center
            gap-2
            mt-6
            px-8
            py-3
            bg-white
            text-orange-600
            rounded-full
            font-semibold
            hover:bg-gray-100
            transition
            "
            >
            ⬇ Download My Resume
            </a>

        </div>

        {/* CONTACT ROW */}
        <div className="mt-10 flex justify-between text-gray-600 text-sm px-6">

          <div className="flex gap-6">
            <span>✉ Email</span>
            <span>📞 Phone</span>
          </div>

          <div className="flex gap-4">

            <a
              href={profile.github}
              className="px-4 py-1 border rounded-lg hover:bg-gray-200"
            >
              GitHub
            </a>

            <a
              href={profile.linkedin}
              className="px-4 py-1 border rounded-lg hover:bg-gray-200"
            >
              LinkedIn
            </a>

          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="text-center text-gray-400 text-xs mt-6">
          © 2024 MAHE BLRU
        </div>

      </div>

    </section>

  );
}