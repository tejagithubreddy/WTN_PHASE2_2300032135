import {Component,inject,AfterViewInit,ViewChild} from '@angular/core'
import {HttpClient} from '@angular/common/http'
import {ActivatedRoute,RouterLink,RouterOutlet,Routes} from '@angular/router'
import {FormBuilder,FormsModule,ReactiveFormsModule,Validators} from '@angular/forms'
import {MatToolbarModule} from '@angular/material/toolbar'
import {MatSidenavModule} from '@angular/material/sidenav'
import {MatTableModule,MatTableDataSource} from '@angular/material/table'
import {MatPaginatorModule,MatPaginator} from '@angular/material/paginator'

interface Student {
  studentId?: number
  studentName: string
  email: string
  department: string
  marks: number
}
const url='/api/students'
@Component({standalone:true,template:'<p>Open the directory or register a student.</p>'})
class Home {}

@Component({standalone:true,template:`
  <p>{{status}}</p>
  @if(student){ <h2>{{student.studentName}}</h2><p>{{student.email}} · {{student.department}} · {{student.marks}}</p> }
`})
class Details {
  student?:Student
  status='Loading…'
  constructor(){
    const id=inject(ActivatedRoute).snapshot.paramMap.get('id')
    inject(HttpClient).get<Student>(url+'/'+id).subscribe({
      next:s=>{this.student=s;this.status=''},
      error:()=>this.status='Student unavailable'
    })
  }
}

@Component({
  standalone:true,
  imports:[RouterLink,MatTableModule,MatPaginatorModule],
  template:`
    <p>{{status}}</p>
    <table mat-table [dataSource]="source">
      <ng-container matColumnDef="name"><th mat-header-cell *matHeaderCellDef>Name</th>
        <td mat-cell *matCellDef="let s"><a [routerLink]="['/students',s.studentId]">{{s.studentName}}</a></td></ng-container>
      <ng-container matColumnDef="actions"><th mat-header-cell *matHeaderCellDef>Actions</th>
        <td mat-cell *matCellDef="let s"><a [routerLink]="['/edit',s.studentId]">Edit</a>
        <button (click)="remove(s.studentId)">Delete</button></td></ng-container>
      <tr mat-header-row *matHeaderRowDef="columns"></tr><tr mat-row *matRowDef="let row; columns:columns"></tr>
    </table><mat-paginator [pageSize]="5" [pageSizeOptions]="[5,10,20]"/>
  `
})
class Directory {
  http=inject(HttpClient)
  status='Loading…'
  source=new MatTableDataSource<Student>()
  columns=['name','actions']
  @ViewChild(MatPaginator) paginator!:MatPaginator
  ngAfterViewInit(){this.source.paginator=this.paginator}
  remove(id:number){
    this.http.delete(url+'/'+id).subscribe({next:()=>this.ngOnInit(),error:()=>this.status='Delete failed'})
  }
  ngOnInit(){
    this.http.get<Student[]>(url).subscribe({
      next:list=>{this.source.data=list;this.status=list.length?'':'No registrations yet'},
      error:()=>this.status='Cannot load students. Check port 8081.'
    })
  }
}

@Component({
  standalone:true,
  imports:[ReactiveFormsModule,FormsModule],
  template:`
    <h2>{{id?'Edit student':'Add student'}}</h2>
    <form [formGroup]="form" (ngSubmit)="save()">
      <input formControlName="studentName" placeholder="Full name">
      <input type="email" formControlName="email" placeholder="Email">
      <input formControlName="department" placeholder="Department">
      <input type="number" formControlName="marks" aria-label="Marks">
      @if(form.invalid && form.touched){<p>Use a name of at least two letters, a valid email, a department and marks from 0 to 100.</p>}
      <button [disabled]="form.invalid||busy">Save</button>
    </form>

    <p role="status">{{status}}</p>
  `
})
class Registration {
  http=inject(HttpClient)
  id=inject(ActivatedRoute).snapshot.paramMap.get('id')
  status=''
  busy=false
  form=inject(FormBuilder).nonNullable.group({
    studentName:['',[Validators.required,Validators.minLength(2),Validators.pattern('[A-Za-z ]+')]],
    department:['',Validators.required],
    email:['',[Validators.required,Validators.email]],
    marks:[0,[Validators.required,Validators.min(0),Validators.max(100)]]
  })
  ngOnInit(){
    if(this.id)this.http.get<Student>(url+'/'+this.id).subscribe({
      next:s=>this.form.patchValue(s),error:()=>this.status='Could not load this student'
    })
  }
  save(data:Student=this.form.getRawValue()){
    if(this.busy)return
    this.busy=true
    const request=this.id?this.http.put(url+'/'+this.id,data):this.http.post(url,data)
    request.subscribe({
      next:()=>{this.busy=false;this.status='Saved. Open Students to check the record.'},
      error:()=>{this.busy=false;this.status='Save failed. Check the email and server.'}
    })
  }
}

export const routes:Routes=[
  {path:'',redirectTo:'home',pathMatch:'full'},
  {path:'home',component:Home},
  {path:'students',component:Directory},
  {path:'students/:id',component:Details},
  {path:'add-student',component:Registration},
  {path:'edit/:id',component:Registration}
]
@Component({
  selector:'app-root',standalone:true,imports:[RouterOutlet,RouterLink,MatToolbarModule,MatSidenavModule],
  template:`<mat-toolbar>Campus dashboard</mat-toolbar><mat-sidenav-container><mat-sidenav mode="side" opened>
    <a routerLink="/home">Home</a><a routerLink="/students">Students</a><a routerLink="/add-student">Register</a>
    </mat-sidenav><mat-sidenav-content><router-outlet/></mat-sidenav-content></mat-sidenav-container>`
})
export class AppComponent {}
