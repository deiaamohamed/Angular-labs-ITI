import { TestBed } from '@angular/core/testing';

import { SCourse } from './s-course';

describe('SCourse', () => {
  let service: SCourse;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SCourse);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
