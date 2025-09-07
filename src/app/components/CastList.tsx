import Image from 'next/image';

interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

export default function CastList({ cast }: { cast: CastMember[] }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Top Billed Cast</h2>
        <div className="flex overflow-x-auto gap-6 pb-4">        
          {cast.slice(0, 10).map((actor) => ( // The top 10 actors
          <div key={actor.id} className="flex-shrink-0 w-36 bg-gray-800 rounded-lg shadow-lg">
            <div className="relative h-44 w-full">
              <Image
                src={
                  actor.profile_path
                    ? `https://image.tmdb.org/t/p/w500${actor.profile_path}`
                    : '/placeholder-avatar.png'
                }
                alt={actor.name}
                fill
                style={{ objectFit: 'cover' }}
                className="rounded-t-lg"
              />
            </div>
            <div className="p-2">
              <p className="font-bold text-white text-sm">{actor.name}</p>
              <p className="text-gray-400 text-xs">{actor.character}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}