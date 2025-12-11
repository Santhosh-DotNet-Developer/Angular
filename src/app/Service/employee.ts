import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Employee } from '../Models/Employee';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Employeeservice {
  constructor(private httpclient: HttpClient) {}
  baseurl = "http://localhost:5283/api/Employee";
  GetEmployee(): Observable<Employee[]>{
    return this.httpclient.get<Employee[]>(this.baseurl)
  }
}
