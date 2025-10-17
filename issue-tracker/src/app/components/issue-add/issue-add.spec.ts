import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IssueAdd } from './issue-add';

describe('IssueAdd', () => {
  let component: IssueAdd;
  let fixture: ComponentFixture<IssueAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IssueAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IssueAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
