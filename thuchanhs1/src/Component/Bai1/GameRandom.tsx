import React, { useState } from "react";

const GameRandom = () => {
  const [luotDuDoan, setLuotDuDoan] = useState<number>(10);
  const [number, setNumber] = useState<number>(0);
  const [random, setRandom] = useState<number>(0);
  const [play, setPlay] = useState(false);
  const [message, setMessage] = useState<string>("");

  const resetGame = () => {
    setLuotDuDoan(10);
    setPlay(false);
    setRandom(0);
    setNumber(0);
    setMessage("");
  };

  const handleNumber = () => {
    if (!play) {
      const rd = Math.floor(Math.random() * 100) + 1;
      setRandom(rd);
      setPlay(true);
      setMessage("");
      return;
    }

    if (luotDuDoan <= 1) {
      if (number === random) {
        setMessage("🎉 Chúc mừng! Bạn đã đoán đúng!");
      } else {
        setMessage(`Bạn đã hết lượt dự đoán! Số random là ${random}`);
      }
      resetGame();
      return;
    }

    const nextLuot = luotDuDoan - 1;
    setLuotDuDoan(nextLuot);

    if (number === random) {
      setMessage("🎉 Chúc mừng! Bạn đã đoán đúng!");
      resetGame();
      return;
    }

    if (number < random) {
      setMessage("Số dự đoán của bạn đang thấp hơn số random !!!");
    } else {
      setMessage("Số dự đoán của bạn đang lớn hơn số random !!!");
    }
  };

  return (
    <>
      <h1>Trò chơi Random</h1>

      {play ? (
        <p>Số lượt dự đoán còn lại của bạn là : {luotDuDoan}</p>
      ) : (
        <p>Hãy nhập số dự đoán</p>
      )}

      <form>
        <input
          type="number"
          min={1}
          max={100}
          value={number}
          onChange={(e) =>
            setNumber(e.target.value === "" ? 0 : Number(e.target.value))
          }
        />
        <button type="button" onClick={handleNumber}>
          Dự đoán
        </button>
      </form>

      {message && <p>{message}</p>}
    </>
  );
};

export default GameRandom;
