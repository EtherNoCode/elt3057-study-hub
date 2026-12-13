import { stripHtmlForPrompt } from './latex.js';

export const DEFAULT_GEMINI_URL = 'https://gemini.google.com/app';

export function getEffectiveGeminiUrl(state) {
  const raw = (state.geminiUrl || '').trim();
  if (!raw) return DEFAULT_GEMINI_URL;
  if (/^https?:\/\//i.test(raw)) return raw;
  return `https://${raw}`;
}

export function buildUetGradingPrompt({
  problem,
  slideTitle = '',
  studentNote = '',
  files = [],
  includeAnswer = true,
  isCustom = false,
}) {
  const workFiles = files.filter((f) => f.role !== 'prompt_img');
  const promptImgFiles = files.filter((f) => f.role === 'prompt_img');

  const lines = [];
  lines.push(
    'Bạn là Giảng viên chấm thi học phần **Truyền thông số và Mã hóa (ELT 3057)** tại **Khoa Điện tử - Viễn thông, Trường Đại học Công nghệ — ĐHQGHN (UET-VNU)**.'
  );
  lines.push(
    'Hãy chấm bài làm tự luận của sinh viên một cách nghiêm túc, chuẩn xác từng bước toán học và đơn vị vật lý trên **thang điểm 10.0**.'
  );
  lines.push('');

  lines.push('==================================================');
  if (isCustom) {
    lines.push(`📌 BÀI TẬP TỰ THÊM: ${problem.title || 'Đề tự luận ngoài'}`);
    if (slideTitle) lines.push(`📚 Chủ đề / Slide tham chiếu: ${slideTitle}`);
  } else {
    lines.push(`📌 MÃ CÂU HỎI: ${problem.id} — ${problem.title}`);
    lines.push(`📚 Phạm vi: Slide ${problem.slideId}${slideTitle ? ` (${slideTitle})` : ''} · Nguồn: ${problem.source || 'UET-VNU'}`);
  }
  lines.push('==================================================');
  lines.push('');

  lines.push('### 1. ĐỀ BÀI');
  if (isCustom) {
    if ((problem.promptText || '').trim()) {
      lines.push(problem.promptText.trim());
    } else if (promptImgFiles.length) {
      lines.push(
        `*(Đề bài nằm trong ${promptImgFiles.length} ảnh đề đính kèm: ${promptImgFiles.map((f) => f.name).join(', ')}. Hãy đọc chính xác đề bài từ ảnh trước khi chấm.)*`
      );
    } else {
      lines.push('*(Sinh viên đính kèm cả đề bài và lời giải trong ảnh/file bên dưới.)*');
    }
  } else {
    lines.push(stripHtmlForPrompt(problem.statementHtml));
  }
  lines.push('');

  lines.push('### 2. BÀI LÀM CỦA SINH VIÊN');
  if (workFiles.length > 0) {
    lines.push(
      `- Sinh viên đính kèm **${workFiles.length} file bài làm** (${workFiles.map((f) => `${f.name} [${f.isPdf ? 'PDF' : 'Ảnh'}]`).join(', ')}). Hãy đọc kỹ chữ viết tay, các bước biến đổi công thức, sơ đồ/hình vẽ và kết quả số trong file đính kèm.`
    );
  } else {
    lines.push('- Sinh viên sẽ đính kèm ảnh chụp vở / file PDF bài làm ngay trong tin nhắn này (hoặc trình bày trực tiếp ở phần ghi chú dưới đây).');
  }

  if ((studentNote || '').trim()) {
    lines.push('- **Bài nháp / Ghi chú thêm của sinh viên:**');
    lines.push('"""');
    lines.push(studentNote.trim());
    lines.push('"""');
  }
  lines.push('');

  if (!isCustom && includeAnswer) {
    lines.push('### 3. ĐÁP ÁN CHUẨN & BAREME ĐỐI CHIẾU (DÙNG ĐỂ CHẤM CHÍNH XÁC)');
    if (problem.hintFormulaHtml) {
      lines.push('- **Công thức cốt lõi:**');
      lines.push(stripHtmlForPrompt(problem.hintFormulaHtml));
    }
    if (problem.finalAnswerHtml) {
      lines.push('- **Đáp số chuẩn:**');
      lines.push(stripHtmlForPrompt(problem.finalAnswerHtml));
    }
    if (problem.solutionHtml) {
      lines.push('- **Lời giải mẫu chi tiết & Lưu ý chấm:**');
      lines.push(stripHtmlForPrompt(problem.solutionHtml));
    }
    lines.push('');
  }

  lines.push('### 4. YÊU CẦU CẤU TRÚC CHẤM BÀI (CHUẨN GIẢNG VIÊN UET)');
  lines.push('Hãy trình bày kết quả chấm rõ ràng theo đúng 5 mục sau:');
  lines.push('1. **📊 Điểm số (... / 10.0) & Nhận xét tổng quát**: Chia điểm thành phần hợp lý cho từng ý (a, b, c...) và cộng tổng điểm.');
  lines.push('2. **🔍 Chấm chi tiết từng bước làm của sinh viên**: Đối chiếu từng dòng trong ảnh/bài làm với đáp án chuẩn; đánh dấu rõ bước nào **Đúng (✅)**, bước nào **Sai hoặc thiếu lập luận (❌)**.');
  lines.push(
    '3. **⚠️ Chỉ rõ các lỗi sai kỹ thuật & đơn vị (nếu có)**: Kiểm tra thật gắt các lỗi sinh viên ĐTVT UET hay mắc: nhầm mật độ phổ tạp âm 1 phía $N_0$ với 2 phía $N_0/2$, nhầm tốc độ ký hiệu $R_s$ với tốc độ bit $R_b$, quên đổi dB sang tỉ số tuyến tính, sai dấu trực chuẩn hóa Gram–Schmidt, quên cộng modulo-2 ($\\oplus$) trong $\\text{GF}(2)$, quên bit đuôi (tail bits) của mã xoắn, hoặc thiếu đơn vị (Hz, kb/s, dB, $\\text{V}\\cdot\\text{s}$, Joule).'
  );
  lines.push('4. **✍️ Hướng dẫn sửa lại chuẩn & Mẹo trình bày phòng thi**: Viết lại gọn gàng phần bị sai và chỉ cách trình bày tự luận ngắn gọn để ăn trọn điểm tuyệt đối 10/10 trong 90 phút thi viết.');
  lines.push('5. **💡 1 Câu hỏi phản xạ ngắn**: Đặt 1 câu hỏi nhỏ xoáy vào bản chất vật lý của bài này để kiểm tra xem sinh viên đã thực sự hiểu sâu chưa.');

  return lines.join('\n');
}
