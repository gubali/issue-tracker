// src/app/store/issue.reducer.ts
import { createReducer, on } from '@ngrx/store';
import * as IssueActions from './issue.actions';
import { Issue } from '../core/models/issue-models';

export interface IssueState {
  issues: Issue[];
  loading: boolean;
  error: any;
}

export const initialState: IssueState = {
  issues: [],
  loading: false,
  error: null,
};

export const issueReducer = createReducer(
  initialState,
  on(IssueActions.loadIssues, (state) => ({ ...state, loading: true })),
  on(IssueActions.loadIssuesSuccess, (state, { issues }) => ({
    ...state,
    loading: false,
    issues,
  })),
  on(IssueActions.loadIssuesFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(IssueActions.addIssue, (state, { issue }) => ({
    ...state,
    issues: [...state.issues, issue],
  })),
  on(IssueActions.updateIssue, (state, { issue }) => ({
    ...state,
    issues: state.issues.map((i) => (i.id === issue.id ? issue : i)),
  })),
  on(IssueActions.deleteIssue, (state, { id }) => ({
    ...state,
    issues: state.issues.filter((i) => i.id !== id),
  }))
);
