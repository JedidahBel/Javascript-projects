import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SummitHeaderComponent } from './summit-header.component';

describe('SummitHeaderComponent', () => {
  let component: SummitHeaderComponent;
  let fixture: ComponentFixture<SummitHeaderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SummitHeaderComponent]
    });
    fixture = TestBed.createComponent(SummitHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
