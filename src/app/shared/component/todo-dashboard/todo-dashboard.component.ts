import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../modules/todo';
import { todosData } from '../../consts/todo';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  todoArr:Array<Itodo>=[];
  editObj!:Itodo
  constructor(private _matsnackbar:SnackbarService) { }

  ngOnInit(): void {
    this.todoArr=todosData;
  }


  onAdd(todo:Itodo){
    this.todoArr.push(todo);
    this._matsnackbar.OpneSnckbar(`the todoItem is added successfully`)
  }

  onRemove(id:string){
    let getindex=this.todoArr.findIndex(c=>c.todoId===id);
   this.todoArr.splice(getindex,1);
    this._matsnackbar.OpneSnckbar(`the todo Item is removed succesfully `)
  }

  onedit(todo:Itodo){
     this.editObj=todo;
  }
onUpdate(todo:Itodo){
  let getindex=this.todoArr.findIndex(t=>t.todoId===todo.todoId);
  this.todoArr[getindex]=todo;
}
}
