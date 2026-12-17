import { HttpEventType, HttpInterceptorFn } from '@angular/common/http';
import { tap } from 'rxjs';

export const tokenHeaderInterceptor: HttpInterceptorFn = (req, next) => {
  console.log(`[Outgoing request for] : ${req.url}`);
  return next(req).pipe(
    tap({
      next: (res) => {
        if (res.type === HttpEventType.Response) {
          console.log(`[Incoming response for]: ${res.url}\n[Response body]:`, res.body);
        }
      },
    }),
  );
};
