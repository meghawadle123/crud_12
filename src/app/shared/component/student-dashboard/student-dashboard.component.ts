import { Component, OnInit } from '@angular/core';
import { Istudent } from '../../modules/student';
import { students } from '../../consts/student';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {

  studentArr:Array<Istudent>=[];
  editObj!:Istudent
  constructor(private _matsnackbar:SnackbarService) { }

  ngOnInit(): void {
    this.studentArr=students
  }

  Onadd(student:Istudent){
    this.studentArr.push(student);
    this._matsnackbar.OpneSnckbar(`The student with id ${student.stdid} is Added Succesfully !!!`);
  }

  onRemove(id:string){
    let getindex=this.studentArr.findIndex(t=>t.stdid===id);
    this.studentArr.splice(getindex,1);
    this._matsnackbar.OpneSnckbar(`The student With Id ${id} is removed succesfuuly`)
  }

  onEdit(student:Istudent){
    this.editObj=student;
  }

  Onupdate(student:Istudent){
    let getIndex=this.studentArr.findIndex(t=>t.stdid===student.stdid);
    this.studentArr[getIndex]=student;
    this._matsnackbar.OpneSnckbar(`The student is updated succesfuuly`)
  }
}
