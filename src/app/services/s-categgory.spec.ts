import { TestBed } from '@angular/core/testing';

import { SCateggory } from './s-categgory';

describe('SCateggory', () => {
  let service: SCateggory;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SCateggory);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
