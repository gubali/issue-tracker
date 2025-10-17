import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Issue, IssueStatus } from '../core/models/issue-models';

@Injectable({ providedIn: 'root' })
export class InMemoryDataService implements InMemoryDbService {
  createDb() {
    const issues: Issue[] = [
      {
        id: 1,
        title: 'Issue 1',
        description: 'Desc 1',
        status: IssueStatus.Open,
      },
      {
        id: 2,
        title: 'Issue 2',
        description: 'Desc 2',
        status: IssueStatus.InProgress,
      },
    ];
    return { issues };
  }
}
