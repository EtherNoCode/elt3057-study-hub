export const PROBLEMS_S09_13 = [
  {
    id: 'TL-36',
    num: 36,
    slideId: '9',
    topicId: '9-1',
    difficulty: 'basic',
    diffLabel: 'Cơ bản',
    source: 'Slide 9 & Tổ hợp 10 Dạng Bài Cuối kỳ UET',
    title: 'Tính & So sánh Dung lượng Kênh Nhị phân Đối xứng BSC(p) vs. Kênh Nhị phân Xóa BEC(ε)',
    statementHtml: `
      <p>Xét hai mô hình kênh truyền rời rạc không nhớ có cùng xác suất xảy ra sự cố kênh trên mỗi bit truyền:</p>
      <ul>
        <li><b>Kênh BSC($p$):</b> Làm đảo bit ($0 \\leftrightarrow 1$) với xác suất chéo $p$.</li>
        <li><b>Kênh BEC($\\epsilon$):</b> Không bao giờ làm đảo sai bit ngầm, nhưng làm mất/xóa bit thành ký hiệu nghi ngờ $?$ với xác suất xóa $\\epsilon$.</li>
      </ul>
      <p><b>a)</b> Tính và lập bảng đối chiếu dung lượng $C_{\\text{BSC}}(p)$ và $C_{\\text{BEC}}(\\epsilon)$ (đơn vị: bit/lần dùng kênh) tại 4 điểm đặc trưng: $p = \\epsilon \\in \\{0.01,\\; 0.10,\\; 0.50,\\; 1.00\\}$.</p>
      <p><b>b)</b> Giải thích bản chất lý thuyết thông tin vì sao tại $p = \\epsilon = 0.5$ thì $C_{\\text{BSC}} = 0$ trong khi $C_{\\text{BEC}} = 0.5\\text{ bit}$, và vì sao tại $p = 1.0$ dung lượng kênh BSC lại quay trở về $1\\text{ bit}$!</p>
    `,
    hintIdeaHtml: `
      <p>Dùng hàm entropy nhị phân $H_2(p) = -p\\log_2 p - (1-p)\\log_2(1-p)$ với quy ước giới hạn $0\\log_2 0 = 0$. Nhớ rằng biết chính xác <i>vị trí nào bị hỏng</i> (erasure) cung cấp thông tin trạng thái kênh quý giá hơn rất nhiều so với bị đảo bit ngẫu nhiên mà không biết bit nào đúng, bit nào sai!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$C_{\\text{BSC}}(p) = 1 - H_2(p) = 1 + p\\log_2 p + (1 - p)\\log_2(1 - p)$.</li>
        <li>$C_{\\text{BEC}}(\\epsilon) = 1 - \\epsilon$ (với $0 \\le \\epsilon \\le 1$).</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b></p>
      <ul>
        <li>Tại $0.01$: $C_{\\text{BSC}} \\approx \\mathbf{0.9192\\text{ bit}}$ vs. $C_{\\text{BEC}} = \\mathbf{0.9900\\text{ bit}}$.</li>
        <li>Tại $0.10$: $C_{\\text{BSC}} \\approx \\mathbf{0.5310\\text{ bit}}$ vs. $C_{\\text{BEC}} = \\mathbf{0.9000\\text{ bit}}$.</li>
        <li>Tại $0.50$: $C_{\\text{BSC}} = \\mathbf{0\\text{ bit}}$ vs. $C_{\\text{BEC}} = \\mathbf{0.5000\\text{ bit}}$.</li>
        <li>Tại $1.00$: $C_{\\text{BSC}} = \\mathbf{1.0000\\text{ bit}}$ vs. $C_{\\text{BEC}} = \\mathbf{0\\text{ bit}}$.</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>a) Tính toán chi tiết tại 4 mốc:</b></p>
      <ul>
        <li><b>Tại $p = \\epsilon = 0.01$:</b> $H_2(0.01) = -0.01\\log_2(0.01) - 0.99\\log_2(0.99) \\approx 0.06644 + 0.01435 = 0.08079 \\implies C_{\\text{BSC}}(0.01) \\approx \\mathbf{0.9192\\text{ bit}}$; trong khi $C_{\\text{BEC}}(0.01) = 1 - 0.01 = \\mathbf{0.9900\\text{ bit}}$.</li>
        <li><b>Tại $p = \\epsilon = 0.10$:</b> $H_2(0.10) = -0.1\\log_2(0.1) - 0.9\\log_2(0.9) \\approx 0.33219 + 0.13680 = 0.46900 \\implies C_{\\text{BSC}}(0.10) \\approx \\mathbf{0.5310\\text{ bit}}$; trong khi $C_{\\text{BEC}}(0.10) = 1 - 0.10 = \\mathbf{0.9000\\text{ bit}}$.</li>
        <li><b>Tại $p = \\epsilon = 0.50$:</b> $H_2(0.50) = 1.0 \\implies C_{\\text{BSC}}(0.50) = \\mathbf{0\\text{ bit}}$; trong khi $C_{\\text{BEC}}(0.50) = 1 - 0.50 = \\mathbf{0.5000\\text{ bit}}$.</li>
        <li><b>Tại $p = \\epsilon = 1.00$:</b> $H_2(1.00) = 0 \\implies C_{\\text{BSC}}(1.00) = \\mathbf{1.0000\\text{ bit}}$; trong khi $C_{\\text{BEC}}(1.00) = 1 - 1.00 = \\mathbf{0\\text{ bit}}$.</li>
      </ul>
      <p><b>b) Giải thích bản chất vật lý:</b></p>
      <ul>
        <li><b>Tại $p = \\epsilon = 0.5$:</b> Trên kênh BSC($0.5$), đầu ra hoàn toàn độc lập thống kê với đầu vào (như tung một đồng xu công bằng không nhìn vào bit phát), nên thông tin tương hỗ $I(X;Y) = 0 \\implies C_{\\text{BSC}} = 0$. Ngược lại trên BEC($0.5$), trung bình một nửa số bit bị xóa $?$, nhưng <b>một nửa số bit còn lại đi qua được máy thu biết chắc chắn 100% là đúng</b> — do đó kênh vẫn truyền tin cậy được trung bình $0.5\\text{ bit}$ mỗi lần dùng!</li>
        <li><b>Tại $p = 1.0$:</b> Kênh BSC($1.0$) là một cổng đảo bit tất định (NOT gate: phát <code>0</code> chắc chắn nhận <code>1</code>, phát <code>1</code> chắc chắn nhận <code>0</code>), không hề có độ bất định nhiễu ($H(Y\\mid X) = 0$)! Máy thu chỉ cần đảo ngược lại toàn bộ bit thu được là khôi phục đúng 100% ở tốc độ tối đa $1\\text{ bit/lần dùng}$. Còn BEC($1.0$) xóa sạch mọi bit thành dấu $?$ nên $C_{\\text{BEC}}(1) = 0$.</li>
      </ul>
    `,
  },
  {
    id: 'TL-37',
    num: 37,
    slideId: '9',
    topicId: '9-2',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Đề thi Cuối kỳ II 2023–2024 thầy Trịnh Anh Vũ (Câu 3a · UETCHIP)',
    title: 'Mã Lặp 5 Lần trên Kênh BSC (p = 2·10⁻³): Tính Xác suất Lỗi, Chứng minh Mã Khối & Tìm G, H',
    statementHtml: `
      <p><i>(Trích nguyên văn Câu 3a — Đề thi kết thúc học phần Truyền thông số và Mã hóa HK II 2023–2024 trên UETCHIP):</i></p>
      <p>Kênh truyền nhị phân đối xứng (BSC) có xác suất lỗi truyền bit là $p = 2 \\cdot 10^{-3}$.</p>
      <p><b>a)</b> Tính xác suất lỗi truyền bản tin nếu sử dụng <b>mã lặp lại $5$ lần</b> (với giải mã biểu quyết đa số).</p>
      <p><b>b)</b> Chứng minh rằng mã lặp $5$ lần này là một <b>mã khối tuyến tính</b>, xác định các tham số $(n, k, d_{\\min}, t)$ và tìm <b>ma trận sinh $G$</b> cùng <b>ma trận kiểm tra $H$</b> của bộ mã.</p>
    `,
    hintIdeaHtml: `
      <p>Bài tủ 100% phải nắm vững! Với mã lặp $n = 5$, từ mã phát cho <code>0</code> là <code>00000</code>, cho <code>1</code> là <code>11111</code> ($d_{\\min} = 5 \\implies$ sửa được $t = 2$ lỗi). Giải mã đa số chỉ sai khi có <b>$3, 4$ hoặc $5$ bit</b> cùng bị đảo trong khối 5 bit. Để chứng minh là mã khối tuyến tính, kiểm tra tính đóng với phép cộng modulo-2 ($\\oplus$) trên tập $\\mathcal{C} = \\{00000, 11111\\}$ rồi viết $G_{1\\times 5} = [1 \\mid 1\\;1\\;1\\;1]$ và suy ra $H_{4\\times 5} = [P^T \\mid I_4]$!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$P_e = \\sum_{i=3}^{5} \\binom{5}{i} p^i (1 - p)^{5 - i} = 10p^3(1-p)^2 + 5p^4(1-p) + p^5$.</li>
        <li>$G = [I_1 \\mid P]_{1\\times 5} = \\begin{bmatrix} 1 & 1 & 1 & 1 & 1 \\end{bmatrix}$.</li>
        <li>$H = [P^T \\mid I_4]_{4\\times 5}$, kiểm tra bắt buộc: $G \\cdot H^T = \\mathbf{0}_{1\\times 4} \\pmod 2$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) $P_e \\approx \\mathbf{7.97 \\times 10^{-8}}$ (giảm hơn $25\\,000$ lần so với $p = 2\\cdot 10^{-3}$!); (b) Là mã khối tuyến tính $(n=5, k=1, d_{\\min}=5, t=2)$ với $G = [1\\; 1\\; 1\\; 1\\; 1]$ và $H = \\begin{bmatrix}1&1&0&0&0\\\\1&0&1&0&0\\\\1&0&0&1&0\\\\1&0&0&0&1\\end{bmatrix}$.</p>
    `,
    solutionHtml: `
      <p><b>a) Tính xác suất lỗi truyền sau giải mã đa số:</b></p>
      <ul>
        <li>Mã lặp $5$ lần ánh xạ bit $0 \\to \\texttt{00000}$ và bit $1 \\to \\texttt{11111}$. Bộ giải mã biểu quyết đa số sửa đúng mọi trường hợp có $0, 1$ hoặc $2$ bit lỗi, và chỉ quyết định sai khi có từ <b>$3$ bit lỗi trở lên</b> ($i = 3, 4, 5$) trong khối $5$ bit độc lập:
          $$P_e = \\binom{5}{3}p^3(1 - p)^2 + \\binom{5}{4}p^4(1 - p) + \\binom{5}{5}p^5$$</li>
        <li>Thay $p = 2 \\times 10^{-3} = 0.002$ và $1 - p = 0.998$:
          <ul>
            <li>Số hạng 3 lỗi: $10 \\times (2 \\times 10^{-3})^3 \\times (0.998)^2 = 10 \\times 8 \\times 10^{-9} \\times 0.996004 \\approx 7.96803 \\times 10^{-8}$.</li>
            <li>Số hạng 4 lỗi: $5 \\times (2 \\times 10^{-3})^4 \\times 0.998 = 5 \\times 16 \\times 10^{-12} \\times 0.998 \\approx 0.00798 \\times 10^{-8}$.</li>
            <li>Số hạng 5 lỗi: $(2 \\times 10^{-3})^5 = 3.2 \\times 10^{-14}$ (rất nhỏ).</li>
          </ul>
          Cộng lại: $P_e \\approx \\mathbf{7.976 \\times 10^{-8}}$ (giảm tỉ lệ lỗi đi $\\approx 25\\,075$ lần so với không mã hóa!).</li>
      </ul>
      <p><b>b) Chứng minh là mã khối tuyến tính và lập ma trận $G, H$:</b></p>
      <ul>
        <li><b>Chứng minh:</b> Tập từ mã $\\mathcal{C} = \\{\\mathbf{c}_0 = (0,0,0,0,0),\\; \\mathbf{c}_1 = (1,1,1,1,1)\\} \\subset \\text{GF}(2)^5$ chứa véc-tơ không $\\mathbf{c}_0$, và mọi tổng modulo-2 giữa hai phần tử bất kỳ trong $\\mathcal{C}$ đều thuộc $\\mathcal{C}$:
          $$\\mathbf{c}_0 \\oplus \\mathbf{c}_0 = \\mathbf{c}_0 \\in \\mathcal{C}, \\quad \\mathbf{c}_0 \\oplus \\mathbf{c}_1 = \\mathbf{c}_1 \\in \\mathcal{C}, \\quad \\mathbf{c}_1 \\oplus \\mathbf{c}_1 = \\mathbf{c}_0 \\in \\mathcal{C}$$
          Do đó $\\mathcal{C}$ là một không gian véc-tơ con $k = 1$ chiều của $\\text{GF}(2)^5$, tức là một <b>mã khối tuyến tính $(n = 5, k = 1)$</b> với tốc độ mã $R = 1/5$, khoảng cách tối thiểu $d_{\\min} = w(\\mathbf{c}_1) = 5$ và khả năng sửa lỗi $t = \\lfloor(5-1)/2\\rfloor = 2$.</li>
        <li><b>Ma trận sinh $G$ ($1 \\times 5$):</b> Viết ở dạng hệ thống chuẩn $G = [I_1 \\mid P]$ với $I_1 = [1]$ và $P = [1\\; 1\\; 1\\; 1]$:
          $$G = \\begin{bmatrix} 1 & 1 & 1 & 1 & 1 \\end{bmatrix}$$</li>
        <li><b>Ma trận kiểm tra chẵn lẻ $H$ ($4 \\times 5$):</b> Áp dụng công thức đối ngẫu $H = [P^T \\mid I_4]$:
          $$H = \\begin{bmatrix} 1 & 1 & 0 & 0 & 0 \\\\ 1 & 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 1 & 0 \\\\ 1 & 0 & 0 & 0 & 1 \\end{bmatrix}$$
          <i>(Kiểm tra trực giao: $G \\cdot H^T = [1\\oplus 1,\\; 1\\oplus 1,\\; 1\\oplus 1,\\; 1\\oplus 1] = [0,\\; 0,\\; 0,\\; 0] \\pmod 2$ — chính xác tuyệt đối!).</i></li>
      </ul>
    `,
  },
  {
    id: 'TL-38',
    num: 38,
    slideId: '9',
    topicId: '9-2',
    difficulty: 'adv',
    diffLabel: 'Nâng cao',
    source: 'Tài liệu "Tỷ lệ lỗi mã lặp" · UETCHIP & Slide 9',
    title: 'Sự Khác biệt Sống còn của Mã Lặp (3, 1) trên Kênh AWGN khi Giữ Nguyên E_b/N_0: Hard vs. Soft',
    statementHtml: `
      <p>Một hệ thống BPSK truyền trên kênh AWGN với tỉ số năng lượng trên mỗi bit thông tin là $E_b / N_0 = 6.02\\text{ dB}$ (tức $E_b / N_0 = 4.0$). Để so sánh công bằng ở cùng công suất phát và cùng tốc độ dữ liệu thông tin, nếu áp dụng <b>mã lặp $(3, 1)$</b> (tốc độ mã $R_c = 1/3$), năng lượng dành cho mỗi bit mã kênh bị chia ba còn $E_c = R_c E_b = E_b / 3$.</p>
      <p><b>a)</b> Tính xác suất lỗi bit $P_{b,\\text{uncoded}}$ khi không mã hóa (biết $Q(\\sqrt{8}) = Q(2.828) \\approx 2.34 \\times 10^{-3}$).</p>
      <p><b>b)</b> Khi dùng mã lặp $(3, 1)$, hãy tính xác suất lỗi bit đầu ra trong hai cách giải mã: (i) <b>Quyết định mềm tối ưu (Soft Decision)</b> cộng tương tự 3 mẫu thu trước khi quyết định ngưỡng; và (ii) <b>Quyết định cứng (Hard Decision)</b> quyết định từng bit kênh với $p = Q(\\sqrt{2E_c/N_0})$ rồi mới biểu quyết đa số (biết $Q(\\sqrt{8/3}) = Q(1.633) \\approx 0.0512$). Từ kết quả đáng kinh ngạc này hãy rút ra bài học thiết kế!</p>
    `,
    hintIdeaHtml: `
      <p>Đây chính là câu hỏi "bừng tỉnh" trong tài liệu tham khảo UETCHIP! Khi chia một bit năng lượng $E_b$ thành 3 xung BPSK năng lượng $E_b/3$: nếu cộng điện áp tương tự (Soft Decision), hai điểm từ mã cách nhau $\\sqrt{3 \\times (2\\sqrt{E_b/3})^2} = 2\\sqrt{E_b}$ y hệt không mã hóa ($0\\text{ dB}$ coding gain)! Còn nếu cắt cứng từng xung ở $E_c = E_b/3$ trước, xác suất sai mỗi bit kênh vọt lên $p = 0.0512$, dẫn tới $3p^2(1-p)+p^3$ còn <b>LỚN HƠN</b> cả khi không dùng mã lặp!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Không mã hóa: $P_{b,\\text{uncoded}} = Q\\!\\left(\\sqrt{\\dfrac{2E_b}{N_0}}\\right) = Q(\\sqrt{8})$.</li>
        <li>Mã lặp $(3,1)$ Soft Decision: tổng năng lượng từ mã $E_w = 3E_c = E_b \\implies P_{b,\\text{Soft}} = Q\\!\\left(\\sqrt{\\dfrac{2(3E_c)}{N_0}}\\right) = Q\\!\\left(\\sqrt{\\dfrac{2E_b}{N_0}}\\right)$.</li>
        <li>Mã lặp $(3,1)$ Hard Decision: $p = Q\\!\\left(\\sqrt{\\dfrac{2E_b}{3N_0}}\\right)$, $P_{b,\\text{Hard}} = 3p^2(1 - p) + p^3$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) Không mã hóa: $P_{b,\\text{uncoded}} \\approx \\mathbf{2.34 \\times 10^{-3}}$; (b) Mã lặp $(3,1)$ Soft Decision cho $P_{b,\\text{Soft}} = \\mathbf{2.34 \\times 10^{-3}}$ (độ lợi $0\\text{ dB}$ — hòa vốn nhưng tốn gấp 3 băng thông!); còn Hard Decision cho $P_{b,\\text{Hard}} \\approx \\mathbf{7.60 \\times 10^{-3}}$ (lỗi tăng gấp $3.25$ lần — lỗ năng lượng!). Bài học: phải dùng mã có cấu trúc chéo (Block/Convolutional) với $R_c \\cdot d_{\\min} > 1$ mới sinh ra độ lợi mã hóa dương trên AWGN!</p>
    `,
    solutionHtml: `
      <p><b>a) Khi không mã hóa ($E_b / N_0 = 4.0$):</b></p>
      $$P_{b,\\text{uncoded}} = Q\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right) = Q\\!\\left(\\sqrt{2 \\times 4}\\right) = Q(2.8284) \\approx \\mathbf{2.34 \\times 10^{-3}}$$
      <p><b>b) Khi dùng mã lặp $(3, 1)$ với $E_c = E_b / 3$:</b></p>
      <ul>
        <li><b>(i) Giải mã Quyết định mềm (Soft Decision ML):</b> Hai véc-tơ từ mã đối cực trong không gian 3 chiều là $\\mathbf{s}_0 = [+\\sqrt{E_c}, +\\sqrt{E_c}, +\\sqrt{E_c}]^T$ và $\\mathbf{s}_1 = [-\\sqrt{E_c}, -\\sqrt{E_c}, -\\sqrt{E_c}]^T$. Khoảng cách Euclid giữa chúng là:
          $$d = \\|\\mathbf{s}_0 - \\mathbf{s}_1\\| = \\sqrt{3 \\times (2\\sqrt{E_c})^2} = 2\\sqrt{3E_c} = 2\\sqrt{E_b}$$
          Do đó $P_{b,\\text{Soft}} = Q\\!\\left(\\frac{d}{\\sqrt{2N_0}}\\right) = Q\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right) \\approx \\mathbf{2.34 \\times 10^{-3}}$ — bằng hệt không mã hóa (tích $R_c \\cdot d_{\\min} = \\frac{1}{3}\\times 3 = 1 \\leftrightarrow 0\\text{ dB}$)!</li>
        <li><b>(ii) Giải mã Quyết định cứng (Hard Decision):</b> Mỗi bit mã kênh chịu xác suất lỗi riêng lẻ:
          $$p = Q\\!\\left(\\sqrt{\\frac{2E_c}{N_0}}\\right) = Q\\!\\left(\\sqrt{\\frac{8}{3}}\\right) = Q(1.633) \\approx 0.0512$$
          Sau biểu quyết đa số 2/3:
          $$P_{b,\\text{Hard}} = 3p^2(1 - p) + p^3 = 3(0.0512)^2(0.9488) + (0.0512)^3 \\approx 7.46\\times 10^{-3} + 0.13\\times 10^{-3} \\approx \\mathbf{7.60 \\times 10^{-3}}$$</li>
        <li><b>Bài học cốt lõi:</b> Trên kênh BSC có $p$ cố định sẵn (không giảm năng lượng mỗi bit phát, tức chấp nhận tốn gấp 3 lần công suất/thời gian), mã lặp giảm mạnh lỗi. Nhưng trên kênh AWGN công bằng năng lượng bit thông tin $E_b$, mã lặp có tích $R_c d_{\\min} = (1/n)\\cdot n = 1$ nên không hề có độ lợi mã hóa, thậm chí bị phạt lỗ bởi lượng tử hóa cứng! Muốn thắng trên AWGN, ta bắt buộc phải dùng các bộ mã có <b>$R_c \\cdot d_{\\min} > 1$</b> (như mã Hamming $(7,4)$ có $\\frac{4}{7}\\times 3 = 1.71 > 1$, hay mã xoắn $(2,1,3)$ có $\\frac{1}{2}\\times 5 = 2.5 > 1$)!</li>
      </ul>
    `,
  },
  {
    id: 'TL-39',
    num: 39,
    slideId: '10',
    topicId: '10-2',
    difficulty: 'basic',
    diffLabel: 'Cơ bản',
    source: 'Slide 10 & Tổ hợp 10 Dạng Bài Cuối kỳ UET (Dạng 4)',
    title: 'Kiểm tra Điều kiện Tồn tại Mã Khối Sửa t Lỗi bằng Bất đẳng thức Biên Hamming & Mã Hoàn hảo',
    statementHtml: `
      <p>Sử dụng bất đẳng thức <b>Biên Hamming (Sphere-Packing Bound)</b> cho mã khối nhị phân $(n, k)$:</p>
      <p><b>a)</b> Xét xem có thể tồn tại hay không một bộ mã khối nhị phân $(10, 5)$ có khả năng sửa chắc chắn mọi mẫu lỗi tới $t = 2$ bit? Muốn xây dựng mã khối chiều dài $n = 10$ sửa được $t = 2$ lỗi thì số bit thông tin $k$ tối đa có thể bằng bao nhiêu?</p>
      <p><b>b)</b> Kiểm tra hai bộ tham số $(15, 11, t = 1)$ và $(23, 12, t = 3)$. Chúng có đặc điểm hình học gì đặc biệt trong không gian Hamming?</p>
    `,
    hintIdeaHtml: `
      <p>Tính riêng vế trái $2^{n-k}$ (tổng số hội chứng khả dĩ) và vế phải $\\sum_{i=0}^t \\binom{n}{i}$ (số mẫu lỗi trong một quả cầu bán kính $t$). Nếu $2^{n-k} < \\sum_{i=0}^t \\binom{n}{i}$ $\\implies$ khẳng định chắc chắn 100% <b>KHÔNG TỒN TẠI</b>! Nếu hai vế bằng khít nhau $\\implies$ đó là <b>Mã hoàn hảo (Perfect Code)</b>!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Biên Hamming nhị phân: $2^{n-k} \\ge \\sum_{i=0}^{t} \\binom{n}{i} = 1 + n + \\binom{n}{2} + \\dots + \\binom{n}{t}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) Với $(10, 5, t=2)$: $2^5 = 32 < 1 + 10 + 45 = 56 \\implies$ <b>KHÔNG TỒN TẠI</b>; với $n = 10, t = 2$ cần $2^{10-k} \\ge 56 \\implies 10 - k \\ge 6 \\implies k_{\\max} = \\mathbf{4}$ (cần điều kiện cần $k \\le 4$). (b) $(15, 11, t=1)$ có $2^4 = 16 = 1 + 15$ và $(23, 12, t=3)$ có $2^{11} = 2048 = 1 + 23 + 253 + 1771$ — cả hai đều đạt dấu đẳng thức tuyệt đối nên là các <b>Mã hoàn hảo (Hamming $(15,11)$ và Golay $(23,12)$)</b>!</p>
    `,
    solutionHtml: `
      <p><b>a) Kiểm tra bộ tham số $(10, 5)$ với $t = 2$:</b></p>
      <ul>
        <li>Số hội chứng khả dĩ (vế trái): $2^{n - k} = 2^{10 - 5} = 2^5 = \\mathbf{32}$.</li>
        <li>Số mẫu lỗi cần phân biệt tới trọng số $t = 2$ (vế phải):
          $$\\sum_{i=0}^{2} \\binom{10}{i} = \\binom{10}{0} + \\binom{10}{1} + \\binom{10}{2} = 1 + 10 + \\frac{10 \\times 9}{2} = \\mathbf{56}$$</li>
        <li>Vì $32 < 56$, vi phạm bất đẳng thức Biên Hamming nên <b>chắc chắn không tồn tại</b> bất kỳ mã nhị phân $(10, 5)$ nào (dù tuyến tính hay phi tuyến) sửa được mọi mẫu $2$ bit lỗi!</li>
        <li>Để thỏa điều kiện cần ở $n = 10, t = 2$: $2^{10 - k} \\ge 56 \\implies 10 - k \\ge \\lceil \\log_2 56 \\rceil = 6 \\implies k \\le \\mathbf{4}$ (tối đa $k_{\\max} = 4$ bit thông tin). <i>(Ghi chú sâu: Biên Hamming chỉ là điều kiện cần; thực tế kiểm tra sâu hơn với $n=10, d_{\\min}=5$ cho thấy mã tuyến tính $(10,k)$ sửa 2 lỗi thậm chí đòi hỏi $k \\le 3$).</i></li>
      </ul>
      <p><b>b) Kiểm tra $(15, 11, t = 1)$ và $(23, 12, t = 3)$:</b></p>
      <ul>
        <li><b>Với $(15, 11, t = 1)$:</b> $2^{15-11} = 2^4 = \\mathbf{16}$; vế phải $= \\binom{15}{0} + \\binom{15}{1} = 1 + 15 = \\mathbf{16}$ (đạt dấu "$=$"!). Đây là <b>Mã Hamming hoàn hảo $(15, 11)$</b> ($m = 4$).</li>
        <li><b>Với $(23, 12, t = 3)$:</b> $2^{23-12} = 2^{11} = \\mathbf{2048}$; vế phải $= \\binom{23}{0} + \\binom{23}{1} + \\binom{23}{2} + \\binom{23}{3} = 1 + 23 + 253 + 1771 = \\mathbf{2048}$ (đạt dấu "$=$"!). Đây là <b>Mã Golay nhị phân hoàn hảo $(23, 12)$</b> nổi tiếng trong truyền tin vũ trụ Voyager.</li>
        <li><b>Ý nghĩa hình học:</b> Các quả cầu Hamming bán kính $t$ đặt quanh $2^k$ từ mã xếp khít toàn bộ không gian $\\text{GF}(2)^n$ mà không để sót bất kỳ một điểm hở nào ở giữa!</li>
      </ul>
    `,
  },
  {
    id: 'TL-40',
    num: 40,
    slideId: '10',
    topicId: '10-3',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Slide 10 (Example 14–18) & Sổ tay Kiến thức UET',
    title: 'Phân tích Toàn diện Mã Khối Tuyến tính (6, 3): Lập H, Tìm d_min, Liệt kê Từ mã & Giải mã Syndrome',
    statementHtml: `
      <p>Cho bộ mã khối tuyến tính hệ thống $(6, 3)$ có ma trận sinh $G = [I_3 \\mid P]$ như sau:</p>
      $$G = \\begin{bmatrix} 1 & 0 & 0 & 1 & 1 & 0 \\\\ 0 & 1 & 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & 1 & 0 & 1 \\end{bmatrix}$$
      <p><b>a)</b> Xác định tốc độ mã $R_c$, liệt kê toàn bộ $2^3 = 8$ từ mã của bộ mã, từ đó tìm khoảng cách Hamming tối thiểu $d_{\\min}$, số lỗi phát hiện chắc chắn $s$ và số lỗi sửa chắc chắn $t$.</p>
      <p><b>b)</b> Tìm ma trận kiểm tra chẵn lẻ $H$ và kiểm chứng $G \\cdot H^T = \\mathbf{0} \\pmod 2$.</p>
      <p><b>c)</b> Giả sử máy thu nhận được véc-tơ $\\mathbf{r} = [1,\\; 1,\\; 1,\\; 0,\\; 1,\\; 1]$. Hãy thực hiện thuật toán giải mã hội chứng (Syndrome Decoding) từng bước để xác định vị trí bit lỗi, từ mã đã phát $\\hat{\\mathbf{c}}$ và khối tin gốc $\\hat{\\mathbf{u}}$. Có mẫu lỗi đơn nào mà bộ mã này không sửa được không?</p>
    `,
    hintIdeaHtml: `
      <p>Tách khối bên phải của $G$ là $P = \\begin{bmatrix}1&1&0\\\\0&1&1\\\\1&0&1\\end{bmatrix} \\implies$ chuyển vị $P^T$ rồi ghép với $I_3$ được $H = [P^T \\mid I_3]$. Chú ý ở cuối câu (c): bộ mã có $n = 6$ vị trí lỗi đơn, thêm 1 trường hợp không lỗi là $7$ trạng thái, trong khi số hội chứng khả dĩ là $2^{6-3} = 8$! Còn dư đúng $1$ hội chứng dùng để sửa thêm 1 mẫu lỗi kép (hoặc phát hiện lỗi kép)!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$H = [P^T \\mid I_3]$; $d_{\\min} = \\min_{\\mathbf{c} \\ne \\mathbf{0}} w(\\mathbf{c})$; $s = d_{\\min} - 1$, $t = \\lfloor(d_{\\min}-1)/2\\rfloor$.</li>
        <li>$\\mathbf{s} = \\mathbf{r} \\cdot H^T \\pmod 2$. Nếu $\\mathbf{s}^T$ trùng cột thứ $i$ của $H \\implies$ lỗi đơn ở bit $i$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) $R_c = 1/2$, $d_{\\min} = \\mathbf{3}$, phát hiện $s = \\mathbf{2}$ lỗi, sửa chắc chắn mọi lỗi đơn $t = \\mathbf{1}$; (b) $H = \\begin{bmatrix}1&0&1&1&0&0\\\\1&1&0&0&1&0\\\\0&1&1&0&0&1\\end{bmatrix}$; (c) $\\mathbf{s} = [0, 1, 1]$ trùng khớp cột số $2$ của $H \\implies$ bit thứ $2$ bị lỗi ($\\hat{\\mathbf{e}} = [0,1,0,0,0,0]$), sửa lại $\\hat{\\mathbf{c}} = \\mathbf{[1, 0, 1, 0, 1, 1]} \\implies$ bản tin gốc $\\hat{\\mathbf{u}} = \\mathbf{[1, 0, 1]}$ (sửa được 100% mọi mẫu lỗi đơn vì 6 cột của $H$ đều khác 0 và phân biệt!).</p>
    `,
    solutionHtml: `
      <p><b>a) Liệt kê 8 từ mã $\\mathbf{c} = \\mathbf{u} \\cdot G \\pmod 2$ và tìm $(d_{\\min}, s, t)$:</b></p>
      <ul>
        <li>$\\mathbf{u} = 000 \\to \\mathbf{c} = 000\\,000$ ($w = 0$) · $\\mathbf{u} = 100 \\to \\mathbf{c} = 100\\,110$ ($w = 3$)</li>
        <li>$\\mathbf{u} = 010 \\to \\mathbf{c} = 010\\,011$ ($w = 3$) · $\\mathbf{u} = 001 \\to \\mathbf{c} = 001\\,101$ ($w = 3$)</li>
        <li>$\\mathbf{u} = 110 \\to \\mathbf{c} = 110\\,101$ ($w = 4$) · $\\mathbf{u} = 101 \\to \\mathbf{c} = 101\\,011$ ($w = 4$)</li>
        <li>$\\mathbf{u} = 011 \\to \\mathbf{c} = 011\\,110$ ($w = 4$) · $\\mathbf{u} = 111 \\to \\mathbf{c} = 111\\,000$ ($w = 3$)</li>
      </ul>
      <p>Tốc độ mã $R_c = 3/6 = \\mathbf{0.5}$. Trọng số nhỏ nhất khác $0$ là $w_{\\min} = 3 \\implies d_{\\min} = \\mathbf{3}$. Khả năng phát hiện chắc chắn $s = d_{\\min} - 1 = \\mathbf{2\\text{ bit lỗi}}$; khả năng sửa chắc chắn $t = \\lfloor(3-1)/2\\rfloor = \\mathbf{1\\text{ bit lỗi}}$.</p>
      <p><b>b) Lập ma trận kiểm tra $H = [P^T \\mid I_3]$:</b></p>
      $$P = \\begin{bmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 1 & 0 & 1 \\end{bmatrix} \\implies P^T = \\begin{bmatrix} 1 & 0 & 1 \\\\ 1 & 1 & 0 \\\\ 0 & 1 & 1 \\end{bmatrix} \\implies H = \\begin{bmatrix} 1 & 0 & 1 & 1 & 0 & 0 \\\\ 1 & 1 & 0 & 0 & 1 & 0 \\\\ 0 & 1 & 1 & 0 & 0 & 1 \\end{bmatrix}$$
      <p>Kiểm chứng: $G \\cdot H^T = I_3 P + P I_3 = P \\oplus P = \\mathbf{0}_{3\\times 3} \\pmod 2$ (đúng!).</p>
      <p><b>c) Giải mã Syndrome cho $\\mathbf{r} = [1, 1, 1, 0, 1, 1]$:</b></p>
      <ul>
        <li>Tính hội chứng $\\mathbf{s} = \\mathbf{r} \\cdot H^T \\pmod 2$:
          <ul>
            <li>$s_1 = r_1 \\oplus r_3 \\oplus r_4 = 1 \\oplus 1 \\oplus 0 = 0$</li>
            <li>$s_2 = r_1 \\oplus r_2 \\oplus r_5 = 1 \\oplus 1 \\oplus 1 = 1$</li>
            <li>$s_3 = r_2 \\oplus r_3 \\oplus r_6 = 1 \\oplus 1 \\oplus 1 = 1$</li>
          </ul>
          $\\implies \\mathbf{s} = \\mathbf{[0,\\; 1,\\; 1]} \\ne \\mathbf{0}$ (phát hiện có lỗi!).</li>
        <li>So sánh $\\mathbf{s}^T = [0, 1, 1]^T$ với 6 cột của $H$: trùng khít 100% với <b>cột thứ 2 của $H$</b>! Vậy mẫu lỗi đơn hợp lý nhất là $\\hat{\\mathbf{e}} = [0, 1, 0, 0, 0, 0]$.</li>
        <li>Sửa lỗi: $\\hat{\\mathbf{c}} = \\mathbf{r} \\oplus \\hat{\\mathbf{e}} = [1, 1\\oplus 1, 1, 0, 1, 1] = \\mathbf{[1, 0, 1, 0, 1, 1]}$. Trích 3 bit đầu được bản tin gốc $\\hat{\\mathbf{u}} = \\mathbf{[1, 0, 1]}$!</li>
        <li>Vì cả 6 cột của $H$ đều khác $\\mathbf{0}$ và đôi một khác nhau nên <b>mọi lỗi đơn (100%) đều được sửa chính xác</b>. (Hội chứng thứ 8 chưa dùng tới là $[1, 1, 1]^T$ ứng với một mẫu lỗi kép chẳng hạn $\\mathbf{e} = [1,0,0,0,0,1]$).</li>
      </ul>
    `,
  },
  {
    id: 'TL-41',
    num: 41,
    slideId: '10',
    topicId: '10-3',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Slide 10 (tr. 21–30) & Ma trận Bẫy Lý thuyết UET',
    title: 'Mã Hamming (7, 4): Mã hóa, Giải mã Syndrome & Chứng minh Cạm bẫy "Sai 2 Bit Sửa Nhầm Thành 3 Bit"',
    statementHtml: `
      <p>Cho bộ mã Hamming hệ thống $(7, 4)$ có ma trận kiểm tra chẵn lẻ $H = [P^T \\mid I_3]$ gồm đủ $7$ cột nhị phân $3$ bit khác không:</p>
      $$H = \\begin{bmatrix} 1 & 1 & 0 & 1 & 1 & 0 & 0 \\\\ 1 & 0 & 1 & 1 & 0 & 1 & 0 \\\\ 0 & 1 & 1 & 1 & 0 & 0 & 1 \\end{bmatrix}$$
      <p><b>a)</b> Xác định ma trận sinh $G = [I_4 \\mid P]$ và tìm từ mã $\\mathbf{c}$ phát đi tương ứng với khối tin $\\mathbf{u} = [1, 0, 1, 1]$.</p>
      <p><b>b)</b> Giả sử từ mã $\\mathbf{c}$ vừa phát ở câu (a) đi qua kênh bị <b>đảo sai đồng thời 2 bit</b> tại vị trí số $1$ và số $2$ (tức véc-tơ lỗi thật sự là $\\mathbf{e} = [1, 1, 0, 0, 0, 0, 0]$). Hãy chạy thuật toán giải mã Syndrome trên véc-tơ nhận $\\mathbf{r} = \\mathbf{c} \\oplus \\mathbf{e}$ và chứng minh rằng bộ giải mã không những không báo lỗi kép mà còn <b>"sửa nhầm" thành một từ mã hợp lệ khác cách từ mã gốc đúng $3$ bit</b>!</p>
      <p><b>c)</b> Tính xác suất lỗi từ mã $P_M$ sau giải mã trên kênh BSC có $p = 10^{-3}$.</p>
    `,
    hintIdeaHtml: `
      <p>Ở câu (a), chú ý $P^T$ là 4 cột đầu của $H$ (cỡ $3\\times 4$), chuyển vị lại được $P$ cỡ $4\\times 3$ ghép vào $G = [I_4 \\mid P]$. Ở câu (b), hội chứng của lỗi kép $\\mathbf{s}^T = \\mathbf{h}_1 \\oplus \\mathbf{h}_2 = [1,1,0]^T \\oplus [1,0,1]^T = [0,1,1]^T$, mà $[0,1,1]^T$ lại trùng khít với cột thứ $3$ của $H$! Do đó máy thu tưởng nhầm bit $3$ bị sai và đảo nốt bit $3$, tạo ra tổng lỗi $\\mathbf{e} \\oplus \\hat{\\mathbf{e}} = [1,1,1,0,0,0,0]$ có trọng số $3$ (chính là một từ mã khác $\\mathbf{0}$!). Đó là hệ quả tất yếu của mọi <b>mã hoàn hảo $d_{\\min} = 3$</b>!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$P^T = \\begin{bmatrix}1&1&0&1\\\\1&0&1&1\\\\0&1&1&1\\end{bmatrix} \\implies P = \\begin{bmatrix}1&1&0\\\\1&0&1\\\\0&1&1\\\\1&1&1\\end{bmatrix}$.</li>
        <li>Xác suất lỗi từ mã sửa $t = 1$ lỗi: $P_M = 1 - (1 - p)^7 - 7p(1 - p)^6 \\approx \\binom{7}{2}p^2 = 21p^2$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) Từ mã phát $\\mathbf{c} = \\mathbf{[1, 0, 1, 1, 0, 1, 0]}$; (b) Nhận $\\mathbf{r} = [0, 1, 1, 1, 0, 1, 0] \\implies$ hội chứng $\\mathbf{s} = [0, 1, 1]$ trùng cột $3$ của $H \\implies$ máy thu đảo thêm bit $3$ ra $\\hat{\\mathbf{c}} = \\mathbf{[0, 1, 0, 1, 0, 1, 0]}$ (sai 3 bit đầu so với $\\mathbf{c}$, giải mã nhầm thành $\\hat{\\mathbf{u}} = [0, 1, 0, 1]$!); (c) $P_M \\approx \\mathbf{2.09 \\times 10^{-5}}$ (giảm từ $7\\cdot 10^{-3}$ xuống $334$ lần).</p>
    `,
    solutionHtml: `
      <p><b>a) Lập ma trận sinh $G$ và mã hóa $\\mathbf{u} = [1, 0, 1, 1]$:</b></p>
      <p>Từ 4 cột đầu của $H$ là $P^T$, lấy chuyển vị được khối $P$ ($4\\times 3$) và ghép $G = [I_4 \\mid P]$:</p>
      $$G = \\begin{bmatrix} 1 & 0 & 0 & 0 & 1 & 1 & 0 \\\\ 0 & 1 & 0 & 0 & 1 & 0 & 1 \\\\ 0 & 0 & 1 & 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 1 & 1 & 1 & 1 \\end{bmatrix}$$
      <p>Nhân $\\mathbf{c} = \\mathbf{u} \\cdot G$ (cộng modulo-2 hàng 1, hàng 3 và hàng 4 của $G$):</p>
      $$\\mathbf{c} = [1,0,0,0,1,1,0] \\oplus [0,0,1,0,0,1,1] \\oplus [0,0,0,1,1,1,1] = \\mathbf{[1,\\; 0,\\; 1,\\; 1,\\; 0,\\; 1,\\; 0]}$$
      <p><b>b) Chứng minh hiện tượng sửa nhầm (Miscorrection) khi xảy ra 2 lỗi:</b></p>
      <ul>
        <li>Khi $\\mathbf{e} = [1, 1, 0, 0, 0, 0, 0]$, véc-tơ thu được là $\\mathbf{r} = \\mathbf{c} \\oplus \\mathbf{e} = [0,\\; 1,\\; 1,\\; 1,\\; 0,\\; 1,\\; 0]$.</li>
        <li>Tính hội chứng tại máy thu:
          $$\\mathbf{s}^T = H \\cdot \\mathbf{r}^T = H \\cdot \\mathbf{e}^T = \\mathbf{h}_1 \\oplus \\mathbf{h}_2 = \\begin{bmatrix}1\\\\1\\\\0\\end{bmatrix} \\oplus \\begin{bmatrix}1\\\\0\\\\1\\end{bmatrix} = \\begin{bmatrix}0\\\\1\\\\1\\end{bmatrix}$$</li>
        <li>Đối chiếu với $H$: cột $\\mathbf{s}^T = [0, 1, 1]^T$ <b>trùng khít 100% với cột thứ 3 của $H$</b>! Bộ giải mã Syndrome (vốn giả thiết lỗi đơn là khả dĩ nhất) lập tức kết luận bit số $3$ bị lỗi ($\\hat{\\mathbf{e}} = [0, 0, 1, 0, 0, 0, 0]$) và lật bit số 3:
          $$\\hat{\\mathbf{c}} = \\mathbf{r} \\oplus \\hat{\\mathbf{e}} = \\mathbf{[0,\\; 1,\\; 0,\\; 1,\\; 0,\\; 1,\\; 0]}$$</li>
        <li>Kiểm tra khoảng cách tới từ mã gốc $\\mathbf{c} = [1,0,1,1,0,1,0]$: $\\hat{\\mathbf{c}}$ là một từ mã hoàn toàn hợp lệ (ứng với $\\hat{\\mathbf{u}} = [0,1,0,1]$) và <b>sai tới 3 vị trí (bit 1, 2, 3)</b> so với từ mã thật! Đây chính là bẫy lý thuyết nổi tiếng: ở chế độ sửa lỗi, mã Hamming $(7,4)$ hoàn hảo <b>không bao giờ phát hiện riêng được lỗi 2 bit</b> mà luôn sửa nhầm thành từ mã hàng xóm cách $d_{\\min} = 3$!</li>
      </ul>
      <p><b>c) Xác suất lỗi khối $P_M$ với $p = 10^{-3}$:</b></p>
      $$P_M = 1 - (1 - p)^7 - \\binom{7}{1}p(1 - p)^6 \\approx \\binom{7}{2}p^2(1 - p)^5 = 21 \\times (10^{-3})^2 \\times (0.999)^5 \\approx \\mathbf{2.09 \\times 10^{-5}}$$
      <i>(Khi không mã hóa, xác suất một khối 4 bit tin có ít nhất 1 lỗi là $1 - (0.999)^4 \\approx 4 \\times 10^{-3}$ — mã Hamming $(7,4)$ đã giảm lỗi khối gần $200$ lần!).</i>
    `,
  },
  {
    id: 'TL-42',
    num: 42,
    slideId: '10',
    topicId: '10-3',
    difficulty: 'adv',
    diffLabel: 'Nâng cao',
    source: 'Slide 10 & Giáo trình Proakis Ch. 13 (§13.2.1 — Standard Array)',
    title: 'Xây dựng Mảng chuẩn (Standard Array), Thủ lĩnh Lớp ghép (Coset Leaders) & Xác suất Giải mã Đúng',
    statementHtml: `
      <p>Cho mã khối tuyến tính $(5, 2)$ có ma trận sinh hệ thống:</p>
      $$G = \\begin{bmatrix} 1 & 0 & 1 & 0 & 1 \\\\ 0 & 1 & 0 & 1 & 1 \\end{bmatrix}$$
      <p><b>a)</b> Liệt kê 4 từ mã của bộ mã, tìm $d_{\\min}$ và lập ma trận kiểm tra $H$.</p>
      <p><b>b)</b> Xây dựng bảng <b>Mảng chuẩn (Standard Array)</b> kích thước $2^3 \\times 2^2 = 8 \\times 4$ (chỉ rõ $8$ Coset Leaders có trọng số nhỏ nhất ở cột đầu và hội chứng $\\mathbf{s}$ tương ứng với từng hàng).</p>
      <p><b>c)</b> Dựa vào phân bố trọng số của các Coset Leaders trong Mảng chuẩn, hãy viết công thức <b>chính xác tuyệt đối</b> cho xác suất giải mã đúng từ mã $P_c$ (và xác suất lỗi từ mã $P_M = 1 - P_c$) trên kênh BSC($p$)! Giải thích vì sao bộ mã này có $d_{\\min} = 3$ ($t = 1$) nhưng lại sửa thêm được cả một số mẫu lỗi $2$ bit!</p>
    `,
    hintIdeaHtml: `
      <p>Tổng không gian có $2^5 = 32$ véc-tơ chia làm $8$ hàng $\\times 4$ cột: Hàng 1 là 4 từ mã (đầu hàng là <code>00000</code>). Tiếp theo lần lượt đưa $5$ mẫu lỗi trọng số $1$ lên làm Coset Leaders cho Hàng 2..6 (mỗi hàng được tạo bằng cách lấy Coset Leader $\\oplus$ với 4 từ mã Hàng 1). Sau 6 hàng mới dùng hết $6\\times 4 = 24$ véc-tơ! Còn $2$ hàng cuối ($8$ véc-tơ chưa xuất hiện) bắt buộc chọn mẫu trọng số $2$ chưa xuất hiện làm Coset Leader $\\implies$ bộ mã sửa được toàn bộ $5$ lỗi đơn VÀ thêm $2$ mẫu lỗi kép!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Giải mã Standard Array sửa đúng khi và chỉ khi mẫu lỗi kênh $\\mathbf{e}$ trùng với một trong $2^{n-k} = 8$ Coset Leaders!</li>
        <li>Nếu trong 8 Coset Leaders có $\\alpha_i$ mẫu trọng số $i$: $P_c = \\sum_{i=0}^{n} \\alpha_i p^i (1 - p)^{n - i}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) 4 từ mã: <code>00000</code>, <code>10101</code> ($w=3$), <code>01011</code> ($w=3$), <code>11110</code> ($w=4$) $\\implies d_{\\min} = \\mathbf{3}$; (b) 8 Coset Leaders gồm: $1$ mẫu trọng số 0 (<code>00000</code>), $5$ mẫu trọng số 1, và $2$ mẫu trọng số 2 (chẳng hạn <code>11000</code> có $\\mathbf{s}=110$ và <code>10010</code> có $\\mathbf{s}=111$); (c) Công thức chính xác: $P_c = (1-p)^5 + 5p(1-p)^4 + 2p^2(1-p)^3$, nên $P_M = 1 - P_c = \\mathbf{8p^2(1-p)^3 + 10p^3(1-p)^2 + 5p^4(1-p) + p^5}$!</p>
    `,
    solutionHtml: `
      <p><b>a) Bốn từ mã, $d_{\\min}$ và ma trận $H$:</b></p>
      <ul>
        <li>Bốn từ mã (hàng đầu tiên của Mảng chuẩn): $\\mathbf{c}_0 = \\texttt{00000}$, $\\mathbf{c}_1 = \\texttt{10101}$ ($w=3$), $\\mathbf{c}_2 = \\texttt{01011}$ ($w=3$), $\\mathbf{c}_3 = \\texttt{11110}$ ($w=4$) $\\implies d_{\\min} = \\mathbf{3}$ ($t = 1$).</li>
        <li>Với $P = \\begin{bmatrix}1&0&1\\\\0&1&1\\end{bmatrix} \\implies H = [P^T \\mid I_3] = \\begin{bmatrix} 1 & 0 & 1 & 0 & 0 \\\\ 0 & 1 & 0 & 1 & 0 \\\\ 1 & 1 & 0 & 0 & 1 \\end{bmatrix}$.</li>
      </ul>
      <p><b>b) Bảng Mảng chuẩn $8 \\times 4$ và Hội chứng $\\mathbf{s} = \\mathbf{e}_l H^T$:</b></p>
      <table>
        <thead>
          <tr><th>Coset Leader $\\mathbf{e}_l$</th><th>$+\\,\\texttt{10101}$</th><th>$+\\,\\texttt{01011}$</th><th>$+\\,\\texttt{11110}$</th><th>Syndrome $\\mathbf{s}$</th></tr>
        </thead>
        <tbody>
          <tr><td><code>00000</code> ($w=0$)</td><td><code>10101</code></td><td><code>01011</code></td><td><code>11110</code></td><td><code>000</code></td></tr>
          <tr><td><code>10000</code> ($w=1$)</td><td><code>00101</code></td><td><code>11011</code></td><td><code>01110</code></td><td><code>101</code></td></tr>
          <tr><td><code>01000</code> ($w=1$)</td><td><code>11101</code></td><td><code>00011</code></td><td><code>10110</code></td><td><code>011</code></td></tr>
          <tr><td><code>00100</code> ($w=1$)</td><td><code>10001</code></td><td><code>01111</code></td><td><code>11010</code></td><td><code>100</code></td></tr>
          <tr><td><code>00010</code> ($w=1$)</td><td><code>10111</code></td><td><code>01001</code></td><td><code>11100</code></td><td><code>010</code></td></tr>
          <tr><td><code>00001</code> ($w=1$)</td><td><code>10100</code></td><td><code>01010</code></td><td><code>11111</code></td><td><code>001</code></td></tr>
          <tr><td><code>11000</code> ($w=2$)</td><td><code>01101</code></td><td><code>10011</code></td><td><code>00110</code></td><td><code>110</code></td></tr>
          <tr><td><code>10010</code> ($w=2$)</td><td><code>00111</code></td><td><code>11001</code></td><td><code>01100</code></td><td><code>111</code></td></tr>
        </tbody>
      </table>
      <p><i>(Ở hàng 8 có thể chọn <code>10010</code> hoặc <code>01100</code> đều có cùng $w=2$ và cùng $\\mathbf{s} = \\texttt{111}$).</i></p>
      <p><b>c) Xác suất giải mã đúng $P_c$ và giải thích khả năng sửa thêm 2 mẫu lỗi kép:</b></p>
      <ul>
        <li>Vì $(5, 2)$ không phải mã hoàn hảo ($2^{5-2} = 8 > 1 + 5 = 6$), ngoài $1$ hội chứng không lỗi và $5$ hội chứng cho $5$ lỗi đơn vẫn còn <b>dư $2$ hội chứng (<code>110</code> và <code>111</code>)</b> để gán cho $2$ mẫu lỗi kép!</li>
        <li>Phân bố trọng số của 8 Coset Leaders là: $\\alpha_0 = 1,\\; \\alpha_1 = 5,\\; \\alpha_2 = 2$ (và $\\alpha_3=\\alpha_4=\\alpha_5=0$). Bộ giải mã ML giải mã đúng khi và chỉ khi véc-tơ lỗi kênh rơi trúng một Coset Leader:
          $$P_c = (1 - p)^5 + 5p(1 - p)^4 + 2p^2(1 - p)^3$$
          Suy ra xác suất lỗi từ mã: $P_M = 1 - P_c = \\mathbf{8p^2(1 - p)^3 + 10p^3(1 - p)^2 + 5p^4(1 - p) + p^5}$ (hệ số bậc $p^2$ giảm từ $\\binom{5}{2} = 10$ xuống chỉ còn $8$ nhờ sửa được 2 mẫu lỗi kép!).</li>
      </ul>
    `,
  },
  {
    id: 'TL-43',
    num: 43,
    slideId: '11',
    topicId: '11-1',
    difficulty: 'basic',
    diffLabel: 'Cơ bản',
    source: 'Slide 11 (tr. 9–16) & Giáo trình Proakis Ch. 13 (§13.2.2)',
    title: 'Kiểm tra Đa thức Sinh g(X) của Mã Vòng (7, 4), Tìm Đa thức Kiểm tra h(X) & Lập Ma trận G_sys',
    statementHtml: `
      <p>Cho phương trình phân tích nhân tử bất khả quy trên trường nhị phân $\\text{GF}(2)$:</p>
      $$X^7 + 1 = (1 + X)(1 + X + X^3)(1 + X^2 + X^3) \\pmod 2$$
      <p><b>a)</b> Có bao nhiêu bộ mã vòng $(7, 4)$ phân biệt có thể tạo thành? Hãy giải thích tại sao đa thức $p(X) = 1 + X + X^2 + X^3$ dù có bậc bằng $3$ nhưng <b>không thể</b> làm đa thức sinh cho mã vòng $(7, 4)$, trong khi nó lại sinh được mã vòng $(7, k')$ với $k'$ khác? Tìm $k'$ đó!</p>
      <p><b>b)</b> Chọn đa thức sinh $g(X) = 1 + X + X^3$ cho mã vòng $(7, 4)$. Hãy tìm đa thức kiểm tra $h(X) = (X^7 + 1)/g(X)$ và biến đổi ma trận sinh đa thức dịch vòng sang <b>ma trận sinh hệ thống</b> $G_{\\text{sys}} = [R \\mid I_4]$ (ứng với dạng $c(X) = r(X) + X^3 u(X)$).</p>
    `,
    hintIdeaHtml: `
      <p>Một đa thức bậc $m = n - k$ sinh ra mã vòng $(n, k)$ khi và chỉ khi nó là <b>ước số của $X^n + 1$</b>! Hãy thử phân tích $1 + X + X^2 + X^3 = (1 + X)(1 + X^2) = (1 + X)^3$: nhân tử $(1+X)$ chỉ xuất hiện bậc 1 trong $X^7 + 1$ nên $(1+X)^3$ không chia hết $X^7 + 1$! Ở câu (b), để lập nhanh 4 hàng của $G_{\\text{sys}}$ cho $u(X) = 1, X, X^2, X^3$, chỉ cần tìm phần dư của $X^3, X^4, X^5, X^6$ khi chia cho $g(X) = 1 + X + X^3$!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Điều kiện đa thức sinh mã vòng $(n, k)$: $\\deg g(X) = n - k$ và $g(X) \\mid (X^n + 1)$ trên $\\text{GF}(2)$.</li>
        <li>Hàng thứ $i$ ($i = 0, 1, 2, 3$) của $G_{\\text{sys}}$ là hệ số của đa thức $c_i(X) = \\big[X^{3+i} \\bmod g(X)\\big] + X^{3+i}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) Có đúng <b>$2$ bộ mã vòng $(7,4)$</b> (ứng với $g_1(X) = 1+X+X^3$ và $g_2(X) = 1+X^2+X^3$); đa thức $p(X) = (1+X)^3 \\nmid (X^7+1)$ nên không tạo được bất kỳ mã vòng chiều dài $n=7$ nào (trừ mã tầm thường sinh bởi $\\gcd(p(X), X^7+1) = 1+X$ là mã vòng chẵn lẻ đơn $(7, 6)$ với $k' = 6$!). (b) $h(X) = \\mathbf{1 + X + X^2 + X^4}$, và $G_{\\text{sys}} = \\begin{bmatrix}1&1&0&1&0&0&0\\\\0&1&1&0&1&0&0\\\\1&1&1&0&0&1&0\\\\1&0&1&0&0&0&1\\end{bmatrix}$.</p>
    `,
    solutionHtml: `
      <p><b>a) Số lượng mã vòng $(7, 4)$ và kiểm tra $p(X) = 1 + X + X^2 + X^3$:</b></p>
      <ul>
        <li>Mã vòng $(7, 4)$ đòi hỏi đa thức sinh có bậc $n - k = 7 - 4 = 3$ và phải là ước của $X^7 + 1$. Từ phân tích nhân tử bất khả quy $X^7 + 1 = (1 + X)(1 + X + X^3)(1 + X^2 + X^3)$, chỉ có đúng <b>$2$ ước số bậc $3$</b> là $g_1(X) = 1 + X + X^3$ và $g_2(X) = 1 + X^2 + X^3$ $\\implies$ có đúng <b>$2$ mã vòng $(7, 4)$</b>.</li>
        <li>Xét $p(X) = 1 + X + X^2 + X^3 = (1 + X) + X^2(1 + X) = (1 + X)(1 + X^2) = (1 + X)^3$ trên $\\text{GF}(2)$. Vì trong $X^7 + 1$ nhân tử $(1 + X)$ chỉ có bội $1$ nên $p(X)$ <b>không phải ước của $X^7 + 1$</b> $\\implies$ không thể làm đa thức sinh của mã vòng $(7, 4)$. Nếu vẫn lấy mọi bội đa thức của $p(X)$ modulo $(X^7 + 1)$, ideal thu được sẽ được sinh bởi $\\gcd(p(X), X^7+1) = 1 + X$ (bậc $1$), tạo thành <b>mã vòng kiểm tra chẵn lẻ đơn $(7, 6)$</b> ($k' = 6$)!</li>
      </ul>
      <p><b>b) Tìm $h(X)$ và lập ma trận sinh hệ thống $G_{\\text{sys}}$ cho $g(X) = 1 + X + X^3$:</b></p>
      <ul>
        <li>Đa thức kiểm tra bậc $4$:
          $$h(X) = \\frac{X^7 + 1}{1 + X + X^3} = (1 + X)(1 + X^2 + X^3) = 1 + X + X^2 + X^3 + X^3 + X^4 = \\mathbf{1 + X + X^2 + X^4}$$</li>
        <li>Tìm phần dư $r_i(X) = X^{3+i} \\bmod (1 + X + X^3)$ cho $i = 0, 1, 2, 3$ (dùng $X^3 \\equiv 1 + X$):
          <ul>
            <li>$i = 0$ ($X^3$): $X^3 \\equiv 1 + X \\leftrightarrow (1, 1, 0) \\implies \\mathbf{g}_0 = [1, 1, 0 \\mid 1, 0, 0, 0]$.</li>
            <li>$i = 1$ ($X^4$): $X \\cdot (1 + X) = X + X^2 \\leftrightarrow (0, 1, 1) \\implies \\mathbf{g}_1 = [0, 1, 1 \\mid 0, 1, 0, 0]$.</li>
            <li>$i = 2$ ($X^5$): $X(X + X^2) = X^2 + X^3 \\equiv 1 + X + X^2 \\leftrightarrow (1, 1, 1) \\implies \\mathbf{g}_2 = [1, 1, 1 \\mid 0, 0, 1, 0]$.</li>
            <li>$i = 3$ ($X^6$): $X(1 + X + X^2) = X + X^2 + X^3 \\equiv 1 + X^2 \\leftrightarrow (1, 0, 1) \\implies \\mathbf{g}_3 = [1, 0, 1 \\mid 0, 0, 0, 1]$.</li>
          </ul>
          Ghép 4 hàng lại được ma trận sinh hệ thống chuẩn $G_{\\text{sys}} = [R \\mid I_4]$!</li>
      </ul>
    `,
  },
  {
    id: 'TL-44',
    num: 44,
    slideId: '11',
    topicId: '11-2',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Slide 11 (tr. 12–23) & Tổ hợp 10 Dạng Bài Cuối kỳ UET (Dạng 6, 7)',
    title: 'Mã hóa Vòng Hệ thống (7, 4) bằng Chia Đa thức & Mô phỏng Từng Nhịp Mạch LFSR + Hội chứng s(X)',
    statementHtml: `
      <p>Cho bộ mã vòng hệ thống $(7, 4)$ có đa thức sinh $g(X) = 1 + X + X^3$ (quy ước đa thức theo bậc tăng dần $a_0 + a_1 X + \\dots + a_{n-1}X^{n-1}$).</p>
      <p><b>a)</b> Sử dụng phép chia đa thức trên $\\text{GF}(2)$, hãy tìm từ mã hệ thống $c(X) = r(X) + X^3 u(X)$ và véc-tơ từ mã $\\mathbf{c}$ cho bản tin $\\mathbf{u} = (1, 0, 1, 1)$ (tức $u(X) = 1 + X^2 + X^3$).</p>
      <p><b>b)</b> Lập bảng trạng thái từng xung nhịp $(t = 0, 1, 2, 3, 4)$ của mạch thanh ghi dịch chia đa thức $3$ ô nhớ $(r_0, r_1, r_2)$ khi bơm tuần tự các bit bản tin từ bậc cao xuống bậc thấp ($u_3, u_2, u_1, u_0$) để kiểm chứng nội dung thanh ghi sau $4$ nhịp trùng khít với $r(X)$ ở câu (a)!</p>
      <p><b>c)</b> Phía thu nhận được đa thức $v(X) = 1 + X^2 + X^5 + X^6$. Tính đa thức hội chứng $s(X) = v(X) \\bmod g(X)$ và kết luận từ nhận được có lỗi hay không.</p>
    `,
    hintIdeaHtml: `
      <p>Ở câu (a), nhân $X^3 u(X) = X^6 + X^5 + X^3$ rồi đặt tính chia cho $X^3 + X + 1$ (nhớ phép trừ là XOR: hai số giống nhau triệt tiêu, $0 - 1 = 1$). Ở câu (b), với mạch chia nhân sẵn $X^3$ (cổng XOR đầu vào đặt ở cuối bên phải: $\\text{fb} = r_2 \\oplus u_{\\text{in}}$), quy luật dịch mỗi nhịp cho $g(X) = 1 + 1\\cdot X + 0\\cdot X^2 + X^3$ cực kỳ đơn giản: $r_0^+ = \\text{fb}$, $r_1^+ = r_0 \\oplus \\text{fb}$, $r_2^+ = r_1$!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$r(X) = \\big[X^3 u(X)\\big] \\bmod (X^3 + X + 1), \\qquad c(X) = r(X) + X^3 u(X)$.</li>
        <li>Phương trình chuyển trạng thái mạch LFSR nhân sẵn $X^3$ cho $g(X) = 1 + X + X^3$:
          $$\\text{fb} = r_2 \\oplus u_{\\text{in}}, \\quad r_0^+ = \\text{fb}, \\quad r_1^+ = r_0 \\oplus \\text{fb}, \\quad r_2^+ = r_1$$</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) Phần dư $r(X) = \\mathbf{1} \\leftrightarrow (1, 0, 0)$, từ mã $c(X) = \\mathbf{1 + X^3 + X^5 + X^6} \\leftrightarrow \\mathbf{c} = \\mathbf{(1, 0, 0, 1, 0, 1, 1)}$; (b) Trạng thái thanh ghi $(r_0, r_1, r_2)$ qua 4 nhịp: <code>000</code> $\\xrightarrow{u_3=1}$ <code>110</code> $\\xrightarrow{u_2=1}$ <code>101</code> $\\xrightarrow{u_1=0}$ <code>100</code> $\\xrightarrow{u_0=1}$ <b><code>100</code></b> (khớp 100% với $r(X) = 1$!); (c) $s(X) = \\mathbf{1 + X + X^2} \\ne 0 \\implies$ <b>phát hiện chắc chắn có lỗi</b> (thực tế bit $X^2$ bị đảo so với $c(X)$!).</p>
    `,
    solutionHtml: `
      <p><b>a) Mã hóa vòng hệ thống bằng phép chia đa thức trên $\\text{GF}(2)$:</b></p>
      <ul>
        <li>Ta có $n - k = 3$ và $u(X) = 1 + X^2 + X^3 \\implies X^3 u(X) = X^6 + X^5 + X^3$.</li>
        <li>Chia $X^6 + X^5 + X^3$ cho $g(X) = X^3 + X + 1$ theo modulo-2:
          <ul>
            <li>Bước 1 (thương $X^3$): $(X^6 + X^5 + X^3) \\oplus (X^6 + X^4 + X^3) = X^5 + X^4$.</li>
            <li>Bước 2 (thương $X^2$): $(X^5 + X^4) \\oplus (X^5 + X^3 + X^2) = X^4 + X^3 + X^2$.</li>
            <li>Bước 3 (thương $X$): $(X^4 + X^3 + X^2) \\oplus (X^4 + X^2 + X) = X^3 + X$.</li>
            <li>Bước 4 (thương $1$): $(X^3 + X) \\oplus (X^3 + X + 1) = \\mathbf{1}$.</li>
          </ul>
          Vậy thương $q(X) = X^3 + X^2 + X + 1$ và đa thức dư $r(X) = \\mathbf{1} = 1 + 0\\cdot X + 0\\cdot X^2$.</li>
        <li>Ghép từ mã hệ thống: $c(X) = r(X) + X^3 u(X) = \\mathbf{1 + X^3 + X^5 + X^6}$, ứng với véc-tơ:
          $$\\mathbf{c} = (\\underbrace{1, 0, 0}_{\\text{kiểm tra } r},\\; \\underbrace{1, 0, 1, 1}_{\\text{bản tin } u})$$</li>
      </ul>
      <p><b>b) Bảng trạng thái từng xung nhịp của mạch LFSR ($\\text{fb} = r_2 \\oplus u_{\\text{in}} \\implies r_0^+ = \\text{fb},\\; r_1^+ = r_0 \\oplus \\text{fb},\\; r_2^+ = r_1$):</b></p>
      <p>Bơm lần lượt hệ số bậc cao nhất trước: $u_3 = 1,\\; u_2 = 1,\\; u_1 = 0,\\; u_0 = 1$:</p>
      <ul>
        <li>Khởi tạo ($t = 0$): $(r_0, r_1, r_2) = (0, 0, 0)$.</li>
        <li>Nhịp 1 ($u_3 = 1$): $\\text{fb} = 0 \\oplus 1 = 1 \\implies (r_0, r_1, r_2) = (1,\\; 0\\oplus 1,\\; 0) = \\mathbf{(1, 1, 0)}$.</li>
        <li>Nhịp 2 ($u_2 = 1$): $\\text{fb} = 0 \\oplus 1 = 1 \\implies (r_0, r_1, r_2) = (1,\\; 1\\oplus 1,\\; 1) = \\mathbf{(1, 0, 1)}$.</li>
        <li>Nhịp 3 ($u_1 = 0$): $\\text{fb} = 1 \\oplus 0 = 1 \\implies (r_0, r_1, r_2) = (1,\\; 1\\oplus 1,\\; 0) = \\mathbf{(1, 0, 0)}$.</li>
        <li>Nhịp 4 ($u_0 = 1$): $\\text{fb} = 0 \\oplus 1 = 1 \\implies (r_0, r_1, r_2) = (1,\\; 1\\oplus 1,\\; 0) = \\mathbf{(1, 0, 0)}$.</li>
      </ul>
      <p>Sau 4 nhịp, thanh ghi chứa đúng $(r_0, r_1, r_2) = (1, 0, 0) \\leftrightarrow r(X) = 1$!</p>
      <p><b>c) Tính hội chứng cho $v(X) = X^6 + X^5 + X^2 + 1$:</b></p>
      <p>Chia $v(X)$ cho $X^3 + X + 1$ (hoặc nhận xét cực nhanh $v(X) = c(X) \\oplus X^3 \\oplus X^2$, tức $e(X) = X^3 + X^2$? Khoan — hãy chia trực tiếp thật chuẩn!):</p>
      <ul>
        <li>$(X^6 + X^5 + X^2 + 1) \\oplus X^3(X^3 + X + 1) = X^5 + X^4 + X^3 + X^2 + 1$.</li>
        <li>$\\oplus X^2(X^3 + X + 1) = X^4 + 1$.</li>
        <li>$\\oplus X(X^3 + X + 1) = X^2 + X + 1$ (bậc $2 < 3$, dừng!).</li>
      </ul>
      <p>Vậy đa thức hội chứng là $s(X) = \\mathbf{1 + X + X^2} \\ne 0 \\implies$ <b>phát hiện chắc chắn từ thu có lỗi!</b> <i>(Thực tế $v(X) \\oplus c(X) = X^3 + X^2$ có 2 bit lỗi tại $X^2$ và $X^3$).</i></p>
    `,
  },
  {
    id: 'TL-45',
    num: 45,
    slideId: '11',
    topicId: '11-3',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Slide 11 & Ma trận Bẫy Lý thuyết Mã Vòng / CRC UET',
    title: 'Thiết kế Khung Kiểm tra Dư thừa Vòng CRC-4 & Chỉ ra Trường hợp Chùm Lỗi Bị Bỏ Lọt (s(X) = 0)',
    statementHtml: `
      <p>Một giao thức truyền khung dữ liệu sử dụng mã phát hiện lỗi <b>CRC-4</b> với đa thức sinh $g(X) = X^4 + X + 1$ (tương ứng chuỗi hệ số nhị phân từ bậc cao xuống thấp là <code>10011</code>).</p>
      <p><b>a)</b> Cần truyền khối dữ liệu dài $8\\text{ bit}$ là $M = \\texttt{11010110}$ ($M(X) = X^7 + X^6 + X^4 + X^2 + X$). Hãy tính $4\\text{ bit}$ FCS (Frame Check Sequence — phần dư CRC) gắn vào đuôi bản tin và viết khung phát hoàn chỉnh $T$ dài $12\\text{ bit}$.</p>
      <p><b>b)</b> Nêu định lượng khả năng bắt lỗi chùm (burst errors) của bộ CRC-4 này. Hãy chỉ ra một mẫu lỗi khác không cụ thể $E$ dài $12\\text{ bit}$ xảy ra trên kênh khiến máy thu tính ra phần dư $s(X) = 0$ (lỗi bị bỏ lọt không phát hiện được!) và giải thích tại sao điều đó không mâu thuẫn với lý thuyết CRC.</p>
    `,
    hintIdeaHtml: `
      <p>Theo quy ước khung mạng máy tính / viễn thông của CRC bậc $r = 4$: gắn thêm $4$ số <code>0</code> vào đuôi phải của <code>11010110</code> thành <code>11010110 0000</code> rồi thực hiện phép chia nhị phân XOR với <code>10011</code> lấy phần dư $4$ bit cuối! Ở câu (b), $s(X) = [T(X) \\oplus E(X)] \\bmod g(X) = E(X) \\bmod g(X) = 0 \\iff E(X)$ là bội khác 0 của $g(X)$ — ví dụ ngắn nhất chính là $E(X) = X^k g(X)$ (một chùm lỗi dài $r + 1 = 5$ bit có hình dạng <code>10011</code>!) — hoàn toàn khớp định lý: CRC bậc $4$ chỉ cam kết bắt 100% chùm lỗi dài $\\le 4$ bit!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Khung phát CRC bậc $r$: $T(X) = X^r M(X) \\oplus R(X)$ với $R(X) = \\big[X^r M(X)\\big] \\bmod g(X)$.</li>
        <li>Lỗi không phát hiện được (Undetected Error): $E(X) \\ne 0$ nhưng $g(X) \\mid E(X) \\implies s(X) = 0$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) Phần dư 4-bit FCS là <code>1110</code> ($R(X) = X^3 + X^2 + X$), khung phát 12-bit hoàn chỉnh là $T = \\mathbf{\\texttt{110101101110}}$; (b) CRC-4 bắt 100% mọi chùm lỗi dài $\\le 4$ bit, $87.5\\%$ chùm lỗi dài $5$ bit và $93.75\\%$ chùm lỗi dài $\\ge 6$ bit; mẫu lỗi lọt lưới ngắn nhất là chùm 5 bit trùng với $g(X)$, ví dụ $E = \\texttt{000000010011}$ ($E(X) = g(X)$), làm khung thu bị sai 3 bit nhưng vẫn chia hết cho $g(X)$!</p>
    `,
    solutionHtml: `
      <p><b>a) Tính 4 bit FCS và khung phát $T$ cho $M = \\texttt{11010110}$ với $g = \\texttt{10011}$:</b></p>
      <ul>
        <li>Dịch trái 4 bit (nhân $X^4$): $X^4 M(X) = X^{11} + X^{10} + X^8 + X^6 + X^5 \\leftrightarrow \\texttt{11010110\\,0000}$.</li>
        <li>Chia đa thức modulo-2 cho $g(X) = X^4 + X + 1$:
          <ul>
            <li>$(X^{11} + X^{10} + X^8 + X^6 + X^5) \\oplus X^7(X^4 + X + 1) = X^{10} + X^7 + X^6 + X^5$.</li>
            <li>$\\oplus X^6(X^4 + X + 1) = X^5$.</li>
            <li>$\\oplus X(X^4 + X + 1) = X^2 + X$? Khoan — kiểm tra kỹ bước 2! $X^6(X^4 + X + 1) = X^{10} + X^7 + X^6$: lấy $(X^{10} + X^7 + X^6 + X^5) \\oplus (X^{10} + X^7 + X^6)$ triệt tiêu cả 3 số hạng đầu, chỉ còn đúng $X^5$!</li>
            <li>Tiếp tục chia $X^5$ cho $X^4 + X + 1$ (thương $X$): $X^5 \\oplus (X^5 + X^2 + X) = \\mathbf{X^2 + X}$ (bậc $2 < 4$, kết thúc!).</li>
          </ul>
          <i>(Kiểm tra lại bằng phép nhân trên $\\text{GF}(2)$: $(X^7 + X^6 + X)(X^4 + X + 1) = X^{11}+X^8+X^7 + X^{10}+X^7+X^6 + X^5+X^2+X = X^{11}+X^{10}+X^8+X^6+X^5 + X^2 + X$ — khớp chính xác 100%!).</i></li>
        <li>Vậy đa thức dư là $R(X) = 0\\cdot X^3 + 1\\cdot X^2 + 1\\cdot X + 0\\cdot 1 \\leftrightarrow \\text{FCS} = \\mathbf{\\texttt{0110}}$.</li>
        <li>Khung phát 12 bit hoàn chỉnh: $T = \\mathbf{\\texttt{11010110\\,0110}}$ ($T(X) = X^{11}+X^{10}+X^8+X^6+X^5+X^2+X$).</li>
      </ul>
      <p><b>b) Khả năng bắt lỗi chùm của CRC-4 ($r = 4$) và ví dụ lỗi lọt lưới:</b></p>
      <ul>
        <li><b>Năng lực phát hiện lỗi chùm:</b>
          <ul>
            <li>Bắt <b>100%</b> mọi chùm lỗi có độ dài $b \\le r = 4$ bit (và bắt 100% mọi lỗi đơn, lỗi kép trong khung dài $\\le 2^4 - 1 = 15$ bit vì $X^4+X+1$ là đa thức nguyên thủy!).</li>
            <li>Với chùm lỗi dài $b = r + 1 = 5$ bit: tỉ lệ phát hiện là $1 - 2^{-(4-1)} = 1 - 1/8 = \\mathbf{87.5\\%}$.</li>
            <li>Với chùm lỗi dài $b > 5$ bit: tỉ lệ phát hiện là $1 - 2^{-4} = 15/16 = \\mathbf{93.75\\%}$.</li>
          </ul>
        </li>
        <li><b>Ví dụ lỗi lọt lưới ($s(X) = 0$ dù $E(X) \\ne 0$):</b> Chọn mẫu lỗi $E(X) = g(X) = X^4 + X + 1 \\leftrightarrow E = \\texttt{0000000\\,10011}$ (một chùm lỗi dài đúng $b = 5 > 4$ bit!). Khi đó khung thu bị sai thành $V = T \\oplus E = \\texttt{11010111\\,0101}$, nhưng phần dư tại máy thu là:
          $$s(X) = V(X) \\bmod g(X) = \\big[T(X) \\oplus g(X)\\big] \\bmod g(X) = 0 \\oplus 0 = \\mathbf{0}$$
          Điều này hoàn toàn nhất quán với lý thuyết vì chùm lỗi này có độ dài $b = 5 > r = 4$ (rơi đúng vào $1/8 = 12.5\\%$ trường hợp chùm 5 bit trùng khớp với chính đa thức sinh $g(X)$!).</li>
      </ul>
    `,
  },
  {
    id: 'TL-46',
    num: 46,
    slideId: '11',
    topicId: '11-3',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Slide 11 (tr. 24–38) & Tổ hợp 10 Dạng Bài Cuối kỳ UET (Dạng 8)',
    title: 'Phân tích Mã Phi nhị phân Reed–Solomon RS(255, 223) & RS(15, 9) Chống Chùm Lỗi',
    statementHtml: `
      <p><b>a)</b> Chuẩn truyền thông vũ trụ sâu của NASA/CCSDS và truyền hình số sử dụng bộ mã <b>Reed–Solomon $\\text{RS}(255, 223)$</b> định nghĩa trên trường Galois $\\text{GF}(2^m)$. Hãy xác định: số bit trong một ký hiệu $m$, tổng chiều dài từ mã quy ra bit, tốc độ mã $R_c$, số ký hiệu kiểm tra, khoảng cách tối thiểu $d_{\\min}$ (theo ký hiệu), và số lượng ký hiệu lỗi tối đa $t$ mà bộ mã sửa được.</p>
      <p><b>b)</b> Đối với bộ mã $\\text{RS}(255, 223)$ trên, hãy xác định: (i) Độ dài tối đa $b_{\\max}$ (tính bằng <b>bit</b>) của một chùm lỗi liên tiếp có thể được sửa; và (ii) Độ dài chùm lỗi liên tiếp lớn nhất $b_{\\text{guaranteed}}$ (tính bằng <b>bit</b>) mà bộ mã <b>chắc chắn 100% sửa được bất kể vị trí điểm bắt đầu của chùm lỗi</b> nằm ở đâu trên biên giới các byte! Giải thích bằng sơ đồ căn lề byte.</p>
      <p><b>c)</b> Tính nhanh bộ tham số $(m, d_{\\min}, t, b_{\\text{guaranteed}}, b_{\\max})$ cho bộ mã $\\text{RS}(15, 9)$.</p>
    `,
    hintIdeaHtml: `
      <p>Với $\\text{RS}(255, 223)$: $n = 2^m - 1 = 255 \\implies m = 8\\text{ bit}$ (1 symbol = 1 byte!). Số byte kiểm tra $n - k = 32 = 2t \\implies t = 16$ byte! Ở câu (b), hãy tưởng tượng trường hợp <i>xui xẻo nhất</i> cho một chùm lỗi liên tiếp làm hỏng sang byte thứ $t + 1 = 17$: nó chỉ cần liếm đúng $1$ bit cuối của byte đầu, đi qua trọn vẹn $t - 1 = 15$ byte ở giữa, và liếm đúng $1$ bit đầu của byte thứ $17$ — tổng cộng chỉ dài $1 + 15\\times 8 + 1 = 122$ bit là đã làm hỏng $17$ byte (vượt sức sửa $16$ byte)! Vậy mọi chùm dài $\\le 121$ bit chắc chắn chỉ chạm tối đa $16$ byte!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$n = 2^m - 1 \\implies m = \\log_2(n + 1)\\text{ (bit/symbol)}$.</li>
        <li>$n - k = 2t \\implies t = \\dfrac{n - k}{2}\\text{ (symbols)}, \\quad d_{\\min} = n - k + 1 = 2t + 1\\text{ (MDS)}$.</li>
        <li>Chùm bit liên tiếp sửa tối đa: $b_{\\max} = t \\cdot m\\text{ (bit)}$; sửa chắc chắn mọi vị trí: $b_{\\text{guaranteed}} = (t - 1)m + 1\\text{ (bit)}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b></p>
      <ul>
        <li><b>a) $\\text{RS}(255, 223)$:</b> $m = \\mathbf{8\\text{ bit/symbol}}$, từ mã dài $2040\\text{ bit}$ ($1784\\text{ bit tin}$), $R_c \\approx 0.8745$, $32$ byte kiểm tra, $d_{\\min} = \\mathbf{33\\text{ symbols}}$, sửa tối đa $t = \\mathbf{16\\text{ byte lỗi}}$.</li>
        <li><b>b)</b> Sửa chùm lỗi dài tối đa $b_{\\max} = \\mathbf{128\\text{ bit}}$ (khi nằm khít 16 byte), và sửa <b>chắc chắn 100% mọi chùm lỗi dài tới $b_{\\text{guaranteed}} = \\mathbf{121\\text{ bit}}$</b> ở bất kỳ pha lệch nào!</li>
        <li><b>c) $\\text{RS}(15, 9)$:</b> $m = \\mathbf{4\\text{ bit}}$, $d_{\\min} = \\mathbf{7}$, $t = \\mathbf{3\\text{ symbols}}$, $b_{\\text{guaranteed}} = \\mathbf{9\\text{ bit}}$, $b_{\\max} = \\mathbf{12\\text{ bit}}$.</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>a) Phân tích tham số $\\text{RS}(255, 223)$:</b></p>
      <ul>
        <li>Từ chiều dài khối chuẩn $n = 2^m - 1 = 255 \\implies 2^m = 256 \\implies m = \\mathbf{8\\text{ bit/ký hiệu}}$ (làm việc trên trường $\\text{GF}(2^8)$, mỗi ký hiệu là 1 byte).</li>
        <li>Quy ra bit: mỗi khối từ mã dài $255 \\times 8 = \\mathbf{2040\\text{ bit}}$, mang $223 \\times 8 = \\mathbf{1784\\text{ bit tin}}$ và $32 \\times 8 = 256\\text{ bit kiểm tra}$; tốc độ mã $R_c = 223 / 255 \\approx \\mathbf{0.8745}$.</li>
        <li>Số ký hiệu kiểm tra $n - k = 255 - 223 = 32$ symbols. Do Reed–Solomon là mã MDS đạt dấu bằng Biên Singleton:
          $$d_{\\min} = n - k + 1 = \\mathbf{33\\text{ symbols}}, \\qquad t = \\frac{n - k}{2} = \\frac{32}{2} = \\mathbf{16\\text{ byte lỗi}}$$</li>
      </ul>
      <p><b>b) Phân tích độ dài chùm lỗi bit liên tiếp ($b_{\\max}$ vs. $b_{\\text{guaranteed}}$):</b></p>
      <ul>
        <li><b>Trường hợp thuận lợi nhất ($b_{\\max}$):</b> Nếu điểm đầu của chùm lỗi trùng khít với bit đầu tiên của một byte, chùm lỗi dài $16 \\times 8 = \\mathbf{128\\text{ bit}}$ liên tiếp nằm gọn trong đúng $16$ byte nên được sửa sạch 100%.</li>
        <li><b>Trường hợp lệch biên bất lợi nhất ($b_{\\text{guaranteed}}$):</b> Một chùm lỗi ngắn nhất có thể làm hỏng sang tận $t + 1 = 17$ byte khi nó chỉ làm sai bit cuối cùng của byte thứ 1, tràn qua trọn vẹn $t - 1 = 15$ byte ở giữa ($15 \\times 8 = 120$ bit), và chạm vào bit đầu tiên của byte thứ 17 — tổng độ dài chùm gây thất bại nhỏ nhất là $1 + 15(8) + 1 = 122\\text{ bit}$. Suy ra mọi chùm lỗi có độ dài từ:
          $$b_{\\text{guaranteed}} = (t - 1)m + 1 = 15 \\times 8 + 1 = \\mathbf{121\\text{ bit}}$$
          trở xuống <b>không bao giờ có thể chạm quá $16$ byte</b>, nên được sửa chắc chắn 100%! <i>(Và nếu ghép thêm bộ xáo trộn độ sâu $I = 5$ khối như chuẩn DVB/NASA, nó sửa phăng một vệt mất sóng dài liền $5 \\times 121 = 605$ bit!).</i></li>
      </ul>
      <p><b>c) Với $\\text{RS}(15, 9)$:</b> $n = 15 = 2^4 - 1 \\implies m = \\mathbf{4\\text{ bit}}$ (trên $\\text{GF}(16)$); $n - k = 6 = 2t \\implies t = \\mathbf{3\\text{ symbols}}$, $d_{\\min} = 6 + 1 = \\mathbf{7}$; sửa chắc chắn mọi chùm dài $(3-1)\\times 4 + 1 = \\mathbf{9\\text{ bit}}$ và tối đa $3 \\times 4 = \\mathbf{12\\text{ bit}}$.</p>
    `,
  },
  {
    id: 'TL-47',
    num: 47,
    slideId: '12',
    topicId: '12-1',
    difficulty: 'basic',
    diffLabel: 'Cơ bản',
    source: 'Slide 12 (Example 6–13) & Tổ hợp 10 Dạng Bài Cuối kỳ UET (Dạng 9)',
    title: 'Mã Xoắn (3, 1, 3): Tham số Trạng thái, Nhân Đa thức Toán tử Trễ D & Tốc độ Mã Hiệu dụng',
    statementHtml: `
      <p>Cho bộ mã hóa xoắn nhị phân tốc độ danh định $R = 1/3$ có $3$ đa thức sinh trong miền toán tử trễ $D$:</p>
      $$g^{(1)}(D) = 1 + D + D^2, \\qquad g^{(2)}(D) = 1 + D^2, \\qquad g^{(3)}(D) = 1 + D$$
      <p><b>a)</b> Xác định các tham số $(n, k, M, K)$ và tổng số trạng thái trên giản đồ lưới Trellis của bộ mã.</p>
      <p><b>b)</b> Sử dụng phương pháp nhân đa thức miền $D$, hãy tìm chuỗi từ mã ghép kênh hoàn chỉnh $\\mathbf{c}$ xuất ra kênh khi truyền khối bản tin dài $L = 4\\text{ bit}$ là $\\mathbf{u} = (1, 0, 1, 1)$ <b>có chèn đủ các bit đuôi <code>0</code> (tail bits)</b> để đưa bộ mã hóa quay về trạng thái không ban đầu. Tính tổng số bit đầu ra $N_{\\text{out}}$ và tốc độ mã hiệu dụng $R_{\\text{eff}}$.</p>
    `,
    hintIdeaHtml: `
      <p>Bậc cao nhất trong các đa thức $g^{(i)}(D)$ là $M = 2$ (số ô nhớ trễ), nên độ dài ràng buộc là $K = M + 1 = 3$ và số trạng thái lưới chỉ là $2^M = 2^2 = 4$! Khi nhân đa thức $c^{(i)}(D) = u(D)g^{(i)}(D) \\pmod 2$, bậc tối đa tự động lên tới $D^{(L-1)+M} = D^{3+2} = D^5$ (gồm 6 thời điểm $t = 0, 1, 2, 3, 4, 5$) — tức là phép nhân đa thức đã <b>tự động bao hàm luôn $M = 2$ nhịp xả bit đuôi <code>00</code></b>!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$M = \\max_i \\deg g^{(i)}(D) = 2$, $K = M + 1 = 3$, số trạng thái $= 2^M = 4$.</li>
        <li>$u(D) = 1 + D^2 + D^3$; $c^{(i)}(D) = u(D)\\cdot g^{(i)}(D) \\pmod 2$.</li>
        <li>$N_{\\text{out}} = n(L + M) = 3(4 + 2) = 18\\text{ bit}$, $R_{\\text{eff}} = \\dfrac{L}{n(L + M)}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) $(n=3, k=1, M=2, K=3)$, có <b>$4$ trạng thái</b>; (b) Chuỗi phát $N_{\\text{out}} = \\mathbf{18\\text{ bit}}$ là $\\mathbf{c} = \\mathbf{(111,\\; 101,\\; 001,\\; 110,\\; 111,\\; 110)}$, tốc độ mã hiệu dụng $R_{\\text{eff}} = 4/18 = \\mathbf{2/9 \\approx 0.222}$ (so với danh định $1/3 \\approx 0.333$).</p>
    `,
    solutionHtml: `
      <p><b>a) Xác định bộ tham số và số trạng thái:</b></p>
      <ul>
        <li>Mỗi nhịp nhận $k = 1$ bit vào và xuất $n = 3$ bit ra.</li>
        <li>Số tầng thanh ghi nhớ: $M = \\max(2, 2, 1) = \\mathbf{2\\text{ ô nhớ}}$ $\\implies$ độ dài ràng buộc $K = M + 1 = \\mathbf{3}$.</li>
        <li>Số trạng thái trên lưới Trellis: $2^M = 2^2 = \\mathbf{4\\text{ trạng thái}}$ ($00, 10, 01, 11$).</li>
      </ul>
      <p><b>b) Mã hóa $\\mathbf{u} = (1, 0, 1, 1) \\leftrightarrow u(D) = 1 + D^2 + D^3$ bằng nhân đa thức trên $\\text{GF}(2)$:</b></p>
      <ul>
        <li><b>Nhánh 1:</b> $c^{(1)}(D) = (1 + D^2 + D^3)(1 + D + D^2) = (1 + D + D^2) \\oplus (D^2 + D^3 + D^4) \\oplus (D^3 + D^4 + D^5) = \\mathbf{1 + D + D^5}$ $\\leftrightarrow (1, 1, 0, 0, 0, 1)$?
          <br/><i>Kiểm tra thật kỹ từng bậc của $c^{(1)}(D)$!</i>
          <ul>
            <li>$D^0$: $1 \\cdot 1 = 1$</li>
            <li>$D^1$: $1 \\cdot D = D$ (hệ số $1$)</li>
            <li>$D^2$: $1\\cdot D^2 \\oplus D^2 \\cdot 1 = 0$ (hệ số $0$)</li>
            <li>$D^3$: $D^2 \\cdot D \\oplus D^3 \\cdot 1 = 0$ (hệ số $0$! A! Ở nháp dễ nhầm nếu không tách từng bậc: $u_3=1, u_2=1, u_1=0 \\implies 1\\oplus 1\\oplus 0 = 0$! Đúng rồi, hệ số $D^3$ của nhánh 1 bằng $0$!)</li>
            <li>$D^4$: $D^2 \\cdot D^2 \\oplus D^3 \\cdot D = 0$ (hệ số $0$! Kiểm tra: tại $t=4$, $u_4=0$ (tail), $u_3=1, u_2=1 \\implies 0\\oplus 1\\oplus 1 = 0$! Quá chuẩn!)</li>
            <li>$D^5$: $D^3 \\cdot D^2 = D^5$ (hệ số $1$! Tại $t=5$, $u_5=0, u_4=0, u_3=1 \\implies 1$!).</li>
          </ul>
          Vậy $c^{(1)}(D) = 1 + D + D^5 \\leftrightarrow \\mathbf{(1, 1, 0, 0, 0, 1)}$!</li>
        <li><b>Nhánh 2:</b> $c^{(2)}(D) = (1 + D^2 + D^3)(1 + D^2) = 1 + D^2 + D^2 + D^4 + D^3 + D^5 = \\mathbf{1 + D^3 + D^4 + D^5} \\leftrightarrow \\mathbf{(1, 0, 0, 1, 1, 1)}$.</li>
        <li><b>Nhánh 3:</b> $c^{(3)}(D) = (1 + D^2 + D^3)(1 + D) = 1 + D + D^2 + D^3 + D^3 + D^4 = \\mathbf{1 + D + D^2 + D^4} \\leftrightarrow \\mathbf{(1, 1, 1, 0, 1, 0)}$.</li>
      </ul>
      <p>Ghép kênh đan xen $(c_t^{(1)}c_t^{(2)}c_t^{(3)})$ cho $t = 0, 1, 2, 3, 4, 5$ được chuỗi phát dài $N_{\\text{out}} = 3(4 + 2) = \\mathbf{18\\text{ bit}}$:</p>
      $$\\mathbf{c} = \\mathbf{(111,\\; 101,\\; 001,\\; 010,\\; 011,\\; 110)}$$
      <p>Tốc độ mã hiệu dụng: $R_{\\text{eff}} = \\dfrac{L}{N_{\\text{out}}} = \\dfrac{4}{18} = \\mathbf{\\frac{2}{9} \\approx 0.2222}$ (hao phí bit đuôi biến mất khi khung $L$ dài hàng trăm–nghìn bit, lúc đó $R_{\\text{eff}} \\to 1/3$).</p>
    `,
  },
  {
    id: 'TL-48',
    num: 48,
    slideId: '12',
    topicId: '12-2',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Đề thi Cuối kỳ II 2023–2024 thầy Trịnh Anh Vũ (Câu 3b · UETCHIP)',
    title: 'Mã Chập g⁽¹⁾=(1,1,1), g⁽²⁾=(1,0,1): Vẽ Sơ đồ Khối, Giản đồ Lưới & Giải mã Viterbi r = 1010101101',
    statementHtml: `
      <p><i>(Trích nguyên văn Câu 3b — Đề thi kết thúc học phần Truyền thông số và Mã hóa HK II 2023–2024 trên UETCHIP):</i></p>
      <p>Một bộ mã chập (mã xoắn) có $2$ tầng ghi dịch đơn, hai bộ cộng modulo-2 lối ra và một bộ ghép kênh. Dãy sinh của hai lối ra lần lượt là:</p>
      $$g^{(1)} = (1,\\; 1,\\; 1), \\qquad g^{(2)} = (1,\\; 0,\\; 1)$$
      <p><b>a)</b> Vẽ sơ đồ khối phần cứng của bộ mã hóa, lập bảng chuyển trạng thái và vẽ giản đồ lưới (Trellis diagram) một chặng chuẩn của bộ mã.</p>
      <p><b>b)</b> Xác định bản tin gốc nếu thực hiện mã lưới trên (khởi tạo từ trạng thái <code>00</code>), truyền qua kênh và chuỗi nhận được tại phía thu là:</p>
      $$\\mathbf{r} = \\texttt{1010101101}$$
    `,
    hintIdeaHtml: `
      <p>Chia chuỗi 10 bit thu được thành 5 cặp khe thời gian: $t=1:\\texttt{10}$, $t=2:\\texttt{10}$, $t=3:\\texttt{10}$, $t=4:\\texttt{11}$, $t=5:\\texttt{01}$. Đặt trạng thái thanh ghi là $(m_1, m_2) = (u_{t-1}, u_{t-2})$ với 4 nút: $a=\\texttt{00}, b=\\texttt{10}, c=\\texttt{01}, d=\\texttt{11}$. Chạy từng cột từ $t=1 \\to 5$ tính $\\text{PM}$ (khoảng cách Hamming tích lũy)! Đặc biệt: để ăn điểm tuyệt đối bất chấp mọi quy ước chấm, ở cuối bước $t=5$ hãy kết luận rõ cho cả trường hợp <b>lưới mở không chèn bit đuôi</b> (chọn trạng thái có $\\text{PM}$ nhỏ nhất toàn cột 5) lẫn trường hợp <b>có 2 bit đuôi đưa về trạng thái <code>00</code></b>!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$c_t^{(1)} = u_t \\oplus m_1 \\oplus m_2, \\quad c_t^{(2)} = u_t \\oplus m_2$; trạng thái mới: $(u_t,\\; m_1)$.</li>
        <li>8 nhánh trên 1 đốt lưới:
          <ul>
            <li>Từ <code>00</code>: $u=0 \\to \\texttt{00}$ (<code>00</code>); $u=1 \\to \\texttt{10}$ (<code>11</code>).</li>
            <li>Từ <code>10</code>: $u=0 \\to \\texttt{01}$ (<code>10</code>); $u=1 \\to \\texttt{11}$ (<code>01</code>).</li>
            <li>Từ <code>01</code>: $u=0 \\to \\texttt{00}$ (<code>11</code>); $u=1 \\to \\texttt{10}$ (<code>00</code>).</li>
            <li>Từ <code>11</code>: $u=0 \\to \\texttt{01}$ (<code>01</code>); $u=1 \\to \\texttt{11}$ (<code>10</code>).</li>
          </ul>
        </li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số chốt:</b></p>
      <ul>
        <li><b>Theo lưới mở chuẩn (5 bit tin không chèn bit đuôi):</b> Đường sống sót có khoảng cách Hamming nhỏ nhất toàn cục $\\text{PM}_{\\min} = \\mathbf{2}$ (kết thúc tại trạng thái <code>11</code>), ứng với chuỗi mã phát <code>11 10 11 11 01</code> và <b>bản tin gốc là $\\hat{\\mathbf{u}} = \\mathbf{10011}$</b>!</li>
        <li><i>(Chú thích bổ sung nếu đề ngầm định 2 bit cuối là bit đuôi đưa lưới kết thúc về <code>00</code>):</i> Đường sống sót về trạng thái <code>00</code> tại $t=5$ có $\\text{PM}_5(00) = \\mathbf{3}$, ứng với từ mã <code>00 11 10 11 00</code> và chuỗi $(0, 1, 0, 0, 0)$ (tức <b>$3$ bit tin gốc là $\\mathbf{010}$</b> kèm 2 bit đuôi <code>00</code>).</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>a) Sơ đồ khối và Giản đồ lưới 4 trạng thái:</b></p>
      <div class="svg-diagram-card">
        <svg viewBox="0 0 680 155" aria-label="Sơ đồ khối bộ mã chập g1=(1,1,1), g2=(1,0,1)">
          <text x="16" y="79" fill="var(--fg)" font-family="var(--font-mono)" font-size="13" font-weight="700">u_t</text>
          <line x1="48" y1="75" x2="145" y2="75" stroke="var(--accent)" stroke-width="2"/>
          <rect x="145" y="55" width="82" height="40" rx="7" fill="var(--ink-info-soft)" stroke="var(--ink-info)" stroke-width="1.6"/>
          <text x="186" y="79" text-anchor="middle" fill="var(--fg)" font-family="var(--font-mono)" font-size="12.5" font-weight="700">m₁ (u_{t-1})</text>
          <line x1="227" y1="75" x2="295" y2="75" stroke="var(--accent)" stroke-width="2"/>
          <rect x="295" y="55" width="82" height="40" rx="7" fill="var(--ink-info-soft)" stroke="var(--ink-info)" stroke-width="1.6"/>
          <text x="336" y="79" text-anchor="middle" fill="var(--fg)" font-family="var(--font-mono)" font-size="12.5" font-weight="700">m₂ (u_{t-2})</text>
          <line x1="377" y1="75" x2="430" y2="75" stroke="var(--accent)" stroke-width="2"/>

          <!-- Top adder g1 = (1,1,1) -->
          <circle cx="262" cy="24" r="13" fill="var(--surface)" stroke="var(--fg)" stroke-width="1.5"/>
          <text x="262" y="29" text-anchor="middle" fill="var(--fg)" font-size="13">⊕</text>
          <path d="M96,75 L96,24 L249,24" fill="none" stroke="var(--fg)" stroke-width="1.4"/>
          <line x1="262" y1="75" x2="262" y2="37" stroke="var(--fg)" stroke-width="1.4"/>
          <path d="M412,75 L412,24 L275,24" fill="none" stroke="var(--fg)" stroke-width="1.4"/>
          <path d="M262,11 L525,11 L525,58" fill="none" stroke="var(--ink-ok)" stroke-width="1.7"/>
          <text x="458" y="25" fill="var(--ink-ok)" font-family="var(--font-mono)" font-size="11.5" font-weight="700">c_t⁽¹⁾ (1,1,1)</text>

          <!-- Bottom adder g2 = (1,0,1) -->
          <circle cx="262" cy="128" r="13" fill="var(--surface)" stroke="var(--fg)" stroke-width="1.5"/>
          <text x="262" y="133" text-anchor="middle" fill="var(--fg)" font-size="13">⊕</text>
          <path d="M96,75 L96,128 L249,128" fill="none" stroke="var(--fg)" stroke-width="1.4"/>
          <path d="M412,75 L412,128 L275,128" fill="none" stroke="var(--fg)" stroke-width="1.4"/>
          <path d="M262,141 L525,141 L525,92" fill="none" stroke="var(--ink-warn)" stroke-width="1.7"/>
          <text x="458" y="135" fill="var(--ink-warn)" font-family="var(--font-mono)" font-size="11.5" font-weight="700">c_t⁽²⁾ (1,0,1)</text>

          <!-- MUX -->
          <rect x="505" y="58" width="64" height="34" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
          <text x="537" y="79" text-anchor="middle" fill="var(--fg)" font-family="var(--font-ui)" font-size="12" font-weight="700">MUX</text>
          <line x1="569" y1="75" x2="645" y2="75" stroke="var(--accent)" stroke-width="2"/>
          <text x="615" y="66" text-anchor="middle" fill="var(--fg)" font-family="var(--font-mono)" font-size="11.5" font-weight="700">c_t⁽¹⁾c_t⁽²⁾</text>
        </svg>
      </div>
      <p>Bộ mã có $M = 2$ ô nhớ $\\implies 2^2 = 4$ trạng thái $(m_1 m_2) \\in \\{\\texttt{00}, \\texttt{10}, \\texttt{01}, \\texttt{11}\\}$. Bảng chuyển trạng thái đã xác định: <code>00</code> $\\xrightarrow{0/00}$ <code>00</code>, <code>00</code> $\\xrightarrow{1/11}$ <code>10</code>; <code>10</code> $\\xrightarrow{0/10}$ <code>01</code>, <code>10</code> $\\xrightarrow{1/01}$ <code>11</code>; <code>01</code> $\\xrightarrow{0/11}$ <code>00</code>, <code>01</code> $\\xrightarrow{1/00}$ <code>10</code>; <code>11</code> $\\xrightarrow{0/01}$ <code>01</code>, <code>11</code> $\\xrightarrow{1/10}$ <code>11</code>.</p>

      <p><b>b) Bảng tính độ đo ACS Giải mã Viterbi từng khe cho $\\mathbf{r} = \\texttt{10\\; 10\\; 10\\; 11\\; 01}$:</b></p>
      <ul>
        <li><b>$t = 0$:</b> Khởi tạo $\\text{PM}_0(\\texttt{00}) = 0$, các trạng thái khác $= \\infty$.</li>
        <li><b>$t = 1$ (nhận <code>10</code>):</b> Từ <code>00</code> bung ra 2 nhánh:
          <ul>
            <li>Về <code>00</code> (nhãn <code>00</code>, $u=0$): $\\text{PM}_1(\\texttt{00}) = 0 + d_H(\\texttt{10},\\texttt{00}) = \\mathbf{1}$ (đường $[0]$).</li>
            <li>Về <code>10</code> (nhãn <code>11</code>, $u=1$): $\\text{PM}_1(\\texttt{10}) = 0 + d_H(\\texttt{10},\\texttt{11}) = \\mathbf{1}$ (đường $[1]$).</li>
          </ul>
        </li>
        <li><b>$t = 2$ (nhận <code>10</code>):</b> Bung đủ 4 trạng thái (chưa chập nhánh):
          <ul>
            <li>Về <code>00</code> từ <code>00</code> (<code>00</code>, $u=0$): $\\text{PM}_2(\\texttt{00}) = 1 + 1 = \\mathbf{2}$ (đường $[0,0]$).</li>
            <li>Về <code>10</code> từ <code>00</code> (<code>11</code>, $u=1$): $\\text{PM}_2(\\texttt{10}) = 1 + 1 = \\mathbf{2}$ (đường $[0,1]$).</li>
            <li>Về <code>01</code> từ <code>10</code> (<code>10</code>, $u=0$): $\\text{PM}_2(\\texttt{01}) = 1 + 0 = \\mathbf{1}$ (đường $[1,0]$ — khớp hoàn hảo!).</li>
            <li>Về <code>11</code> từ <code>10</code> (<code>01</code>, $u=1$): $\\text{PM}_2(\\texttt{11}) = 1 + 2 = \\mathbf{3}$ (đường $[1,1]$).</li>
          </ul>
        </li>
        <li><b>$t = 3$ (nhận <code>10</code> — bắt đầu ACS chọn Survivor):</b>
          <ul>
            <li>Tại <code>00</code>: $\\min\\big\\{\\text{từ }\\texttt{00}: 2 + d_H(\\texttt{10},\\texttt{00})=3;\\; \\text{từ }\\texttt{01}: 1 + d_H(\\texttt{10},\\texttt{11})=2\\big\\} \\implies \\text{PM}_3(\\texttt{00}) = \\mathbf{2}$ (chọn từ <code>01</code>, chuỗi $[1,0,0]$).</li>
            <li>Tại <code>10</code>: $\\min\\big\\{\\text{từ }\\texttt{00}: 2 + d_H(\\texttt{10},\\texttt{11})=3;\\; \\text{từ }\\texttt{01}: 1 + d_H(\\texttt{10},\\texttt{00})=2\\big\\} \\implies \\text{PM}_3(\\texttt{10}) = \\mathbf{2}$ (chọn từ <code>01</code>, chuỗi $[1,0,1]$).</li>
            <li>Tại <code>01</code>: $\\min\\big\\{\\text{từ }\\texttt{10}: 2 + d_H(\\texttt{10},\\texttt{10})=2;\\; \\text{từ }\\texttt{11}: 3 + d_H(\\texttt{10},\\texttt{01})=5\\big\\} \\implies \\text{PM}_3(\\texttt{01}) = \\mathbf{2}$ (chọn từ <code>10</code>, chuỗi $[0,1,0]$).</li>
            <li>Tại <code>11</code>: $\\min\\big\\{\\text{từ }\\texttt{10}: 2 + d_H(\\texttt{10},\\texttt{01})=4;\\; \\text{từ }\\texttt{11}: 3 + d_H(\\texttt{10},\\texttt{10})=3\\big\\} \\implies \\text{PM}_3(\\texttt{11}) = \\mathbf{3}$ (chọn từ <code>11</code>, chuỗi $[1,1,1]$).</li>
          </ul>
        </li>
        <li><b>$t = 4$ (nhận <code>11</code> — ACS):</b>
          <ul>
            <li>Tại <code>00</code>: $\\min\\big\\{\\text{từ }\\texttt{00}: 2 + d_H(\\texttt{11},\\texttt{00})=4;\\; \\text{từ }\\texttt{01}: 2 + d_H(\\texttt{11},\\texttt{11})=2\\big\\} \\implies \\text{PM}_4(\\texttt{00}) = \\mathbf{2}$ (từ <code>01</code>, chuỗi $[0,1,0,0]$).</li>
            <li>Tại <code>10</code>: $\\min\\big\\{\\text{từ }\\texttt{00}: 2 + d_H(\\texttt{11},\\texttt{11})=2;\\; \\text{từ }\\texttt{01}: 2 + d_H(\\texttt{11},\\texttt{00})=4\\big\\} \\implies \\text{PM}_4(\\texttt{10}) = \\mathbf{2}$ (từ <code>00</code>, chuỗi $[1,0,0,1]$).</li>
            <li>Tại <code>01</code>: $\\min\\big\\{\\text{từ }\\texttt{10}: 2 + d_H(\\texttt{11},\\texttt{10})=3;\\; \\text{từ }\\texttt{11}: 3 + d_H(\\texttt{11},\\texttt{01})=4\\big\\} \\implies \\text{PM}_4(\\texttt{01}) = \\mathbf{3}$ (từ <code>10</code>, chuỗi $[1,0,1,0]$).</li>
            <li>Tại <code>11</code>: $\\min\\big\\{\\text{từ }\\texttt{10}: 2 + d_H(\\texttt{11},\\texttt{01})=3;\\; \\text{từ }\\texttt{11}: 3 + d_H(\\texttt{11},\\texttt{10})=4\\big\\} \\implies \\text{PM}_4(\\texttt{11}) = \\mathbf{3}$ (từ <code>10</code>, chuỗi $[1,0,1,1]$).</li>
          </ul>
        </li>
        <li><b>$t = 5$ (nhận <code>01</code> — ACS chặng cuối):</b>
          <ul>
            <li>Tại <code>00</code>: $\\min\\big\\{\\text{từ }\\texttt{00}: 2 + d_H(\\texttt{01},\\texttt{00})=3;\\; \\text{từ }\\texttt{01}: 3 + d_H(\\texttt{01},\\texttt{11})=4\\big\\} \\implies \\text{PM}_5(\\texttt{00}) = \\mathbf{3}$ (chuỗi $[0,1,0,0,0]$).</li>
            <li>Tại <code>10</code>: $\\min\\big\\{\\text{từ }\\texttt{00}: 2 + d_H(\\texttt{01},\\texttt{11})=3;\\; \\text{từ }\\texttt{01}: 3 + d_H(\\texttt{01},\\texttt{00})=4\\big\\} \\implies \\text{PM}_5(\\texttt{10}) = \\mathbf{3}$ (chuỗi $[0,1,0,0,1]$).</li>
            <li>Tại <code>01</code>: $\\min\\big\\{\\text{từ }\\texttt{10}: 2 + d_H(\\texttt{01},\\texttt{10})=4;\\; \\text{từ }\\texttt{11}: 3 + d_H(\\texttt{01},\\texttt{01})=3\\big\\} \\implies \\text{PM}_5(\\texttt{01}) = \\mathbf{3}$ (chuỗi $[1,0,1,1,0]$).</li>
            <li>Tại <code>11</code>: $\\min\\big\\{\\text{từ }\\texttt{10}: 2 + d_H(\\texttt{01},\\texttt{01})=2;\\; \\text{từ }\\texttt{11}: 3 + d_H(\\texttt{01},\\texttt{10})=5\\big\\} \\implies \\text{PM}_5(\\texttt{11}) = \\mathbf{2}$ (từ <code>10</code>, chuỗi $\\mathbf{[1,0,0,1,1]}$!).</li>
          </ul>
        </li>
      </ul>
      <p><b>Truy vết ngược (Traceback) &amp; Kết luận:</b></p>
      <ul>
        <li><b>Kết luận chính (Lưới mở không quy định bit đuôi):</b> Trạng thái có độ đo nhỏ nhất toàn cột cuối là <code>11</code> với $\\text{PM}_{\\min} = 2$ (đường trạng thái <code>00 → 10 → 01 → 00 → 10 → 11</code>, phát từ mã <code>11 10 11 11 01</code> chỉ lệch 2 bit so với <code>10 10 10 11 01</code>). Vậy bản tin 5 bit giải mã được là <b>$\\hat{\\mathbf{u}} = \\mathbf{10011}$</b>.</li>
        <li><b>Ghi chú trường hợp lưới đóng về <code>00</code> (nếu 2 bit cuối của bản tin là 2 bit đuôi <code>00</code>):</b> Nhìn vào nút <code>00</code> ở $t=5$ có $\\text{PM}_5(\\texttt{00}) = 3$, đường sống sót là <code>00 → 00 → 10 → 01 → 00 → 00</code>, ứng với chuỗi <b>$3$ bit tin $\\hat{\\mathbf{u}}_{\\text{info}} = \\mathbf{010}$</b> (kèm 2 bit đuôi <code>00</code>).</li>
      </ul>
    `,
  },
  {
    id: 'TL-49',
    num: 49,
    slideId: '12',
    topicId: '12-2',
    difficulty: 'adv',
    diffLabel: 'Nâng cao',
    source: 'Slide 12 (tr. 20–23) & Giáo trình Proakis Ch. 13 (§13.3.2)',
    title: 'Đối đầu Trực tiếp Hard-Decision Viterbi vs. Soft-Decision Viterbi trên Cùng Mẫu Điện áp Thu',
    statementHtml: `
      <p>Sử dụng cùng bộ mã xoắn $(2, 1, 3)$ ở bài trên ($g^{(1)} = (1,1,1), g^{(2)} = (1,0,1)$) để truyền đúng $1$ bit thông tin $u_1 \\in \\{0, 1\\}$ theo sau bởi $2$ bit đuôi <code>00</code> (đưa lưới từ trạng thái <code>00</code> ở $t=0$ quay về đúng trạng thái <code>00</code> ở $t=3$). Do đó chỉ có đúng $2$ đường đi hợp lệ trên lưới:</p>
      <ul>
        <li>Đường $\\mathcal{P}_0$ ($u_1 = 0$, đuôi <code>00</code>): phát $6$ bit toàn không $\\mathbf{c}_0 = (00,\\; 00,\\; 00)$.</li>
        <li>Đường $\\mathcal{P}_1$ ($u_1 = 1$, đuôi <code>00</code>): phát $6$ bit $\\mathbf{c}_1 = (11,\\; 10,\\; 11)$.</li>
      </ul>
      <p>Hệ thống điều chế BPSK theo quy ước bit <code>0</code> $\\to +1.0\\text{ V}$, bit <code>1</code> $\\to -1.0\\text{ V}$. Qua kênh AWGN, máy thu đo được $6$ mẫu điện áp tương tự:</p>
      $$\\mathbf{y} = (+0.90,\\; -0.05,\\;\\; +0.85,\\; +1.10,\\;\\; -0.08,\\; -0.10)\\text{ (V)}$$
      <p><b>a)</b> Nếu dùng <b>Giải mã Quyết định cứng (Hard-Decision Viterbi)</b> (lượng tử từng mẫu $y_i \\ge 0 \\to \\texttt{0}$, $y_i < 0 \\to \\texttt{1}$ rồi so khoảng cách Hamming), máy thu sẽ chọn $u_1 = 0$ hay $u_1 = 1$?</p>
      <p><b>b)</b> Nếu dùng <b>Giải mã Quyết định mềm (Soft-Decision Viterbi)</b> (cực đại hóa tích vô hướng tương quan $\\sum_{i=1}^6 y_i s_i$, tương đương cực tiểu hóa khoảng cách Euclid $\\|\\mathbf{y} - \\mathbf{s}\\|^2$), máy thu sẽ chọn $u_1 = 0$ hay $u_1 = 1$? Giải thích vì sao hai kết quả trái ngược hoàn toàn!</p>
    `,
    hintIdeaHtml: `
      <p>Bài toán minh họa sống động nhất bản chất $+3\\text{ dB}$ của Soft Viterbi! Hãy để ý 3 mẫu âm $(-0.05, -0.08, -0.10)$ đều nằm sát sạt ngưỡng $0\\text{ V}$ (rất yếu, độ tin cậy cực thấp!), nhưng bộ lượng tử cứng biến cả 3 thành ba chữ số <code>1</code> đầy quyền lực khiến $\\mathbf{r}_{\\text{hard}} = (01, 00, 11)$ có $3$ số <code>1</code> trong $5$ vị trí khác nhau ($d_{\\text{free}} = 5$) nên bầu nhầm cho $\\mathcal{P}_1$! Trong khi đó hai mẫu dương $(+0.90, +0.85)$ cực kỳ mạnh mẽ bảo vệ cho $\\mathcal{P}_0$ khi tính khoảng cách Euclid!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Ánh xạ điện áp chuẩn: $\\mathbf{s}_0 = (+1, +1, +1, +1, +1, +1)$; $\\mathbf{s}_1 = (-1, -1, -1, +1, -1, -1)$.</li>
        <li>Hard Decision: $y_i \\ge 0 \\to 0$, $y_i < 0 \\to 1 \\implies$ chọn $\\arg\\min_{m\\in\\{0,1\\}} d_H(\\mathbf{r}_{\\text{hard}}, \\mathbf{c}_m)$.</li>
        <li>Soft Decision (vì $\\|\\mathbf{s}_0\\|^2 = \\|\\mathbf{s}_1\\|^2 = 6$): chọn $\\arg\\min_{m} \\|\\mathbf{y} - \\mathbf{s}_m\\|^2 = \\arg\\max_{m} (\\mathbf{y}^T \\mathbf{s}_m)$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) Hard-Decision lượng tử thành $\\mathbf{r}_{\\text{hard}} = \\texttt{01\\,00\\,11}$: $d_H(\\mathbf{r}, \\mathbf{c}_0) = 3 > d_H(\\mathbf{r}, \\mathbf{c}_1) = 2 \\implies$ <b>quyết định $\\hat{u}_{1,\\text{Hard}} = 1$ (SAI!)</b>; (b) Soft-Decision tính tương quan $\\mathbf{y}^T\\mathbf{s}_0 = \\mathbf{+2.62} > \\mathbf{y}^T\\mathbf{s}_1 = \\mathbf{-0.42}$ (khoảng cách Euclid bình phương $9.39 < 15.47$) $\\implies$ <b>quyết định $\\hat{u}_{1,\\text{Soft}} = 0$ (ĐÚNG!)</b>.</p>
    `,
    solutionHtml: `
      <p><b>a) Giải mã Quyết định cứng (Hard-Decision Viterbi):</b></p>
      <ul>
        <li>Đưa $\\mathbf{y} = (+0.90, -0.05, +0.85, +1.10, -0.08, -0.10)$ qua bộ quyết định ngưỡng $0\\text{ V}$:
          $$\\mathbf{r}_{\\text{hard}} = (\\texttt{0},\\; \\texttt{1},\\;\\; \\texttt{0},\\; \\texttt{0},\\;\\; \\texttt{1},\\; \\texttt{1})$$</li>
        <li>Tính tổng khoảng cách Hamming trên lưới tới hai ứng viên:
          <ul>
            <li>Với $\\mathbf{c}_0 = (\\texttt{00, 00, 00})$: $d_H(\\mathbf{r}_{\\text{hard}}, \\mathbf{c}_0) = 1 + 0 + 2 = \\mathbf{3}$.</li>
            <li>Với $\\mathbf{c}_1 = (\\texttt{11, 10, 11})$: $d_H(\\mathbf{r}_{\\text{hard}}, \\mathbf{c}_1) = 1 + 1 + 0 = \\mathbf{2}$.</li>
          </ul>
        </li>
        <li>Vì $2 < 3$, bộ giải mã Hard Viterbi chọn đường $\\mathcal{P}_1 \\implies \\mathbf{\\hat{u}_{1,\\text{Hard}} = 1}$.</li>
      </ul>
      <p><b>b) Giải mã Quyết định mềm (Soft-Decision Viterbi):</b></p>
      <ul>
        <li>Hai véc-tơ sóng BPSK chuẩn là $\\mathbf{s}_0 = (+1, +1, +1, +1, +1, +1)$ và $\\mathbf{s}_1 = (-1, -1, -1, +1, -1, -1)$ (cùng năng lượng $E = 6$).</li>
        <li>Tính độ đo tương quan $\\mathbf{y}^T \\mathbf{s}_m$ (lớn hơn thì gần hơn theo khoảng cách Euclid):
          <ul>
            <li>Với $\\mathbf{s}_0$: $\\mathbf{y}^T \\mathbf{s}_0 = 0.90 - 0.05 + 0.85 + 1.10 - 0.08 - 0.10 = \\mathbf{+2.62}$ (tương ứng $\\|\\mathbf{y} - \\mathbf{s}_0\\|^2 = 9.393$).</li>
            <li>Với $\\mathbf{s}_1$: $\\mathbf{y}^T \\mathbf{s}_1 = -0.90 + 0.05 - 0.85 + 1.10 + 0.08 + 0.10 = \\mathbf{-0.42}$ (tương ứng $\\|\\mathbf{y} - \\mathbf{s}_1\\|^2 = 15.473$).</li>
          </ul>
        </li>
        <li>Vì $+2.62 \\gg -0.42$ (khoảng cách Euclid tới $\\mathbf{s}_0$ nhỏ hơn hẳn tới $\\mathbf{s}_1$), bộ giải mã Soft Viterbi tự tin chọn đường $\\mathcal{P}_0 \\implies \\mathbf{\\hat{u}_{1,\\text{Soft}} = 0}$!</li>
        <li><b>Giải thích bản chất:</b> Ba mẫu âm $(-0.05, -0.08, -0.10)$ chỉ vừa trượt nhẹ qua ngưỡng $0\\text{ V}$ do tạp âm nhỏ, nhưng lượng tử cứng đã thổi phồng chúng lên ngang hàng với $-1.0\\text{ V}$ (tạo ra 3 phiếu bầu giả cho bit <code>1</code>, thắng tỷ số $3-2$ trên $d_{\\text{free}}=5$ vị trí!). Soft Viterbi giữ nguyên biên độ thực nên thấy rõ tổng độ tin cậy của hai mẫu dương mạnh $(+0.90 + 0.85 = +1.75)$ áp đảo hoàn toàn tổng ba nhiễu âm yếu $(-0.23)$!</li>
      </ul>
    `,
  },
  {
    id: 'TL-50',
    num: 50,
    slideId: '12',
    topicId: '12-3',
    difficulty: 'adv',
    diffLabel: 'Nâng cao',
    source: 'Slide 12 (tr. 33–37) & Tổ hợp 10 Dạng Bài Cuối kỳ UET (Dạng 10)',
    title: 'Thiết lập Hàm Truyền đạt T(D, N, L), Tìm d_free & Độ lợi Mã hóa Tiệm cận G_a của Mã Xoắn',
    statementHtml: `
      <p>Xét bộ mã hóa xoắn tốc độ $R_c = 1/2$, độ dài ràng buộc $K = 3$ có hai đa thức sinh $g^{(1)}(D) = 1 + D^2$ và $g^{(2)}(D) = 1 + D + D^2$ (tức đảo thứ tự hai nhánh của bài trước — không làm thay đổi cấu trúc trọng số!).</p>
      <p><b>a)</b> Tách trạng thái toàn không <code>00</code> thành nút phát $X_a = 1$ và nút thu $X_{a'}$, lập hệ phương trình nút trạng thái theo các biến hình thức $(D, N, L)$ (trong đó mũ của $D$ là trọng số Hamming cặp bit ra, mũ của $N$ là giá trị bit tin vào $0/1$, mũ của $L$ là $1$ bước nhánh) để chứng minh hàm truyền đạt có dạng đóng:</p>
      $$T(D, N, L) = \\frac{D^5 N L^3}{1 - D N L(1 + L)}$$
      <p><b>b)</b> Khai triển $3$ số hạng đầu tiên của $T(D) = T(D, 1, 1)$, xác định khoảng cách tự do $d_{\\text{free}}$, số lỗi bit sửa chắc chắn $t$ khi giải mã cứng, và tính <b>độ lợi mã hóa tiệm cận (Asymptotic Coding Gain)</b> $G_{a,\\text{Soft}}$ và $G_{a,\\text{Hard}}$ (theo dB) khi kết hợp BPSK trên kênh AWGN!</p>
    `,
    hintIdeaHtml: `
      <p>Gọi 4 nút là $a = \\texttt{00}, b = \\texttt{10}, c = \\texttt{01}, d = \\texttt{11}$. Bỏ cung tự lặp $a \\to a$ (<code>00</code>), cắt $a$ thành đầu phát $X_a$ và đầu thu $X_{a'}$. Viết 4 phương trình tuyến tính cho $X_b, X_c, X_d, X_{a'}$: chú ý rút $X_d$ từ phương trình $X_d = D N L X_b + D N L X_d \\implies X_d = \\frac{DNL}{1 - DNL}X_b$, thế vào $X_c$ là khử gọn trong 3 dòng!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Hệ phương trình nút: $X_b = D^2 N L X_a + N L X_c$; $X_c = D L X_b + D L X_d$; $X_d = D N L X_b + D N L X_d$; $X_{a'} = D^2 L X_c$.</li>
        <li>$G_{a,\\text{Soft}} = 10\\log_{10}(R_c \\cdot d_{\\text{free}})\\text{ (dB)}$, $G_{a,\\text{Hard}} = 10\\log_{10}\\!\\left(\\dfrac{R_c \\cdot d_{\\text{free}}}{2}\\right)\\text{ (dB)}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) $T(D, N, L) = \\dfrac{D^5 N L^3}{1 - D N L(1 + L)}$; (b) $T(D) = D^5 + 2D^6 + 4D^7 + \\dots \\implies d_{\\text{free}} = \\mathbf{5}$, sửa chắc chắn $t = \\mathbf{2\\text{ lỗi bit}}$, độ lợi tiệm cận $G_{a,\\text{Soft}} = 10\\log_{10}(2.5) \\approx \\mathbf{3.98\\text{ dB}}$ và $G_{a,\\text{Hard}} = 10\\log_{10}(1.25) \\approx \\mathbf{0.97\\text{ dB}}$.</p>
    `,
    solutionHtml: `
      <p><b>a) Thiết lập và giải hệ phương trình trạng thái tìm $T(D, N, L)$:</b></p>
      <ul>
        <li>Với $g^{(1)}=(1,0,1), g^{(2)}=(1,1,1)$, trọng số Hamming $w$ và bit vào $u$ trên các cung khác <code>00→00</code> là:
          <ul>
            <li>$a(\\texttt{00}) \\xrightarrow{u=1,\\, w=2} b(\\texttt{10})$: nhãn $D^2 N L$.</li>
            <li>$b(\\texttt{10}) \\xrightarrow{u=0,\\, w=1} c(\\texttt{01})$: nhãn $D L$; $\\; b(\\texttt{10}) \\xrightarrow{u=1,\\, w=1} d(\\texttt{11})$: nhãn $D N L$.</li>
            <li>$c(\\texttt{01}) \\xrightarrow{u=0,\\, w=2} a'(\\texttt{00})$: nhãn $D^2 L$; $\\; c(\\texttt{01}) \\xrightarrow{u=1,\\, w=0} b(\\texttt{10})$: nhãn $D^0 N L = N L$.</li>
            <li>$d(\\texttt{11}) \\xrightarrow{u=0,\\, w=1} c(\\texttt{01})$: nhãn $D L$; $\\; d(\\texttt{11}) \\xrightarrow{u=1,\\, w=1} d(\\texttt{11})$: nhãn $D N L$.</li>
          </ul>
        </li>
        <li>Viết hệ phương trình đại số tuyến tính cho các biến nút:
          <ol>
            <li>$X_b = D^2 N L\\,X_a + N L\\,X_c$</li>
            <li>$X_c = D L\\,X_b + D L\\,X_d$</li>
            <li>$X_d = D N L\\,X_b + D N L\\,X_d \\implies X_d = \\dfrac{D N L}{1 - D N L}X_b$</li>
            <li>$X_{a'} = D^2 L\\,X_c$</li>
          </ol>
        </li>
        <li>Thế (3) vào (2):
          $$X_c = D L\\left(1 + \\frac{D N L}{1 - D N L}\\right)X_b = \\frac{D L}{1 - D N L}X_b$$
          Thế ngược $X_b$ từ (1) vào:
          $$X_c(1 - D N L) = D L\\left(D^2 N L\\,X_a + N L\\,X_c\\right) \\implies X_c\\big(1 - D N L - D N L^2\\big) = D^3 N L^2 X_a$$
          Nhân với $D^2 L$ theo (4) chia cho $X_a$ ra ngay công thức cần chứng minh:
          $$T(D, N, L) = \\frac{X_{a'}}{X_a} = \\frac{D^5 N L^3}{1 - D N L(1 + L)}$$</li>
      </ul>
      <p><b>b) Khai triển $T(D)$, tìm $d_{\\text{free}}$ và Độ lợi mã hóa tiệm cận:</b></p>
      <ul>
        <li>Cho $N = 1, L = 1$:
          $$T(D) = \\frac{D^5}{1 - 2D} = D^5\\big(1 + 2D + 4D^2 + 8D^3 + \\dots\\big) = D^5 + 2D^6 + 4D^7 + \\dots$$
          <i>Ý nghĩa:</i> Có đúng $1$ đường lỗi khoảng cách $5$, $2$ đường lỗi khoảng cách $6$, $4$ đường lỗi khoảng cách $7$...</li>
        <li>Bậc nhỏ nhất của $D$ cho khoảng cách tự do <b>$d_{\\text{free}} = 5$</b> $\\implies$ giải mã cứng sửa chắc chắn mọi mẫu $t = \\lfloor(5-1)/2\\rfloor = \\mathbf{2\\text{ bit lỗi}}$.</li>
        <li>Độ lợi mã hóa tiệm cận với $R_c = 1/2$:
          $$G_{a,\\text{Soft}} = 10\\log_{10}\\!\\left(R_c \\cdot d_{\\text{free}}\\right) = 10\\log_{10}(0.5 \\times 5) = 10\\log_{10}(2.5) \\approx \\mathbf{3.98\\text{ dB}}$$
          $$G_{a,\\text{Hard}} \\approx 10\\log_{10}\\!\\left(\\frac{R_c \\cdot d_{\\text{free}}}{2}\\right) = 10\\log_{10}(1.25) \\approx \\mathbf{0.97\\text{ dB}}$$</li>
      </ul>
    `,
  },
  {
    id: 'TL-51',
    num: 51,
    slideId: '13',
    topicId: '13-2',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Slide 13 (tr. 6–16) & Ngân hàng Đề Cuối kỳ UET',
    title: 'Thiết kế Điều chế Mã hóa Lưới TCM 8-PSK 4 Trạng thái của Ungerboeck & Tính Độ lợi Tiệm cận 3.01 dB',
    statementHtml: `
      <p>Cần truyền dữ liệu tốc độ $2\\text{ bit/ký hiệu}$ trên kênh AWGN bị giới hạn băng thông nghiêm ngặt (tốc độ ký hiệu $R_s$ cố định không đổi) với năng lượng ký hiệu trung bình chuẩn hóa $E_s = 1$.</p>
      <p><b>a)</b> Nếu sử dụng điều chế <b>QPSK ($4$-PSK) không mã hóa</b> trên vòng tròn đơn vị $E_s = 1$, hãy tính bình phương khoảng cách Euclid tối thiểu tham chiếu $d_{\\text{ref}}^2$.</p>
      <p><b>b)</b> Áp dụng <b>Điều chế Mã hóa Lưới (TCM)</b> của Ungerboeck: mở rộng chòm sao lên <b>$8$-PSK</b> ($E_s = 1$, đánh số điểm $0, 1, \\dots, 7$ theo góc $k\\pi/4$) kết hợp bộ mã xoắn $4$ trạng thái tốc độ $2/3$ (trong đó $1$ bit tin đi thẳng không qua thanh ghi tạo các nhánh chuyển tiếp song song, $1$ bit tin đi qua bộ mã xoắn $1/2$ có $4$ trạng thái):</p>
      <ol>
        <li>Trình bày cây <b>Phân hoạch tập hợp (Set Partitioning)</b> 2 bước từ $A_0 \\to (B_0, B_1) \\to (C_0, C_1, C_2, C_3)$ và tính chính xác bình phương khoảng cách nội bộ $d_0^2,\\; d_1^2,\\; d_2^2$ ở từng mức.</li>
        <li>Theo quy tắc gán nhãn Ungerboeck, tính bình phương khoảng cách tự do Euclid $d_{\\text{free}}^2 = \\min\\big(d_{\\text{song song}}^2,\\; d_{\\text{vòng lưới 3 bước}}^2\\big)$ và suy ra <b>độ lợi mã hóa tiệm cận $G_{a,\\text{TCM}}$ (dB)</b> so với QPSK không mã hóa! Nếu nâng lên lưới $8$ trạng thái để xóa bỏ nhánh song song thì $G_{a,\\text{TCM}}$ tăng lên bao nhiêu dB?</li>
      </ol>
    `,
    hintIdeaHtml: `
      <p>Trên vòng tròn đơn vị $R = \\sqrt{E_s} = 1$: hai điểm cách góc $\\theta$ có bình phương khoảng cách dây cung là $d^2(\\theta) = 2 - 2\\cos\\theta = 4\\sin^2(\\theta/2)$. Áp dụng cho $\\theta = \\pi/2$ (QPSK và tập $B_i$: $d_1^2 = 2$), $\\theta = \\pi/4$ (8-PSK gốc $A_0$: $d_0^2 = 2 - \\sqrt{2} \\approx 0.5858$), và $\\theta = \\pi$ (hai điểm đối tâm trong $C_i$: $d_2^2 = 4$)! Ở lưới 4 trạng thái, vòng tách-nhập ngắn nhất kéo dài 3 bước với hai đầu được hưởng $d_1^2 = 2$ và bước giữa hưởng $d_0^2 = 2 - \\sqrt{2}$, cho tổng $2 + 0.5858 + 2 = 4.5858 > d_2^2 = 4$!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Dây cung vòng tròn bán kính $R = 1$: $d^2(\\theta) = 2(1 - \\cos\\theta)$.</li>
        <li>$d_0^2 = 2 - \\sqrt{2} \\approx 0.586$, $d_1^2 = 2$, $d_2^2 = 4$; tham chiếu QPSK: $d_{\\text{ref}}^2 = 2$.</li>
        <li>$G_{a,\\text{TCM}} = 10\\log_{10}\\!\\left(\\dfrac{d_{\\text{free}}^2 / E_s}{d_{\\text{ref}}^2 / E_s}\\right) = 10\\log_{10}\\!\\left(\\dfrac{d_{\\text{free}}^2}{2}\\right)\\text{ (dB)}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) QPSK không mã hóa: $d_{\\text{ref}}^2 = \\mathbf{2}$; (b1) $d_0^2 = 2 - \\sqrt{2} \\approx \\mathbf{0.586}$, $d_1^2 = \\mathbf{2}$, $d_2^2 = \\mathbf{4}$; (b2) Với TCM 4 trạng thái: $d_{\\text{free}}^2 = \\min(4,\\; 4.586) = \\mathbf{4} \\implies G_{a,4\\text{-state}} = 10\\log_{10}(4/2) = \\mathbf{3.01\\text{ dB}}$ (tiết kiệm 50% công suất không tốn thêm băng thông!); khi nâng lên 8 trạng thái (không còn nhánh song song): $d_{\\text{free}}^2 = 6 - \\sqrt{2} \\approx \\mathbf{4.586} \\implies G_{a,8\\text{-state}} \\approx \\mathbf{3.60\\text{ dB}}$.</p>
    `,
    solutionHtml: `
      <p><b>a) Khoảng cách tham chiếu của QPSK không mã hóa ($E_s = 1$):</b></p>
      <p>Bốn điểm QPSK nằm trên vòng tròn bán kính $R = \\sqrt{E_s} = 1$ cách góc $90^\\circ$ (ví dụ $(\\pm 1/\\sqrt{2}, \\pm 1/\\sqrt{2})$), tạo thành hình vuông có cạnh $d_{\\text{ref}} = \\sqrt{1^2 + 1^2} = \\sqrt{2} \\implies d_{\\text{ref}}^2 = \\mathbf{2}$.</p>
      <p><b>b) Thiết kế Phân hoạch Tập hợp và Tính Độ lợi Tiệm cận TCM 8-PSK:</b></p>
      <ol>
        <li><b>Cây phân hoạch tập hợp (Set Partitioning) của 8-PSK ($s_k = e^{jk\\pi/4},\\; k=0..7$):</b>
          <ul>
            <li><i>Mức 0:</i> $A_0 = \\{0,1,2,3,4,5,6,7\\}$ (góc kề $\\pi/4 = 45^\\circ$): $d_0^2 = 2(1 - \\cos 45^\\circ) = \\mathbf{2 - \\sqrt{2} \\approx 0.5858}$.</li>
            <li><i>Mức 1 (chia chẵn/lẻ):</i> $B_0 = \\{0,2,4,6\\}$ và $B_1 = \\{1,3,5,7\\}$ (góc kề $\\pi/2 = 90^\\circ$): $d_1^2 = 2(1 - \\cos 90^\\circ) = \\mathbf{2.0}$.</li>
            <li><i>Mức 2 (chia thành 4 cặp đối tâm):</i> $C_0 = \\{0,4\\},\\; C_1 = \\{2,6\\},\\; C_2 = \\{1,5\\},\\; C_3 = \\{3,7\\}$ (góc $180^\\circ$): $d_2^2 = 2(1 - \\cos 180^\\circ) = \\mathbf{4.0}$.</li>
          </ul>
        </li>
        <li><b>Tính $d_{\\text{free}}^2$ và độ lợi $G_{a,\\text{TCM}}$:</b>
          <ul>
            <li><b>Với lưới Ungerboeck 4 trạng thái:</b> Mỗi chuyển tiếp trạng thái là một cặp nhánh song song được gán một tập $C_i$ (nên khoảng cách giữa 2 nhánh song song là $d_{\\text{parallel}}^2 = d_2^2 = 4$). Các nhánh tách ra từ cùng 1 trạng thái (hoặc nhập vào cùng 1 trạng thái) được gán $(C_0, C_1) \\subset B_0$ hoặc $(C_2, C_3) \\subset B_1$, nên bước tách đầu và bước nhập cuối luôn có bình phương khoảng cách ít nhất $d_1^2 = 2$, còn bước giữa ít nhất $d_0^2 = 2 - \\sqrt{2}$:
              $$d_{\\text{loop}}^2 = d_1^2 + d_0^2 + d_1^2 = 2 + (2 - \\sqrt{2}) + 2 = 6 - \\sqrt{2} \\approx 4.5858$$
              Lấy giá trị nhỏ hơn giữa hai sự kiện lỗi:
              $$d_{\\text{free}}^2 = \\min(d_{\\text{parallel}}^2,\\; d_{\\text{loop}}^2) = \\min(4,\\; 4.5858) = \\mathbf{4.0}$$
              Suy ra độ lợi mã hóa tiệm cận (cùng $E_s = 1$, cùng tốc độ $2\\text{ bit/symbol}$, cùng băng thông!):
              $$G_{a,4\\text{-state}} = 10\\log_{10}\\!\\left(\\frac{d_{\\text{free}}^2}{d_{\\text{ref}}^2}\\right) = 10\\log_{10}\\!\\left(\\frac{4}{2}\\right) = 10\\log_{10}(2) \\approx \\mathbf{3.01\\text{ dB}}$$</li>
            <li><b>Khi nâng lên lưới 8 trạng thái (đưa cả 2 bit tin vào bộ mã xoắn $2/3$ để xóa bỏ nhánh song song):</b> Nút cổ chai $d_2^2 = 4$ biến mất, khoảng cách tự do nhảy lên $d_{\\text{free}}^2 = 6 - \\sqrt{2} \\approx 4.5858$, nâng độ lợi lên:
              $$G_{a,8\\text{-state}} = 10\\log_{10}\\!\\left(\\frac{4.5858}{2}\\right) = 10\\log_{10}(2.2929) \\approx \\mathbf{3.60\\text{ dB}}$$</li>
          </ul>
        </li>
      </ol>
    `,
  },
  {
    id: 'TL-52',
    num: 52,
    slideId: '13',
    topicId: '13-2',
    difficulty: 'adv',
    diffLabel: 'Nâng cao',
    source: 'Slide 13 & Giáo trình Proakis Ch. 13 (§13.7 — QAM TCM)',
    title: 'Mở rộng TCM sang Chòm sao Phẳng 16-QAM (Truyền 3 bit/symbol Không Mở rộng Băng thông)',
    statementHtml: `
      <p>Để truyền $3\\text{ bit/ký hiệu}$ trên kênh giới hạn băng thông bằng hệ thống TCM, người ta thay chòm sao tham chiếu không mã hóa <b>Chữ nhật $8$-QAM</b> (gồm 8 điểm $(\\pm a, \\pm a)$ và $(\\pm 3a, \\pm a)$ có khoảng cách tối thiểu $2a$) bằng chòm sao vuông <b>$16$-QAM</b> (lưới $4 \\times 4$ điểm $(\\pm a_c, \\pm a_c), (\\pm a_c, \\pm 3a_c), (\\pm 3a_c, \\pm a_c), (\\pm 3a_c, \\pm 3a_c)$ có bước lưới $2a_c$) kết hợp bộ mã xoắn tốc độ $R_c = 3/4$.</p>
      <p><b>a)</b> Tính năng lượng trung bình $E_{s,\\text{8-QAM}}$ theo $a$ và $E_{s,\\text{16-QAM}}$ theo $a_c$. Để hai hệ thống phát <b>cùng một công suất trung bình</b> ($E_{s,\\text{8-QAM}} = E_{s,\\text{16-QAM}} = E_s$), tỉ số bước lưới $(a_c / a)^2$ bằng bao nhiêu?</p>
      <p><b>b)</b> Thực hiện chia đôi phân hoạch tập hợp liên tiếp $3$ lần trên lưới $16$-QAM (từ $16$ điểm $\\to 8$ điểm bàn cờ $\\to 4$ điểm $\\to 2$ điểm) để xác định dãy bình phương khoảng cách nội bộ $d_0^2 < d_1^2 < d_2^2 < d_3^2$ theo $a_c^2$.</p>
      <p><b>c)</b> Với lưới TCM $4$ trạng thái (có $2$ bit tin không mã hóa tạo thành chùm $4$ nhánh song song được gán tập con $4$ điểm có khoảng cách $d_2$, và vòng tách-nhập 3 bước đạt $d_1^2 + d_0^2 + d_1^2$), hãy tính độ lợi mã hóa tiệm cận $G_{a,\\text{TCM}}$ (dB) của $16$-QAM TCM $4$ trạng thái (và $8$ trạng thái với $d_{\\text{free}}^2 = 20a_c^2$) so với $8$-QAM chữ nhật không mã hóa!</p>
    `,
    hintIdeaHtml: `
      <p>Lưới vuông 16-QAM phân hoạch cực đẹp như bàn cờ vua: Bước 0 bước lưới ngang/dọc là $2a_c \\implies d_0^2 = 4a_c^2$; Bước 1 lấy các ô đen của bàn cờ (xoay $45^\\circ$, khoảng cách chéo $\\sqrt{2}\\times 2a_c$) $\\implies d_1^2 = 8a_c^2$; Bước 2 lại chia đôi lưới chéo một lần nữa $\\implies d_2^2 = 16a_c^2$; Bước 3 còn 2 điểm cách nhau $\\sqrt{2}\\times 4a_c \\implies d_3^2 = 32a_c^2$ — cứ mỗi lần chia đôi tập hợp trên lưới vuông 2D, bình phương khoảng cách Euclid <b>tăng gấp đôi chính xác ($\\times 2$)</b>!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$E_{s,\\text{8-QAM rect}} = 6a^2$; $E_{s,\\text{16-QAM}} = 2 \\times \\dfrac{1^2 + 3^2}{2}a_c^2 = 10a_c^2$.</li>
        <li>Cùng công suất $6a^2 = 10a_c^2 \\implies a_c^2 = \\dfrac{3}{5}a^2 = 0.6\\,a^2$.</li>
        <li>Cây phân hoạch lưới 2D $\\mathbb{Z}^2$: $d_m^2 = 2^m \\cdot d_0^2 = 2^m (4a_c^2)$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) $E_{s,\\text{8-QAM}} = 6a^2$, $E_{s,\\text{16-QAM}} = 10a_c^2 \\implies (a_c / a)^2 = \\mathbf{3/5 = 0.6}$; (b) $d_0^2 = 4a_c^2,\\; d_1^2 = 8a_c^2,\\; d_2^2 = 16a_c^2,\\; d_3^2 = 32a_c^2$; (c) Lưới 4 trạng thái có $d_{\\text{free}}^2 = \\min(16a_c^2,\\; 20a_c^2) = 16a_c^2 = 9.6a^2$ (so với $d_{\\text{ref}}^2 = 4a^2$) $\\implies G_{a,4\\text{-state}} = 10\\log_{10}(2.4) \\approx \\mathbf{3.80\\text{ dB}}$; lưới 8 trạng thái đạt $d_{\\text{free}}^2 = 20a_c^2 = 12a^2 \\implies G_{a,8\\text{-state}} = 10\\log_{10}(3.0) \\approx \\mathbf{4.77\\text{ dB}}$!</p>
    `,
    solutionHtml: `
      <p><b>a) Chuẩn hóa cùng năng lượng ký hiệu trung bình $E_s$:</b></p>
      <ul>
        <li><b>Chòm 8-QAM chữ nhật tham chiếu:</b> Đã biết 4 điểm trong có $r^2 = 2a^2$, 4 điểm ngoài có $r^2 = 10a^2 \\implies E_{s,\\text{8-QAM}} = \\frac{4(2a^2)+4(10a^2)}{8} = \\mathbf{6a^2}$, với $d_{\\text{ref}}^2 = (2a)^2 = \\mathbf{4a^2}$.</li>
        <li><b>Chòm 16-QAM vuông:</b> Do trục $I$ và $Q$ độc lập đối xứng cùng lấy các mức $\\{\\pm a_c, \\pm 3a_c\\}$:
          $$E_{s,\\text{16-QAM}} = E_I + E_Q = 2 \\times \\frac{a_c^2 + (3a_c)^2}{2} = \\mathbf{10\\,a_c^2}$$</li>
        <li>Đặt cùng công suất phát $10a_c^2 = 6a^2 \\implies \\left(\\dfrac{a_c}{a}\\right)^2 = \\dfrac{6}{10} = \\mathbf{0.6}$ (mở rộng gấp đôi số điểm trên lưới QAM làm bước lưới co lại hệ số $0.6$, tốn $2.22\\text{ dB}$ trước khi tính lợi ích của lưới Trellis).</li>
      </ul>
      <p><b>b) Dãy khoảng cách phân hoạch trên lưới 16-QAM:</b></p>
      <ul>
        <li><i>Mức 0 ($16$ điểm):</i> Khoảng cách kề ngang/dọc $d_0 = 2a_c \\implies d_0^2 = \\mathbf{4a_c^2}$.</li>
        <li><i>Mức 1 (chia 2 tập bàn cờ $B_0, B_1$ mỗi tập $8$ điểm):</i> Hai điểm gần nhất nằm chéo nhau góc $45^\\circ$: $d_1 = \\sqrt{(2a_c)^2 + (2a_c)^2} = 2\\sqrt{2}a_c \\implies d_1^2 = \\mathbf{8a_c^2}$.</li>
        <li><i>Mức 2 (chia thành 4 tập $C_0..C_3$ mỗi tập $4$ điểm cách nhau 2 ô ngang/dọc):</i> $d_2 = 4a_c \\implies d_2^2 = \\mathbf{16a_c^2}$.</li>
        <li><i>Mức 3 (chia thành 8 cặp $D_0..D_7$ mỗi cặp $2$ điểm):</i> $d_3 = 4\\sqrt{2}a_c \\implies d_3^2 = \\mathbf{32a_c^2}$.</li>
      </ul>
      <p><b>c) Tính độ lợi mã hóa tiệm cận $G_{a,\\text{TCM}}$ (không mở rộng băng thông!):</b></p>
      <ul>
        <li><b>TCM 4 trạng thái:</b> Chùm 4 nhánh song song dùng tập $C_i$ ($d_{\\text{parallel}}^2 = d_2^2 = 16a_c^2$); vòng tách-nhập 3 bước có $d_{\\text{loop}}^2 = d_1^2 + d_0^2 + d_1^2 = 8a_c^2 + 4a_c^2 + 8a_c^2 = 20a_c^2$. Vậy:
          $$d_{\\text{free}}^2 = \\min(16a_c^2,\\; 20a_c^2) = 16a_c^2 = 16(0.6a^2) = \\mathbf{9.6\\,a^2}$$
          So với $d_{\\text{ref}}^2 = 4a^2$ của 8-QAM chữ nhật không mã hóa:
          $$G_{a,4\\text{-state}} = 10\\log_{10}\\!\\left(\\frac{9.6\\,a^2}{4\\,a^2}\\right) = 10\\log_{10}(2.4) \\approx \\mathbf{+3.80\\text{ dB}}$$
          <i>(Nếu so với Star 8-QAM tối ưu $E_s = (3+\\sqrt{3})a^2 \\approx 4.732a^2$ ở bài TL-20, độ lợi vẫn đạt $10\\log_{10}(2.4 \\times 4.732/6) \\approx +2.77\\text{ dB}$!).</i></li>
        <li><b>TCM 8 trạng thái ($d_{\\text{free}}^2 = 20a_c^2 = 12a^2$):</b>
          $$G_{a,8\\text{-state}} = 10\\log_{10}\\!\\left(\\frac{12\\,a^2}{4\\,a^2}\\right) = 10\\log_{10}(3.0) \\approx \\mathbf{+4.77\\text{ dB}}$$</li>
      </ul>
    `,
  },
];
