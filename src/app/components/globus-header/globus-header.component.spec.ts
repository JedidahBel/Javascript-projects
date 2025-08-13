import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GlobusHeaderComponent } from './globus-header.component';

describe('GlobusHeaderComponent', () => {
  let component: GlobusHeaderComponent;
  let fixture: ComponentFixture<GlobusHeaderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GlobusHeaderComponent]
    });
    fixture = TestBed.createComponent(GlobusHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
