function LoginPage() {
  return (
    <div className="flex h-screen w-full justify-center items-center flex-col gap-10">
      <div className="text-6xl font-bold">어플 제목</div>
      <div className="flex flex-col gap-5">
        <input type="text" className="border-b-1 border-gary-500 placeholder:text-gray-400" placeholder="아이디" />
        <input type="text" className="border-b-1 border-gray-500 placeholder:text-gray-400" placeholder="비밀번호" />
      </div>
      <button className="cursor-pointer px-5 py-3 rounded-lg bg-sky-200 hover:bg-sky-300">로그인</button>
      <div className="border-b-1 text-blue-700 cursor-pointer hover:text-fuchsia-800 text-sm">회원가입 하러가기</div>
    </div>
  )
}

export default LoginPage;
