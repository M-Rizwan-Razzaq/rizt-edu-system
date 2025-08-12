import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Myservice {
  private apiUrl = 'https://fakestoreapi.com/products';
  private jsonUrl = 'http://localhost:5000/users';
  private courseUrl = 'http://localhost:5000/courses';
  private assignmentUrl = 'http://localhost:5000/assignment';
 

  constructor(private http: HttpClient) {}

  addUser(user: any) {
    return this.http.post<any>(this.jsonUrl, user);
  }
  updateUser(user: any) {
    return this.http.patch<any>(`${this.jsonUrl}/${user.id}`, user);
  }
  getCourses() {
    return this.http.get<any>(this.courseUrl);
  }
  getAssignments() {
    return this.http.get<any>(this.assignmentUrl);
  }

  getUsers() {
    return this.http.get<any>(this.jsonUrl);
  }
  getHomeData() {
    return this.http.get<any>(this.apiUrl);
  }

}
