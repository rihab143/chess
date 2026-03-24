import{FENChar,coords,color} from "../mudols" ;
import{piece}from "./pieces" ;

export class knight extends piece {
    protected override _FENChar;
    protected override _directions: coords[] = [
        { x:1, y:2},
        { x:1, y:-2},
        { x:-1, y:2},
        { x:-1, y:-2}, 
        { x:2, y:1},
        { x:2, y:-1},
        { x:-2, y:1},
        { x:-2, y:-1}, 
    ];

    constructor(private piececolor: color) {
        super(piececolor)
        this._FENChar= piececolor === color.white ? FENChar.whiteknighte : FENChar.blackknighte;
    }
}