export const endpoint = "https://api.nasa.gov/neo/rest/v1";

export const routes = {
  feed: `${endpoint}/feed`,
  details: (id: string) => `${endpoint}/neo/${id}`,
};
