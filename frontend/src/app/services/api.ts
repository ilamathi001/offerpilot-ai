import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Api {

  private http = inject(HttpClient);

  private baseUrl = 'http://localhost:8080';

  analyze(formData: FormData): Observable<any> {

    return this.http.post(
      `${this.baseUrl}/api/analyze`,
      formData
    );

  }

}