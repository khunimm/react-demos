export interface SolutionItem {
  id: number;
  title: string;
  description: string;
}

export interface BusinessSolutionResponse {
  solutions: SolutionItem[];
}
