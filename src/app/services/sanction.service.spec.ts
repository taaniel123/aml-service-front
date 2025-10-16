import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { SanctionService, SanctionedPerson } from './sanction.service';

describe('SanctionService', () => {
  let service: SanctionService;
  let http: HttpTestingController;
  const baseUrl = '/api/v1/sanctioned-persons';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        SanctionService,
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(SanctionService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('getAll should issue GET and return list', () => {
    const mock: SanctionedPerson[] = [
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' }
    ];
    let result: SanctionedPerson[] | undefined;

    service.getAll().subscribe(r => result = r);
    const req = http.expectOne(baseUrl);
    expect(req.request.method).toBe('GET');
    req.flush(mock);

    expect(result).toEqual(mock);
  });

  it('checkName should issue GET with name param', () => {
    let exists: boolean | undefined;
    service.checkName('Alice').subscribe(r => exists = r);

    const req = http.expectOne(r => r.url === `${baseUrl}/check`);
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('name')).toBe('Alice');
    req.flush(true);

    expect(exists).toBeTrue();
  });

  it('add should POST name and return id number', () => {
    let newId: number | undefined;
    service.add('Charlie').subscribe(id => newId = id);

    const req = http.expectOne(baseUrl);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ name: 'Charlie' });
    req.flush(42);

    expect(newId).toBe(42);
  });

  it('update should PUT name and return updated entity', () => {
    const updated: SanctionedPerson = { id: 7, name: 'Delta' };
    let result: SanctionedPerson | undefined;

    service.update(7, 'Delta').subscribe(r => result = r);

    const req = http.expectOne(`${baseUrl}/7`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual({ name: 'Delta' });
    req.flush(updated);

    expect(result).toEqual(updated);
  });

  it('delete should send DELETE', () => {
    let completed = false;
    service.delete(9).subscribe(() => completed = true);

    const req = http.expectOne(`${baseUrl}/9`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);

    expect(completed).toBeTrue();
  });

  it('should propagate HTTP errors', () => {
    const errorResponse = { status: 500, statusText: 'Server Error' };
    let caught: unknown;
    service.getAll().subscribe({
      next: () => fail('expected error'),
      error: e => caught = e
    });

    const req = http.expectOne(baseUrl);
    req.flush({ message: 'boom' }, errorResponse);

    expect(caught).toBeTruthy();
  });
});
