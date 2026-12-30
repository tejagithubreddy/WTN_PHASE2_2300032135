import {Component,Input,Output,EventEmitter,Injectable,inject,OnInit,OnChanges,OnDestroy} from '@angular/core'
import {CommonModule} from '@angular/common'
import {FormsModule} from '@angular/forms'

const records=[
  {id:1,name:'Asha',department:'CSE',marks:84},
  {id:2,name:'Kiran',department:'ECE',marks:72},
  {id:3,name:'Ravi',department:'CSE',marks:91}
]
type Student=typeof records[number]
@Component({selector:'lab-header',standalone:true,template:'<p>Campus directory</p>'})
export class HeaderComponent {}
@Component({selector:'lab-footer',standalone:true,template:'<p>Student portal · Day 25</p>'})
export class FooterComponent {}
@Component({selector:'lab-home',standalone:true,template:'<p>Welcome to the student portal</p>'})
export class HomeComponent {}
@Component({selector:'lab-student',standalone:true,template:'<p>Student · Asha</p>'})
export class StudentComponent {}
@Component({
  selector:'app-root',
  standalone:true,
  imports:[HeaderComponent,FooterComponent,HomeComponent,StudentComponent],
  template:`
    <lab-header/><lab-home/><lab-student/><lab-footer/>
  `
})
export class AppComponent {

}
