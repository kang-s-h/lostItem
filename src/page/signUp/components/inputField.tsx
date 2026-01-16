interface InputFieldProps {
  label: string;
  type: string;
}

function InputField({ label, type }: InputFieldProps) {
  return (
    <div className="flex gap-3 items-center">
      <div className="flex">
        <div>{label} </div>
        <div className="text-red-500">*</div>
        <div className="pl-2">:</div>
      </div>
      <input type={type} placeholder={label} className="border-b-1 placeholder:text-gray-300" />
      {['아이디', '이메일', '전화번호'].includes(label) && (
        <button className="cursor-pointer text-xs p-2 bg-gray-300 rounded-lg hover:bg-gray-400">{label} 중복 확인</button>
      )}
    </div>
  )
}

export default InputField;