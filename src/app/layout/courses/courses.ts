import { Component } from '@angular/core';
import { Myservice } from '../../Service/myservice';

@Component({
  selector: 'app-courses',
  standalone: false,
  templateUrl: './courses.html',
  styleUrl: './courses.scss',
})
export class Courses {
  searchTerm: string = '';
  courses: any[] = [];
  // c: any[] = [];
  constructor(private jsonService: Myservice) {}
  ngOnInit(): void {
    this.jsonService.getCourses().subscribe((data) => {
      this.courses = data;
      // this.filteredCourses();
    });
  }
  filteredCourses() {
    if (!this.searchTerm) return this.courses;

    const term = this.searchTerm.toLowerCase();
   
    return this.courses.filter((course: any) =>
    course.title.toLowerCase().includes(term)
      );
   
    //  course.title.toLowerCase().includes(term)

    //  if (!this.searchTerm) return this.courses;
    //  if (this.searchTerm) {
      //  const term = this.searchTerm.toLowerCase();
      //  return this.courses.filter((course: any) =>
        //  course.title.toLowerCase().includes(term)
      //  );
    //  }

    // const tern = this.searchTerm.toLowerCase();
    // return this.courses.filter((course: any) => {
    //   course.title.toLowerCase().includes(tern);
    // });
  }
}
