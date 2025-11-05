import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import type { RootState } from "./app/store";
import {
  decrement,
  increment,
  incrementByAmount,
} from "./features/counter/counterSlice";
import { useState } from "react";
import { setLanguage } from "./features/language/languageSlice";

function App() {
  const [value, setValue] = useState("");
  const counter = useSelector((state: RootState) => state.counter.value);
  const language = useSelector((state: RootState) => state.language.language);

  const dispatch = useDispatch();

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
