export interface IAppendAPIKeyOptions {
  startDate: string;
  endDate: string;
}

export function appendAPIKey(
  url: string,
  options?: IAppendAPIKeyOptions,
): Promise<string> {
  const searchParams = new URLSearchParams({
    api_key: process.env.API_KEY!,
  });

  if (options) {
    searchParams.append("start_date", options.startDate);
    searchParams.append("end_date", options.endDate);
  }

  return Promise.resolve(`${url}?${searchParams.toString()}`);
}
