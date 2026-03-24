import { color, FENChar } from "../mudols";
import { bishop } from "../pieces/bishop";
import { king } from "../pieces/king";
import { knight } from "../pieces/knight"
import { pawn } from "../pieces/pawn";
import { piece } from "../pieces/pieces";
import {queen} from "../pieces/queen";
import {rook} from "../pieces/rook";

export class chessBoard{
   private chessBoard:(piece|null)[][];
   private _playercolor = color.white;

    constructor(){
        this.chessBoard =[
            [
                new rook(color.white), new knight(color.white), new bishop(color.white), new queen(color.white), 
                new king(color.white), new bishop(color.white), new knight(color.white), new rook(color.white),
            ],
            [
                new pawn(color.white), new pawn(color.white), new pawn(color.white), new pawn(color.white),
                new pawn(color.white), new pawn(color.white), new pawn(color.white), new pawn(color.white),
            ],
            [null,null,null,null,null,null,null,null],
            [null,null,null,null,null,null,null,null],
            [null,null,null,null,null,null,null,null],
            [null,null,null,null,null,null,null,null],
            [
                new pawn(color.black), new pawn(color.black), new pawn(color.black), new pawn(color.black),
                new pawn(color.black), new pawn(color.black), new pawn(color.black), new pawn(color.black),
            ],
            [
                new rook(color.black), new knight(color.black), new bishop(color.black), new queen(color.black), 
                new king(color.white), new bishop(color.black), new knight(color.black), new rook(color.black),
            ],
            
        ]
    
    }

    public get playercolor(): color {
        return this._playercolor;
    }
    public get chessBoardView():(FENChar|null)[][]{
        return this.chessBoard.map(row=>{
            return row.map(piece =>piece instanceof piece ? piece.FENChar:null);
        })
    }
}
