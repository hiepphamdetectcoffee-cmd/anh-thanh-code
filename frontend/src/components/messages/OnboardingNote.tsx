export function OnboardingNote() {
  return (
    <div className="flex flex-col space-y-4 bg-green-700 p-2 rounded text-stone-200 text-sm">
      <span>
        Để sử dụng Ảnh Thành Code, hãy cấu hình khóa API OpenAI, Anthropic hoặc
        Gemini trong mục Cài đặt (biểu tượng bánh răng ở thanh bên).{" "}
        <a
          href="https://github.com/abi/screenshot-to-code/blob/main/Troubleshooting.md"
          className="inline underline hover:opacity-70"
          target="_blank"
        >
          Xem hướng dẫn lấy khóa API tại đây.
        </a>{" "}
        Khóa API chỉ được lưu trên trình duyệt của bạn, không bao giờ gửi lưu
        trên máy chủ.
      </span>
    </div>
  );
}
