// src/app/app.component.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpService } from './http.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ReactiveFormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'practice2';
  loginFrom: any;
  data: any[] = [];

  constructor(private fb: FormBuilder, private http: HttpService) {
    this.loginFrom = this.fb.group({
      title: ['', Validators.required],
      status: ['Pending', Validators.required],
    });
  }

  ngOnInit() {
    this.getAllData();
  }

  onClick() {
    if (this.loginFrom.invalid) {
      alert('Please fill all fields');
      return;
    }

    const payload = { ...this.loginFrom.value };

    this.http.post('', payload).subscribe(
      (response) => {
        console.log('Success', response);
        this.getAllData();
        this.loginFrom.reset({ status: 'Pending' });
      },
      (error) => {
        console.error(error);
      }
    );
  }

  getAllData() {
    this.http.get().subscribe(
      (res) => {
        this.data = res;
        console.log(res);
      },
      (err) => {
        console.error(err);
      }
    );
  }

  deleteData(_id: any) {
    this.http.delete(_id).subscribe(
      () => {
        console.log('Record deleted');
        this.getAllData();
      },
      (err) => {
        console.error(err);
      }
    );
  }

  selectedId: string | null = null;

  setformdata(u: any) {
    this.selectedId = u._id;
    this.loginFrom.setValue({ title: u.title, status: u.status });
  }

  updatedata() {
    this.http.update(this.selectedId, this.loginFrom.value).subscribe({
      next: () => {
        this.selectedId = null;

        this.loginFrom.reset({ title: '', status: 'Pending' });
        this.getAllData();
      },
    });
  }
}
