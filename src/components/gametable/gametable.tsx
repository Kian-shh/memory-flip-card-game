import React, { useState, type JSX } from "react";
import { Cells } from "./data";

// get chose the grid by the user manually
//   const [selectGrid, setSelectGrid] = useState(null);  // selecting grid levels at the first page

type Igame = {
  moves: number;
  setMoves: React.Dispatch<React.SetStateAction<number>>;
  cells: {
    id: number;
    icon: JSX.Element;
    isMatched: boolean;
    isCompared: boolean;
    disabled: boolean;
  }[];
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
};

const GameTable = ({ moves, setMoves, cells, setCells }: Igame) => {
  const [endGame, setEndGame] = useState<number[]>([]);
  const [hideScreen, setHideScreen] = useState("");
  const [bestScore, setBestScore] = useState<number[]>([]);
  function selectCard(ind: number, id: number) {
    setMoves((prev) => (prev += 1));
    const isEnd = [...endGame, id];
    flipCard(ind, id, isEnd);
    if (isEnd.length === 8) {
      setTimeout(() => {
        setCells(Cells.sort(() => Math.floor(Math.random() - 0.5)));
        setHideScreen("hidden");
        setEndGame([]);
      }, 2500);
      setBestScore((prev) => [...prev, moves]);
      setMoves(0);
    }
  }
  function flipCard(ind: number, id: number, endGame: number[]) {
    // let repeated;
    cells.map((item, index) => {
      if (item.isCompared === false && index === ind) {
        console.log("log1");
        setCells((prev) =>
          prev.map((item, index) => {
            if (item.isCompared === false && index === ind) {
              return { ...item, isCompared: true };
            }
            return item;
          })
        );
      } else if (item.isCompared === true && item.id === id) {
        console.log("log2");
        setCells((prev) =>
          prev.map((item) => {
            if (item.isCompared === true && item.id === id) {
              return {
                ...item,
                isMatched: true,
                isCompared: false,
                disabled: true,
              };
            }
            return item;
          })
        );
        setEndGame(endGame);
      } else if (item.isCompared === true && item.id != id) {
        console.log("log3");
        setTimeout(() => {
          setCells((prev) =>
            prev.map((item) => {
              return { ...item, isCompared: false };
            })
          );
        }, 1800);
      }
    });
  }
  console.log(endGame);
  console.log(bestScore, "bestscore");

  console.log(cells);

  return (
    <>
      <div
        className={`absolute p-50 text-[25px] bg-black/60 text-white uppercase ${
          endGame.length === 8 ? "block" : hideScreen
        } `}
      >
        you won !
      </div>
      <div className="bg-gray-500 grid grid-cols-4 w-full">
        {cells.map((items, index) => (
          <div className="p-5 flex justify-center items-center">
            <button
              className={`size-20 cursor-pointer shadow-2xl  
                ${
                  items.isCompared === true && items.isMatched === false
                    ? "rotate-y-360 bg-gray-300 transition-all duration-700"
                    : items.isMatched === true && items.isCompared === false
                    ? "rotate-y-360 bg-gray-300 transition-all duration-700"
                    : "rotate-y-0 transition-all duration-1300"
                } 
               `}
              onClick={() => selectCard(index, items.id)}
              disabled={items.disabled}
            >
              {items.isCompared === true && items.isMatched === false
                ? items.icon
                : items.isMatched === true && items.isCompared === false
                ? items.icon
                : ""}
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default GameTable;
