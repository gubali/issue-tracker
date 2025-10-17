// import { Injectable } from '@angular/core';
// import { Actions, createEffect, ofType } from '@ngrx/effects';
// import * as IssueActions from './issue.actions';
// import { of } from 'rxjs';
// import { catchError, map, mergeMap } from 'rxjs/operators';
// import { IssueService } from '../core/service/issue-service';

// @Injectable()
// export class IssueEffects {
//   constructor(private actions$: Actions, private service: IssueService) {
//     console.log('actions$', this.actions$);
//     console.log('service', this.service);
//   }

//   loadIssues$ = createEffect(() =>
//     this.actions$.pipe(
//       ofType(IssueActions.loadIssues),
//       mergeMap(() =>
//         this.service.getIssues().pipe(
//           map((issues) => IssueActions.loadIssuesSuccess({ issues })),
//           catchError((error) => of(IssueActions.loadIssuesFailure({ error })))
//         )
//       )
//     )
//   );
//   // loadIssues$ = createEffect(
//   //   () =>
//   //     this.actions$.pipe(
//   //       map((action) => {
//   //         console.log('[EFFECT SEES ACTION]:', action);
//   //       })
//   //     ),
//   //   { dispatch: false }
//   // );
//   // addIssue$ = createEffect(() =>
//   //   this.actions$.pipe(
//   //     ofType(IssueActions.addIssue),
//   //     mergeMap(({ issue }) =>
//   //       this.service.addIssue(issue).pipe(
//   //         map((issue) => IssueActions.addIssueSuccess({ issue })),
//   //         catchError((error) => of(IssueActions.addIssueFailure({ error })))
//   //       )
//   //     )
//   //   )
//   // );

//   // updateIssue$ = createEffect(() =>
//   //   this.actions$.pipe(
//   //     ofType(IssueActions.updateIssue),
//   //     mergeMap(({ issue }) =>
//   //       this.service.updateIssue(issue).pipe(
//   //         map((issue) => IssueActions.updateIssueSuccess({ issue })),
//   //         catchError((error) => of(IssueActions.updateIssueFailure({ error })))
//   //       )
//   //     )
//   //   )
//   // );

//   // deleteIssue$ = createEffect(() =>
//   //   this.actions$.pipe(
//   //     ofType(IssueActions.deleteIssue),
//   //     mergeMap(({ id }) =>
//   //       this.service.deleteIssue(id).pipe(
//   //         map(() => IssueActions.deleteIssueSuccess({ id })),
//   //         catchError((error) => of(IssueActions.deleteIssueFailure({ error })))
//   //       )
//   //     )
//   //   )
//   // );
// }
// src/app/store/issue.effects.ts
import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as IssueActions from './issue.actions';
import { mergeMap, map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { Issue } from '../core/models/issue-models';
import { IssueService } from '../core/service/issue-service';

@Injectable()
export class IssueEffects {
  loadIssues$ = createEffect(() =>
    this.actions$.pipe(
      ofType(IssueActions.loadIssues),
      mergeMap(() =>
        this.issueService.getIssues().pipe(
          map((issues: Issue[]) => IssueActions.loadIssuesSuccess({ issues })),
          catchError((error) => of(IssueActions.loadIssuesFailure({ error })))
        )
      )
    )
  );

  constructor(private actions$: Actions, private issueService: IssueService) {}
}
