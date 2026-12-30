import {Component,Input,Output,EventEmitter,Injectable,inject,OnInit,OnChanges,OnDestroy} from '@angular/core'
import {CommonModule} from '@angular/common'
import {FormsModule} from '@angular/forms'

const records=[
  {id:1,name:'Asha',department:'CSE',marks:84},
  {id:2,name:'Kiran',department:'ECE',marks:72},
  {id:3,name:'Ravi',department:'CSE',marks:91}
]
type Student=typeof records[number]
@Component({selector:'lab-student',standalone:true,imports:[FormsModule],template:`
  <h2>{{name}} · Student profile</h2>
  <input [(ngModel)]="name" placeholder="Name">
  <button [disabled]="!name.trim()" (click)="saved=name">Save</button>
  <p>Saved as {{saved}}</p>`})
export class StudentComponent {name='Asha'; saved=''}
@Component({
  selector:'app-root',
  standalone:true,
  imports:[StudentComponent],
  template:`
    <lab-student/>
  `
})
export class AppComponent {

}
