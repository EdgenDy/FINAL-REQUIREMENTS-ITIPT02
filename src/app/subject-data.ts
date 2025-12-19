import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

export type SubjectList = {id: number, code: string, desc: string}[];

@Injectable({
  providedIn: 'root'
})
export class SubjectData {
  subjectList: SubjectList = [];

  http = inject(HttpClient);

  retrieveData() {
    return new Promise((res, rej) => {
      this.http.get("http://localhost/api/subject-list.php").subscribe(data => {
        console.log(data);
        res(data);
      });
    });
  }
}
