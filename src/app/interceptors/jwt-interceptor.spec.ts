import { TestBed } from '@angular/core/testing';
import { HttpRequest, HttpHandlerFn, HttpEvent } from '@angular/common/http';
import { jwtInterceptor } from './jwt-interceptor';

describe('jwtInterceptor', () => {

  beforeEach(() => {
    TestBed.configureTestingModule({});
    localStorage.clear();
  });

  it('should add Authorization header when token exists', () => {
    localStorage.setItem('token', 'fake-jwt-token');

    const req = new HttpRequest('GET', '/api/test');

    const next: HttpHandlerFn = (request): any => {
      expect(request.headers.get('Authorization'))
        .toBe('Bearer fake-jwt-token');
      return {};
    };

    jwtInterceptor(req, next);
  });

  it('should NOT add Authorization header when token does not exist', () => {
    const req = new HttpRequest('GET', '/api/test');

    const next: HttpHandlerFn = (request): any => {
      expect(request.headers.has('Authorization')).toBeFalsy();
      return {};
    };

    jwtInterceptor(req, next);
  });
});
