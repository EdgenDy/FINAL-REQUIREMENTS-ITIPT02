import { Component, inject, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/angular/standalone';
import { CourseData, CourseList } from '../course-data';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonButton, IonHeader, IonToolbar, IonTitle, IonContent, RouterLink],
})
export class HomePage implements OnInit {
  courseData = inject(CourseData);
  courseList: CourseList = [];

  constructor() {}

  async ngOnInit() {
    const data = await this.courseData.retrieveData();
    this.courseList = <CourseList>data;
  }
}
