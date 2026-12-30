interface Printable {
  describe(): string
}

class Person {
  constructor(public name:string) {}
}

class Student extends Person implements Printable {
  constructor(name:string, public id:number, public marks:number[]) {
    super(name)
  }
  describe():string {
    const average=this.marks.reduce((sum,m)=>sum+m,0)/this.marks.length
    return this.id+' '+this.name+' · '+average+' · '+(average>=40?'Pass':'Fail')
  }
}

const roster:Student[]=[new Student('Asha',1,[93,75]),new Student('Ravi',2,[30,42])]
for(const student of roster) console.log(student.describe())
