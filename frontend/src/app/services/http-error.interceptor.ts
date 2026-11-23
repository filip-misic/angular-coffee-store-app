import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, throwError, timer } from 'rxjs';
import { catchError, retry} from 'rxjs/operators';

@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {
  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      retry({
        count: 2,
        delay: (error: HttpErrorResponse, retryCount: number) => {
          const isGet = request.method === 'GET';

          const isTemporaryError = 
          error.status === 0 ||
          (error.status >= 500 && error.status < 600);

          if (isGet && isTemporaryError) {
            return timer(1000 *retryCount);
          }
          return throwError(() => error);
        },
      }),
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An unknown error occurred';

        if (error.error instanceof ErrorEvent) {
          // Client-side error
          errorMessage = `Client Error: ${error.error.message}`;
        } else {
          // Server-side error
          if (!navigator.onLine) {
            errorMessage = 'No internet connection. Please check your network.';
          } else if (error.status === 0) {
            errorMessage =
              'Unable to connect to the server. Please ensure the backend is running.';
          } else if (error.status >= 500) {
            errorMessage = 'Server error. Please try again later.';
          } else if (error.error?.error) {
            errorMessage = error.error.error;
          } else {
            errorMessage = `Error: ${error.status} ${error.statusText}`;
          }
        }

        // Attach user-friendly message to error
        const customError = {
          ...error,
          userMessage: errorMessage,
        };

        return throwError(() => customError);
      })
    );
  }
}

