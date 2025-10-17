import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import {
  selectAllIssues,
  selectLoading,
  selectError,
} from '../../store/issue.selectors';
import * as IssueActions from '../../store/issue.actions';
import { BehaviorSubject, combineLatest, Observable } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import { Issue, IssueStatus } from '../../core/models/issue-models';

@Component({
  selector: 'app-issue-list',
  imports: [CommonModule, FormsModule, IssueList],
  standalone: true,
  templateUrl: './issue-list.html',
  styleUrls: ['./issue-list.css'],
})
export class IssueList {
  issues$ = this.store.select(selectAllIssues);
  loading$ = this.store.select(selectLoading);
  error$ = this.store.select(selectError);

  search$ = new BehaviorSubject('');
  statusFilter$ = new BehaviorSubject('');

  searchText = '';
  selectedStatus = '';
  statuses = Object.values(IssueStatus);

  filteredIssues$: Observable<Issue[]> = combineLatest([
    this.issues$,
    this.search$.pipe(debounceTime(300)),
    this.statusFilter$,
  ]).pipe(
    map(([issues, search, status]) =>
      issues.filter(
        (i) =>
          (!status || i.status === status) &&
          (!search || i.title.toLowerCase().includes(search.toLowerCase()))
      )
    )
  );

  constructor(private store: Store) {
    this.store.dispatch(IssueActions.loadIssues());
  }
}
