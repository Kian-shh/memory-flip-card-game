import { useState } from "react";
import GameTable from "./components/gametable/gametable";
import ScoreBoard from "./components/scoreboard/scoreboard";
import { Cells } from "./components/gametable/data";

const App = () => {
  const [moves, setMoves] = useState(0);
  const [cells, setCells] = useState(
    Cells.sort(() => Math.floor(Math.random() - 0.5))
  );
  return (
    <div className="  w-200 mt-5 m-auto flex flex-col justify-center gap-4 items-center  ">
      <p className="capitalize">memory game</p>
      <div className="flex flex-col gap-5 w-full justify-center  items-center ">
        <ScoreBoard moves={moves} setCells={setCells} setMoves={setMoves} />
        <GameTable
          setMoves={setMoves}
          moves={moves}
          cells={cells}
          setCells={setCells}
        />
      </div>
    </div>
  );
};

export default App;
