export default function VideoSection({ video }: any) {

  return (

    <section className="mt-16 px-4">

      <h2 className="text-xl md:text-2xl font-bold mb-6 text-center">
        Visual Resume
      </h2>

      <div className="aspect-video rounded-xl overflow-hidden shadow-lg">

        <iframe
          src={video}
          className="w-full h-full"
          allow="autoplay; encrypted-media"
          allowFullScreen
        />

      </div>

    </section>
  );
}