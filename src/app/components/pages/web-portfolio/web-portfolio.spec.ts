import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WebPortfolio } from './web-portfolio';

describe('WebPortfolio', () => {
  let component: WebPortfolio;
  let fixture: ComponentFixture<WebPortfolio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WebPortfolio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WebPortfolio);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
