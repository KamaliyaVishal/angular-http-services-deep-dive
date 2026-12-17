import { HttpInterceptorFn } from '@angular/common/http';

export const tokenHeaderInterceptor: HttpInterceptorFn = (req, next) => {
  console.log(`[Outgoing request for] : ${req.url}`);
  return next(req);
};
