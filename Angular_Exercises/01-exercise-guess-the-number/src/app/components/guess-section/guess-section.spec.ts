import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuessSection } from './guess-section';

describe('GuessSection', () => {
  let component: GuessSection;
  let fixture: ComponentFixture<GuessSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuessSection],
    }).compileComponents();

    fixture = TestBed.createComponent(GuessSection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
