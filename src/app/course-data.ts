import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export type CourseList = {id: number, code: string, desc: string}[];

@Injectable({
  providedIn: 'root'
})
export class CourseData {
  courseList: CourseList = [];
  http = inject(HttpClient);

  getCourseList() {
    return this.courseList;
  }

  retrieveData() {
    return new Promise((res, rej) => {
      this.http.get("http://localhost/api/course-list.php").subscribe(data => {
        res(data);
        this.courseList = <CourseList>data;
      });
    });
  }
}
