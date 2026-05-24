import { Injectable } from "@angular/core";


@Injectable({
    providedIn:'root'
})
export class UuidService{
    Uuid():string{
        return Date.now().toString()
    }
}