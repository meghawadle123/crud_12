import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-getconfirmation',
  templateUrl: './getconfirmation.component.html',
  styleUrls: ['./getconfirmation.component.scss']
})
export class GetconfirmationComponent implements OnInit {
msg!:string
  constructor(private _matDialogRef:MatDialogRef<GetconfirmationComponent>,
    @Inject(MAT_DIALOG_DATA)getmsg:string
  ) { 
this.msg=getmsg;
  }

  ngOnInit(): void {
  }
onclick(flag:boolean){
this._matDialogRef.close(flag)
}
}
