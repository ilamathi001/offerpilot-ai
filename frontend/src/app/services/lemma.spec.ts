import { TestBed } from '@angular/core/testing';

import { Lemma } from './lemma';

describe('Lemma', () => {
  let service: Lemma;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Lemma);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
