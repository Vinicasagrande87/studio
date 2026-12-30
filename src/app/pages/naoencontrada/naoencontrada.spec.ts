import { RESPONSE_INIT } from '@angular/core';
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

  it('responde 404 no servidor', () => {
    const resposta: ResponseInit = { status: 200 };
    TestBed.resetTestingModule().configureTestingModule({
      imports: [Naoencontrada],
      providers: [provideRouter([]), { provide: RESPONSE_INIT, useValue: resposta }],
    });
    TestBed.createComponent(Naoencontrada);
    expect(resposta.status).toBe(404);
  });
});
