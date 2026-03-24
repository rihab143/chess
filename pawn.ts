import{FENChar,coords,color} from "../mudols";
import{piece}from "./pieces" ;

export class pawn extends piece {
    private _hasMoved:boolean=false;
    protected override _FENChar;
    protected override _directions: coords[] = [
        { x:1, y:0},
        { x:2, y:1},
        { x:1, y:1},
        { x:1, y:-1},

    ];

    constructor(private piececolor: color) {
        super(piececolor)
        if (piececolor=== color.black)this.setblackpawnDirections();
        this._FENChar= piececolor === color.white ? FENChar.whitepawn : FENChar.blackpawn;
    }
    private setblackpawnDirections(): void{
        this._directions = this._directions.map(({x,y})=>({x: -1*x,y}));

    }
        public get hasMoved():boolean{
        return this._hasMoved
    }
    public set hasMoved(_){
        this._hasMoved
        this._directions =[
            { x:1, y:0},
            { x:1, y:1},
            { x:1, y:-1},
        ];
        if (this.piececolor===color.black) this.setblackpawnDirections();
    }
}