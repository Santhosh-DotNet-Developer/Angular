import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Employeeservice } from './Service/employee';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  constructor(private empService: Employeeservice){}
  ngOnInit(): void {
      this.empService.GetEmployee().subscribe(Response =>{
        console.log(Response);
      })
  }
  protected readonly title = signal('angularcrud');
}
