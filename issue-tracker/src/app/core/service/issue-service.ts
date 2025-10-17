// src/app/services/issue.service.ts
import { Injectable } from '@angular/core';
import { of, Observable } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Issue, IssueStatus } from '../models/issue-models';

@Injectable({ providedIn: 'root' })
export class IssueService {
  private issues: Issue[] = [
    {
      id: 1,
      title: 'Login bug',
      description: 'Cannot login',
      status: IssueStatus.Open,
    },
    {
      id: 2,
      title: 'UI issue',
      description: 'Button not visible',
      status: IssueStatus.InProgress,
    },
    {
      id: 3,
      title: 'Crash on save',
      description: 'App crashes on save',
      status: IssueStatus.Done,
    },
  ];

  getIssues(): Observable<Issue[]> {
    return of(this.issues).pipe(delay(500));
  }

  addIssue(issue: Issue): Observable<Issue> {
    this.issues.push(issue);
    return of(issue).pipe(delay(300));
  }

  updateIssue(issue: Issue): Observable<Issue> {
    const index = this.issues.findIndex((i) => i.id === issue.id);
    if (index !== -1) this.issues[index] = issue;
    return of(issue).pipe(delay(300));
  }

  deleteIssue(id: number): Observable<number> {
    this.issues = this.issues.filter((i) => i.id !== id);
    return of(id).pipe(delay(300));
  }
}
