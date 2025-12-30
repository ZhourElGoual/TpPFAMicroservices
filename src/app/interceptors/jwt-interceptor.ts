import { HttpInterceptorFn } from '@angular/common/http';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  
if (token && !req.url.endsWith('/api/register')) {
  req = req.clone({
    setHeaders: { Authorization: `Bearer ${token}` }
  });
}

  return next(req);
};


