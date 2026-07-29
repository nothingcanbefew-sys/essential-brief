type NewsCardProps = {
  title: string;
  time: string;
  image: string;
};

export default function NewsCard({
  title,
  time,
  image,
}: NewsCardProps) {
  return (
    <div className="overflow-hidden rounded-3xl bg-[#1A2234] border border-white/5 hover:scale-[1.02] transition duration-300">

      <img
        src={image}
        alt={title}
        className="h-56 w-full object-cover"
      />

      <div className="p-6">

        <h3 className="text-xl font-semibold text-white">
          {title}
        </h3>

        <p className="mt-2 text-gray-400">
          {time}
        </p>

      </div>

    </div>
  );
}