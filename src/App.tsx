import "./App.css";
import type { RootState } from "./app/store";
import {
  decrement,
  increment,
  incrementByAmount,
} from "./features/counter/counterSlice";
import { useState } from "react";
import { setLanguage } from "./features/language/languageSlice";
import { useAppDispatch, useAppSelector } from "./app/hooks";

function App() {
  const [value, setValue] = useState("");
  const counter = useAppSelector((state: RootState) => state.counter.value);
  const language = useAppSelector(
    (state: RootState) => state.language.language
  );

  const dispatch = useAppDispatch();

  const handleClickAmount = () => {
    if (!value) {
      return;
    }

    dispatch(incrementByAmount(Number(value)));
    setValue("");
  };

  const handleClickLanguage = () => {
    dispatch(setLanguage(language === "ru" ? "en" : "ru"));
  };

  return (
    <div>
      <div>
        <button onClick={handleClickLanguage}>
          {language === "ru" ? "RU" : "EN"}
        </button>
      </div>
      <div>
        <p>
          Счетчик: <span>{counter}</span>
        </p>
        <button onClick={() => dispatch(increment())}>Увеличить</button>
        <button onClick={() => dispatch(decrement())}>Уменьшить</button>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: "1rem",
          }}
        >
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Введите число"
          />
          <button onClick={handleClickAmount}>Прибавить</button>
        </div>
      </div>
    </div>
  );
}

export default App;
