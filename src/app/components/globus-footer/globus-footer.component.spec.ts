import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GlobusFooterComponent } from './globus-footer.component';

describe('GlobusFooterComponent', () => {
  let component: GlobusFooterComponent;
  let fixture: ComponentFixture<GlobusFooterComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GlobusFooterComponent]
    });
    fixture = TestBed.createComponent(GlobusFooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
