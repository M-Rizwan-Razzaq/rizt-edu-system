import { Component } from '@angular/core';
import { Myservice } from '../../Service/myservice';

@Component({
  selector: 'app-assignment',
  standalone: false,
  templateUrl: './assignment.html',
  styleUrl: './assignment.scss',
})
export class Assignment {
  constructor(private jsonService: Myservice) {}
  assignments: any[] = [];
  searchTerm: string = '';

  ngOnInit(): void {
    this.jsonService.getAssignments().subscribe((data) => {
      this.assignments = data;
    });
  }
  filteredAssignments() {
    if (!this.searchTerm) return this.assignments;

    const term = this.searchTerm.toLowerCase();
    return this.assignments.filter((assignment: any) =>
      assignment.title.toLowerCase().includes(term)
    );
  }
}
