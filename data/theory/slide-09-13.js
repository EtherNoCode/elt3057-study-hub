export const SLIDES_09_13 = [
  {
    id: '9',
    shortTitle: 'Nhập môn Mã hóa: Xếp cầu, BSC/BEC & Mã lặp',
    title: 'Nhập môn Lý thuyết Mã hóa Kênh: Xếp cầu N chiều, Dung lượng BSC/BEC & Mã lặp',
    enTitle: '9. Introduction to Coding',
    slidePages: '40 trang',
    proakisRef: 'Proakis & Salehi — Ch. 12 (§12.3 – §12.4) & Ch. 13 (§13.1)',
    topics: [
      {
        id: '9-1',
        code: '9.1',
        title: 'Trực giác Xếp cầu N chiều (Sphere Packing) & Dung lượng Kênh Rời rạc BSC vs. BEC',
        slideRef: 'Slide 9, tr. 3–30',
        proakisRef: 'Ch. 12 (§12.3 – §12.4)',
        lead:
          'Trong không gian số chiều rất lớn $N \\to \\infty$, định luật số lớn làm véc-tơ tạp âm co cụm chặt lên vỏ một mặt cầu bán kính cố định $\\sqrt{N\\sigma^2}$ (hiện tượng cứng hóa mặt cầu — Sphere Hardening). Nhét tối đa bao nhiêu quả cầu nhiễu không giao nhau vào bên trong quả cầu tổng công suất phát chính là chứng minh hình học tuyệt đẹp của Định lý Shannon!',
        terms: [
          { term: 'BSC (Binary Symmetric Channel)', vi: 'Kênh nhị phân đối xứng', def: 'Kênh không nhớ làm đảo bit ($0 \\to 1$ hoặc $1 \\to 0$) với xác suất chéo $p$, giữ nguyên bit đúng với xác suất $1 - p$.' },
          { term: 'BEC (Binary Erasure Channel)', vi: 'Kênh nhị phân xóa', def: 'Bit hoặc đến đích đúng ($1 - \\epsilon$), hoặc bị đánh dấu "xóa / nghi ngờ" $E$ ($\\epsilon$) chứ không bao giờ bị lật sai thầm lặng.' },
          { term: 'Binary Entropy Function H_2(p)', vi: 'Hàm Entropy nhị phân', def: '$H_2(p) = -p\\log_2 p - (1-p)\\log_2(1-p)$, đạt cực đại bằng $1$ tại $p = 0.5$ và bằng $0$ tại $p = 0$ hoặc $p = 1$.' },
        ],
        quickFormulas: [
          { label: 'Dung lượng kênh nhị phân đối xứng BSC($p$)', tex: '$C_{\\text{BSC}} = 1 - H_2(p) = 1 + p\\log_2 p + (1-p)\\log_2(1-p)\\text{ (bit/lần dùng kênh)}$' },
          { label: 'Dung lượng kênh nhị phân xóa BEC($\\epsilon$)', tex: '$C_{\\text{BEC}} = 1 - \\epsilon\\text{ (bit/lần dùng kênh)}$' },
          { label: 'Số cầu nhiễu tối đa nhét vào cầu tổng trong $\\mathbb{R}^N$', tex: '$M_{\\max} \\approx \\left(\\frac{\\sqrt{N(P + N\\sigma^2/N)}}{\\sqrt{N\\sigma^2}}\\right)^N = (1 + \\text{SNR})^{N/2} \\implies C = B\\log_2(1+\\text{SNR})$' },
        ],
        examRecipe: [
          '<b>Hai bẫy cực độc của kênh BSC và BEC:</b>',
          '1) Khi $p = 1$ (kênh BSC đảo sạch 100% mọi bit!): dung lượng <b>$C_{\\text{BSC}}(1) = 1 - H_2(1) = 1\\text{ bit}$</b> (tuyệt đối không phải bằng 0, vì máy thu biết chắc kênh luôn đảo nên chỉ cần đảo ngược toàn bộ là thu đúng 100%!). Chỉ khi $p = 0.5$ (tung đồng xu mù tịt) mới có $C_{\\text{BSC}}(0.5) = 0$!',
          '2) Với cùng tỉ lệ sự cố $p = \\epsilon \\in (0, 0.5]$, luôn có <b>$C_{\\text{BEC}}(\\epsilon) > C_{\\text{BSC}}(p)$</b> (ví dụ $p = \\epsilon = 0.5 \\implies C_{\\text{BSC}} = 0$ nhưng $C_{\\text{BEC}} = 0.5\\text{ bit}$!), vì <i>biết chính xác vị trí bit nào bị hỏng</i> dễ sửa hơn rất nhiều so với bị lật sai ngầm mà không biết ở đâu!',
        ],
        lessonHtml: `
          <h2>1. Chứng minh Trực giác Định lý Shannon bằng Xếp cầu $N$ chiều (Slide 9 tr. 20–30)</h2>
          <p>Xét việc truyền một khối tín hiệu dài $T$ giây trên băng thông $B$, tương đương một điểm véc-tơ $\\mathbf{s}$ trong không gian $N = 2BT$ chiều với công suất trung bình $P$ (năng lượng $\\mathbb{E}[\\|\\mathbf{s}\\|^2] = PT$). Mỗi chiều chịu tạp âm độc lập phương sai $\\sigma^2 = N_0/2$, nên tổng năng lượng tạp âm có kỳ vọng $N\\sigma^2 = N_0 BT = N_{\\text{noise}} T$.</p>
          <p>Khi $N \\to \\infty$, theo Luật Số lớn, véc-tơ thu $\\mathbf{r} = \\mathbf{s} + \\mathbf{w}$ hầu như chắc chắn nằm trong một <b>quả cầu nhiễu bán kính $r_{\\text{noise}} = \\sqrt{N\\sigma^2}$</b> bao quanh tâm $\\mathbf{s}$, còn toàn bộ các véc-tơ thu khả dĩ nằm gọn trong <b>quả cầu tổng bán kính $R_{\\text{total}} = \\sqrt{N(P_{\\text{dim}} + \\sigma^2)}$</b>. Để giải mã không nhầm lẫn, các quả cầu nhiễu quanh $M$ từ mã không được đè lên nhau. Chia thể tích hai hình cầu $N$ chiều ($V_N(R) \\propto R^N$):</p>
          $$M \\le \\frac{V_N(R_{\\text{total}})}{V_N(r_{\\text{noise}})} = \\left(\\sqrt{\\frac{P + N_0 B}{N_0 B}}\\right)^{2BT} = \\left(1 + \\frac{P}{N_0 B}\\right)^{BT} \\implies R_b = \\frac{\\log_2 M}{T} \\le B\\log_2\\!\\left(1 + \\frac{P}{N_0 B}\\right) = C$$

          <h2>2. So sánh Dung lượng Kênh Rời rạc BSC($p$) và BEC($\\epsilon$)</h2>
          <ul>
            <li><b>Kênh BSC($p$):</b> Nguồn tạo ra từ giải điều chế quyết định cứng (Hard Decision). Thông tin tương hỗ cực đại đạt được khi đầu vào đồng xác suất $P(X=0)=P(X=1)=0.5$:
              $$C_{\\text{BSC}} = \\max_{P(X)} \\big[H(Y) - H(Y \\mid X)\\big] = 1 - H_2(p) = 1 + p\\log_2 p + (1-p)\\log_2(1-p)$$</li>
            <li><b>Kênh BEC($\\epsilon$):</b> Mô hình hóa gói tin Internet bị rớt (checksum báo hỏng gói) hoặc kênh fading báo mất sóng (erasure). Có tỉ lệ $1 - \\epsilon$ số bit đi qua nguyên vẹn không sai, nên dung lượng đơn giản là:
              $$C_{\\text{BEC}} = 1 - \\epsilon$$</li>
          </ul>
        `,
      },
      {
        id: '9-2',
        code: '9.2',
        title: 'Phân loại Kiểm soát Lỗi (FEC vs. ARQ) & Bài toán Mã lặp (Repetition Code)',
        slideRef: 'Slide 9, tr. 31–40',
        proakisRef: 'Ch. 13 (§13.1)',
        lead:
          'Mã lặp $n$ lần lẻ ($n = 3, 5, 7\\dots$) với giải mã biểu quyết đa số là bộ mã sửa lỗi trực quan nhất: nó giảm xác suất lỗi từ $p$ xuống bậc $\\mathcal{O}(p^{(n+1)/2})$, nhưng phải trả giá đắt là tốc độ mã $R = 1/n \\to 0$ khi muốn $P_e \\to 0$!',
        terms: [
          { term: 'FEC (Forward Error Correction)', vi: 'Sửa lỗi hướng tiến', def: 'Máy thu tự phát hiện và sửa lỗi ngay tại chỗ nhờ bit dư (bắt buộc cho thời gian thực, phát quảng bá, liên lạc vũ trụ trễ lớn).' },
          { term: 'ARQ (Automatic Repeat reQuest)', vi: 'Yêu cầu phát lại tự động', def: 'Chỉ dùng mã phát hiện lỗi (CRC) cực nhẹ; khi thấy lỗi thì báo ACK/NACK trên kênh phản hồi để máy phát gửi lại gói đó.' },
          { term: 'Repetition Code (n, 1)', vi: 'Mã lặp lại $n$ lần', def: 'Bit $0 \\to \\underbrace{00\\dots 0}_{n}$, bit $1 \\to \\underbrace{11\\dots 1}_{n}$; tốc độ mã $R = 1/n$, khoảng cách $d_{\\min} = n$, sửa được $t = (n-1)/2$ lỗi.' },
        ],
        quickFormulas: [
          { label: 'Khả năng sửa lỗi biểu quyết đa số của mã lặp $(n, 1)$ lẻ', tex: '$d_{\\min} = n \\implies t = \\frac{n - 1}{2}\\text{ bit lỗi}$' },
          { label: 'Xác suất lỗi sau giải mã của mã lặp $(n, 1)$ trên kênh BSC($p$)', tex: '$P_e = \\sum_{i = t + 1}^{n} \\binom{n}{i} p^i (1 - p)^{n - i} \\approx \\binom{n}{t + 1} p^{t + 1}$ (khi $p \\ll 1$)' },
          { label: 'Mã lặp $(3,1)$ và $(5,1)$ hay ra thi nhất', tex: '$P_{e,(3,1)} = 3p^2(1-p) + p^3 \\approx 3p^2; \\quad P_{e,(5,1)} = 10p^3(1-p)^2 + 5p^4(1-p) + p^5 \\approx 10p^3$' },
        ],
        examRecipe: [
          '<b>Dạng đề thi thật (Câu 3a Đề Cuối kỳ UET 2023–2024 thầy Trịnh Anh Vũ &amp; Tài liệu UETCHIP "Mã lặp là trường hợp đặc biệt của mã khối"):</b>',
          '1) Chứng minh mã lặp $(n,1)$ là mã khối tuyến tính: Tập mã chỉ gồm $\\mathcal{C} = \\{\\mathbf{0}_n, \\mathbf{1}_n\\}$ đóng kín với phép cộng $\\oplus$ trong $\\text{GF}(2)$ ($\\mathbf{0}\\oplus\\mathbf{0}=\\mathbf{0}$, $\\mathbf{0}\\oplus\\mathbf{1}=\\mathbf{1}$, $\\mathbf{1}\\oplus\\mathbf{1}=\\mathbf{0}$) nên là không gian con $k=1$ chiều của $\\text{GF}(2)^n$!',
          '2) Viết ma trận sinh $G_{1\\times n} = [1 \\mid \\underbrace{1\\;1\\dots 1}_{n-1}]$ (tức $P = [1\\;1\\dots 1]$ cỡ $1\\times(n-1)$) và ma trận kiểm tra $H_{(n-1)\\times n} = [P^T \\mid I_{n-1}]$ (cột đầu toàn số $1$, khối sau là ma trận đơn vị $I_{n-1}$!). Kiểm tra $G H^T = [1+1,\\; 1+1, \\dots] = \\mathbf{0} \\pmod 2$!',
        ],
        lessonHtml: `
          <h2>1. Chiến lược Kiểm soát Lỗi: FEC, ARQ và Hybrid-ARQ (HARQ)</h2>
          <ul>
            <li><b>ARQ:</b> Chỉ cần phát hiện lỗi (dùng mã CRC 16/32 bit, tốn dư thừa cực ít) rồi yêu cầu gửi lại qua kênh ngược. Rất tin cậy trên kênh tốt nhưng thông lượng sụp đổ khi kênh xấu liên tục và không dùng được nếu không có kênh hồi tiếp.</li>
            <li><b>FEC:</b> Tốn băng thông/tốc độ cố định $R = k/n$ để máy thu tự sửa lỗi một chiều không cần hỏi lại. Trong 4G/5G hiện đại, hai cơ chế được hợp nhất thành <b>HARQ (Hybrid ARQ)</b>: tự sửa bằng FEC trước, chỉ khi lỗi quá nặng vượt sức FEC mới xin gửi bổ sung thêm bit kiểm tra.</li>
            <li><b>Hai họ mã FEC lớn:</b> <b>Mã khối (Block Codes — Slide 10, 11)</b> cắt dữ liệu thành từng khối độc lập $k$ bit $\\to n$ bit (không có bộ nhớ giữa các khối); và <b>Mã xoắn / Mã chập (Convolutional Codes — Slide 12, 13)</b> cho dòng bit trượt liên tục qua các thanh ghi dịch có nhớ $M$ tầng.</li>
          </ul>

          <h2>2. Phân tích Toàn diện Mã lặp $(n, 1)$ — Cầu nối sang Mã Khối Tuyến tính</h2>
          <p>Xét mã lặp lẻ $n = 2t + 1$ lần trên kênh BSC có xác suất lỗi bit $p < 0.5$. Máy thu quyết định theo đa số (chọn $1$ nếu số bit $1$ thu được $\\ge t+1$, ngược lại chọn $0$). Quyết định chỉ bị sai khi kênh làm lật <b>từ $t + 1$ bit trở lên</b> trong tổng số $n$ bit:</p>
          $$P_e = \\sum_{i = t + 1}^{n} \\binom{n}{i} p^i (1 - p)^{n - i}$$
          <div class="example-box">
            <div class="example-head">Giải mẫu Câu 3a Đề thi Cuối kỳ II 2023–2024 (UETCHIP)</div>
            <b>Đề bài:</b> Kênh BSC có $p = 2 \\times 10^{-3}$. Dùng mã lặp $n = 5$ lần. Tính xác suất lỗi sau giải mã, chứng minh là mã khối tuyến tính và tìm $G, H$.<br/>
            <b>Lời giải chuẩn:</b>
            <ol>
              <li>Với $n = 5 \\implies d_{\\min} = 5$, mã sửa được $t = (5-1)/2 = 2$ lỗi. Lỗi khối xảy ra khi có $3, 4$ hoặc $5$ bit bị đảo:
                $$P_e = \\binom{5}{3}p^3(1-p)^2 + \\binom{5}{4}p^4(1-p) + \\binom{5}{5}p^5$$
                Thay $p = 0.002$, $1 - p = 0.998$:
                $$P_e = 10(2\\cdot 10^{-3})^3(0.998)^2 + 5(2\\cdot 10^{-3})^4(0.998) + (2\\cdot 10^{-3})^5 \\approx 7.968\\times 10^{-8} + 7.984\\times 10^{-11} \\approx \\mathbf{7.97 \\times 10^{-8}}$$
                <i>(Giảm xác suất lỗi hơn $25\\,000$ lần so với không mã hóa!)</i></li>
              <li><b>Chứng minh mã khối tuyến tính $(5, 1)$:</b> Bộ mã $\\mathcal{C} = \\{00000,\\; 11111\\}$ chứa từ mã $\\mathbf{0}$ và tổng modulo-2 của hai từ mã bất kỳ trong $\\mathcal{C}$ luôn thuộc $\\mathcal{C}$ $\\implies$ $\\mathcal{C}$ là không gian véc-tơ con $k = 1$ chiều của $\\text{GF}(2)^5$.</li>
              <li><b>Ma trận sinh $G$ ($1\\times 5$) và Ma trận kiểm tra $H$ ($4\\times 5$):</b> Với $G = [I_1 \\mid P] = \\begin{bmatrix}1 & \\mid & 1 & 1 & 1 & 1\\end{bmatrix}$, suy ra:
                $$H = [P^T \\mid I_4] = \\begin{bmatrix} 1 & 1 & 0 & 0 & 0 \\\\ 1 & 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 1 & 0 \\\\ 1 & 0 & 0 & 0 & 1 \\end{bmatrix}$$</li>
            </ol>
          </div>
          <p><i>Lưu ý vật lý quan trọng trên kênh AWGN:</i> Nếu giữ nguyên công suất phát và tốc độ bit thông tin, mã lặp $n$ lần làm mỗi bit kênh chỉ nhận được năng lượng $E_c = E_b / n$. Với giải mã <b>quyết định mềm</b>, tổng năng lượng cộng lại vẫn là $n E_c = E_b$ nên không lời cũng không lỗ trên AWGN; còn với <b>quyết định cứng</b>, mã lặp thậm chí còn làm <i>xấu đi</i> một chút ở vùng $E_b/N_0$ thấp! Muốn vừa có độ lợi mã hóa thật sự trên AWGN vừa giữ tốc độ $R$ cao, ta phải sang <b>Mã khối tuyến tính tổng quát (Slide 10)</b>.</p>
        `,
      },
    ],
  },
  {
    id: '10',
    shortTitle: 'Mã Khối Tuyến tính: G, H, Syndrome & Hamming',
    title: 'Mã Khối Tuyến tính (n, k): Ma trận G & H, Biên Hamming, Giải mã Syndrome & Hamming (7,4)',
    enTitle: '10. Block Codes',
    slidePages: '58 trang',
    proakisRef: 'Proakis & Salehi — Ch. 13 (§13.2.1)',
    topics: [
      {
        id: '10-1',
        code: '10.1',
        title: 'Cấu trúc Đại số Mã Khối Tuyến tính (n, k), Ma trận Sinh G & Kiểm tra Chẵn lẻ H',
        slideRef: 'Slide 10, tr. 3–15',
        proakisRef: 'Ch. 13 (§13.2.1)',
        lead:
          'Thay vì phải lập bảng tra $2^k$ từ mã khổng lồ trong ROM, tính tuyến tính trên trường nhị phân $\\text{GF}(2)$ rút gọn toàn bộ quy tắc sinh $2^k$ từ mã về đúng $k$ hàng cơ sở của ma trận sinh $G_{k\\times n}$, đồng thời cung cấp bộ lọc trực giao $G H^T = \\mathbf{0}$ để kiểm tra lỗi tức thì!',
        terms: [
          { term: 'Linear Block Code (n, k)', vi: 'Mã khối tuyến tính $(n, k)$', def: 'Không gian con $k$ chiều của $\\text{GF}(2)^n$: chứa $2^k$ từ mã dài $n$ bit, tốc độ mã $R_c = k/n$, có $m = n - k$ bit kiểm tra.' },
          { term: 'Systematic Code', vi: 'Mã hệ thống', def: 'Từ mã tách bạch rõ $k$ bit thông tin gốc nguyên vẹn và $n-k$ bit kiểm tra chẵn lẻ (parity).' },
          { term: 'Generator Matrix G & Parity-Check H', vi: 'Ma trận sinh $G$ & Ma trận kiểm tra $H$', def: '$\\mathbf{c} = \\mathbf{u}\\cdot G \\pmod 2$ ($G$ cỡ $k\\times n$); $\\mathbf{c}$ là từ mã hợp lệ $\\iff \\mathbf{c}\\cdot H^T = \\mathbf{0} \\pmod 2$ ($H$ cỡ $(n-k)\\times n$).' },
        ],
        quickFormulas: [
          { label: 'Quy ước dạng hệ thống chuẩn Slide UET ($G = [I_k \\mid P]$)', tex: '$G_{k\\times n} = [I_k \\mid P_{k\\times(n-k)}] \\Longleftrightarrow H_{(n-k)\\times n} = [P^T_{(n-k)\\times k} \\mid I_{n-k}]$' },
          { label: 'Quy ước dạng hệ thống đảo ($G = [P \\mid I_k]$ — một số sách tham khảo)', tex: '$G_{k\\times n} = [P_{k\\times(n-k)} \\mid I_k] \\Longleftrightarrow H_{(n-k)\\times n} = [I_{n-k} \\mid P^T_{(n-k)\\times k}]$' },
          { label: 'Điều kiện trực giao bất biến trong $\\text{GF}(2)$', tex: '$G \\cdot H^T = \\mathbf{0}_{k\\times(n-k)} \\pmod 2$' },
        ],
        examRecipe: [
          '<b>Quy tắc sống còn khi giải bài Mã khối:</b> Ngay khi đề cho ma trận $G$ (hoặc $H$), hãy nhìn xem ma trận đơn vị $I$ nằm ở <b>bên trái</b> hay <b>bên phải</b>! Sau khi viết xong $H$ (hoặc $G$), <b>luôn dành 10 giây nhân thử $G \\cdot H^T \\pmod 2$</b>: vì trên $\\text{GF}(2)$ có $P + P = 2P \\equiv \\mathbf{0}$, tích $G H^T$ bắt buộc phải ra ma trận toàn số $0$! Nếu có 1 phần tử khác 0 nghĩa là bạn đã chuyển vị nhầm $P^T$!',
        ],
        lessonHtml: `
          <h2>1. Phép toán trên $\\text{GF}(2)$ và Định nghĩa Mã Khối Tuyến tính $(n, k)$</h2>
          <p>Mọi phép tính nhị phân của mã khối thực hiện trên trường hữu hạn hai phần tử $\\text{GF}(2) = \\{0, 1\\}$: phép nhân là cổng AND, còn <b>phép cộng và phép trừ hoàn toàn trùng nhau và đều là phép XOR ($\\oplus$)</b> ($0\\oplus 0 = 0$, $0\\oplus 1 = 1$, $1\\oplus 1 = 0$, $-1 \\equiv +1$).</p>
          <p>Một tập $\\mathcal{C} \\subset \\text{GF}(2)^n$ gồm $2^k$ từ mã được gọi là <b>mã khối tuyến tính $(n, k)$</b> nếu tổng modulo-2 của hai từ mã bất kỳ $\\mathbf{c}_1 \\oplus \\mathbf{c}_2$ luôn là một từ mã thuộc $\\mathcal{C}$. Hệ quả trực tiếp: <b>từ mã toàn không $\\mathbf{0} = [0, 0, \\dots, 0]$ bắt buộc luôn thuộc $\\mathcal{C}$</b>.</p>

          <h2>2. Cặp Ma trận Hệ thống $G$ và $H$</h2>
          <p>Chọn $k$ từ mã độc lập tuyến tính xếp làm $k$ hàng của <b>Ma trận sinh $G$ ($k \\times n$)</b>. Với véc-tơ bản tin $\\mathbf{u} = [u_1, \\dots, u_k]$, từ mã phát là tổ hợp tuyến tính các hàng của $G$: $\\mathbf{c} = \\mathbf{u} \\cdot G \\pmod 2$.</p>
          <p>Bằng phép biến đổi sơ cấp hàng, mọi mã khối tuyến tính đều đưa được về <b>dạng hệ thống tương đương</b> (theo quy ước chuẩn Slide 10 UET đặt $I_k$ bên trái):</p>
          $$G = \\big[\\, I_k \\;\\big|\\; P_{k \\times (n-k)} \\,\\big] \\quad \\Longrightarrow \\quad \\mathbf{c} = \\big[\\, \\underbrace{u_1, \\dots, u_k}_{k\\text{ bit tin}} \\;\\big|\\; \\underbrace{p_1, \\dots, p_{n-k}}_{n-k\\text{ bit kiểm tra}} \\,\\big], \\quad \\mathbf{p} = \\mathbf{u}\\cdot P$$
          <p>Không gian trực giao đối ngẫu $(n - k)$ chiều của $\\mathcal{C}$ được sinh bởi <b>Ma trận kiểm tra chẵn lẻ $H$ ($(n-k) \\times n$)</b>:</p>
          $$H = \\big[\\, P^T_{(n-k) \\times k} \\;\\big|\\; I_{n-k} \\,\\big] \\quad \\Longrightarrow \\quad G \\cdot H^T = I_k P + P I_{n-k} = P \\oplus P = \\mathbf{0} \\pmod 2$$
          <p>Do đó một véc-tơ $n$ bit $\\mathbf{v}$ bất kỳ là từ mã hợp lệ <b>khi và chỉ khi $\\mathbf{v} \\cdot H^T = \\mathbf{0} \\pmod 2$</b>.</p>
        `,
      },
      {
        id: '10-2',
        code: '10.2',
        title: 'Khoảng cách Hamming d_min, Khả năng Phát hiện/Sửa lỗi (s, t) & Biên Hamming',
        slideRef: 'Slide 10, tr. 4–11 & Slide 11, tr. 40',
        proakisRef: 'Ch. 13 (§13.1.2, §13.2.1)',
        lead:
          'Nhờ tính tuyến tính $\\mathbf{c}_i \\oplus \\mathbf{c}_j = \\mathbf{c}_m \\in \\mathcal{C}$, thay vì phải so sánh $\\binom{2^k}{2}$ cặp từ mã để tìm khoảng cách Hamming nhỏ nhất $d_{\\min}$, ta chỉ cần tìm trọng số (số bit 1) nhỏ nhất trong các từ mã khác không — hoặc tìm số cột phụ thuộc tuyến tính ít nhất của ma trận $H$!',
        terms: [
          { term: 'Hamming Weight w(c)', vi: 'Trọng số Hamming', def: 'Số lượng tọa độ khác $0$ (số bit $1$) trong véc-tơ nhị phân $\\mathbf{c}$.' },
          { term: 'Minimum Hamming Distance d_min', vi: 'Khoảng cách Hamming tối thiểu', def: 'Số vị trí bit khác nhau ít nhất giữa hai từ mã phân biệt bất kỳ; với mã tuyến tính: $d_{\\min} = \\min_{\\mathbf{c}\\ne \\mathbf{0}} w(\\mathbf{c})$.' },
          { term: 'Hamming Bound (Sphere-Packing Bound)', vi: 'Biên Hamming / Giới hạn xếp cầu', def: 'Điều kiện cần về số bit kiểm tra $n-k$ để tồn tại mã sửa được mọi mẫu lỗi tới $t$ bit: $2^{n-k} \\ge \\sum_{i=0}^t \\binom{n}{i}$.' },
          { term: 'Perfect Code', vi: 'Mã hoàn hảo', def: 'Bộ mã đạt dấu đẳng thức "$=$" tuyệt đối trong Biên Hamming (mọi véc-tơ trong $\\text{GF}(2)^n$ đều nằm gọn trong đúng 1 quả cầu bán kính $t$).' },
        ],
        quickFormulas: [
          { label: 'Ba cách tìm $d_{\\min}$ của Mã khối tuyến tính', tex: '$d_{\\min} = \\min_{\\mathbf{c}_i \\ne \\mathbf{c}_j} d_H(\\mathbf{c}_i, \\mathbf{c}_j) = \\min_{\\mathbf{c} \\ne \\mathbf{0}} w(\\mathbf{c}) = \\text{số cột phụ thuộc tuyến tính ít nhất của } H$' },
          { label: 'Khả năng phát hiện chắc chắn $s$ lỗi vs. sửa chắc chắn $t$ lỗi', tex: '$s = d_{\\min} - 1, \\qquad t = \\left\\lfloor \\frac{d_{\\min} - 1}{2} \\right\\rfloor$' },
          { label: 'Bất đẳng thức Biên Hamming & Biên Singleton', tex: '$2^{n-k} \\ge \\sum_{i=0}^{t} \\binom{n}{i}\\text{ (Hamming)}, \\qquad d_{\\min} \\le n - k + 1\\text{ (Singleton)}$' },
        ],
        examRecipe: [
          '<b>Mẹo cực nhanh tìm $d_{\\min}$ trực tiếp từ ma trận $H$ (không cần liệt kê $2^k$ từ mã!):</b><br/>- Nếu $H$ không có cột nào toàn $0$ $\\implies d_{\\min} \\ge 2$.<br/>- Nếu $H$ không có cột toàn $0$ và <b>không có 2 cột nào trùng hệt nhau</b> $\\implies d_{\\min} \\ge 3$!<br/>- Nếu tồn tại đúng 3 cột của $H$ cộng XOR với nhau ra cột $\\mathbf{0}$ $\\implies d_{\\min} = 3$!',
          '<b>Bẫy Đúng/Sai kinh điển:</b> Biên Hamming $2^{n-k} \\ge \\sum_{i=0}^t \\binom{n}{i}$ chỉ là <b>điều kiện CẦN, KHÔNG PHẢI điều kiện đủ</b> (tức là vi phạm bất đẳng thức thì chắc chắn 100% không tồn tại mã; nhưng thỏa mãn bất đẳng thức chưa chắc đã xây dựng được mã tuyến tính có $(n, k, t)$ đó!).',
        ],
        lessonHtml: `
          <h2>1. Bản chất Hình học của $d_{\\min}$, Phát hiện Lỗi $s$ và Sửa Lỗi $t$</h2>
          <p>Khoảng cách Hamming $d_H(\\mathbf{x}, \\mathbf{y}) = w(\\mathbf{x} \\oplus \\mathbf{y})$ thỏa đầy đủ tiên đề metric tam giác. Vì tổng của hai từ mã khác nhau $\\mathbf{x} \\oplus \\mathbf{y} = \\mathbf{z}$ là một từ mã khác $\\mathbf{0}$, ta luôn có định lý vàng cho mã khối tuyến tính:</p>
          $$d_{\\min} = \\min_{\\mathbf{x} \\ne \\mathbf{y}} d_H(\\mathbf{x}, \\mathbf{y}) = \\min_{\\mathbf{z} \\in \\mathcal{C},\\, \\mathbf{z} \\ne \\mathbf{0}} w(\\mathbf{z})$$
          <p>Hơn nữa, vì $\\mathbf{z} \\cdot H^T = \\mathbf{0}$ có nghĩa là tổng của $w(\\mathbf{z})$ cột tương ứng trong ma trận $H$ bằng véc-tơ $\\mathbf{0}$, nên <b>$d_{\\min}$ cũng chính bằng số lượng cột nhỏ nhất của $H$ có tổng modulo-2 bằng $\\mathbf{0}$</b>!</p>
          <ul>
            <li><b>Chế độ chỉ Phát hiện lỗi (Error Detection):</b> Một mẫu lỗi $\\mathbf{e} \\ne \\mathbf{0}$ chỉ lọt lưới phát hiện nếu $\\mathbf{c} \\oplus \\mathbf{e}$ vô tình biến thành một từ mã hợp lệ khác $\\mathbf{c}'$ (đòi hỏi $w(\\mathbf{e}) = d_H(\\mathbf{c}, \\mathbf{c}') \\ge d_{\\min}$). Vậy mọi mẫu lỗi có trọng số từ $1$ đến <b>$s = d_{\\min} - 1$</b> đều được phát hiện chắc chắn 100%!</li>
            <li><b>Chế độ Sửa lỗi (Error Correction):</b> Vẽ các quả cầu Hamming bán kính $t$ quanh từng từ mã. Các quả cầu hoàn toàn rời nhau khi và chỉ khi $2t + 1 \\le d_{\\min}$, tức là sửa chắc chắn mọi mẫu lỗi có tối đa <b>$t = \\lfloor (d_{\\min} - 1)/2 \\rfloor$</b> bit sai! <i>(Ví dụ $d_{\\min} = 4 \\implies$ phát hiện $s = 3$ lỗi, nhưng chỉ sửa chắc chắn được $t = \\lfloor 3/2 \\rfloor = 1$ lỗi!).</i></li>
          </ul>

          <h2>2. Chứng minh Bất đẳng thức Biên Hamming (Hamming Sphere-Packing Bound)</h2>
          <div class="proof-box">
            <div class="proof-head">Chứng minh 2 dòng siêu trực quan</div>
            Mỗi quả cầu Hamming bán kính $t$ trong $\\text{GF}(2)^n$ chứa đúng $\\sum_{i=0}^{t} \\binom{n}{i}$ véc-tơ (gồm $1$ tâm không lỗi, $\\binom{n}{1}$ mẫu lỗi 1 bit, ..., $\\binom{n}{t}$ mẫu lỗi $t$ bit). Để $2^k$ quả cầu quanh $2^k$ từ mã không đè lên nhau trong tổng không gian $2^n$ véc-tơ:
            $$2^k \\sum_{i=0}^{t} \\binom{n}{i} \\le 2^n \\quad \\Longleftrightarrow \\quad 2^{n-k} \\ge \\sum_{i=0}^{t} \\binom{n}{i}$$
            <i>Ý nghĩa:</i> Số hội chứng khả dĩ $2^{n-k}$ bắt buộc phải đủ lớn để đánh mã phân biệt từng mẫu lỗi cần sửa! Các mã nhị phân không tầm thường duy nhất đạt dấu "$=$" (<b>Mã hoàn hảo — Perfect Codes</b>) chỉ có: họ <b>Mã Hamming $(2^m-1, 2^m-1-m)$</b> với $t=1$, <b>Mã lặp lẻ $(n, 1)$</b> và <b>Mã Golay $(23, 12)$</b> với $t=3$ ($2^{11} = 2048 = 1 + 23 + 253 + 1771$).
          </div>
        `,
      },
      {
        id: '10-3',
        code: '10.3',
        title: 'Giải mã Hội chứng (Syndrome Decoding), Standard Array & Bẫy 2 Lỗi của Mã Hamming',
        slideRef: 'Slide 10, tr. 16–58',
        proakisRef: 'Ch. 13 (§13.2.1)',
        lead:
          'Hội chứng $\\mathbf{s} = \\mathbf{r}\\cdot H^T = \\mathbf{e}\\cdot H^T$ triệt tiêu hoàn toàn dấu vết của từ mã phát $\\mathbf{c}$ và chỉ vạch mặt trực tiếp véc-tơ lỗi $\\mathbf{e}$! Nếu chỉ có 1 bit thứ $i$ bị lật, hội chứng thu được trùng khít 100% với cột thứ $i$ của ma trận $H$!',
        terms: [
          { term: 'Syndrome s', vi: 'Véc-tơ hội chứng (Triệu chứng lỗi)', def: '$\\mathbf{s} = \\mathbf{r}\\cdot H^T$ dài $n-k$ bit: bằng $\\mathbf{0}$ khi $\\mathbf{r}$ là từ mã hợp lệ, khác $\\mathbf{0}$ khi chắc chắn có lỗi.' },
          { term: 'Standard Array & Coset Leader', vi: 'Mảng chuẩn & Thủ lĩnh lớp ghép', def: 'Chia $2^n$ véc-tơ thành $2^{n-k}$ hàng (cosets), mỗi hàng có cùng một hội chứng; mẫu lỗi có trọng số nhỏ nhất đứng đầu hàng gọi là Coset Leader $\\hat{\\mathbf{e}}$.' },
          { term: 'Hamming Code (2^m - 1, 2^m - 1 - m)', vi: 'Họ mã Hamming nhị phân', def: 'Mã hoàn hảo sửa lỗi đơn ($d_{\\min} = 3, t = 1$), tạo bằng cách xếp tất cả $2^m - 1$ cột nhị phân $m$ bit khác $\\mathbf{0}$ vào ma trận $H$.' },
        ],
        quickFormulas: [
          { label: 'Công thức Hội chứng & Sửa lỗi chuẩn', tex: '$\\mathbf{s} = \\mathbf{r} \\cdot H^T = \\mathbf{e} \\cdot H^T \\pmod 2, \\quad \\hat{\\mathbf{c}} = \\mathbf{r} \\oplus \\hat{\\mathbf{e}}(\\mathbf{s})$' },
          { label: 'Tham số tổng quát Họ mã Hamming với $m \\ge 2$ bit kiểm tra', tex: '$n = 2^m - 1, \\quad k = 2^m - 1 - m, \\quad d_{\\min} = 3, \\quad t = 1$' },
          { label: 'Xác suất lỗi từ mã sau giải mã sửa $t$ lỗi trên BSC($p$)', tex: '$P_M = \\sum_{i = t + 1}^{n} \\binom{n}{i} p^i (1 - p)^{n - i} \\approx \\binom{n}{t + 1} p^{t + 1}$' },
        ],
        examRecipe: [
          '<b>Quy trình 4 bước ăn trọn điểm bài tự luận Giải mã Syndrome:</b><br/>1) Lập $H = [P^T \\mid I_{n-k}]$ (hoặc kiểm tra $G H^T = \\mathbf{0}$).<br/>2) Nhân $\\mathbf{s} = \\mathbf{r} \\cdot H^T \\pmod 2$. Nếu $\\mathbf{s} = \\mathbf{0} \\implies$ kết luận không phát hiện lỗi, $\\hat{\\mathbf{c}} = \\mathbf{r}$.<br/>3) Nếu $\\mathbf{s} \\ne \\mathbf{0}$, đối chiếu $\\mathbf{s}$ với các hàng của $H^T$ (tức các cột của $H$): trùng với cột thứ $i \\implies$ lỗi đơn ở vị trí $i$: $\\hat{\\mathbf{e}} = [0,\\dots,1_i,\\dots,0]$.<br/>4) Đảo bit thứ $i$ của $\\mathbf{r}$ để ra $\\hat{\\mathbf{c}} = \\mathbf{r} \\oplus \\hat{\\mathbf{e}}$, rồi trích $k$ bit thông tin $\\hat{\\mathbf{u}}$!',
          '<b>Cạm bẫy cực hiểm của Mã Hamming $(7, 4)$:</b> Vì $2^{7-4} - 1 = 7$ hội chứng khác $\\mathbf{0}$ đã tương ứng kín mít với 7 cột của $H$ (mã hoàn hảo!), nếu kênh không may làm sai <b>2 bit</b> ở cột $i$ và cột $j$, hội chứng $\\mathbf{s} = \\mathbf{h}_i \\oplus \\mathbf{h}_j$ chắc chắn bằng một cột thứ $l$ khác $\\mathbf{0}$ trong $H$ $\\implies$ bộ giải mã tưởng nhầm bit $l$ bị sai và đảo thêm bit $l$, biến <b>lỗi 2 bit thành từ mã sai có 3 bit lỗi</b>!',
        ],
        lessonHtml: `
          <h2>1. Định lý Hội chứng và Bảng Mảng chuẩn (Standard Array)</h2>
          <p>Khi phát từ mã $\\mathbf{c} \\in \\mathcal{C}$ qua kênh nhị phân bị cộng mẫu lỗi $\\mathbf{e}$, máy thu nhận được $\\mathbf{r} = \\mathbf{c} \\oplus \\mathbf{e}$. Nhân $\\mathbf{r}$ với $H^T$ trên $\\text{GF}(2)$:</p>
          $$\\mathbf{s} = \\mathbf{r} \\cdot H^T = (\\mathbf{c} \\oplus \\mathbf{e}) H^T = \\underbrace{\\mathbf{c} H^T}_{=\\,\\mathbf{0}} \\oplus\\, \\mathbf{e} H^T = \\mathbf{e} \\cdot H^T$$
          <p>Thay vì phải lưu bảng $2^n$ véc-tơ thu, máy thu chỉ cần lưu bảng ánh xạ $2^{n-k}$ giá trị hội chứng $\\mathbf{s}$ sang $2^{n-k}$ mẫu lỗi có trọng số nhỏ nhất (các <b>Coset Leaders</b> của Mảng chuẩn Standard Array). Đặc biệt, khi xét lỗi đơn tại vị trí bit thứ $i$ ($\\mathbf{e}_i = [0,\\dots,0,1,0,\\dots,0]$):</p>
          $$\\mathbf{s} = \\mathbf{e}_i \\cdot H^T = \\text{hàng thứ } i \\text{ của } H^T = \\big(\\text{cột thứ } i \\text{ của } H\\big)^T$$

          <h2>2. Họ Mã Hamming Nhị phân $(2^m - 1, 2^m - 1 - m)$</h2>
          <p>Với $m = n - k \\ge 2$ bit kiểm tra, làm thế nào thiết kế mã sửa toàn bộ lỗi đơn ($t=1$) dài nhất có thể? Để sửa mọi lỗi đơn phân biệt nhau, tất cả $n$ cột của ma trận $H$ ($m$ hàng $\\times n$ cột) phải: (i) khác cột $\\mathbf{0}$ và (ii) đôi một khác nhau. Vì có tổng cộng $2^m - 1$ véc-tơ nhị phân $m$ bit khác $\\mathbf{0}$, chiều dài lớn nhất chính là $n = 2^m - 1$:</p>
          <ul>
            <li>$m = 3 \\implies$ <b>Mã Hamming $(7, 4)$</b> ($R = 4/7$, $d_{\\min} = 3, t = 1$).</li>
            <li>$m = 4 \\implies$ <b>Mã Hamming $(15, 11)$</b> ($R = 11/15$, $d_{\\min} = 3, t = 1$).</li>
            <li>$m = 5 \\implies$ <b>Mã Hamming $(31, 26)$</b> ($R = 26/31$, $d_{\\min} = 3, t = 1$).</li>
          </ul>
          <p><i>Mở rộng SECDED (RAM ECC máy chủ):</i> Để khắc phục điểm yếu "gặp 2 lỗi bị sửa nhầm thành 3 lỗi" của Hamming $(7,4)$, người ta gắn thêm 1 bit kiểm tra chẵn lẻ tổng thể tạo thành <b>Mã Hamming mở rộng $(8, 4)$</b> có $d_{\\min} = 4$: vừa sửa được mọi lỗi đơn ($t=1$) vừa phát hiện tách biệt 100% mọi lỗi kép (Single-Error Correcting, Double-Error Detecting)!</p>
        `,
      },
    ],
  },
  {
    id: '11',
    shortTitle: 'Mã Vòng (Cyclic), LFSR, CRC & Reed–Solomon',
    title: 'Mã Vòng (Cyclic Codes), Đa thức trên GF(2), Mạch LFSR, CRC & Mã Reed–Solomon',
    enTitle: '11. Cyclic Code',
    slidePages: '40 trang',
    proakisRef: 'Proakis & Salehi — Ch. 13 (§13.2.2 – §13.2.4)',
    topics: [
      {
        id: '11-1',
        code: '11.1',
        title: 'Đại số Đa thức Mã Vòng trên GF(2), Đa thức Sinh g(X) & Đa thức Kiểm tra h(X)',
        slideRef: 'Slide 11, tr. 2–16',
        proakisRef: 'Ch. 13 (§13.2.2)',
        lead:
          'Mã vòng là lớp con giàu cấu trúc nhất của mã khối tuyến tính: dịch vòng bất kỳ một từ mã nào cũng vẫn cho ra một từ mã hợp lệ! Đặc tính này biến phép nhân ma trận nặng nề thành phép nhân/chia đa thức trên $\\text{GF}(2)$, thực thi cực nhanh chỉ bằng một thanh ghi dịch phản hồi LFSR vài cổng XOR!',
        terms: [
          { term: 'Cyclic Code', vi: 'Mã vòng tuyến tính $(n, k)$', def: 'Mã khối tuyến tính thỏa thêm tính chất đóng dưới phép dịch vòng: $(c_0, c_1, \\dots, c_{n-1}) \\in \\mathcal{C} \\implies (c_{n-1}, c_0, \\dots, c_{n-2}) \\in \\mathcal{C}$.' },
          { term: 'Generator Polynomial g(X)', vi: 'Đa thức sinh', def: 'Đa thức khác $0$ bậc nhỏ nhất trong mã vòng: có bậc đúng bằng $\\deg g(X) = n - k$, hệ số tự do $g_0 = 1$, và <b>bắt buộc là ước số của $X^n + 1$</b>.' },
          { term: 'Parity-Check Polynomial h(X)', vi: 'Đa thức kiểm tra', def: '$h(X) = (X^n + 1) / g(X)$ có bậc đúng bằng $\\deg h(X) = k$.' },
        ],
        quickFormulas: [
          { label: 'Dịch vòng sang phải $i$ bước trong miền đa thức $\\text{GF}(2)$', tex: '$c^{(i)}(X) = X^i c(X) \\bmod (X^n + 1)$' },
          { label: 'Điều kiện cần và đủ của đa thức sinh $g(X)$ & đa thức kiểm tra $h(X)$', tex: '$g(X) \\cdot h(X) = X^n + 1 \\pmod 2, \\quad \\deg g(X) = n - k, \\quad \\deg h(X) = k$' },
          { label: 'Mã hóa không hệ thống vs. tính chất chia hết của mọi từ mã', tex: '$c_{\\text{non-sys}}(X) = u(X)\\cdot g(X); \\quad c(X) \\in \\mathcal{C} \\iff g(X) \\mid c(X)$' },
        ],
        examRecipe: [
          'Nhớ kỹ trên $\\text{GF}(2)$: $-1 \\equiv +1$, nên $X^n - 1$ và $X^n + 1$ là <b>MỘT</b>! Chẳng hạn với $n = 7$, phân tích nhân tử kinh điển nhất toàn bộ đề thi UET dùng là:<br/>$$X^7 + 1 = (1 + X)(1 + X + X^3)(1 + X^2 + X^3) \\pmod 2$$<br/>Từ phân tích này, muốn thiết kế mã vòng Hamming $(7, 4)$ ($n-k = 3$), chỉ có đúng 2 lựa chọn đa thức sinh bậc 3 là $g_1(X) = 1 + X + X^3$ hoặc $g_2(X) = 1 + X^2 + X^3$!',
        ],
        lessonHtml: `
          <h2>1. Biểu diễn Đa thức và Định lý Cấu trúc Ideal của Mã Vòng</h2>
          <p>Tương ứng mỗi véc-tơ $n$ bit $\\mathbf{c} = (c_0, c_1, \\dots, c_{n-1})$ với đa thức bậc $\\le n - 1$ trên $\\text{GF}(2)$: $c(X) = c_0 + c_1 X + c_2 X^2 + \\dots + c_{n-1}X^{n-1}$. Khi nhân $c(X)$ với $X$ và lấy phần dư chia cho $(X^n + 1)$, vì $X^n \\equiv 1 \\pmod{X^n + 1}$, số hạng cuối $c_{n-1}X^n$ quay vòng về đứng ở vị trí hằng số $c_{n-1}$ — đúng bằng phép dịch vòng 1 bước!</p>
          <div class="thm-box">
            <div class="thm-head">Ba Định lý Nền tảng của Mã Vòng $(n, k)$</div>
            <ol>
              <li>Trong mọi mã vòng $(n, k)$ khác không, tồn tại <b>duy nhất</b> một đa thức sinh $g(X) = 1 + g_1 X + \\dots + g_{n-k-1}X^{n-k-1} + X^{n-k}$ có bậc đúng bằng <b>$n - k$</b>.</li>
              <li>$g(X)$ sinh ra mã vòng $(n, k)$ khi và chỉ khi <b>$g(X)$ là ước số của $X^n + 1$</b> trong $\\text{GF}(2)[X]$, tức tồn tại đa thức kiểm tra $h(X)$ bậc $k$ sao cho $g(X)h(X) = X^n + 1$.</li>
              <li>Một đa thức $c(X)$ bậc $< n$ là từ mã hợp lệ <b>khi và chỉ khi $c(X)$ chia hết cho $g(X)$</b>!</li>
            </ol>
          </div>
          <p><i>Lập ma trận sinh từ $g(X)$:</i> $k$ hàng của ma trận sinh không hệ thống $G$ đơn giản là $g(X),\\; Xg(X),\\; X^2g(X),\\; \\dots,\\; X^{k-1}g(X)$ (dịch phải véc-tơ hệ số của $g(X)$ đi $0, 1, \\dots, k-1$ ô!). Đưa ma trận này về bậc thang rút gọn $[I_k \\mid P]$ hoặc dùng thuật toán chia dư trực tiếp dưới đây sẽ cho ngay mã vòng hệ thống.</p>
        `,
      },
      {
        id: '11-2',
        code: '11.2',
        title: 'Mã hóa Vòng Hệ thống bằng Chia Modulo-2, Mạch LFSR & Hội chứng Đa thức s(X)',
        slideRef: 'Slide 11, tr. 7–23',
        proakisRef: 'Ch. 13 (§13.2.2)',
        lead:
          'Để vừa giữ nguyên $k$ bit bản tin ở bậc cao $X^{n-k}u(X)$ vừa ép toàn bộ từ mã chia hết cho $g(X)$, ta chỉ việc lấy $X^{n-k}u(X)$ chia modulo-2 cho $g(X)$ lấy phần dư $r(X)$, rồi cộng chính phần dư đó vào: vì trên $\\text{GF}(2)$, trừ đi phần dư hay cộng thêm phần dư đều làm phép chia trở thành chia hết!',
        terms: [
          { term: 'Systematic Cyclic Encoding', vi: 'Mã hóa vòng hệ thống', def: 'Từ mã $c(X) = r(X) + X^{n-k}u(X)$ với $r(X) = [X^{n-k}u(X)] \\bmod g(X)$ có bậc $< n - k$.' },
          { term: 'LFSR Division Circuit', vi: 'Mạch thanh ghi dịch chia đa thức', def: 'Mạch phần cứng gồm $n-k$ Flip-Flop nối phản hồi theo hệ số $g_i$ của $g(X)$; sau $k$ xung nhịp nạp bit tin, nội dung nằm trong thanh ghi chính là phần dư $r(X)$!' },
          { term: 'Syndrome Polynomial s(X)', vi: 'Đa thức hội chứng', def: '$s(X) = v(X) \\bmod g(X) = e(X) \\bmod g(X)$ có bậc $< n - k$.' },
        ],
        quickFormulas: [
          { label: 'Ba bước Mã hóa vòng hệ thống chuẩn Slide 11 UET', tex: '1) Nhân $X^{n-k}u(X)$ · 2) $r(X) = [X^{n-k}u(X)] \\bmod g(X)$ · 3) $c(X) = r(X) + X^{n-k}u(X)$' },
          { label: 'Kiểm tra lỗi bằng Đa thức hội chứng tại máy thu', tex: '$s(X) = v(X) \\bmod g(X) = e(X) \\bmod g(X)$' },
        ],
        examRecipe: [
          '<b>Mẹo tránh sai thứ tự bit khi viết từ đa thức $c(X)$ ra véc-tơ $\\mathbf{c}$:</b> Luôn ghi rõ chú thích quy ước bậc bạn dùng ngay trong bài tự luận! Nếu viết theo chiều tăng bậc $c(X) = c_0 + c_1 X + \\dots + c_{n-1}X^{n-1}$ (chuẩn Slide 11 UET), thì $n-k$ hệ số bậc thấp $(c_0,\\dots,c_{n-k-1})$ là $r(X)$ (bit kiểm tra), còn $k$ hệ số bậc cao $(c_{n-k},\\dots,c_{n-1})$ là $u(X)$ (bit bản tin)! Sau khi ra $c(X)$, thử lấy $c(X)$ chia cho $g(X)$: nếu dư $0$ là bạn chắc chắn ăn điểm 10/10!',
          '<b>Bẫy nhận định:</b> <i>"Nếu đa thức hội chứng $s(X) = v(X) \\bmod g(X) = 0$ thì chắc chắn 100% trên kênh không có lỗi"</i> $\\to$ <b>SAI!</b> Nếu đa thức lỗi $e(X) \\ne 0$ vô tình là bội số của $g(X)$ (tức $e(X)$ trùng với một từ mã khác $\\mathbf{0}$, có ít nhất $d_{\\min}$ bit lỗi), thì $s(X)$ vẫn bằng $0$ (lỗi không phát hiện được — undetected error)!',
        ],
        lessonHtml: `
          <h2>1. Quy trình Chia Đa thức Modulo-2 và Thiết kế Mạch LFSR</h2>
          <p>Cho mã vòng $(n, k)$ có đa thức sinh $g(X) = 1 + g_1 X + \\dots + g_{m-1}X^{m-1} + X^m$ ($m = n - k$) và đa thức bản tin $u(X) = u_0 + u_1 X + \\dots + u_{k-1}X^{k-1}$:</p>
          <ol>
            <li><b>Bước 1 (Dịch bậc):</b> Nhân $X^{n-k}u(X)$ để dành trống $n-k$ bậc thấp $1, X, \\dots, X^{n-k-1}$ cho bit kiểm tra.</li>
            <li><b>Bước 2 (Chia Euclid trên $\\text{GF}(2)$):</b> Thực hiện phép chia đa thức theo cột dọc (nhớ trừ = XOR không nhớ!):
              $$X^{n-k}u(X) = q(X)\\,g(X) + r(X), \\qquad \\deg r(X) < n - k$$</li>
            <li><b>Bước 3 (Ghép từ mã):</b> Chuyển $r(X)$ sang vế trái (trên $\\text{GF}(2)$ dấu cộng và trừ như nhau):
              $$c(X) = r(X) + X^{n-k}u(X) = q(X)\\,g(X) \\quad (\\text{chia hết hoàn toàn cho } g(X)!)$$</li>
          </ol>

          <div class="svg-diagram-card">
            <svg viewBox="0 0 740 165" aria-label="Sơ đồ mạch mã hóa vòng hệ thống LFSR cho g(X) = 1 + X + X^3">
              <defs>
                <marker id="arr3" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                  <path d="M0,0 L7,3.5 L0,7 Z" fill="var(--accent)" />
                </marker>
              </defs>
              <text x="20" y="24" fill="var(--accent-strong)" font-family="var(--font-ui)" font-size="12" font-weight="700">Ví dụ Mạch Mã hóa LFSR cho Mã vòng (7,4) với g(X) = 1 + X + X³ (m = 3 ô nhớ)</text>

              <!-- Feedback top bus -->
              <path d="M510,92 L510,46 L70,46 L70,77" fill="none" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr3)"/>
              <line x1="226" y1="46" x2="226" y2="77" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr3)"/>
              <text x="295" y="40" text-anchor="middle" fill="var(--mut)" font-family="var(--font-mono)" font-size="11">Nhánh phản hồi (Khóa K₁ đóng trong k=4 nhịp đầu, mở ở 3 nhịp xả dư)</text>

              <!-- XOR at g0=1 -->
              <circle cx="70" cy="92" r="13" fill="var(--surface)" stroke="var(--fg)" stroke-width="1.5"/>
              <text x="70" y="97" text-anchor="middle" fill="var(--fg)" font-size="14">⊕</text>
              <line x1="83" y1="92" x2="118" y2="92" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr3)"/>

              <!-- FF R0 -->
              <rect x="120" y="72" width="70" height="40" rx="7" fill="var(--ink-info-soft)" stroke="var(--ink-info)" stroke-width="1.5"/>
              <text x="155" y="96" text-anchor="middle" fill="var(--fg)" font-family="var(--font-mono)" font-size="13" font-weight="700">r₀</text>
              <line x1="190" y1="92" x2="211" y2="92" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr3)"/>

              <!-- XOR at g1=1 -->
              <circle cx="226" cy="92" r="13" fill="var(--surface)" stroke="var(--fg)" stroke-width="1.5"/>
              <text x="226" y="97" text-anchor="middle" fill="var(--fg)" font-size="14">⊕</text>
              <line x1="239" y1="92" x2="274" y2="92" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr3)"/>

              <!-- FF R1 -->
              <rect x="276" y="72" width="70" height="40" rx="7" fill="var(--ink-info-soft)" stroke="var(--ink-info)" stroke-width="1.5"/>
              <text x="311" y="96" text-anchor="middle" fill="var(--fg)" font-family="var(--font-mono)" font-size="13" font-weight="700">r₁</text>
              <line x1="346" y1="92" x2="388" y2="92" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr3)"/>
              <text x="367" y="84" text-anchor="middle" fill="var(--mut)" font-family="var(--font-mono)" font-size="10">g₂=0</text>

              <!-- FF R2 -->
              <rect x="390" y="72" width="70" height="40" rx="7" fill="var(--ink-info-soft)" stroke="var(--ink-info)" stroke-width="1.5"/>
              <text x="425" y="96" text-anchor="middle" fill="var(--fg)" font-family="var(--font-mono)" font-size="13" font-weight="700">r₂</text>
              <line x1="460" y1="92" x2="495" y2="92" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr3)"/>

              <!-- Input XOR with u(X) -->
              <circle cx="510" cy="92" r="13" fill="var(--surface)" stroke="var(--fg)" stroke-width="1.5"/>
              <text x="510" y="97" text-anchor="middle" fill="var(--fg)" font-size="14">⊕</text>

              <text x="645" y="138" text-anchor="middle" fill="var(--ink-ok)" font-family="var(--font-ui)" font-size="11.5" font-weight="700">Bit tin vào u_{k-1}..u_0 (và ra thẳng kênh ở 4 nhịp đầu)</text>
              <path d="M580,122 L510,122 L510,107" fill="none" stroke="var(--ink-ok)" stroke-width="1.8" marker-end="url(#arr3)"/>
            </svg>
            <div class="svg-caption">Hình 11.1: Mạch LFSR nhân sẵn $X^{n-k}$ bằng cách đưa cổng cộng đầu vào đặt ở cuối bên phải thanh ghi $r_{m-1}$ (Slide 11 tr. 14).</div>
          </div>

          <h2>2. Giải mã Hội chứng $s(X)$ và Bộ Giải mã Meggitt</h2>
          <p>Tại máy thu, đa thức nhận được $v(X) = c(X) + e(X)$ được bơm thẳng vào đầu trái của thanh ghi chia cho $g(X)$. Vì $c(X) \\bmod g(X) = 0$, phần dư nằm lại trong thanh ghi chính là <b>đa thức hội chứng $s(X) = e(X) \\bmod g(X)$</b>. Nhờ tính chất vòng: dịch vòng $v(X)$ đi 1 bước tương đương với việc thanh ghi hội chứng tự động tiến thêm 1 nhịp chia ($[X s(X)] \\bmod g(X)$) — cho phép mạch giải mã <b>Meggitt</b> chỉ cần kiểm tra đúng 1 mẫu hội chứng khi bit lỗi trôi tới vị trí cao nhất $X^{n-1}$ để sửa tuần tự từng bit!</p>
        `,
      },
      {
        id: '11-3',
        code: '11.3',
        title: 'Mã Kiểm tra Vòng CRC, Mã BCH & Mã Phi nhị phân Reed–Solomon chống Lỗi Chùm',
        slideRef: 'Slide 11, tr. 24–40',
        proakisRef: 'Ch. 13 (§13.2.3 – §13.2.4)',
        lead:
          'Nếu kênh truyền bị sấm sét hoặc vết xước đĩa làm hỏng liền một vệt 100 bit liên tiếp (Burst Error), mã sửa lỗi bit nhị phân thông thường sẽ bó tay; nhưng với Mã Reed–Solomon làm việc trên từng byte 8-bit thuộc $\\text{GF}(2^8)$, cả vệt 100 bit đó chỉ làm hỏng nhiều nhất 14 byte — và bộ mã $\\text{RS}(255, 223)$ sửa sạch 100% chỉ như sửa 14 ký tự!',
        terms: [
          { term: 'CRC (Cyclic Redundancy Check)', vi: 'Kiểm tra dư thừa vòng', def: 'Mã vòng rút gọn chuyên dụng để <b>phát hiện lỗi chùm</b> cực mạnh trong Ethernet, Wi-Fi, USB, PCIe, 5G.' },
          { term: 'BCH Codes', vi: 'Mã Bose–Chaudhuri–Hocquenghem', def: 'Tổng quát hóa mã Hamming thành mã vòng nhị phân sửa được $t$ lỗi tùy chọn: $n = 2^m - 1$, $n - k \\le m t$, $d_{\\min} \\ge 2t + 1$.' },
          { term: 'Reed–Solomon (RS) Codes', vi: 'Mã Reed–Solomon phi nhị phân', def: 'Mã vòng trên trường ký hiệu $m$-bit $\\text{GF}(2^m)$, đạt <b>Biên Singleton tối đa (MDS)</b> $d_{\\min} = n - k + 1$!' },
        ],
        quickFormulas: [
          { label: 'Năng lực bắt lỗi chùm của mã CRC bậc $r = n - k$', tex: 'Bắt $100\\%$ mọi chùm lỗi dài $b \\le r$; bắt $100\\%$ mọi số lẻ lỗi nếu $(1+X) \\mid g(X)$' },
          { label: 'Bộ tham số chuẩn của Mã Reed–Solomon $\\text{RS}(n, k)$ trên $\\text{GF}(2^m)$', tex: '$n = 2^m - 1\\text{ symbols}, \\quad n - k = 2t\\text{ symbols}, \\quad d_{\\min} = n - k + 1 = 2t + 1$' },
          { label: 'Độ dài chùm lỗi bit liên tiếp mà $\\text{RS}(n, k)$ chắc chắn sửa được', tex: '$b_{\\text{guaranteed}} = (t - 1)m + 1\\text{ bit}, \\quad b_{\\max} = t \\cdot m\\text{ bit}$' },
        ],
        examRecipe: [
          '<b>Công thức ăn điểm tuyệt đối khi giải bài Reed–Solomon:</b><br/>1) Từ chiều dài chuẩn $n = 2^m - 1 \\implies$ tìm được mỗi ký hiệu (symbol) gồm $m = \\log_2(n + 1)$ bit (VD $n = 15 \\implies m = 4$ bit; $n = 255 \\implies m = 8$ bit = 1 byte).<br/>2) Số ký hiệu kiểm tra $n - k = 2t \\implies$ số <b>ký hiệu lỗi</b> sửa được tối đa là <b>$t = (n - k)/2$ symbols</b>, và $d_{\\min} = n - k + 1 = 2t + 1$ (đạt cận MDS!).<br/>3) Đổi ra khả năng sửa <b>chùm bit liên tiếp</b>: Tối đa là $t\\cdot m$ bit (khi chùm lỗi nằm khít trong $t$ symbol); còn sửa <b>chắc chắn mọi vị trí</b> là $(t - 1)m + 1$ bit (vì một chùm dài $(t-1)m + 1$ bit dù nằm vắt ngang ranh giới thế nào cũng chỉ chạm vào tối đa $t$ symbol!).',
        ],
        lessonHtml: `
          <h2>1. Năng lực Phát hiện Lỗi Thần kỳ của Mã CRC (bậc $\\deg g(X) = r = n - k$)</h2>
          <p>Một chùm lỗi (burst error) độ dài $b$ có dạng $e(X) = X^i (1 + e_1 X + \\dots + X^{b-1})$. Nhờ chọn $g(X)$ có hệ số tự do $g_0 = 1$ (không chia hết cho $X$) và chứa nhân tử $(1 + X)$:</p>
          <ul>
            <li><b>Phát hiện 100% mọi lỗi đơn, lỗi kép</b> (nếu chu kỳ của $g(X) \\ge n$) và <b>100% mọi mẫu có số lẻ bit lỗi</b> (vì khi $w(e)$ lẻ thì $e(1) = 1$, không thể chia hết cho nhân tử $(1+X)$ vốn bằng $0$ tại $X=1$!).</li>
            <li><b>Phát hiện 100% mọi chùm lỗi có độ dài $b \\le r = n - k$:</b> Vì đa thức bậc $b - 1 < r = \\deg g(X)$ khác không không bao giờ chia hết cho đa thức bậc $r$!</li>
            <li>Với chùm lỗi dài $b = r + 1$: tỉ lệ lọt lưới chỉ là $2^{-(r-1)}$; với chùm lỗi $b > r + 1$: tỉ lệ lọt lưới chỉ là $2^{-r}$ (với CRC-32 của Ethernet $r=32$, xác suất bỏ sót lỗi chỉ là $2^{-32} \\approx 2.3 \\times 10^{-10}$!).</li>
          </ul>

          <h2>2. Mã Phi nhị phân Reed–Solomon $\\text{RS}(n, k)$ trên Trường $\\text{GF}(2^m)$</h2>
          <p>Khác với mã Hamming và BCH nhị phân sửa từng bit rời rạc, mã <b>Reed–Solomon</b> gom $m$ bit liên tiếp thành một ký hiệu (symbol) thuộc trường mở rộng $\\text{GF}(2^m)$ (phổ biến nhất là $m = 8 \\implies \\text{GF}(256)$, mỗi symbol là 1 byte):</p>
          <div class="thm-box">
            <div class="thm-head">Đặc trưng MDS (Maximum Distance Separable) của Mã Reed–Solomon</div>
            <ul>
              <li>Chiều dài khối chuẩn: $n = 2^m - 1$ ký hiệu (tương đương $m(2^m - 1)$ bit; có thể rút ngắn $n < 2^m - 1$ bằng cách đệm 0 đầu khối).</li>
              <li>Đa thức sinh lấy $2t$ nghiệm liên tiếp là lũy thừa phần tử nguyên thủy $\\alpha \\in \\text{GF}(2^m)$:
                $$g(X) = (X - \\alpha)(X - \\alpha^2)\\cdots(X - \\alpha^{2t}), \\qquad \\deg g(X) = n - k = 2t$$</li>
              <li><b>Đạt dấu bằng tuyệt đối của Biên Singleton:</b> $d_{\\min} = n - k + 1 = 2t + 1$, sửa được <b>$t = \\dfrac{n - k}{2}$ ký hiệu (symbols)</b> bất kỳ bị hỏng — dù trong 1 ký hiệu đó chỉ sai 1 bit hay nát vụn cả $m$ bit thì bộ giải mã RS vẫn chỉ tính là <b>1 lỗi ký hiệu duy nhất</b>!</li>
            </ul>
          </div>
          <p><i>Ứng dụng kinh điển:</i> Đĩa CD/DVD/Blu-ray, mã QR (nhòe mất cả một góc vuông vẫn quét ra link!), truyền hình số vệ tinh DVB-S (ghép ngoài $\\text{RS}(204, 188)$ + xáo trộn Interleaver + ghép trong Mã xoắn Viterbi), và tàu thăm dò không gian sâu Voyager của NASA ($\\text{RS}(255, 223)$, $t = 16$ byte).</p>
        `,
      },
    ],
  },
  {
    id: '12',
    shortTitle: 'Mã Xoắn (Convolutional), Trellis & Giải mã Viterbi',
    title: 'Mã Xoắn (Convolutional Codes), Giản đồ Lưới Trellis, Thuật toán Viterbi & Khoảng cách Tự do',
    enTitle: '12. Convolution Code',
    slidePages: '37 trang',
    proakisRef: 'Proakis & Salehi — Ch. 13 (§13.3)',
    topics: [
      {
        id: '12-1',
        code: '12.1',
        title: 'Cấu trúc Bộ mã hóa Xoắn (n, k, K), Bit đuôi & 4 Cách Biểu diễn (Mạch, Đa thức D, Cây, Trellis)',
        slideRef: 'Slide 12, tr. 3–18',
        proakisRef: 'Ch. 13 (§13.3.1)',
        lead:
          'Khác với mã khối cắt đứt quá khứ sau mỗi khối, bộ mã hóa xoắn là một máy trạng thái hữu hạn (FSM) có $M = K - 1$ ô nhớ: mỗi bit đầu ra là tích chập rời rạc giữa dòng bit hiện tại với $M$ bit quá khứ, tạo thành giản đồ lưới Trellis lặp tuần hoàn chỉ với $2^M$ trạng thái!',
        terms: [
          { term: 'Constraint Length K & Memory M', vi: 'Độ dài ràng buộc $K$ & Số ô nhớ $M$', def: 'Với $k=1$ đầu vào: có $M$ thanh ghi trễ (ô nhớ), mỗi đầu ra phụ thuộc tối đa $K = M + 1$ bit liên tiếp; số trạng thái lưới là $2^M = 2^{K-1}$.' },
          { term: 'Tail Bits (Zero Flushing)', vi: 'Các bit đuôi đưa về trạng thái 0', def: 'Chèn thêm $M = K - 1$ bit $0$ vào cuối chuỗi tin dài $L$ để xả sạch thanh ghi, đưa lưới Trellis kết thúc chắc chắn tại trạng thái $00\\dots 0$.' },
          { term: 'Trellis Diagram', vi: 'Giản đồ lưới', def: 'Biểu diễn trạng thái mở rộng theo trục thời gian: nét liền thường quy ước bit vào $u = 0$, nét đứt quy ước bit vào $u = 1$, nhãn trên nhánh là $n$ bit mã ra.' },
        ],
        quickFormulas: [
          { label: 'Số trạng thái của bộ mã xoắn $(n, 1, K)$ có $M = K - 1$ ô nhớ', tex: '$N_{\\text{states}} = 2^M = 2^{K - 1}$' },
          { label: 'Tổng số bit mã hóa & tốc độ mã hiệu dụng cho bản tin $L$ bit (có bit đuôi)', tex: '$N_{\\text{out}} = n(L + M) = n(L + K - 1), \\quad R_{\\text{eff}} = \\frac{L}{n(L + M)} \\xrightarrow{L \\gg M} \\frac{1}{n}$' },
          { label: 'Biểu diễn tích chập bằng nhân đa thức miền trễ $D$', tex: '$c^{(i)}(D) = u(D) \\cdot g^{(i)}(D) \\pmod 2, \\quad i = 1, 2, \\dots, n$' },
        ],
        examRecipe: [
          '<b>Bẫy sai số 1 ở Slide 12:</b> Đọc thật kỹ đề cho <b>"số tầng ghi dịch / số ô nhớ $M$"</b> hay cho <b>"độ dài ràng buộc $K$"</b>! Ví dụ: Đề Cuối kỳ UET 2023–2024 viết <i>"2 tầng ghi dịch đơn, $g^{(1)}=(1,1,1), g^{(2)}=(1,0,1)$"</i> $\\implies$ độ dài véc-tơ sinh là $K = 3$, số ô nhớ là $M = 2$, nên số trạng thái chỉ là <b>$2^M = 2^2 = 4$ trạng thái</b> ($S_0=00, S_1=10, S_2=01, S_3=11$), tuyệt đối không phải $2^3 = 8$ trạng thái!',
          '<b>Quy ước thứ tự bit trạng thái cực chuẩn:</b> Gọi bit vừa mới chảy vào ô nhớ đầu tiên bên trái là $m_1$ ($u[t-1]$), ô nhớ thứ hai là $m_2$ ($u[t-2]$). Trạng thái hiện tại là $(m_1, m_2)$. Khi có bit mới $u[t]$ đi vào, trạng thái kế tiếp luôn là <b>$(u[t],\\; m_1)$</b> (dịch phải, $m_2$ rơi ra ngoài) và đầu ra là $c^{(i)} = g_0^{(i)}u[t] \\oplus g_1^{(i)}m_1 \\oplus g_2^{(i)}m_2$!',
        ],
        lessonHtml: `
          <h2>1. Bộ Mã hóa Xoắn $(n, 1, K)$ và Bốn Cách Biểu diễn Tương đương</h2>
          <p>Xét bộ mã hóa xoắn chuẩn tốc độ $R = 1/2$ có $M = 2$ ô nhớ (độ dài ràng buộc $K = M + 1 = 3$) với hai véc-tơ sinh kinh điển nhất trong cả Slide 12 UET, Giáo trình Proakis và Đề thi Cuối kỳ 2023–2024: $g^{(1)} = (1, 1, 1)$ và $g^{(2)} = (1, 0, 1)$:</p>
          <ol>
            <li><b>Sơ đồ khối phần cứng (Impulse Response):</b> Gồm $M = 2$ ô nhớ trễ nối tiếp và $n = 2$ bộ cộng modulo-2. Mỗi nhịp 1 bit $u_t$ đi vào, bộ ghép kênh (multiplexer) xuất ra 2 bit $c_t^{(1)} c_t^{(2)}$ với:
              $$c_t^{(1)} = u_t \\oplus u_{t-1} \\oplus u_{t-2}, \\qquad c_t^{(2)} = u_t \\oplus u_{t-2}$$</li>
            <li><b>Đa thức toán tử trễ $D$ (Nhanh nhất để tính tay chuỗi mã phát!):</b> Viết $g^{(1)}(D) = 1 + D + D^2$, $g^{(2)}(D) = 1 + D^2$. Với bản tin $\\mathbf{u} = (1, 0, 1, 1) \\leftrightarrow u(D) = 1 + D^2 + D^3$:
              $$c^{(1)}(D) = (1 + D^2 + D^3)(1 + D + D^2) = 1 + D + D^3 + D^4 + D^5$$
              $$c^{(2)}(D) = (1 + D^2 + D^3)(1 + D^2) = 1 + D^3 + D^4 + D^5$$
              Đan xen từng cặp hệ số bậc $D^0, D^1, \\dots, D^5$ (đã tự động bao gồm $M=2$ nhịp xả bit đuôi $00$!) cho ngay chuỗi phát 12 bit: $\\mathbf{c} = (11,\\; 10,\\; 00,\\; 11,\\; 11,\\; 11)$.</li>
            <li><b>Sơ đồ trạng thái (State Diagram):</b> Đồ thị có hướng gồm $2^M = 4$ nút trạng thái $(m_1 m_2) \\in \\{00, 10, 01, 11\\}$, mỗi nút có 2 cung đi ra (ứng với $u=0$ và $u=1$).</li>
            <li><b>Giản đồ lưới (Trellis Diagram):</b> Trải sơ đồ trạng thái dọc theo các khe thời gian $t = 0, 1, 2, \\dots$ (sau bước $t = M$, cây mã hóa ngừng phân nhánh gấp đôi mà chập lại thành lưới cố định $2^M$ hàng!).</li>
          </ol>

          <table>
            <thead>
              <tr>
                <th>Trạng thái hiện tại $(m_1 m_2)$</th>
                <th>Nếu bit vào $u = 0$ $\\to$ TT mới $(0, m_1)$</th>
                <th>Nhãn xuất $c^{(1)}c^{(2)}$ ($u=0$)</th>
                <th>Nếu bit vào $u = 1$ $\\to$ TT mới $(1, m_1)$</th>
                <th>Nhãn xuất $c^{(1)}c^{(2)}$ ($u=1$)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>$a = 00$</b></td>
                <td>$\\to 00$</td>
                <td><code>00</code></td>
                <td>$\\to 10$</td>
                <td><code>11</code></td>
              </tr>
              <tr>
                <td><b>$b = 10$</b> ($m_1=1, m_2=0$)</td>
                <td>$\\to 01$</td>
                <td><code>10</code></td>
                <td>$\\to 11$</td>
                <td><code>01</code></td>
              </tr>
              <tr>
                <td><b>$c = 01$</b> ($m_1=0, m_2=1$)</td>
                <td>$\\to 00$</td>
                <td><code>11</code></td>
                <td>$\\to 10$</td>
                <td><code>00</code></td>
              </tr>
              <tr>
                <td><b>$d = 11$</b> ($m_1=1, m_2=1$)</td>
                <td>$\\to 01$</td>
                <td><code>01</code></td>
                <td>$\\to 11$</td>
                <td><code>10</code></td>
              </tr>
            </tbody>
          </table>
        `,
      },
      {
        id: '12-2',
        code: '12.2',
        title: 'Thuật toán Giải mã Viterbi (MLSE): Chu trình ACS & Hard vs. Soft Decision (+3 dB)',
        slideRef: 'Slide 12, tr. 19–32',
        proakisRef: 'Ch. 13 (§13.3.2)',
        lead:
          'Để tìm đường đi hợp lý cực đại (ML) cho bản tin dài $L = 1000$ bit, duyệt vét cạn đòi hỏi so sánh $2^{1000}$ đường (bất khả thi!). Năm 1967, Andrew Viterbi áp dụng Quy hoạch động: tại mỗi nút chập nhau trên lưới Trellis, đường nào đang có tổng lỗi lớn hơn thì KHÔNG BAO GIỜ có thể thắng được ở tương lai nên cắt bỏ ngay lập tức — giảm độ phức tạp từ hàm mũ $2^L$ xuống tuyến tính $\\mathcal{O}(L \\cdot 2^M)$!',
        terms: [
          { term: 'MLSE (Viterbi Algorithm)', vi: 'Ước lượng chuỗi hợp lý cực đại Viterbi', def: 'Thuật toán quy hoạch động tìm đường đi hoàn chỉnh trên lưới Trellis gần chuỗi thu nhất (tối ưu ML 100%, không hề là thuật toán xấp xỉ!).' },
          { term: 'BM & PM', vi: 'Độ đo nhánh & Độ đo đường tích lũy', def: 'Branch Metric (BM) là khoảng cách giữa cặp nhận được và nhãn nhánh; Path Metric (PM) là tổng BM tích lũy dọc theo đường đi tới trạng thái đó.' },
          { term: 'ACS & Survivor Path', vi: 'Cộng–So sánh–Chọn & Đường sống sót', def: 'Tại mỗi trạng thái mỗi khe thời gian: Cộng $\\text{PM}_{\\text{cũ}} + \\text{BM} \\to$ So sánh các nhánh cùng đổ vào trạng thái $\\to$ Chọn giữ lại đúng 1 đường có PM nhỏ nhất (Survivor).' },
          { term: 'Hard vs. Soft Decision', vi: 'Giải mã quyết định cứng vs. mềm', def: 'Hard lượng tử sớm về bit $0/1$ rồi tính khoảng cách Hamming; Soft giữ nguyên điện áp thực/nhiều mức rồi tính khoảng cách Euclid bình phương (lợi hơn $\\approx 2\\text{–}3\\text{ dB}$!).' },
        ],
        quickFormulas: [
          { label: 'Cập nhật Quy hoạch động ACS tại trạng thái $s\'$ bước $t$', tex: '$\\text{PM}_t(s\') = \\min_{s \\to s\'} \\big\\{ \\text{PM}_{t-1}(s) + \\text{BM}(r_t,\\, c_{s \\to s\'}) \\big\\}$' },
          { label: 'Độ đo nhánh BM: Hard Decision vs. Soft Decision', tex: '$\\text{BM}_{\\text{Hard}} = d_H(\\mathbf{r}_t, \\mathbf{c}_t); \\quad \\text{BM}_{\\text{Soft}} = \\|\\mathbf{r}_t - \\mathbf{s}(\\mathbf{c}_t)\\|^2$ (hoặc cực đại $\\mathbf{r}_t^T \\mathbf{s}$)' },
        ],
        examRecipe: [
          '<b>Mẹo trình bày bài tự luận Giải mã Viterbi (Câu 3b Đề Cuối kỳ UET 2023–2024 với $r = 10\\,10\\,10\\,11\\,01$):</b><br/>1) Chia chuỗi nhận thành từng cặp $n$ bit theo khe thời gian $t = 1, 2, \\dots$: <code>10 | 10 | 10 | 11 | 01</code>.<br/>2) Khởi tạo tại $t = 0$ từ duy nhất trạng thái gốc $S_0 = 00$ với $\\text{PM}_0(00) = 0$ (hai bước đầu lưới đang bung từ $1 \\to 2 \\to 4$ trạng thái nên chưa có va chạm; từ bước $t = 3$ trở đi mỗi trạng thái có 2 nhánh chập vào thì thực hiện ACS, khoanh tròn $\\text{PM}$ nhỏ nhất và gạch chéo nhánh thua!). <i>Nếu hai nhánh bằng điểm nhau (tie), chọn một nhánh bất kỳ đều hợp lệ ML.</i><br/>3) Ở khe cuối cùng: nếu đề nói có chèn bit đuôi đưa về 0 thì truy vết ngược (Traceback) từ trạng thái $00$; nếu đề không chèn bit đuôi (như chuỗi 10 bit của Đề CK 2023–2024) thì chọn trạng thái cuối có <b>$\\text{PM}$ nhỏ nhất toàn cột cuối</b> để truy vết ngược ra chuỗi bit bản tin $\\hat{\\mathbf{u}}$!',
        ],
        lessonHtml: `
          <h2>1. Bốn Bước Chuẩn của Thuật toán Giải mã Viterbi</h2>
          <ol>
            <li><b>Khởi tạo ($t = 0$):</b> Bộ mã hóa luôn bắt đầu ở trạng thái toàn không $S_0 = 00\\dots 0$, nên gán $\\text{PM}_0(S_0) = 0$ và $\\text{PM}_0(S \\ne S_0) = +\\infty$.</li>
            <li><b>Vòng lặp ACS (Add – Compare – Select) qua từng khe $t = 1, 2, \\dots, K_{\\text{steps}}$:</b>
              <ul>
                <li><i>Add:</i> Với mỗi nhánh hợp lệ đi từ $s \\to s'$ mang nhãn $\\mathbf{c}$, tính tổng ứng viên $\\text{PM}_{t-1}(s) + \\text{BM}(\\mathbf{r}_t, \\mathbf{c})$.</li>
                <li><i>Compare &amp; Select:</i> Trong số $2^k$ nhánh cùng đi vào một trạng thái đích $s'$, chỉ giữ lại duy nhất nhánh cho tổng nhỏ nhất làm <b>Đường sống sót (Survivor Path)</b> và lưu lại $\\text{PM}_t(s')$. (Vì mọi chặng tương lai xuất phát từ $s'$ đều cộng thêm cùng một lượng độ đo như nhau, nhánh thua tại $s'$ hôm nay vĩnh viễn không thể lật ngược thế cờ ở tương lai!).</li>
              </ul>
            </li>
            <li><b>Chọn điểm kết thúc:</b> Nếu chuỗi phát được kết thúc bằng $M$ bit đuôi <code>0</code> (terminated trellis), điểm dừng bắt buộc là $S_0 = 00\\dots 0$; nếu lưới mở (truncated/unterminated), chọn trạng thái có $\\text{PM}$ nhỏ nhất ở cột cuối cùng.</li>
            <li><b>Truy vết ngược (Traceback):</b> Đi ngược theo các mũi tên Survivor từ cuối về $t = 0$, đọc loại nhánh (nét liền $\\to 0$, nét đứt $\\to 1$) để khôi phục toàn bộ bản tin $\\hat{\\mathbf{u}}$!</li>
          </ol>

          <h2>2. Tại sao Soft-Decision Viterbi Mạnh hơn Hard-Decision tới $2\\text{–}3\\text{ dB}$?</h2>
          <div class="proof-box">
            <div class="proof-head">Trực giác vật lý về sự mất mát thông tin độ tin cậy</div>
            Giả sử phát BPSK ($0 \\leftrightarrow +1\\text{ V}$, $1 \\leftrightarrow -1\\text{ V}$). Nếu hai mẫu thu liên tiếp là $+0.95\\text{ V}$ (rất chắc chắn là bit <code>0</code>) và $-0.01\\text{ V}$ (nằm sát sạt ngưỡng $0\\text{ V}$, gần như 50/50 do nhiễu đẩy nhẹ qua vạch!), bộ lượng tử <b>Quyết định cứng (Hard Decision)</b> vội vàng đóng dấu cả hai thành chuỗi cứng <code>0, 1</code> — làm mất sạch thông tin rằng bit thứ hai cực kỳ đáng ngờ, khiến Viterbi đối xử trọng số hai bit ngang bằng nhau! Ngược lại, <b>Quyết định mềm (Soft Decision)</b> đưa thẳng điện áp thực $(+0.95, -0.01)$ (hoặc lượng tử mịn 3-bit = 8 mức) vào tính khoảng cách Euclid trên lưới, giúp Viterbi sẵn sàng sửa ngay mẫu $-0.01\\text{ V}$ mà không do dự, mang lại lợi thế tiệm cận đúng <b>$10\\log_{10}2 = 3.01\\text{ dB}$</b> trong kênh AWGN!
          </div>
        `,
      },
      {
        id: '12-3',
        code: '12.3',
        title: 'Hàm truyền đạt T(D, L), Khoảng cách Tự do d_free & Độ lợi Mã hóa Tiệm cận G_a',
        slideRef: 'Slide 12, tr. 33–37',
        proakisRef: 'Ch. 13 (§13.3.3)',
        lead:
          'Tương tự như $d_{\\min}$ của mã khối, sức mạnh sửa lỗi của mã xoắn được quyết định hoàn toàn bởi Khoảng cách tự do $d_{\\text{free}}$ — tổng trọng số Hamming nhỏ nhất của một vòng lệch bất kỳ tách khỏi đường toàn không $00\\dots 0$ rồi nhập trở lại đường toàn không trên lưới Trellis!',
        terms: [
          { term: 'Free Distance d_free', vi: 'Khoảng cách tự do', def: 'Trọng số Hamming nhỏ nhất giữa hai chuỗi mã bất kỳ dài vô hạn; nhờ tính tuyến tính, bằng trọng số nhỏ nhất của đường tách khỏi trạng thái $\\mathbf{0}$ rồi quay lại $\\mathbf{0}$.' },
          { term: 'Transfer Function T(D, N, L)', vi: 'Hàm truyền đạt trạng thái', def: 'Đa thức chuỗi lũy thừa tính bằng sơ đồ Mason khi cắt đôi trạng thái $00$ thành nút xuất phát và nút đích: số mũ của $D$ đếm trọng số mã ra, $N$ (hoặc $I$) đếm số bit tin $1$, $L$ (hoặc $J$) đếm số bước nhánh.' },
        ],
        quickFormulas: [
          { label: 'Hàm truyền chuẩn của bộ mã $(2, 1, 3)$ với $g=(111, 101)$', tex: '$T(D, N, L) = \\frac{D^5 N L^3}{1 - D N L(1 + L)} = D^5 N L^3 + D^6 N^2 L^4(1+L) + \\dots \\implies d_{\\text{free}} = 5$' },
          { label: 'Số lỗi bit sửa chắc chắn của Hard-Decision Viterbi', tex: '$t = \\left\\lfloor \\frac{d_{\\text{free}} - 1}{2} \\right\\rfloor$' },
          { label: 'Độ lợi mã hóa tiệm cận (Asymptotic Coding Gain) trên AWGN', tex: '$G_{a,\\text{Soft}} = 10\\log_{10}\\!\\left(R_c \\cdot d_{\\text{free}}\\right)\\text{ dB}, \\quad G_{a,\\text{Hard}} \\approx 10\\log_{10}\\!\\left(\\frac{R_c \\cdot d_{\\text{free}}}{2}\\right)\\text{ dB}$' },
        ],
        examRecipe: [
          'Nếu đề cho sẵn khai triển $T(D) = T(D, 1, 1) = a_d D^{d} + a_{d+1} D^{d+1} + \\dots$: <b>số mũ nhỏ nhất của $D$ chính là $d_{\\text{free}} = d$</b>! Từ đó tính ngay: sửa lỗi cứng $t = \\lfloor(d_{\\text{free}}-1)/2\\rfloor$; độ lợi mềm $G_{a,\\text{Soft}} = 10\\log_{10}(R_c \\cdot d_{\\text{free}})\\text{ dB}$; độ lợi cứng ở SNR cao $G_{a,\\text{Hard}} = G_{a,\\text{Soft}} - 3.01\\text{ dB}$!',
        ],
        lessonHtml: `
          <h2>1. Cách Tìm Hàm Truyền đạt $T(D, L)$ và Khoảng cách Tự do $d_{\\text{free}}$</h2>
          <p>Để tìm mọi đường lỗi tách khỏi trạng thái toàn không $a = 00$ và lần đầu tiên nhập lại trạng thái toàn không $a' = 00$, ta tách nút $00$ thành nút nguồn $X_a = 1$ và nút thu $X_{a'}$, gắn nhãn mỗi cung chuyển trạng thái là $D^w L^1$ (trong đó $w$ là số bit $1$ của cặp mã xuất trên nhánh đó). Với bộ mã chuẩn $(2, 1, 3)$ có $g^{(1)}=(111), g^{(2)}=(101)$:</p>
          <ul>
            <li>$a(00) \\to b(10)$ có mã <code>11</code> $\\implies X_b = D^2 L X_a + L X_c$ (do $c(01) \\to b(10)$ có mã <code>00</code> $\\implies D^0 L = L$).</li>
            <li>$b(10) \\to c(01)$ (<code>10</code>) và $d(11) \\to c(01)$ (<code>01</code>) $\\implies X_c = D L X_b + D L X_d$.</li>
            <li>$b(10) \\to d(11)$ (<code>01</code>) và $d(11) \\to d(11)$ (<code>10</code>, vòng lặp tự thân!) $\\implies X_d = D L X_b + D L X_d \\implies X_d = \\frac{DL}{1 - DL}X_b$.</li>
            <li>Đích thu $c(01) \\to a'(00)$ có mã <code>11</code> $\\implies X_{a'} = D^2 L X_c$.</li>
          </ul>
          <p>Thế ngược từ dưới lên rút gọn trong 2 dòng ra ngay hàm truyền kinh điển:</p>
          $$T(D, L) = \\frac{X_{a'}}{X_a} = \\frac{D^5 L^3}{1 - D L(1 + L)} = D^5 L^3 + D^6 L^4 + D^6 L^5 + \\dots$$
          <p>Số hạng dẫn đầu $D^5 L^3$ cho biết: đường lỗi ngắn nhất kéo dài $3$ bước nhánh ($L^3$: $00 \\to 10 \\to 01 \\to 00$) và có trọng số Hamming bằng <b>$d_{\\text{free}} = 5$</b> (sửa chắc chắn mọi mẫu $t = \\lfloor(5-1)/2\\rfloor = 2$ lỗi bit!). Với $R_c = 1/2$, độ lợi mã hóa tiệm cận Soft Viterbi là $G_{a,\\text{Soft}} = 10\\log_{10}(0.5 \\times 5) = 10\\log_{10}(2.5) \\approx \\mathbf{3.98\\text{ dB}}$.</p>
        `,
      },
    ],
  },
  {
    id: '13',
    shortTitle: 'Điều chế Mã hóa Lưới (TCM — Ungerboeck)',
    title: 'Điều chế Mã hóa Lưới (TCM): Phân hoạch Tập hợp Ungerboeck & Độ lợi Không Tăng Băng thông',
    enTitle: '13. Trellis-Coded Modulation',
    slidePages: '18 trang',
    proakisRef: 'Proakis & Salehi — Ch. 13 (§13.7)',
    topics: [
      {
        id: '13-1',
        code: '13.1',
        title: 'Nghịch lý Băng thông của Mã hóa Cổ điển & Triết lý Đột phá TCM của Ungerboeck',
        slideRef: 'Slide 13, tr. 3–7',
        proakisRef: 'Ch. 13 (§13.7)',
        lead:
          'Suốt 30 năm sau Shannon, các kỹ sư tin rằng muốn thêm bit kiểm tra FEC thì hoặc phải giảm tốc độ dữ liệu, hoặc phải phình rộng băng thông! Năm 1982, Gottfried Ungerboeck đập tan định kiến đó: thay vì mở rộng băng thông thời gian, hãy mở rộng gấp đôi số điểm chòm sao (4-PSK $\\to$ 8-PSK) và hợp nhất bộ mã xoắn với bộ điều chế thành một khối duy nhất (TCM) — thu về $+3 \\div 6\\text{ dB}$ mà không tốn thêm 1 Hz băng thông nào!',
        terms: [
          { term: 'TCM (Trellis-Coded Modulation)', vi: 'Điều chế mã hóa lưới', def: 'Thiết kế liên hợp Mã hóa kênh + Điều chế trên kênh giới hạn băng thông: mở rộng kích thước chòm sao từ $2^k$ lên $2^{k+1}$ điểm và dùng bộ mã xoắn tốc độ $k/(k+1)$ chọn điểm phát.' },
          { term: 'Euclidean Free Distance', vi: 'Khoảng cách tự do Euclid', def: '$d_{\\text{free,E}} = \\min \\sqrt{\\sum_t \\|\\mathbf{s}_t - \\mathbf{s}_t\'\\|^2}$ — tiêu chuẩn thiết kế duy nhất của TCM (thay thế hoàn toàn khoảng cách Hamming!).' },
        ],
        quickFormulas: [
          { label: 'Bảo toàn tốc độ ký hiệu & băng thông trong TCM', tex: 'Uncoded $2^k$-ary ($k$ bit/$T_s$) $\\longrightarrow$ Coded rate $\\frac{k}{k+1}$ + $2^{k+1}$-ary ($k$ bit/$T_s$, cùng $R_s$, cùng $B$!)' },
          { label: 'Độ lợi mã hóa tiệm cận TCM (so với hệ không mã hóa cùng tốc độ)', tex: '$G_{a,\\text{TCM}} = 10\\log_{10}\\!\\left(\\frac{d_{\\text{free,coded}}^2 / E_{s,\\text{coded}}}{d_{\\min,\\text{uncoded}}^2 / E_{s,\\text{uncoded}}}\\right)\\text{ (dB)}$' },
        ],
        examRecipe: [
          '<b>Câu hỏi bản chất chắc chắn gặp ở Slide 13:</b> <i>"Tại sao trong TCM không được dùng khoảng cách Hamming mà bắt buộc phải tối ưu và giải mã theo khoảng cách Euclid?"</i><br/><b>Trả lời chuẩn:</b> Vì với chòm sao $M \\ge 8$ (như 8-PSK, 16-QAM), ánh xạ từ nhãn nhị phân sang điểm phẳng 2D <b>không bảo toàn khoảng cách</b> (hai cặp nhãn cùng khác nhau 1 bit Hamming nhưng một cặp có thể nằm kề nhau cách $0.765\\sqrt{E_s}$, cặp kia nằm đối tâm cách tới $2\\sqrt{E_s}$!). Xác suất lỗi vật lý trên kênh AWGN chỉ phụ thuộc vào khoảng cách hình học Euclid!',
        ],
        lessonHtml: `
          <h2>1. Bế tắc của Mã hóa Tách rời trên Kênh Giới hạn Băng thông (Như Cáp Điện thoại / Vệ tinh)</h2>
          <p>Giả sử hệ thống không mã hóa đang truyền $2\\text{ bit/ký hiệu}$ bằng <b>QPSK (4-PSK)</b> ở tốc độ ký hiệu $R_s$ trên kênh bị khóa cứng băng thông $B$ (không được phép tăng $R_s$!). Nếu ta ghép cổ điển một bộ mã xoắn tốc độ $R_c = 2/3$:</p>
          <ul>
            <li><i>Cách cũ 1:</i> Vẫn giữ QPSK và giữ nguyên $R_s \\implies$ tốc độ dữ liệu hữu ích bị tụt mất $1/3$.</li>
            <li><i>Cách cũ 2:</i> Giữ tốc độ dữ liệu và giữ QPSK $\\implies$ tốc độ ký hiệu $R_s$ và băng thông $B$ buộc phải phình to gấp $1.5$ lần (vi phạm giới hạn băng thông kênh!).</li>
          </ul>
          <p><b>Giải pháp thiên tài của Ungerboeck (TCM):</b> Giữ nguyên tốc độ dữ liệu $2\\text{ bit}/T_s$ và giữ nguyên tốc độ ký hiệu $R_s$ (<b>băng thông không đổi 100%!</b>), nhưng nâng chòm sao từ <b>4-PSK lên 8-PSK</b> ($3\\text{ bit/ký hiệu}$). Dư thừa $1$ bit cho mã hóa kênh tốc độ $R_c = 2/3$ được hấp thụ vào không gian biên độ–pha của chòm sao mở rộng thay vì giãn trục thời gian/tần số!</p>
          <p>Thoạt nhìn, 8-PSK không mã hóa có các điểm xít gần nhau hơn 4-PSK (thiệt $3.57\\text{ dB}$). Nhưng vì lưới Trellis cấm các chuỗi điểm 8-PSK nằm sát nhau xuất hiện liên tiếp, khoảng cách tự do Euclid $d_{\\text{free}}^2$ trên toàn đường lưới vượt xa $d_{\\min}^2$ của 4-PSK gốc!</p>
        `,
      },
      {
        id: '13-2',
        code: '13.2',
        title: 'Phân hoạch Tập hợp (Set Partitioning) trên 8-PSK, Lưới Ungerboeck 4 Trạng thái & Độ lợi 3–6 dB',
        slideRef: 'Slide 13, tr. 7–18',
        proakisRef: 'Ch. 13 (§13.7)',
        lead:
          'Bằng cách chia đôi liên tiếp chòm sao 8-PSK thành các tập con xen kẽ như chia bài chẵn–lẻ, mỗi bậc chia làm khoảng cách Euclid nội bộ tăng vọt từ $d_0 = 0.765 \\to d_1 = \\sqrt{2} \\to d_2 = 2$! Chỉ với một bộ mã lưới 4 trạng thái siêu đơn giản, Ungerboeck đã lấy được ngay $+3.01\\text{ dB}$ công suất miễn phí!',
        terms: [
          { term: 'Set Partitioning', vi: 'Phân hoạch tập hợp Ungerboeck', def: 'Chia đôi đệ quy chòm sao $2^{k+1}$ điểm thành cây nhị phân các tập con sao cho khoảng cách Euclid tối thiểu bên trong tập con tăng nghiêm ngặt qua từng mức: $d_0 < d_1 < d_2 < \\dots$' },
          { term: 'Parallel Transitions', vi: 'Các nhánh chuyển tiếp song song', def: 'Nhiều nhánh khác nhãn cùng nối từ một trạng thái $s$ tới cùng một trạng thái $s\'$ (do có bit thông tin đi thẳng không qua bộ mã xoắn); được gán các điểm thuộc cùng tập con xa nhất $d_2 = 2\\sqrt{E_s}$!' },
        ],
        quickFormulas: [
          { label: 'Ba bậc khoảng cách phân hoạch 8-PSK trên vòng tròn bán kính $\\sqrt{E_s} = 1$', tex: '$d_0 = 2\\sin\\frac{\\pi}{8} = \\sqrt{2 - \\sqrt{2}} \\approx 0.765 < d_1 = \\sqrt{2} \\approx 1.414 < d_2 = 2$' },
          { label: 'Khoảng cách tham chiếu của QPSK (4-PSK) không mã hóa ($E_s = 1$)', tex: '$d_{\\text{ref}}^2 = d_{\\min,\\text{4-PSK}}^2 = (\\sqrt{2})^2 = 2$' },
          { label: 'TCM 8-PSK 4 trạng thái của Ungerboeck vs. 4-PSK không mã hóa', tex: '$d_{\\text{free}}^2 = \\min(d_2^2,\\; d_1^2 + d_0^2 + d_1^2) = \\min(4,\\; 4.586) = 4 \\implies G_a = 10\\log_{10}\\!\\left(\\frac{4}{2}\\right) = 3.01\\text{ dB}$' },
        ],
        examRecipe: [
          '<b>Thuộc lòng các con số kinh điển của TCM 8-PSK ($E_s = 1$, so với 4-PSK $d_{\\text{ref}}^2 = 2$) trong Slide 13 tr. 8–16:</b><br/>- <b>4 trạng thái (2 ô nhớ, 1 bit không mã hóa tạo nhánh song song):</b> $d_{\\text{free}}^2 = \\min(d_2^2, 2d_1^2 + d_0^2) = \\min(4,\\; 4 + 2 - \\sqrt{2}) = 4 \\implies G_a = 10\\log_{10}(4/2) = \\mathbf{3.01\\text{ dB}}$ (bị giới hạn bởi nhánh song song $d_2 = 2$).<br/>- <b>8 trạng thái (loại bỏ nhánh song song):</b> $d_{\\text{free}}^2 = d_1^2 + d_0^2 + d_1^2 = 2 + (2 - \\sqrt{2}) + 2 = 6 - \\sqrt{2} \\approx 4.586 \\implies G_a = 10\\log_{10}(4.586/2) \\approx \\mathbf{3.60\\text{ dB}}$.<br/>- <b>16 trạng thái:</b> $G_a \\approx \\mathbf{4.1\\text{ dB}}$; <b>128–512 trạng thái:</b> đạt tới $\\mathbf{5.7\\text{ dB}}$.',
        ],
        lessonHtml: `
          <h2>1. Cây Phân hoạch Tập hợp (Set Partitioning) trên Chòm sao 8-PSK ($E_s = 1$)</h2>
          <p>Đánh số 8 điểm trên đường tròn đơn vị bán kính $R = \\sqrt{E_s} = 1$ theo chiều vòng tròn là $\\{0, 1, 2, 3, 4, 5, 6, 7\\}$ cách góc $\\pi/4 = 45^\\circ$:</p>
          <ul>
            <li><b>Mức 0 (Toàn chòm 8-PSK $A_0$):</b> Hai điểm kề nhau cách $d_0 = 2\\sin(22.5^\\circ) = \\sqrt{2 - \\sqrt{2}} \\approx 0.765$ ($d_0^2 \\approx 0.586$).</li>
            <li><b>Mức 1 (Tách chẵn $B_0 = \\{0, 2, 4, 6\\}$ và lẻ $B_1 = \\{1, 3, 5, 7\\}$):</b> Mỗi tập con là một hình vuông QPSK có khoảng cách tối thiểu nhảy vọt lên $d_1 = \\sqrt{2} \\approx 1.414$ ($d_1^2 = 2$).</li>
            <li><b>Mức 2 (Tách tiếp thành 4 cặp điểm đối tâm $C_0=\\{0,4\\}, C_1=\\{2,6\\}, C_2=\\{1,5\\}, C_3=\\{3,7\\}$):</b> Hai điểm trong mỗi tập $C_i$ nằm đối diện qua tâm đường tròn nên cách nhau đường kính cực đại $d_2 = 2$ ($d_2^2 = 4$)!</li>
          </ul>

          <h2>2. Ba Quy tắc Thiết kế Lưới Ungerboeck &amp; Giải mã Soft Viterbi 2 Bước</h2>
          <div class="thm-box">
            <div class="thm-head">Ba Quy tắc Gán nhãn Nhánh TCM của Ungerboeck (Slide 13 tr. 7–14)</div>
            <ol>
              <li>Mọi điểm tín hiệu xuất hiện với tần suất đều nhau và đối xứng.</li>
              <li><b>Các nhánh chuyển tiếp song song (Parallel transitions)</b> nối cùng cặp trạng thái bắt buộc phải lấy các điểm thuộc cùng một tập con mức sâu nhất ($C_i$), sao cho chúng cách nhau khoảng cách lớn nhất <b>$d_2 = 2\\sqrt{E_s}$</b>!</li>
              <li><b>Các nhánh cùng tách ra từ một trạng thái</b> hoặc <b>cùng hội tụ vào một trạng thái</b> phải được gán các điểm thuộc cùng tập con mức trên ($B_0$ hoặc $B_1$), đảm bảo đầu tách và đầu chập luôn hưởng ít nhất khoảng cách <b>$d_1 = \\sqrt{2E_s}$</b>!</li>
            </ol>
          </div>
          <p><b>Giải mã TCM 2 bước bằng Soft Viterbi (Euclid):</b> Khi nhận điểm phức $r_t$ trên mặt phẳng 2D:
          (<i>Bước 1 — Subset Decoding</i>) Trong từng cặp nhánh song song $C_i = \\{s_a, s_b\\}$, chọn ngay điểm gần $r_t$ hơn theo khoảng cách Euclid để đại diện cho nhánh đó;
          (<i>Bước 2 — Viterbi Trellis Search</i>) Chạy thuật toán Viterbi chuẩn với độ đo nhánh $\\text{BM} = \\|r_t - s_{\\text{best}}\\|^2$ để tìm chuỗi ký hiệu và bit thông tin hợp lý cực đại!</p>
        `,
      },
    ],
  },
];
