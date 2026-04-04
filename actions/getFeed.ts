"use server";

import { appendAPIKey, IAppendAPIKeyOptions } from "@/lib/append-key";
import { routes } from "@/providers/neo-ws";
import { Asteroid, NeoFeed } from "@/types/neo-ws-types";

export async function getNeoFeed(options?: IAppendAPIKeyOptions) {
  const res = await fetch(await appendAPIKey(routes.feed, options));

  if (!res.ok) throw new Error(await res.text());

  const { near_earth_objects }: NeoFeed = await res.json();

  const asteroids: Asteroid[] = [];

  for (const [, objects] of Object.entries(near_earth_objects)) {
    for (const asteroid of objects) {
      const approach = asteroid.close_approach_data[0];

      asteroids.push({
        // Identificación
        id: asteroid.id,
        name: asteroid.name,

        closeApproachData: asteroid.close_approach_data.map((approachData) => ({
          closeApproachDate: new Date(
            approachData.epoch_date_close_approach,
          ).toISOString(),
          relativeVelocity: {
            kilometersPerSecond: parseFloat(
              approachData.relative_velocity.kilometers_per_second,
            ),
            kilometersPerHour: parseFloat(
              approachData.relative_velocity.kilometers_per_hour,
            ),
          },
          missDistance: {
            astronomical: parseFloat(approachData.miss_distance.astronomical),
            lunar: parseFloat(approachData.miss_distance.lunar),
            kilometers: parseFloat(approachData.miss_distance.kilometers),
            miles: parseFloat(approachData.miss_distance.miles),
          },
          orbitingBody: approachData.orbiting_body,
        })),

        // Metadatos para UI
        metadata: {
          isPotentiallyHazardous: asteroid.is_potentially_hazardous_asteroid,
          isSentryObject: asteroid.is_sentry_object,
          missDistance: {
            km: parseFloat(approach.miss_distance.kilometers),
            astronomical: parseFloat(approach.miss_distance.astronomical),
            lunar: parseFloat(approach.miss_distance.lunar),
          },
          absoluteMagnitude: asteroid.absolute_magnitude_h,
          estimatedDiameter: {
            min: asteroid.estimated_diameter.kilometers.estimated_diameter_min,
            max: asteroid.estimated_diameter.kilometers.estimated_diameter_max,
          },
        },
      });
    }
  }

  asteroids.sort(
    (a, b) =>
      Number(b.metadata.isPotentiallyHazardous) -
      Number(a.metadata.isPotentiallyHazardous),
  );

  return {
    asteroids,
    metadata: {
      totalCount: asteroids.length,
      hazardousCount: asteroids.filter((a) => a.metadata.isPotentiallyHazardous)
        .length,
      sentryCount: asteroids.filter((a) => a.metadata.isSentryObject).length,
    },
  };
}
