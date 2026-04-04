import { Asteroid } from "@/types/neo-ws-types";
import AsteroidCard from "./AsteroidCard";

interface Props {
  asteroids: Asteroid[];
}

function AsteroidList({ asteroids }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
      {asteroids.map((asteroid) => (
        <AsteroidCard key={asteroid.id} asteroid={asteroid} />
      ))}
    </div>
  );
}

export default AsteroidList;
