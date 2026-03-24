import{FENChar,coords,color} from "../mudols" ;
import{piece}from "./pieces" ;

export class queen extends piece {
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
        this._FENChar= piececolor === color.white ? FENChar.whitequeen : FENChar.blackqueen;
    }
}