export interface CommitDetail {
  hash: string;
  shortHash: string;
  subject: string;
  authorName: string;
  date: string;
  body?: string;
  changedFiles: string[];
  diff: string;
}