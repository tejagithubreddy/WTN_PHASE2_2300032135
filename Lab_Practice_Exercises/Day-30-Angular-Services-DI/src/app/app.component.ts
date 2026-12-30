import {Component,Input,Output,EventEmitter,Injectable,inject,OnInit,OnChanges,OnDestroy} from '@angular/core'
import {CommonModule} from '@angular/common'
import {FormsModule} from '@angular/forms'

const records=[
  {id:1,name:'Asha',department:'CSE',marks:84},
  {id:2,name:'Kiran',department:'ECE',marks:72},
  {id:3,name:'Ravi',department:'CSE',marks:91}
]
type Student=typeof records[number]
@Injectable({providedIn:'root'})
class StudentService {
  private rows=[...records]
  getStudents(){return [...this.rows]}
  getStudentById(id:number){return this.rows.find(s=>s.id===id)}
  addStudent(s:Student){this.rows.push(s)}
  updateStudent(s:Student){this.rows=this.rows.map(r=>r.id===s.id?s:r)}
  deleteStudent(id:number){this.rows=this.rows.filter(r=>r.id!==id)}
}
@Component({
  selector:'app-root',
  standalone:true,
  imports:[FormsModule],
  template:`
    <input placeholder="Name" [(ngModel)]="name"><button (click)="add()" [disabled]="!name.trim()">Add</button>
    @for(s of service.getStudents();track s.id){
      <p>{{s.name}} · {{s.marks}} <button (click)="increment(s)">+1</button>
      <button (click)="service.deleteStudent(s.id)">Delete</button></p>
    }
  `
})
export class AppComponent {
  service=inject(StudentService)
  name=''; id=4
  add(){this.service.addStudent({id:this.id++,name:this.name,marks:0,department:'CSE'});this.name=''}
  increment(s:Student){this.service.updateStudent({...s,marks:Math.min(100,s.marks+1)})}
}
