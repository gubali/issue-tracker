// src/app/store/issue.selectors.ts
import { createFeatureSelector, createSelector } from '@ngrx/store';
import { IssueState } from './issue.reducer';

export const selectIssueState = createFeatureSelector<IssueState>('issues');

export const selectAllIssues = createSelector(
  selectIssueState,
  (state) => state.issues
);

export const selectLoading = createSelector(
  selectIssueState,
  (state) => state.loading
);

export const selectError = createSelector(
  selectIssueState,
  (state) => state.error
);
