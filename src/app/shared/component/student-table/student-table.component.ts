import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Istudent } from '../../modules/student';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmationComponent } from '../getconfirmation/getconfirmation.component';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {

  @Input() getStdObj!:Array<Istudent>;

  @Output() emitRemoveId:EventEmitter<string>=new EventEmitter<string>();

  @Output() EmitEditObj:EventEmitter<Istudent>=new EventEmitter<Istudent>();
  constructor(private _dialog:MatDialog) { }

  ngOnInit(): void {
  }


  trackbyFun(index:number,student:Istudent){
    return student.stdid;
  }

  OnRemove(id:string){

    let config=new MatDialogConfig();
    config.width='400px';
    config.disableClose=true;
    config.data=`Are You sure ?You want to remove it with ${id}`
    let confirm=this._dialog.open(GetconfirmationComponent,config);
    confirm.afterClosed().subscribe(res=>{
      if(res){
      this.emitRemoveId.emit(id);
      }
    })
  }

  onEdit(student:Istudent){
   this.EmitEditObj.emit(student);
  }
}
