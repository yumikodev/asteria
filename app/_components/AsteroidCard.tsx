import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Asteroid } from "@/types/neo-ws-types";
import {
  GaugeIcon,
  RulerIcon,
  CalendarIcon,
  RulerDimensionLineIcon,
} from "lucide-react";
import Link from "next/link";

interface Props {
  asteroid: Asteroid;
}

function AsteroidCard({ asteroid }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-1">
          {asteroid.name}{" "}
          {asteroid.metadata.isPotentiallyHazardous ? (
            <Badge variant="destructive">Peligroso</Badge>
          ) : asteroid.metadata.isSentryObject ? (
            <Badge variant="outline">En monitoreo</Badge>
          ) : (
            <Badge variant="outline">No peligroso</Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="flex gap-2 items-center">
          <GaugeIcon className="size-4!" /> Velocidad: ~
          {asteroid.closeApproachData[0].relativeVelocity.kilometersPerHour.toFixed(
            2,
          )}{" "}
          km/h
        </p>
        <p className="flex gap-2 items-center">
          <RulerDimensionLineIcon className="size-4!" /> Distancia más cercana:
          ~{asteroid.closeApproachData[0].missDistance.kilometers.toFixed(2)} km
        </p>
        <p className="flex gap-2 items-center">
          <CalendarIcon className="size-4!" /> Fecha de acercamiento:{" "}
          {new Date(
            asteroid.closeApproachData[0].closeApproachDate,
          ).toLocaleDateString(navigator.language)}
        </p>
      </CardContent>
      <CardFooter>
        <Button>
          <Link href={asteroid.id}>Ver detalles</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

export default AsteroidCard;
