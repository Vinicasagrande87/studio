import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Naoencontrada } from './naoencontrada';

describe('Naoencontrada', () => {
  let component: Naoencontrada;
  let fixture: ComponentFixture<Naoencontrada>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Naoencontrada],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Naoencontrada);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
