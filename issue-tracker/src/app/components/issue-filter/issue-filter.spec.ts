import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IssueFilter } from './issue-filter';

describe('IssueFilter', () => {
  let component: IssueFilter;
  let fixture: ComponentFixture<IssueFilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IssueFilter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IssueFilter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
