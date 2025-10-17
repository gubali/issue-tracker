export enum IssueStatus {
  Open = 'open',
  InProgress = 'in-progress',
  Done = 'done',
}

export interface Issue {
  id: number;
  title: string;
  description: string;
  status: IssueStatus;
}
