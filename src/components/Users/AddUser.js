// 1. React와 필요한 훅(useRef, useState)을 가져옵니다.
// - useRef: DOM 요소에 직접 접근하거나, 리렌더링을 유발하지 않는 값을 저장할 때 사용합니다.
// - useState: 컴포넌트의 상태를 관리하기 위해 사용합니다. 상태가 변경되면 컴포넌트가 리렌더링됩니다.
import React, { useRef, useState } from "react";

// 2. 재사용 가능한 UI 컴포넌트들을 가져옵니다.
import Card from "../UI/Card";
import Button from "../UI/Button";
import ErrorModal from "../UI/ErrorModal";
import Wrapper from "../Helpers/Wrapper";
// 3. 이 컴포넌트 전용 CSS 모듈을 가져옵니다. CSS 클래스 이름 충돌을 방지합니다.
import classes from "./AddUser.module.css";

const AddUser = (props) => {
  // 4. useRef를 사용하여 input 요소에 대한 참조(reference)를 생성합니다.
  // 이를 통해 input의 현재 값을 직접 읽어올 수 있습니다. (제어되지 않는 컴포넌트 방식)
  const nameInputRef = useRef();
  const ageInputRef = useRef();

  // 5. 에러 상태를 관리하기 위해 useState를 사용합니다.
  // 초기값은 undefined이며, 에러 발생 시 에러 객체({ title, message })가 저장됩니다.
  const [error, setError] = useState();

  // 6. 폼 제출 시 실행될 핸들러 함수입니다.
  const addUserHandler = (event) => {
    // 폼 제출 시 기본 동작인 페이지 새로고침을 막습니다.
    event.preventDefault();

    // 7. ref의 .current.value를 통해 사용자가 입력한 값을 가져옵니다.
    const enteredName = nameInputRef.current.value;
    const enteredUserAge = ageInputRef.current.value;

    // 8. 입력값 유효성 검사 (Validation)
    // 이름이나 나이가 비어있는지 확인합니다. (trim()으로 양쪽 공백 제거)
    if (enteredName.trim().length === 0 || enteredUserAge.trim().length === 0) {
      // 에러 상태를 설정하여 ErrorModal을 띄웁니다.
      setError({
        title: "유효하지 않은 입력값",
        message: "유효한 나이와 이름을 입력해주세요 (빈 값이 아닌).",
      });
      return;
    }
    // 나이가 1보다 작은지 확인합니다. (+를 붙여 문자열을 숫자로 변환)
    if (+enteredUserAge < 1) {
      setError({
        title: "유효하지 않은 나이",
        message: "유효한 나이를 입력해주세요 (> 0).",
      });
      return;
    }

    // 9. 유효성 검사를 통과하면, 부모 컴포넌트(App.js)로부터 받은 onAddUser 함수를 호출합니다.
    // 이를 통해 새로운 사용자 데이터를 부모 컴포넌트로 전달(상태 끌어올리기)합니다.
    props.onAddUser(enteredName, enteredUserAge);

    // 10. 폼 제출 후 input 필드를 비웁니다.
    // ref를 사용하면 DOM을 직접 조작하게 됩니다. 이는 React에서는 권장되는 방식은 아니지만,
    // 간단한 값 초기화에는 유용할 수 있습니다.
    nameInputRef.current.value = "";
    ageInputRef.current.value = "";
  };

  // 11. 에러 모달을 닫을 때 실행될 핸들러 함수입니다.
  const errorHandler = () => {
    // 에러 상태를 null로 설정하여 모달을 화면에서 사라지게 합니다.
    setError(null);
  };

  return (
    // 12. Wrapper 컴포넌트는 불필요한 div 렌더링을 피하기 위해 사용됩니다. (React.Fragment와 유사)
    <Wrapper>
      {/* 13. error 상태가 존재할 때만 ErrorModal 컴포넌트를 렌더링합니다. (조건부 렌더링) */}
      {error && (
        <ErrorModal
          title={error.title}
          message={error.message}
          onConfirm={errorHandler}
        />
      )}
      {/* 14. Card 컴포넌트로 폼을 감싸서 일관된 UI 스타일을 적용합니다. */}
      <Card className={classes.input}>
        <form onSubmit={addUserHandler}>
          <label htmlFor="username">사용자 이름</label>
          {/* 15. input 요소에 ref를 연결하여 DOM에 직접 접근할 수 있도록 합니다. */}
          <input id="username" type="text" ref={nameInputRef} />
          <label htmlFor="age">나이</label>
          <input id="age" type="number" ref={ageInputRef} />
          <Button type="submit">사용자 추가</Button>
        </form>
      </Card>
    </Wrapper>
  );
};

export default AddUser;
