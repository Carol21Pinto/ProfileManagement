export default function SkillsSection({ skills }: any) {

  if (!skills || skills.length === 0) return null;

  return (

    <div className="flex justify-center mt-16 px-4">

      <div
        className="
        bg-gray-100
        border
        border-gray-200
        rounded-2xl
        px-4 md:px-8
        py-4 md:py-6
        flex
        gap-4 md:gap-8
        flex-wrap
        justify-center
        text-xs md:text-sm
        font-medium
        text-gray-700
        max-w-5xl
        "
      >

        {skills.map((skill: string, index: number) => (

          <span key={index}>
            {skill}
          </span>

        ))}

      </div>

    </div>

  );
}