import { NgModule } from "@angular/core";
import {MatButtonModule} from '@angular/material/button';

import {MatIconModule} from '@angular/material/icon';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatDialogModule} from '@angular/material/dialog';
@NgModule({
    imports:[MatButtonModule,MatIconModule,MatSnackBarModule,MatDialogModule],
    exports:[MatButtonModule,MatIconModule,MatSnackBarModule,MatDialogModule]
})
export class ModuleMaterial{

}