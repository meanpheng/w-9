import { useState } from "react";
import Entity from "./Entity";
import GameOver from "./GameOver";
import Logs from "./Logs";

function Game() {
  const [playerHealth, setPlayerHealth] = useState(100);
  const [monsterHealth, setMonsterHealth] = useState(100);
  const [logs, setLogs] = useState([]);
  const [round, setRound] = useState(0);

  function getRandom(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  const gameOver = playerHealth <= 0 || monsterHealth <= 0;
  const canSpecial = round % 3 === 0 && round !== 0;

  let result = "";
  if (playerHealth <= 0 && monsterHealth <= 0) result = "Draw!";
  else if (monsterHealth <= 0) result = "You won!";
  else if (playerHealth <= 0) result = "You lost!";

  function addLog(isPlayer, isDamage, text) {
    setLogs((prev) => [
      { isPlayer, isDamage, text },
      ...prev,
    ]);
  }

  function monsterAttack() {
    const dmg = getRandom(8, 15);
    setPlayerHealth((prev) => Math.max(prev - dmg, 0));
    addLog(false, true, `takes ${dmg} damages`);
  }

  function attackHandler() {
    setRound((r) => r + 1);

    const dmg = getRandom(5, 12);
    setMonsterHealth((prev) => Math.max(prev - dmg, 0));
    addLog(true, true, `takes ${dmg} damages`);

    monsterAttack();
  }

  function specialHandler() {
    setRound((r) => r + 1);

    const dmg = getRandom(10, 25);
    setMonsterHealth((prev) => Math.max(prev - dmg, 0));
    addLog(true, true, `takes ${dmg} damages (special)`);

    monsterAttack();
  }

  function healHandler() {
    setRound((r) => r + 1);

    const heal = getRandom(8, 15);
    setPlayerHealth((prev) => Math.min(prev + heal, 100));
    addLog(true, false, `heal ${heal} life points`);

    monsterAttack();
  }

  // ✅ renamed function
  function killYourselfHandler() {
    setPlayerHealth(0);
  }

  function restartGame() {
    setPlayerHealth(100);
    setMonsterHealth(100);
    setLogs([]);
    setRound(0);
  }

  return (
    <>
      <Entity name="Monster" health={monsterHealth} />
      <Entity name="Your" health={playerHealth} />

      {!gameOver && (
        <section id="controls">
          <button onClick={attackHandler}>ATTACK</button>
          <button onClick={specialHandler} disabled={!canSpecial}>
            SPECIAL ATTACK
          </button>
          <button onClick={healHandler}>HEAL</button>
          <button onClick={killYourselfHandler}>
            KILL YOURSELF
          </button>
        </section>
      )}

      {gameOver && (
        <GameOver title={result} restartGame={restartGame} />
      )}

      <Logs logs={logs} />
    </>
  );
}

export default Game;