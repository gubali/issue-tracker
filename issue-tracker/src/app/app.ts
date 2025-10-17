import { Component } from '@angular/core';
//import { RouterOutlet } from '@angular/router';
import { IssueList } from './components/issue-list/issue-list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { IssueAdd } from './components/issue-add/issue-add';
@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    IssueList,
    IssueAdd,
  ],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'issue-tracker';
}
