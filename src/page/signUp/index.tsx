import InputField from "./components/inputField";


function SignUpPage() {
  return (
    <div className="h-screen w-full flex items-center gap-15 flex-col mt-30">
      <div className="font-bold text-3xl">회원가입</div>
      <div className="flex flex-col border-1 border-gray-300 py-20 px-30 gap-10 rounded-3xl">
        <InputField label="이름" type="text" />
        <InputField label="아이디" type="text" />
        <InputField label="비밀번호" type="password" />
        <InputField label="생년월일" type="text" />
        <InputField label="이메일" type="email" />
        <InputField label="전화번호" type="text" />
        <button className="cursor-pointer px-5 py-3 rounded-lg bg-sky-200 hover:bg-sky-300" type="submit">완료</button>
      </div>
    </div>
  )
}

export default SignUpPage;
