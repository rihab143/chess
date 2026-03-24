import { color, coords, FENChar } from "../mudols";

 export abstract class piece {
   protected abstract _FENChar: FENChar;
   protected abstract _directions: coords[];

   constructor(private _color: color){}
   public get FENChar(): FENChar {
     return this._FENChar;
   }

   public get directions(): coords[]{
     return this._directions
   }

   public get color(): color{
    return this._color
   }
 }