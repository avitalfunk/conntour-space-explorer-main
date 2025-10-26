export type Source = {
  id: number;
  name: string;
  type: string;
  launch_date: string;
  description: string;
  image_url?: string | null;
  status: string;
};

export type SearchItem = Source & {
  score: number;
};

export type SearchRecord = {
  id: string;
  query: string;
  results: SearchItem[];
  createdAt: string;
};
