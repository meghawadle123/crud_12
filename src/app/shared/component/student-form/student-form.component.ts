import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Istudent } from '../../modules/student';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit,OnChanges {

  isInEditMode:boolean=false;
  @ViewChild('fname')fname!:ElementRef;

  @ViewChild('lname')lname!:ElementRef

  @ViewChild('email')email!:ElementRef;

  @ViewChild('contact')contact!:ElementRef;

  @ViewChild('isactive')isactive!:ElementRef

  @Output() EmitAdd:EventEmitter<Istudent>=new EventEmitter<Istudent>();

  @Output() EmitUpdate:EventEmitter<Istudent>=new EventEmitter<Istudent>();

  @Input() editObj!:Istudent
  constructor() { }
  

  ngOnInit(): void {

  }

  Onadd(){
    let NewObj:Istudent={
      fname:this.fname.nativeElement.value,
      lname:this.lname.nativeElement.value,
      email:this.email.nativeElement.value,
      contact:this.contact.nativeElement.value,
      isactive:this.isactive.nativeElement.value==='true'?true:false,
      stdid:Date.now().toString()
    }
    this.fname.nativeElement.value='';
    this.lname.nativeElement.value='';
    this.email.nativeElement.value='';
    this.contact.nativeElement.value=''
    this.isactive.nativeElement.value=true;
    this.EmitAdd.emit(NewObj);
  }

  ngOnChanges(changes: SimpleChanges): void {
     if(changes['editObj'].currentValue){
      this.isInEditMode=true;
      this.fname.nativeElement.value=this.editObj.fname;
      this.lname.nativeElement.value=this.editObj.lname
      this.email.nativeElement.value=this.editObj.email
      this.contact.nativeElement.value=this.editObj.contact
      this.isactive.nativeElement.value=this.editObj.isactive
     }
  }

  onUpdate(){
    let UpdatedObj:Istudent={
      fname:this.fname.nativeElement.value,
      lname:this.lname.nativeElement.value,
      email:this.email.nativeElement.value,
      contact:this.contact.nativeElement.value,
      isactive:this.isactive.nativeElement.value==='true'?true:false,
      stdid:this.editObj.stdid
    }
    this.isInEditMode=false;
     this.fname.nativeElement.value='';
    this.lname.nativeElement.value='';
    this.email.nativeElement.value='';
    this.contact.nativeElement.value=''
    this.isactive.nativeElement.value=true;
    this.EmitUpdate.emit(UpdatedObj);
  }

}
