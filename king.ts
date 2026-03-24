import{FENChar,coords,color} from "../mudols";
import{piece}from "./pieces" ;

export class king extends piece {
    private _hasMoved:boolean=false;
    protected override _FENChar;
    protected override _directions: coords[] = [
        { x:0, y:1},
        { x:0, y:-1},
        { x:1, y:0},
        { x:1, y:-1}, 
        { x:1, y:1},
        { x:-1, y:0},
        { x:-1, y:1},
        { x:-1, y:-1},

    ];

    constructor(private piececolor: color) {
        super(piececolor)
        this._FENChar= piececolor === color.white ? FENChar.whiteking : FENChar.blackking;
    }
    public get hasMoved():boolean{
        return this._hasMoved
    }
    public set hasMoved(_){
        this._hasMoved
    }
}