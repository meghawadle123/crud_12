import { Injectable } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";

@Injectable({
    providedIn:'root'
})
export class SnackbarService{

    constructor(private _sncakbar:MatSnackBar){}
    OpneSnckbar(msg:string){
         this._sncakbar.open(msg,'close',{
            horizontalPosition:'left',
            verticalPosition:'top',
            duration:3000
         })
    }
}