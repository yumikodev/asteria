import { getNeoFeed } from "@/actions/getFeed";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IAppendAPIKeyOptions } from "@/lib/append-key";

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
    <div className="flex flex-col w-full h-full items-center justify-center container mx-auto">
      <h1 className="text-8xl font-extralight">Asteria</h1>
      <p className="mb-8">
        Una amigable página web para visualizar asteroides de la NASA usando{" "}
        <a href="https://cneos.jpl.nasa.gov/" target="_blank">
          NeoWS
        </a>
      </p>

      <Card>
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
    </div>
  );
}
