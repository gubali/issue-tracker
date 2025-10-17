import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { Store } from '@ngrx/store';
import { addIssue } from '../../store/issue.actions';
import * as IssueActions from '../../store/issue.actions';
import { Issue, IssueStatus } from '../../core/models/issue-models';
import { IssueState } from '../../store/issue.reducer';
interface AppState {
  issues: IssueState;
}
@Component({
  selector: 'app-issue-add',
  imports: [CommonModule, MatInputModule, MatButtonModule, FormsModule],
  standalone: true,
  templateUrl: './issue-add.html',
  styleUrl: './issue-add.css',
})
export class IssueAdd {
  @Input() issue!: Issue;
  statuses = Object.values(IssueStatus);

  constructor(private store: Store<AppState>) {}

  updateStatus() {
    this.store.dispatch(IssueActions.updateIssue({ issue: this.issue }));
  }

  deleteIssue() {
    this.store.dispatch(IssueActions.deleteIssue({ id: this.issue.id }));
  }
}
