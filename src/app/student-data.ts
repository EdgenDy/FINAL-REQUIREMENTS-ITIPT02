import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export type StudentList = {
  id: number, 
  school_id: string, 
  fname: string, 
  lname: string, 
  subject_id: number
}[];

@Injectable({
  providedIn: 'root'
})
export class StudentData {
  studentList: StudentList = [];

  http = inject(HttpClient);

  retrieveData() {
    return new Promise((res, rej) => {
      this.http.get("http://localhost/api/student-list.php").subscribe(data => {
        console.log(data);
        res(data);
      });
    });
  }
}
