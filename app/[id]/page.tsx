import { getDetails } from "@/actions/getDetails";
import {
  Activity,
  AlertTriangle,
  Calendar,
  ChevronRight,
  ExternalLink,
  Globe,
  Orbit,
  Zap,
  Weight,
  Target,
  Maximize2,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

async function AsteroidDetails({
  params,
}: {
  params: Promise<Record<"id", string>>;
}) {
  const { id } = await params;
  const data = await getDetails(id);
  const primaryApproach = data.closeApproachData[0];

  const avgDiameter =
    (data.metadata.estimatedDiameter.min +
      data.metadata.estimatedDiameter.max) /
    2;
  const radius = avgDiameter / 2;
  const volume = (4 / 3) * Math.PI * Math.pow(radius, 3);
  const density = 3000; // Densidad estándar kg/m^3
  const mass = volume * density;
  const velocityMs =
    primaryApproach.relativeVelocity.kilometersPerSecond * 1000;
  const energyJoules = 0.5 * mass * Math.pow(velocityMs, 2);
  const energyMegatons = energyJoules / 4.184e15;

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8 bg-background text-foreground">
      <header className="flex flex-col md:flex-row justify-between items-start gap-6 border-b border-border pb-8">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-4xl tracking-tight sm:text-5xl uppercase italic font-black">
              {data.name}
            </h1>
            {data.metadata.isSentryObject && (
              <Badge
                variant="secondary"
                className="bg-amber-500/10 text-amber-600 border-amber-500/20 px-3"
              >
                Sentry Object
              </Badge>
            )}
          </div>
          <div className="flex flex-wrap gap-4 text-muted-foreground items-center font-medium">
            <span className="flex items-center gap-2 bg-secondary px-3 py-1 rounded-md text-xs">
              <Orbit className="w-3.5 h-3.5 text-primary" />{" "}
              {data.orbitalData.orbitClass.type}
            </span>
            <span className="text-xs font-mono opacity-80 underline underline-offset-4 decoration-primary/30">
              REF: {data.designation}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <Button
            variant="outline"
            asChild
            size="lg"
            className="rounded-xl hover:bg-secondary transition-colors"
          >
            <a href={data.metadata.nasaJplUrl} target="_blank" rel="noreferrer">
              JPL Database <ExternalLink className="ml-2 w-4 h-4" />
            </a>
          </Button>
          {data.metadata.isPotentiallyHazardous && (
            <div className="inline-flex items-center rounded-xl bg-destructive px-4 py-2 text-sm font-bold text-destructive-foreground shadow-lg shadow-destructive/20 ring-1 ring-destructive/50">
              <AlertTriangle className="mr-2 h-5 w-5 animate-pulse" />
              Riesgo de Impacto
            </div>
          )}
        </div>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Diámetro Máximo"
          value={`${Math.round(data.metadata.estimatedDiameter.max)} m`}
          description={`Mínimo: ${Math.round(data.metadata.estimatedDiameter.min)} m`}
          icon={<Maximize2 className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard
          title="Velocidad Relativa"
          value={`${primaryApproach.relativeVelocity.kilometersPerSecond.toFixed(2)} km/s`}
          description={`${primaryApproach.relativeVelocity.kilometersPerHour.toLocaleString()} km/h`}
          icon={<Activity className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard
          title="Distancia (LD)"
          value={`${primaryApproach.missDistance.lunar.toFixed(2)}`}
          description={`${primaryApproach.missDistance.kilometers.toLocaleString()} km`}
          icon={<Globe className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard
          title="Periodo Orbital"
          value={`${Math.round(data.orbitalData.orbitalPeriod)} d`}
          description={`Obs: ${data.orbitalData.observationsUsed}`}
          icon={<Calendar className="h-4 w-4 text-muted-foreground" />}
        />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 shadow-sm border-muted-foreground/10 overflow-hidden">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-bold">
              Cronología de Encuentros
            </CardTitle>
            <CardDescription>
              Datos históricos y predictivos de aproximación a cuerpos celestes.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-137.5 w-full rounded-none border-t">
              <Table>
                <TableHeader className="bg-muted/40 sticky top-0 z-10">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-6 font-bold text-foreground">
                      Fecha
                    </TableHead>
                    <TableHead className="font-bold text-foreground">
                      Cuerpo
                    </TableHead>
                    <TableHead className="text-right pr-6 font-bold text-foreground">
                      Distancia (LD)
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.closeApproachData.map((approach, i) => (
                    <TableRow
                      key={i}
                      className="group hover:bg-primary/5 transition-colors border-b"
                    >
                      <TableCell className="pl-6 py-4 font-mono text-xs">
                        {new Intl.DateTimeFormat("es-ES", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        }).format(new Date(approach.closeApproachDate))}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className="capitalize font-medium px-2 py-0"
                        >
                          {approach.orbitingBody}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right pr-6 font-bold text-primary/80">
                        {approach.missDistance.lunar.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* SIDEBAR */}
        <div className="space-y-6">
          <Card className="shadow-sm border-primary/10">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <ChevronRight className="w-4 h-4 text-primary" /> Geometría
                Orbital
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-[11px] text-muted-foreground leading-relaxed p-3 rounded bg-muted/50 border-l-2 border-primary">
                <strong>Clase {data.orbitalData.orbitClass.type}:</strong>{" "}
                {data.orbitalData.orbitClass.description}
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <OrbitalMetric
                  label="Excentricidad"
                  value={data.orbitalData.eccentricity.toFixed(4)}
                />
                <OrbitalMetric
                  label="Inclinación"
                  value={`${data.orbitalData.inclination.toFixed(2)}°`}
                />
                <OrbitalMetric
                  label="Aphelion"
                  value={`${data.orbitalData.aphelionDistance.toFixed(3)} AU`}
                />
                <OrbitalMetric
                  label="Perihelion"
                  value={`${data.orbitalData.perihelionDistance.toFixed(3)} AU`}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-amber-500/20 bg-amber-500/2 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2 text-amber-700 dark:text-amber-500 font-bold">
                <Zap className="w-4 h-4" /> Impacto Teórico
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-1 group">
                <p className="text-[10px] uppercase font-black text-muted-foreground tracking-widest flex items-center gap-2">
                  <Weight className="w-3 h-3" /> Masa Estimada
                </p>
                <p className="text-xl font-bold font-mono">
                  {mass.toExponential(2)}{" "}
                  <span className="text-xs font-normal">kg</span>
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-black text-muted-foreground tracking-widest flex items-center gap-2">
                  <Target className="w-3 h-3" /> Energía Cinética
                </p>
                <p className="text-2xl font-black text-primary font-mono tracking-tighter">
                  {energyMegatons.toFixed(2)}{" "}
                  <span className="text-sm font-normal">Mt TNT</span>
                </p>
              </div>
              <Alert className="py-2 px-3 border-none bg-amber-500/10">
                <AlertDescription className="text-[11px] font-medium leading-snug">
                  Un impacto liberaría energía equivalente a{" "}
                  {Math.round(energyMegatons / 0.015).toLocaleString()} bombas
                  de Hiroshima.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          <Alert className="rounded-xl border-primary/20 bg-primary/5">
            <Activity className="h-4 w-4" />
            <AlertTitle className="text-[10px] font-black uppercase tracking-widest text-primary/70 mb-2">
              Índice de Incertidumbre
            </AlertTitle>
            <AlertDescription className="text-4xl font-black font-mono tracking-tighter">
              {data.orbitalData.orbitUncertainty}
            </AlertDescription>
          </Alert>
        </div>
      </div>
    </div>
  );
}

export default AsteroidDetails;

const StatCard = ({ title, value, description, icon }: any) => {
  return (
    <Card className="shadow-sm border-muted-foreground/10">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          {title}
        </CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold tracking-tight">{value}</div>
        <p className="text-[11px] text-muted-foreground font-medium mt-0.5">
          {description}
        </p>
      </CardContent>
    </Card>
  );
};

const OrbitalMetric = ({ label, value }: { label: string; value: string }) => (
  <div className="space-y-0.5">
    <p className="text-[10px] uppercase font-bold text-muted-foreground/70 tracking-tight">
      {label}
    </p>
    <p className="text-sm font-mono font-bold border-b border-border/50 pb-1">
      {value}
    </p>
  </div>
);
