import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DesignPortfolio } from './design-portfolio';

describe('DesignPortfolio', () => {
  let component: DesignPortfolio;
  let fixture: ComponentFixture<DesignPortfolio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DesignPortfolio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DesignPortfolio);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
