import { Injectable, ErrorHandler } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  handleError(error: Error | HttpErrorResponse): void {
    if (error instanceof HttpErrorResponse) {
      // Server-side error
      if (!navigator.onLine) {
        console.error('No Internet Connection');
      } else {
        // Handle HTTP errors
        switch (error.status) {
          case 0:
            console.error('Backend server is not responding. Please check if the server is running.');
            break;
          case 401:
            console.error('Unauthorized - Please sign in again.');
            break;
          case 403:
            console.error('Forbidden - You do not have permission to access this resource.');
            break;
          case 404:
            console.error('Resource not found.');
            break;
          case 500:
            console.error('Server error - Please try again later.');
            break;
          default:
            console.error(`HTTP Error ${error.status}: ${error.message}`);
        }
      }
    } else {
      // Client-side error
      console.error('Client Error:', error);
    }
  }
}

