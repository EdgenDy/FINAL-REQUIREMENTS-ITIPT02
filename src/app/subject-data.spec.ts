import { TestBed } from '@angular/core/testing';

import { SubjectData } from './subject-data';

describe('SubjectData', () => {
  let service: SubjectData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SubjectData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
