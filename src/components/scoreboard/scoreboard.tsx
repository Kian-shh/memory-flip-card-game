import { ArrowPathIcon } from "@heroicons/react/16/solid";
import { StarIcon } from "@heroicons/react/24/solid";
import type { JSX } from "react";
import type React from "react";
import { Cells } from "../gametable/data";

type Iscore = {
  moves: number;
  setCells: React.Dispatch<
    React.SetStateAction<
      {
        id: number;
        icon: JSX.Element;
        isMatched: boolean;
        isCompared: boolean;
        disabled: boolean;
      }[]
    >
  >;
  setMoves: React.Dispatch<React.SetStateAction<number>>;
};
const ScoreBoard = ({ moves, setCells, setMoves }: Iscore) => {
  function resetGame() {
    setTimeout(() => {
      setCells(Cells.sort(() => Math.floor(Math.random() - 0.5)));
      setMoves(0);
    }, 75);
  }
  return (
    <>
      <div className="w-full flex justify-between ">
        <div className="w-fit">
          <div className="flex w-full gap-2 items-center ">
            <div className="w-full size-6 text-yellow-400 flex">
              <StarIcon />
              <StarIcon />
              <StarIcon />
            </div>
            <div className="w-full">
              <p className="text-[18px] capitalize ">{moves} moves</p>
            </div>
          </div>
        </div>
        <div>
          <button
            className="size-6 cursor-pointer"
            type="reset"
            onClick={resetGame}
          >
            <ArrowPathIcon />
          </button>
        </div>
      </div>
    </>
  );
};

export default ScoreBoard;
