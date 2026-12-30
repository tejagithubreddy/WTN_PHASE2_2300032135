import {Component,Input,Output,EventEmitter,Injectable,inject,OnInit,OnChanges,OnDestroy} from '@angular/core'
import {CommonModule} from '@angular/common'
import {FormsModule} from '@angular/forms'

const records=[
  {id:1,name:'Asha',department:'CSE',marks:84},
  {id:2,name:'Kiran',department:'ECE',marks:72},
  {id:3,name:'Ravi',department:'CSE',marks:91}
]
type Student=typeof records[number]
@Component({selector:'lab-observer',standalone:true,template:'<p>{{rows[index].name}}</p>'})
export class Observer implements OnInit,OnChanges,OnDestroy {
  @Input() index=0
  rows:Student[]=[]
  timer?:ReturnType<typeof setInterval>
  ngOnChanges(){console.log('Index changed',this.index)}
  ngOnInit(){this.rows=records;this.timer=setInterval(()=>console.log('Watching',this.index),5000)}
  ngDoCheck(){console.log('Checked')}
  ngAfterContentInit(){console.log('Content ready')}
  ngAfterContentChecked(){console.log('Content checked')}
  ngAfterViewInit(){console.log('View ready')}
  ngAfterViewChecked(){console.log('View checked')}
  ngOnDestroy(){clearInterval(this.timer);console.log('Stopped')}
}
@Component({
  selector:'app-root',
  standalone:true,
  imports:[Observer],
  template:`
    <button (click)="index=(index+1)%3">Next</button>
    <button (click)="visible=!visible">Toggle</button>
    @if(visible){<lab-observer [index]="index"/>}
  `
})
export class AppComponent {
  index=0;visible=true
}
