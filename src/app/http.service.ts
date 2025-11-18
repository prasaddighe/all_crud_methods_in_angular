import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../envirement';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class HttpService {
private Url = environment.BASE_URL;


  constructor(
    private http:HttpClient
  ) {
   }
post(route:any, data:any):Observable<any> {
  return this.http.post(`${this.Url}${route}`,data)
}

get(): Observable<any> {
 return this.http.get(`${this.Url}`)
}

delete(_id:any):Observable<any>{
  return this.http.delete(`${this.Url}/${_id}`)
}

update(_id:any,data:any):Observable<any>{
  return this.http.put(`${this.Url}/${_id}`,data)
}
 }
