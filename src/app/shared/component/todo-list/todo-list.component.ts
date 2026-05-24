import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../modules/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmationComponent } from '../getconfirmation/getconfirmation.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  @Input() getTodoObj!:Array<Itodo>

  @Output() emitRemoveId:EventEmitter<string>=new EventEmitter<string>();

  @Output() emitEdit:EventEmitter<Itodo>=new EventEmitter<Itodo>()
  constructor(private _matDialog:MatDialog) { }

  ngOnInit(): void {

  }

  trackbyFun(index:number,todo:Itodo){
    return todo.todoId;
  }

  Onremove(id:string){
    let config=new MatDialogConfig();
    config.width='400px';
    config.disableClose=true,
    config.data='Are you sure ?you want to remove it..'
    let getconfirmation=this._matDialog.open(GetconfirmationComponent,config)
    getconfirmation.afterClosed().subscribe(confirm=>{
      if(confirm){
    this.emitRemoveId.emit(id);
      }
    })
  }


  onedit(todo:Itodo){
    this.emitEdit.emit(todo)
  }
}
