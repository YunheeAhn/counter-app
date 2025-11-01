import "./App.css";
import { useState } from "react";
import counterStore from "./stores/counterStore";

function App() {
  // const [count, setCount] = useState(0);

  // zustand store 사용
  const { count, increase, decrease, increaseBy, decreaseBy, reset } = counterStore();

  const [inputValue, setInputValue] = useState(0);

  const handleChange = (e) => {
    const value = Number(e.target.value);
    setInputValue(value);
  };

  return (
    <>
      <div className="contents">
        <h1 className="title">count : {count}</h1>
        <p className="description">버튼을 클릭해보세요!</p>

        <div className="count-wrap">
          <div className="box">
            <p className="sub-tit">1씩 증가/감소</p>
            <button onClick={increase}>증가</button>
            <button onClick={decrease}>감소</button>
          </div>
          <div className="box">
            <p className="sub-tit">10씩 증가/감소</p>
            <button onClick={() => increaseBy(10)}>10씩 증가</button>
            <button onClick={() => decreaseBy(10)}>10씩 감소</button>
          </div>

          <div className="box">
            <p className="sub-tit">입력한 숫자만큼 증가/감소</p>
            <input
              type="number"
              value={inputValue}
              onChange={handleChange}
              placeholder="숫자를 입력하세요"
            />
            <button onClick={() => increaseBy(inputValue)}>입력값만큼 증가</button>
            <button onClick={() => decreaseBy(inputValue)}>입력값만큼 감소</button>
          </div>

          <div className="box">
            <p className="sub-tit">초기화</p>
            <button onClick={reset}>초기화</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
