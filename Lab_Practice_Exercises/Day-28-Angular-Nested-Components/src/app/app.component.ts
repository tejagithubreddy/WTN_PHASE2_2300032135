import {Component,Input,Output,EventEmitter,Injectable,inject,OnInit,OnChanges,OnDestroy} from '@angular/core'
import {CommonModule} from '@angular/common'
import {FormsModule} from '@angular/forms'

const records=[
  {id:1,name:'Asha',department:'CSE',marks:84},
  {id:2,name:'Kiran',department:'ECE',marks:72},
  {id:3,name:'Ravi',department:'CSE',marks:91}
]
type Student=typeof records[number]
@Component({selector:'student-card',standalone:true,template:`
  <button (click)="selected.emit(student)">{{student.name}} · {{student.marks}}</button>`})
export class StudentCard {
  @Input({required:true}) student!:Student
  @Output() selected=new EventEmitter<Student>()
}
@Component({
  selector:'app-root',
  standalone:true,
  imports:[StudentCard],
  template:`
    @for (s of rows;track s.id){<student-card [student]="s" (selected)="choice=$event"/>}
    <p>Selected {{choice?.name}}</p>
  `
})
export class AppComponent {
  rows=records; choice?:Student
}
