import { Component, inject, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoaderService } from '../../services/loader-service';
import { finalize, of, delay, switchMap } from 'rxjs';

interface Student {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
}

@Component({
  selector: 'app-student-data',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],
  templateUrl: './student-data.html',
  styleUrls: ['./student-data.css'],
})
export class StudentData implements OnInit {

  http = inject(HttpClient);
  private loader = inject(LoaderService);

  StudentList: Student[] = [];
  modalTitle = 'Add Student';
  currentStudent: Student = { id: 0, firstName: '', lastName: '', email: '' };
  showModal = false;

  ngOnInit(): void {
    this.loadStudents();
  }

  /** Load student list with 2s loader delay */
  loadStudents() {
    this.loader.show();

    of(null).pipe(
      delay(2000), // wait 2 seconds before sending the request
      switchMap(() => this.http.get<Student[]>('https://localhost:7208/api/StudentApi')),
      finalize(() => this.loader.hide())
    ).subscribe({
      next: (res) => (this.StudentList = res),
      error: (err) => console.error(err),
    });
  }

  openAddModal() {
    this.modalTitle = 'Add Student';
    this.currentStudent = { id: 0, firstName: '', lastName: '', email: '' };
    this.showModal = true;
  }

  openEditModal(student: Student) {
    this.modalTitle = 'Edit Student';
    this.currentStudent = { ...student };
    this.showModal = true;
  }

  /** Save (Add or Update) Student with delay */
  saveStudent() {
    if (!this.currentStudent.firstName || !this.currentStudent.lastName || !this.currentStudent.email) {
      alert('All fields are required!');
      return;
    }

    this.loader.show();

    const request$ = this.currentStudent.id
      ? this.http.put(`https://localhost:7208/api/StudentApi/${this.currentStudent.id}`, this.currentStudent)
      : this.http.post('https://localhost:7208/api/StudentApi', this.currentStudent);

    of(null).pipe(
      delay(2000), // loader delay before sending request
      switchMap(() => request$),
      finalize(() => this.loader.hide())
    ).subscribe({
      next: () => this.loadStudents(),
      error: (err) => console.error(err),
    });

    this.showModal = false;
  }

  /** Delete Student with delay */
  deleteStudent(id: number) {
    if (!confirm('Are you sure you want to delete this student?')) return;

    this.loader.show();

    of(null).pipe(
      delay(2000), // loader delay
      switchMap(() => this.http.delete(`https://localhost:7208/api/StudentApi/${id}`)),
      finalize(() => this.loader.hide())
    ).subscribe({
      next: () => this.loadStudents(),
      error: (err) => console.error(err),
    });
  }

  closeModal() {
    this.showModal = false;
  }
}
