import { getNeoFeed } from "@/actions/getFeed";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IAppendAPIKeyOptions } from "@/lib/append-key";
import AsteroidList from "./_components/AsteroidList";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const { startDate, endDate } = await searchParams;
  let options: IAppendAPIKeyOptions | undefined;

  if (startDate && endDate) {
    options = { startDate, endDate };
  }

  const result = await getNeoFeed(options);

  return (
    <div className="flex flex-col w-full items-center justify-center">
      <h1 className="text-8xl font-extralight">Asteria</h1>
      <p className="mb-8">
        Una amigable página web para visualizar asteroides de la NASA usando{" "}
        <a href="https://cneos.jpl.nasa.gov/" target="_blank">
          NeoWS
        </a>
      </p>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-center">Resumen de asteroides</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent>
                <h3 className="text-3xl">{result.metadata.totalCount}</h3>
                <p>En total listados</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <h3 className="text-3xl">{result.metadata.hazardousCount}</h3>
                <p>Potencialmente peligrosos</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <h3 className="text-3xl">{result.metadata.sentryCount}</h3>
                <p>En monitoreo</p>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">Todos</TabsTrigger>
          <TabsTrigger value="hazardous">Peligrosos</TabsTrigger>
          <TabsTrigger value="sentry">Monitoreados</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="w-full">
          <AsteroidList asteroids={result.asteroids} />
        </TabsContent>
        <TabsContent value="hazardous" className="w-full">
          <Card>
            <CardHeader>
              <CardTitle>Analytics</CardTitle>
              <CardDescription>
                Track performance and user engagement metrics. Monitor trends
                and identify growth opportunities.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Page views are up 25% compared to last month.
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="sentry" className="w-full">
          <Card>
            <CardHeader>
              <CardTitle>Reports</CardTitle>
              <CardDescription>
                Generate and download your detailed reports. Export data in
                multiple formats for analysis.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              You have 5 reports ready and available to export.
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
