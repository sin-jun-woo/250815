// 1. React와 핵심 훅(useEffect, useState)을 가져옵니다.
// - useEffect: 컴포넌트의 생명주기(마운트, 업데이트, 언마운트)에 맞춰 특정 작업을 수행하게 합니다.
// - useState: 컴포넌트의 상태를 관리합니다.
import React, { useEffect, useState } from "react";

// 2. 화면을 구성할 자식 컴포넌트들을 가져옵니다.
import Login from "./components/Login/Login";
import Home from "./components/Home/Home";
import MainHeader from "./components/MainHeader/MainHeader";

function App() {
  // 3. 사용자의 로그인 상태를 저장하는 state를 생성합니다. 초기값은 false(로그아웃 상태)입니다.
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 4. useEffect 훅을 사용하여 컴포넌트가 처음 렌더링될 때 한 번만 실행되는 로직을 구현합니다.
  // 의존성 배열(dependency array)이 `[]`로 비어있기 때문에, 최초 마운트 시에만 호출됩니다.
  useEffect(() => {
    // 5. 브라우저의 로컬 스토리지에서 'isLoggedIn' 키의 값을 가져옵니다.
    // 로컬 스토리지는 브라우저를 닫았다 열어도 데이터가 유지되므로, 로그인 상태를 기억하는 데 사용됩니다.
    const storedUserLoggedInInfo = localStorage.getItem("isLoggedIn");

    // 6. 저장된 값이 '1'이면 (이전에 로그인했었다면)
    if (storedUserLoggedInInfo === "1") {
      // 로그인 상태(isLoggedIn)를 true로 변경합니다.
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false); // 생략 가능
    }
    // 저장된 값이 '1'이 아니거나 없으면, 초기값인 false가 그대로 유지됩니다.
  }, []);

  // 7. 로그인 처리를 위한 핸들러 함수입니다.
  // 이 함수는 Login 컴포넌트에 props로 전달됩니다.
  const loginHandler = (email, password) => {
    // 8. 로그인 성공 시, 로컬 스토리지에 'isLoggedIn' 키와 값 '1'을 저장하여 로그인 상태를 기록합니다.
    localStorage.setItem("isLoggedIn", "1");
    // 9. 컴포넌트의 로그인 상태를 true로 업데이트하여 화면을 리렌더링합니다.
    setIsLoggedIn(true);
  };

  // 10. 로그아웃 처리를 위한 핸들러 함수입니다.
  // 이 함수는 MainHeader와 Home 컴포넌트에 props로 전달됩니다.
  const logoutHandler = () => {
    // 11. 로컬 스토리지에서 'isLoggedIn' 키를 제거합니다.
    localStorage.removeItem("isLoggedIn");
    // 12. 컴포넌트의 로그인 상태를 false로 업데이트하여 화면을 리렌더링합니다.
    setIsLoggedIn(false);
  };

  return (
    // 13. 불필요한 div 생성을 막기 위해 React.Fragment를 사용합니다.
    <React.Fragment>
      {/* 14. MainHeader 컴포넌트는 항상 렌더링됩니다. 로그인 상태와 로그아웃 함수를 props로 전달합니다. */}
      <MainHeader isAuthenticated={isLoggedIn} onLogout={logoutHandler} />
      <main>
        {/* 15. 조건부 렌더링: isLoggedIn이 false일 때만 Login 컴포넌트를 보여줍니다. */}
        {!isLoggedIn && <Login onLogin={loginHandler} />}
        {/* 16. 조건부 렌더링: isLoggedIn이 true일 때만 Home 컴포넌트를 보여줍니다. */}
        {isLoggedIn && <Home onLogout={logoutHandler} />}
      </main>
    </React.Fragment>
  );
}

export default App;
