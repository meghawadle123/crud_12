import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Itodo } from '../../modules/todo';
import { UuidService } from '../../service/uuid.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit,OnChanges {
isInEditMode:boolean=false

@ViewChild('todoItem') todoItem!:ElementRef;

@ViewChild('isCompleted') isCompleted!:ElementRef;


@Output() EmitAddObj:EventEmitter<Itodo>=new EventEmitter<Itodo>();
@Output() emitUpdateObj:EventEmitter<Itodo>=new EventEmitter<Itodo>();

@Input() getEditObj!:Itodo
  constructor(private _uuid:UuidService) { }
  
  ngOnInit(): void {

  }

  onAdd(){


    let new_obj:Itodo={
      
    todoItem: this.todoItem.nativeElement.value,
    isCompleted: this.isCompleted.nativeElement.value==='true'?true:false,
    todoId:this._uuid.Uuid(),

  }
  this.todoItem.nativeElement.value='';
  this.isCompleted.nativeElement.value=true
this.EmitAddObj.emit(new_obj)
}


ngOnChanges(changes: SimpleChanges): void {
    if(changes['getEditObj'].currentValue){
      this.isInEditMode=true;
      this.todoItem.nativeElement.value=this.getEditObj.todoItem;
      this.isCompleted.nativeElement.value=this.getEditObj.isCompleted;

    }
  }

  onupdate(){
    let update_obj:Itodo={
      todoItem:this.todoItem.nativeElement.value,
      isCompleted:this.isCompleted.nativeElement.value,
      todoId:this.getEditObj.todoId
    }
     this.todoItem.nativeElement.value='';
  this.isCompleted.nativeElement.value=true
this.emitUpdateObj.emit(update_obj)
  }

}
