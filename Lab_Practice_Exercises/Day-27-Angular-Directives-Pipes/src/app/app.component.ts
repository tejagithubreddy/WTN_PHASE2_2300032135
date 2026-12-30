import {Component,Input,Output,EventEmitter,Injectable,inject,OnInit,OnChanges,OnDestroy} from '@angular/core'
import {CommonModule} from '@angular/common'
import {FormsModule} from '@angular/forms'

const records=[
  {id:1,name:'Asha',department:'CSE',marks:84},
  {id:2,name:'Kiran',department:'ECE',marks:72},
  {id:3,name:'Ravi',department:'CSE',marks:91}
]
type Student=typeof records[number]
@Component({
  selector:'app-root',
  standalone:true,
  imports:[CommonModule,FormsModule],
  template:`
    <h2>{{today|date}} · Department filter</h2>
    <select [(ngModel)]="department"><option value="">All</option><option>CSE</option><option>ECE</option></select>
    @if (filtered.length) {
      @for (s of filtered; track s.id) {
        <p [ngClass]="{top:s.marks>=90}" [ngStyle]="{color:s.marks>=90?'green':'navy'}">
          {{s.name|uppercase}} · {{s.department|lowercase}} · {{s.marks|number:'1.1-1'}}
          @switch(s.department){@case('CSE'){ Computing } @default{ Electronics }}
        </p>
      }
    }
    <div *ngIf="department" [ngSwitch]="department">
      <span *ngSwitchCase="'CSE'">Computer science</span><span *ngSwitchDefault>Electronics</span>
      <small *ngFor="let s of filtered"> · {{s.name}}</small>
    </div>
    <p>Lab fee {{fee|currency:'INR'}}</p>
  `
})
export class AppComponent {
  today=new Date(); fee=500; department=''
  get filtered(){return records.filter(s=>!this.department||s.department===this.department)}
}
