// src/app/store/issue.actions.ts
import { createAction, props } from '@ngrx/store';
import { Issue } from '../core/models/issue-models';

export const loadIssues = createAction('[Issue] Load Issues');
export const loadIssuesSuccess = createAction(
  '[Issue] Load Issues Success',
  props<{ issues: Issue[] }>()
);
export const loadIssuesFailure = createAction(
  '[Issue] Load Issues Failure',
  props<{ error: any }>()
);

export const addIssue = createAction(
  '[Issue] Add Issue',
  props<{ issue: Issue }>()
);
export const updateIssue = createAction(
  '[Issue] Update Issue',
  props<{ issue: Issue }>()
);
export const deleteIssue = createAction(
  '[Issue] Delete Issue',
  props<{ id: number }>()
);
