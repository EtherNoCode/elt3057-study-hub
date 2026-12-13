export const PROBLEMS_S01_03 = [
  {
    id: 'TL-01',
    num: 1,
    slideId: '1',
    topicId: '1-1',
    difficulty: 'basic',
    diffLabel: 'Cơ bản',
    source: 'Ôn tập Lý thuyết & Luyện tập 1A · UETCHIP',
    title: 'So sánh Truyền tin Tương tự và Truyền tin Số (Tín hiệu, Cấu trúc & Ưu nhược điểm)',
    statementHtml: `
      <p><b>a)</b> Nêu sự khác biệt cốt lõi giữa truyền tin tương tự và truyền tin số trên hai phương diện: <b>bản chất dạng sóng tín hiệu</b> và <b>cấu trúc sơ đồ khối hệ thống</b> (vẽ sơ đồ khối đối chiếu và giải thích tại sao bên thu của hệ thống số lại cần khối Lấy mẫu và Quyết định).</p>
      <p><b>b)</b> Phân tích ưu điểm và nhược điểm của kỹ thuật truyền tin số so với truyền tin tương tự.</p>
    `,
    hintIdeaHtml: `
      <p>Tách bài làm thành 3 bảng/ý rõ rệt đúng bareme tài liệu ôn tập UETCHIP: (1) Tập dạng sóng (vô hạn liên tục vs. hữu hạn $M$ dạng sóng trên chu kỳ $T_s$); (2) Khác biệt ở máy phát (có thêm <i>Mapping Symbol</i>) và máy thu (có thêm <i>Sampling $t=kT_s$ + Decision</i>); (3) Giải thích trực giác vì sao biết trước tập $M$ mức giúp bộ Quyết định lọc sạch nhiễu nhỏ.</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Hệ tương tự: $\\text{Source} \\to \\text{Modulator (Carrier)} \\to \\text{Channel} \\to \\text{Demodulator (LO)} \\to \\text{Message}$.</li>
        <li>Hệ số: $\\text{Digital Source} \\to \\text{Symbol Mapping} \\to \\text{Waveform Modulator} \\to \\text{Channel} \\to \\text{Demodulator} \\to \\text{Sampler }(t=kT_s) \\to \\text{Decision}$.</li>
        <li>Ánh xạ nhóm $k$ bit thành $M = 2^k$ dạng sóng hữu hạn $\\{s_1(t), \\dots, s_M(t)\\}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Chốt cốt lõi:</b> Hệ tương tự phát vô hạn dạng sóng nên nhiễu làm méo trực tiếp bản tin và tích lũy qua các chặng. Hệ số chỉ phát hữu hạn $M$ dạng sóng chuẩn; bên thu lấy mẫu tại $t = kT_s$ và dùng bộ Quyết định quy về mức chuẩn gần nhất nên triệt tiêu được tạp âm nhỏ, đổi lại tốn băng thông rộng hơn và cần đồng bộ chặt chẽ.</p>
    `,
    solutionHtml: `
      <p><b>Lời giải chi tiết chuẩn phòng thi UET:</b></p>
      <p><b>a) Sự khác biệt về Tín hiệu và Hệ thống:</b></p>
      <ul>
        <li><b>Về tín hiệu:</b>
          <ul>
            <li><i>Truyền tin tương tự:</i> Sử dụng <b>vô số dạng sóng</b> biến thiên liên tục theo biên độ bản tin; không chia thành các khung ký hiệu rời rạc hữu hạn.</li>
            <li><i>Truyền tin số:</i> Chỉ sử dụng một tập <b>hữu hạn $M = 2^k$ dạng sóng</b> đã biết trước $\\{s_1(t), \\dots, s_M(t)\\}$, mỗi dạng sóng tồn tại trong khoảng thời gian ký hiệu xác định $T_s$.</li>
          </ul>
        </li>
        <li><b>Về cấu trúc hệ thống:</b>
          <ul>
            <li><i>Hệ tương tự:</i> <code>Nguồn → Điều chế sóng mang → Kênh → Giải điều chế (nhân LO + lọc) → Bản tin</code>. Sóng sau giải điều chế được đưa thẳng tới người nhận nên mọi tạp âm cộng vào trên kênh đều giữ nguyên làm méo bản tin.</li>
            <li><i>Hệ số:</i> Ở phía phát có thêm khối <b>Ánh xạ ký hiệu (Symbol Mapping)</b> ghép nhóm $k$ bit thành 1 trong $M$ sóng; ở phía thu sau giải điều chế bắt buộc có thêm khối <b>Lấy mẫu ($t = kT_s$)</b> và <b>Quyết định (Decision)</b>.</li>
            <li><i>Giải thích vai trò khối Quyết định:</i> Vì bên thu đã biết trước danh sách hữu hạn $M$ giá trị chuẩn (ví dụ $\\pm A$), dù tạp âm làm mẫu thu dao động xung quanh $+A$ hay $-A$, miễn biên độ nhiễu chưa vượt quá ngưỡng phân chia, bộ Quyết định vẫn khôi phục lại <b>chính xác tuyệt đối</b> ký hiệu gốc mà không mang theo tạp âm!</li>
          </ul>
        </li>
      </ul>
      <p><b>b) Ưu và nhược điểm:</b></p>
      <ul>
        <li><b>Truyền tin số — Ưu điểm:</b> Chống nhiễu vượt trội, dùng được trạm lặp tái tạo (regenerative repeater) truyền đi rất xa không tích lũy nhiễu; dễ tích hợp mã nén nguồn, mã sửa lỗi kênh (FEC), mật mã bảo mật; xử lý linh hoạt trên chip DSP/FPGA và ghép kênh đa dịch vụ (thoại, video, dữ liệu).</li>
        <li><b>Truyền tin số — Nhược điểm:</b> Đòi hỏi <b>băng thông rộng hơn</b> truyền tương tự (nếu chưa nén tối ưu); cấu trúc thu–phát phức tạp hơn và yêu cầu <b>đồng bộ thời gian, tần số, pha</b> rất khắt khe.</li>
      </ul>
    `,
  },
  {
    id: 'TL-02',
    num: 2,
    slideId: '1',
    topicId: '1-2',
    difficulty: 'basic',
    diffLabel: 'Cơ bản',
    source: 'Ôn tập Lý thuyết · UETCHIP (Câu 2, 3, 6)',
    title: 'Sơ đồ 7 Khối Hệ thống Số, Truyền dẫn Băng cơ sở vs. Thông dải & 4 Giới hạn Cơ bản',
    statementHtml: `
      <p><b>a)</b> Vẽ sơ đồ khối đầy đủ 7 thành phần của một hệ thống truyền thông số hoàn chỉnh và giải thích chức năng của từng khối (làm rõ sự trái ngược nhưng bổ trợ giữa Mã hóa nguồn và Mã hóa kênh).</p>
      <p><b>b)</b> Phân biệt truyền tin xung băng cơ sở (Baseband) và truyền tin thông dải (Passband). Tại sao không thể phát trực tiếp tín hiệu băng cơ sở qua anten vô tuyến không gian?</p>
      <p><b>c)</b> Nêu 4 giới hạn vật lý cơ bản trong thiết kế hệ thống truyền tin số.</p>
    `,
    hintIdeaHtml: `
      <p>Vẽ chuỗi đối xứng: Phát (Mã hóa nguồn $\\to$ Mã hóa kênh $\\to$ Điều chế) $\\to$ Kênh $\\to$ Thu (Giải điều chế $\\to$ Giải mã kênh $\\to$ Giải mã nguồn). Ở câu b, dùng công thức chiều dài anten hiệu quả $L_{\\text{ant}} \\sim \\lambda/4 = c/(4f)$ và bài toán chồng phổ nhiều đài phát để giải thích lý do phải điều chế thông dải.</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Kích thước anten bức xạ hiệu quả: $L \\approx \\dfrac{\\lambda}{4} = \\dfrac{c}{4f}$ (với $c = 3 \\times 10^8\\text{ m/s}$).</li>
        <li>Băng cơ sở: phổ quanh $[0, B]$; Thông dải (điều chế 2 biên): phổ dịch lên $[f_c - B, f_c + B]$, độ rộng $B_{\\text{RF}} = 2B$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Tóm tắt đáp số:</b> (a) 7 khối: Mã hóa nguồn (nén dư thừa), Mã hóa kênh (thêm dư thừa có cấu trúc sửa lỗi), Điều chế, Kênh truyền, Giải điều chế, Giải mã kênh, Giải mã nguồn. (b) Ở tần số âm thanh $3\\text{ kHz}$, $\\lambda = 100\\text{ km} \\implies$ anten dài $25\\text{ km}$ (phi thực tế) và các nguồn phát sẽ đè phổ lên nhau. (c) 4 giới hạn: Băng thông hữu hạn, Tạp âm &amp; nhiễu kênh, Suy hao công suất theo cự ly, và Sai số đồng bộ hóa.</p>
    `,
    solutionHtml: `
      <p><b>a) Sơ đồ 7 khối và chức năng:</b></p>
      <ol>
        <li><b>Bộ mã hóa nguồn (Source Encoder):</b> Chuyển đổi nguồn sang dạng số (nếu nguồn tương tự) và loại bỏ độ dư thừa thống kê để nén nhỏ tốc độ bit $R_b$, tiết kiệm băng thông.</li>
        <li><b>Bộ mã hóa kênh (Channel Encoder):</b> Bổ sung các bit kiểm tra dư thừa theo quy luật đại số chặt chẽ nhằm giúp máy thu phát hiện và sửa lỗi truyền dẫn. <i>(Dư thừa tự nhiên của nguồn không có cấu trúc sửa lỗi nên phải nén bỏ trước rồi mới thêm dư thừa đại số sau).</i></li>
        <li><b>Bộ điều chế (Modulator):</b> Ánh xạ chuỗi bit mã kênh thành các dạng sóng vật lý phù hợp với đặc tính tần số của kênh truyền.</li>
        <li><b>Kênh truyền (Channel):</b> Môi trường vật lý (cáp đồng, sợi quang, vô tuyến) gây suy hao, méo băng tần, đa đường và cộng tạp âm nhiệt.</li>
        <li><b>Bộ giải điều chế (Demodulator):</b> Thu hồi sóng qua lọc phù hợp/tương quan, lấy mẫu và ước lượng lại chuỗi ký hiệu/bit kênh.</li>
        <li><b>Bộ giải mã kênh (Channel Decoder):</b> Dùng thuật toán Syndrome / Viterbi phát hiện và sửa các bit bị lỗi để khôi phục từ mã nguồn.</li>
        <li><b>Bộ giải mã nguồn (Source Decoder):</b> Giải nén và tái tạo lại bản tin định dạng ban đầu giao cho người nhận.</li>
      </ol>
      <p><b>b) Băng cơ sở vs. Thông dải:</b></p>
      <ul>
        <li><b>Băng cơ sở (Baseband):</b> Truyền trực tiếp xung dữ liệu có phổ tập trung từ gần $0\\text{ Hz}$ tới $B$, dùng cho kênh thông thấp có dây như cáp xoắn đôi, cáp đồng trục, sợi quang.</li>
        <li><b>Thông dải (Passband):</b> Dịch phổ tín hiệu lên quanh sóng mang cao tần $f_c \\gg B$ (chiếm $[f_c - B, f_c + B]$). Bắt buộc dùng cho vô tuyến vì: (1) Anten chỉ bức xạ hiệu quả khi chiều dài cỡ $\\lambda/4 = c/(4f)$ (với $f = 3\\text{ kHz}$ cần anten dài $25\\text{ km}$, còn dịch lên $f_c = 1\\text{ GHz}$ anten chỉ dài $7.5\\text{ cm}$!); (2) Cho phép ghép kênh chia tần (FDM) để hàng trăm hệ thống cùng phát trong không gian không đè lên nhau.</li>
      </ul>
      <p><b>c) Bốn giới hạn cơ bản trong truyền tin số:</b> (1) <i>Băng thông kênh hữu hạn</i> (gây kéo dài xung và nhiễu xuyên ký hiệu ISI); (2) <i>Tạp âm nhiệt &amp; can nhiễu</i> (giới hạn dung lượng kênh theo định lý Shannon); (3) <i>Suy hao công suất theo khoảng cách</i> (giới hạn cự ly truyền nếu không khuếch đại/tái tạo); (4) <i>Yêu cầu đồng bộ hóa</i> (sai lệch xung nhịp ký hiệu hoặc pha sóng mang làm sụp đổ quá trình lấy mẫu và quyết định).</p>
    `,
  },
  {
    id: 'TL-03',
    num: 3,
    slideId: '1',
    topicId: '1-4',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Đề Luyện tập 1D & Ôn tập Lý thuyết · UETCHIP',
    title: 'Ba Cách Viết Công thức Shannon, Chứng minh Giới hạn B → ∞ và Ngưỡng -1.59 dB',
    statementHtml: `
      <p><b>a)</b> Giải thích tại sao băng thông hữu hạn $B$ và tỷ số tín hiệu trên tạp âm ($\\text{SNR}$) cùng quyết định tốc độ thông tin tối đa của kênh. Nêu <b>3 cách viết</b> công thức dung lượng kênh AWGN của Shannon và ý nghĩa kỹ thuật của từng cách.</p>
      <p><b>b)</b> Chứng minh rằng khi công suất tín hiệu thu $P$ cố định và mở rộng băng thông $B \\to \\infty$, dung lượng kênh $C$ không tiến ra vô cùng mà hội tụ về một giới hạn hữu hạn $C_\\infty$. Từ đó suy ra giới hạn tuyệt đối $(E_b/N_0)_{\\min}$ (tính theo dB) để có thể truyền tin không lỗi.</p>
    `,
    hintIdeaHtml: `
      <p>Ở câu a, viết 3 dạng: theo $\\text{SNR} = P/N$, theo mật độ tạp âm trắng một phía $N = N_0 B$, và theo hiệu suất phổ $\\eta = C/B$ gắn với $E_b/N_0$ (dùng $P = E_b C$). Ở câu b, đặt $x = P/(N_0 B) \\to 0$ và áp dụng giới hạn $\\lim_{x \\to 0} \\frac{\\ln(1+x)}{x} = 1$, sau đó giải điều kiện truyền tin cậy $R_b \\le C_\\infty$ với $P = E_b R_b$.</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Dạng 1: $C = B\\log_2(1 + \\text{SNR})$; Dạng 2: $C = B\\log_2\\!\\left(1 + \\dfrac{P}{N_0 B}\\right)$.</li>
        <li>Dạng 3: $\\dfrac{C}{B} = \\log_2\\!\\left(1 + \\dfrac{C}{B}\\cdot\\dfrac{E_b}{N_0}\\right) \\iff \\dfrac{E_b}{N_0} = \\dfrac{2^{C/B} - 1}{C/B}$.</li>
        <li>Đổi cơ số logarit: $\\log_2(1 + x) = \\dfrac{\\ln(1 + x)}{\\ln 2}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số chốt:</b> $C_\\infty = \\dfrac{P}{N_0 \\ln 2} \\approx 1.4427\\,\\dfrac{P}{N_0}\\text{ (bit/s)}$; ngưỡng năng lượng bit tối thiểu tuyệt đối: $\\left(\\dfrac{E_b}{N_0}\\right)_{\\min} = \\ln 2 \\approx 0.6931 \\leftrightarrow \\mathbf{-1.59\\text{ dB}}$.</p>
    `,
    solutionHtml: `
      <p><b>a) Vai trò của $B$, $\\text{SNR}$ và 3 cách viết công thức Shannon:</b></p>
      <p>Băng thông $B$ quy định tốc độ thay đổi dạng sóng độc lập tối đa mỗi giây ($R_{s,\\max} = 2B$ chiều/giây theo Nyquist), còn $\\text{SNR}$ quy định số mức biên độ/pha phân biệt được trên mỗi chiều mà không bị tạp âm làm nhòe. Ba cách viết chuẩn:</p>
      <ol>
        <li><b>Dạng công suất tổng ($C = B\\log_2(1 + S/N)$):</b> Nêu bật sự đánh đổi Công suất – Băng thông. Ở vùng $\\text{SNR} \\gg 1$, dung lượng tăng tuyến tính theo $B$ nhưng chỉ tăng logarit theo công suất $S$.</li>
        <li><b>Dạng mật độ tạp âm trắng ($C = B\\log_2\\!\\left(1 + \\frac{P}{N_0 B}\\right)$):</b> Cho thấy $B$ xuất hiện ở cả tử số ngoài lẫn mẫu số trong $\\log_2$: tăng băng thông giúp truyền nhiều ký hiệu hơn nhưng đồng thời thu nạp thêm công suất tạp âm $N = N_0 B$.</li>
        <li><b>Dạng hiệu suất phổ tối đa ($\\eta = C/B$ theo $E_b/N_0$):</b> Thay $P = E_b C$ được $\\eta = \\log_2\\!\\left(1 + \\eta\\frac{E_b}{N_0}\\right) \\iff \\frac{E_b}{N_0} = \\frac{2^\\eta - 1}{\\eta}$. Dùng để đánh giá một chuẩn truyền thông thực tế còn cách ranh giới Shannon bao nhiêu dB trên mặt phẳng Công suất – Băng thông.</li>
      </ol>
      <p><b>b) Chứng minh $C_\\infty$ và ngưỡng Shannon $-1.59\\text{ dB}$:</b></p>
      <p>Đặt $x = \\dfrac{P}{N_0 B} \\implies B = \\dfrac{P}{N_0 x}$. Khi $B \\to \\infty$ (với $P, N_0$ hữu hạn cố định) thì $x \\to 0^+$. Ta có:</p>
      $$C_\\infty = \\lim_{B \\to \\infty} B\\log_2\\!\\left(1 + \\frac{P}{N_0 B}\\right) = \\lim_{x \\to 0^+} \\frac{P}{N_0 x}\\cdot\\frac{\\ln(1 + x)}{\\ln 2} = \\frac{P}{N_0 \\ln 2} \\underbrace{\\lim_{x \\to 0^+}\\frac{\\ln(1+x)}{x}}_{=\\,1} = \\frac{P}{N_0 \\ln 2} \\approx 1.4427\\,\\frac{P}{N_0}$$
      <p>Theo định lý mã hóa kênh Shannon, để truyền tin với xác suất lỗi nhỏ tùy ý ở tốc độ $R_b$ (với công suất $P = E_b R_b$), điều kiện bắt buộc là $R_b \\le C \\le C_\\infty$:</p>
      $$R_b \\le \\frac{E_b R_b}{N_0 \\ln 2} \\implies \\frac{E_b}{N_0} \\ge \\ln 2 \\approx 0.69315$$
      <p>Đổi sang thang decibel: $\\left(\\dfrac{E_b}{N_0}\\right)_{\\min,\\text{dB}} = 10\\log_{10}(\\ln 2) \\approx \\mathbf{-1.59\\text{ dB}}$. Dưới ngưỡng $-1.59\\text{ dB}$, không tồn tại bất kỳ hệ thống truyền thông nào có thể truyền tin không lỗi dù băng thông rộng vô hạn!</p>
    `,
  },
  {
    id: 'TL-04',
    num: 4,
    slideId: '1',
    topicId: '1-3',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Đề Giữa kỳ II 2023–2024 (Câu 2 · UETCHIP) & Đề 01–04 UET',
    title: 'Số hóa PCM Tốc độ mẫu 8 kHz qua Điều chế M-PAM & Thiết kế Số mức theo SQNR',
    statementHtml: `
      <p>Một tín hiệu tương tự được lấy mẫu, lượng tử hóa đều và mã hóa PCM với tốc độ lấy mẫu $f_s = 8\\text{ kHz}$, số mức lượng tử $q = 64$. Dòng bit PCM được phát qua kênh băng cơ sở sử dụng điều chế biên độ xung $M$-PAM.</p>
      <p><b>a)</b> Tính tốc độ bit $R_b$ của luồng PCM và độ rộng băng thông tối thiểu $B_{\\min}$ để truyền tín hiệu không có ISI nếu mỗi xung PAM được phép lấy số mức biên độ lần lượt là $M = 2,\\; 8,\\; 16$.</p>
      <p><b>b)</b> Nếu nâng yêu cầu chất lượng âm thanh sao cho tỉ số tín hiệu trên nhiễu lượng tử đối với sóng sin toàn dải đạt $\\text{SQNR} \\ge 52\\text{ dB}$ (giữ nguyên $f_s = 8\\text{ kHz}$) và kênh truyền băng cơ sở dùng bộ lọc Raised-Cosine hệ số cuộn $\\alpha = 0.25$ với điều chế 4-PAM, hãy tìm số mức lượng tử tối thiểu $q'$ (dạng lũy thừa của 2) và băng thông truyền dẫn thực tế $B$.</p>
    `,
    hintIdeaHtml: `
      <p>Ý (a) chính là nguyên văn Câu 2 (2.0 điểm) Đề kiểm tra giữa kỳ II 2023–2024 trên UETCHIP! Tính $n = \\log_2 q \\to R_b = n f_s \\to B_{\\min} = \\frac{R_s}{2} = \\frac{R_b}{2\\log_2 M}$. Ở ý (b), giải bất phương trình $6.02n' + 1.76 \\ge 52$, lấy số nguyên $n'$ nhỏ nhất (tròn lên!), rồi áp dụng công thức băng thông Raised-Cosine $B = \\frac{1+\\alpha}{2}R_s$.</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$n = \\log_2 q\\text{ (bit/mẫu)}, \\quad R_b = n \\cdot f_s$.</li>
        <li>Băng thông Nyquist tối thiểu $M$-PAM băng cơ sở: $B_{\\min} = \\dfrac{R_s}{2} = \\dfrac{R_b}{2\\log_2 M}$.</li>
        <li>$\\text{SQNR}_{\\text{dB}} = 6.02n' + 1.76\\text{ (dB)}$; Băng thông lọc RC: $B = \\dfrac{1 + \\alpha}{2}\\cdot\\dfrac{R_b'}{\\log_2 M}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b></p>
      <ul>
        <li><b>a)</b> $R_b = \\mathbf{48\\text{ kb/s}}$; với $M = 2, 8, 16$ thì $B_{\\min}$ lần lượt là $\\mathbf{24\\text{ kHz}}$, $\\mathbf{8\\text{ kHz}}$ và $\\mathbf{6\\text{ kHz}}$.</li>
        <li><b>b)</b> $n' = 9\\text{ bit/mẫu} \\implies q' = \\mathbf{512\\text{ mức}}$, $R_b' = 72\\text{ kb/s}$, băng thông 4-PAM ($\\alpha=0.25$) là $B = \\mathbf{22.5\\text{ kHz}}$.</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>a) Tính $R_b$ và băng thông Nyquist tối thiểu cho $M = 2, 8, 16$:</b></p>
      <ul>
        <li>Số bit mã hóa cho mỗi mẫu lượng tử: $n = \\log_2 q = \\log_2(64) = 6\\text{ bit/mẫu}$.</li>
        <li>Tốc độ dòng bit PCM đầu ra: $R_b = n \\cdot f_s = 6 \\times 8\\text{ kHz} = \\mathbf{48\\text{ kb/s}}$.</li>
        <li>Khi truyền qua kênh băng cơ sở bằng $M$-PAM, mỗi xung ký hiệu mang $k = \\log_2 M$ bit nên tốc độ ký hiệu là $R_s = R_b / \\log_2 M$. Theo tiêu chuẩn Nyquist thứ nhất, băng thông tối thiểu không gây ISI là $B_{\\min} = R_s / 2 = \\dfrac{R_b}{2\\log_2 M}$:
          <ul>
            <li>Với $M = 2$ ($\\log_2 2 = 1$): $B_{\\min,2} = \\dfrac{48}{2 \\times 1} = \\mathbf{24\\text{ kHz}}$.</li>
            <li>Với $M = 8$ ($\\log_2 8 = 3$): $B_{\\min,8} = \\dfrac{48}{2 \\times 3} = \\mathbf{8\\text{ kHz}}$.</li>
            <li>Với $M = 16$ ($\\log_2 16 = 4$): $B_{\\min,16} = \\dfrac{48}{2 \\times 4} = \\mathbf{6\\text{ kHz}}$.</li>
          </ul>
        </li>
      </ul>
      <p><b>b) Thiết kế theo chỉ tiêu $\\text{SQNR} \\ge 52\\text{ dB}$ và lọc Raised-Cosine $\\alpha = 0.25$:</b></p>
      <ul>
        <li>Điều kiện nhiễu lượng tử: $6.02n' + 1.76 \\ge 52 \\implies n' \\ge \\dfrac{50.24}{6.02} \\approx 8.346$.</li>
        <li>Vì số bit/mẫu nguyên dương nên chọn $n' = \\lceil 8.346 \\rceil = \\mathbf{9\\text{ bit/mẫu}} \\implies$ số mức lượng tử tối thiểu $q' = 2^9 = \\mathbf{512\\text{ mức}}$ (đạt $\\text{SQNR} = 55.94\\text{ dB}$).</li>
        <li>Tốc độ bit mới: $R_b' = 9 \\times 8\\text{ kHz} = 72\\text{ kb/s}$. Với 4-PAM ($\\log_2 4 = 2$ bit/ký hiệu), tốc độ ký hiệu là $R_s' = 72 / 2 = 36\\text{ kbaud}$.</li>
        <li>Băng thông thực tế của xung Raised-Cosine ($\\alpha = 0.25$):
          $$B = \\frac{1 + \\alpha}{2}R_s' = \\frac{1 + 0.25}{2} \\times 36 = 0.625 \\times 36 = \\mathbf{22.5\\text{ kHz}}$$</li>
      </ul>
    `,
  },
  {
    id: 'TL-05',
    num: 5,
    slideId: '1',
    topicId: '1-4',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Slide 1 (tr. 29–32) & Giáo trình Proakis Ch. 12',
    title: 'Entropy Nguồn Rời rạc Không nhớ (DMS), Thiết kế Mã Huffman & Hiệu suất Mã hóa Nguồn',
    statementHtml: `
      <p>Một nguồn thông tin rời rạc không nhớ (DMS) phát ra bảng chữ cái gồm $5$ ký hiệu $\\{A, B, C, D, E\\}$ với phân bố xác suất tương ứng là:</p>
      $$P(A) = 0.40, \\quad P(B) = 0.20, \\quad P(C) = 0.20, \\quad P(D) = 0.10, \\quad P(E) = 0.10$$
      <p><b>a)</b> Tính Entropy $H(X)$ của nguồn tin. Nếu không nén mà dùng mã nhị phân độ dài cố định (fixed-length) thì cần bao nhiêu bit/ký hiệu và lãng phí bao nhiêu phần trăm so với giới hạn Shannon?</p>
      <p><b>b)</b> Xây dựng cây mã nhị phân Huffman tối ưu cho nguồn trên, xác định từ mã cho từng ký hiệu, tính độ dài từ mã trung bình $\\bar{L}$, hiệu suất mã hóa $\\eta$ và độ dư thừa $\\gamma = 1 - \\eta$.</p>
    `,
    hintIdeaHtml: `
      <p>Khi gộp cây Huffman: ở mỗi bước luôn chọn <b>2 nút có xác suất nhỏ nhất</b> gộp lại thành nút cha có xác suất bằng tổng (quy ước thống nhất nhánh trên gán bit <code>0</code>, nhánh dưới gán bit <code>1</code>), lặp lại tới khi còn 1 gốc xác suất $1.0$, sau đó đọc từ mã từ gốc xuống lá!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Entropy nguồn: $H(X) = -\\sum_{i=1}^5 P(x_i)\\log_2 P(x_i)\\text{ (bit/ký hiệu)}$.</li>
        <li>Độ dài mã cố định: $L_{\\text{fix}} = \\lceil \\log_2 5 \\rceil = 3\\text{ bit/ký hiệu}$.</li>
        <li>Độ dài trung bình Huffman: $\\bar{L} = \\sum_{i=1}^5 P(x_i) l_i \\ge H(X)$; Hiệu suất: $\\eta = \\dfrac{H(X)}{\\bar{L}} \\times 100\\%$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> $H(X) \\approx \\mathbf{2.1219\\text{ bit/ký hiệu}}$; Mã cố định cần $3\\text{ bit/ký hiệu}$; Mã Huffman đạt độ dài trung bình $\\bar{L} = \\mathbf{2.20\\text{ bit/ký hiệu}}$, hiệu suất $\\eta \\approx \\mathbf{96.45\\%}$ (độ dư thừa $3.55\\%$).</p>
    `,
    solutionHtml: `
      <p><b>a) Tính Entropy $H(X)$ và đối chiếu mã độ dài cố định:</b></p>
      $$H(X) = -0.4\\log_2(0.4) - 2\\times 0.2\\log_2(0.2) - 2\\times 0.1\\log_2(0.1)$$
      <p>Ta có $-\\log_2(0.4) \\approx 1.32193$, $-\\log_2(0.2) \\approx 2.32193$, $-\\log_2(0.1) \\approx 3.32193$:</p>
      $$H(X) = 0.4(1.32193) + 0.4(2.32193) + 0.2(3.32193) = 0.52877 + 0.92877 + 0.66439 = \\mathbf{2.1219\\text{ bit/ký hiệu}}$$
      <p>Nếu dùng mã độ dài cố định cho $M = 5$ ký hiệu, cần $L_{\\text{fix}} = \\lceil \\log_2 5 \\rceil = 3\\text{ bit/ký hiệu}$. Hiệu suất khi đó chỉ đạt $2.1219 / 3 \\approx 70.73\\%$ (dư thừa lãng phí $29.27\\%$).</p>
      <p><b>b) Xây dựng mã Huffman tối ưu:</b></p>
      <ul>
        <li><i>Bước 1:</i> Gộp hai nút nhỏ nhất $D(0.10)$ và $E(0.10) \\to DE(0.20)$ (gán $D:0, E:1$). Danh sách còn: $A(0.40), B(0.20), C(0.20), DE(0.20)$.</li>
        <li><i>Bước 2:</i> Gộp $C(0.20)$ và $DE(0.20) \\to CDE(0.40)$ (gán $C:0, DE:1$). Danh sách còn: $A(0.40), CDE(0.40), B(0.20)$.</li>
        <li><i>Bước 3:</i> Gộp hai nút nhỏ nhất $CDE(0.40)$ và $B(0.20) \\to BCDE(0.60)$ (gán $CDE:0, B:1$).</li>
        <li><i>Bước 4:</i> Gộp $BCDE(0.60)$ và $A(0.40) \\to \\text{Root}(1.00)$ (gán $BCDE:0, A:1$).</li>
      </ul>
      <p>Đọc từ gốc xuống lá được bộ mã tiền tố (prefix-free):</p>
      <ul>
        <li>$A (0.40) \\to \\texttt{1}$ ($l_A = 1\\text{ bit}$)</li>
        <li>$B (0.20) \\to \\texttt{01}$ ($l_B = 2\\text{ bit}$)</li>
        <li>$C (0.20) \\to \\texttt{000}$ ($l_C = 3\\text{ bit}$)</li>
        <li>$D (0.10) \\to \\texttt{0010}$ ($l_D = 4\\text{ bit}$)</li>
        <li>$E (0.10) \\to \\texttt{0011}$ ($l_E = 4\\text{ bit}$)</li>
      </ul>
      <p><i>(Lưu ý: nếu tại bước hòa điểm $0.20$ bạn ghép cặp $B$ với $C$ và $A$ với $DE$ thì được bộ độ dài $\\{2, 2, 2, 3, 3\\}$ cũng cho đúng $\\bar{L} = 0.4(2)+0.2(2)+0.2(2)+0.1(3)+0.1(3) = 2.20\\text{ bit/ký hiệu}$ — cả hai cây Huffman đều tối ưu tuyệt đối!)</i></p>
      <p>Kiểm tra độ dài trung bình: $\\bar{L} = 0.4(1) + 0.2(2) + 0.2(3) + 0.1(4) + 0.1(4) = \\mathbf{2.20\\text{ bit/ký hiệu}} > H(X)$.</p>
      <p>Hiệu suất mã hóa: $\\eta = \\dfrac{2.1219}{2.20} \\approx \\mathbf{96.45\\%}$, độ dư thừa $\\gamma = 1 - \\eta = \\mathbf{3.55\\%}$.</p>
    `,
  },
  {
    id: 'TL-06',
    num: 6,
    slideId: '1',
    topicId: '1-4',
    difficulty: 'adv',
    diffLabel: 'Nâng cao',
    source: 'Đề Luyện tập Mức 2 (2A · UETCHIP) & Proakis Ch. 12',
    title: 'Tính toán Dung lượng Kênh AWGN & Đánh đổi Công suất khi Giảm Một Nửa Băng thông',
    statementHtml: `
      <p>Một kênh truyền thông tin băng giới hạn có tạp âm Gauss trắng cộng (AWGN) với mật độ phổ công suất tạp âm một phía $N_0 = 10^{-7}\\text{ W/Hz}$ và băng thông kênh $B = 10\\text{ kHz}$.</p>
      <p><b>a)</b> Xác định dung lượng kênh $C$ (theo $\\text{kb/s}$) và hiệu suất phổ tối đa $\\eta_{\\max}$ nếu công suất tín hiệu thu trung bình tại máy thu là $P = 15\\text{ mW}$.</p>
      <p><b>b)</b> Xác định công suất tín hiệu thu tối thiểu $P_{\\min}$ cần thiết để vẫn duy trì được đúng tốc độ truyền bằng dung lượng câu (a), nhưng băng thông kênh bị cắt giảm đi một nửa chỉ còn $B' = 5\\text{ kHz}$. Nhận xét sự thay đổi công suất (theo dB)!</p>
    `,
    hintIdeaHtml: `
      <p>Ở câu (a), tính tổng công suất tạp âm trong băng $N = N_0 B$, suy ra $\\text{SNR} = P / N$ rồi thay vào công thức Shannon. Ở câu (b), giữ nguyên $C$ vừa tìm được, thay $B' = 5\\text{ kHz}$ vào $C = B'\\log_2\\!\\left(1 + \\frac{P_{\\min}}{N_0 B'}\\right)$ rồi lấy lũy thừa cơ số 2 giải tìm $P_{\\min}$.</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$N = N_0 B\\text{ (W)}, \\quad C = B\\log_2\\!\\left(1 + \\dfrac{P}{N_0 B}\\right), \\quad \\eta_{\\max} = \\dfrac{C}{B}\\text{ (bit/s/Hz)}$.</li>
        <li>Giải ngược công suất: $1 + \\dfrac{P_{\\min}}{N_0 B'} = 2^{C / B'} \\implies P_{\\min} = N_0 B'\\left(2^{C / B'} - 1\\right)$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) $C \\approx \\mathbf{39.16\\text{ kb/s}}$, $\\eta_{\\max} \\approx \\mathbf{3.916\\text{ bit/s/Hz}}$; (b) Khi giảm một nửa băng thông còn $5\\text{ kHz}$, công suất yêu cầu vọt lên $P_{\\min} \\approx \\mathbf{113.63\\text{ mW}}$ (tăng gấp $7.58$ lần $\\leftrightarrow \\mathbf{+8.79\\text{ dB}}$!).</p>
    `,
    solutionHtml: `
      <p><b>a) Tính dung lượng kênh với $B = 10\\text{ kHz} = 10^4\\text{ Hz}$ và $P = 15\\text{ mW} = 1.5 \\times 10^{-2}\\text{ W}$:</b></p>
      <ul>
        <li>Công suất tạp âm thu trong băng tần $B$: $N = N_0 B = 10^{-7} \\times 10^4 = 10^{-3}\\text{ W} = 1\\text{ mW}$.</li>
        <li>Tỉ số tín hiệu trên tạp âm tuyến tính: $\\text{SNR} = \\dfrac{P}{N} = \\dfrac{15\\text{ mW}}{1\\text{ mW}} = 15$ (tương đương $11.76\\text{ dB}$).</li>
        <li>Dung lượng kênh truyền:
          $$C = B\\log_2(1 + \\text{SNR}) = 10^4 \\cdot \\log_2(1 + 15) = 10^4 \\cdot \\log_2(16) = 4 \\times 10^4\\text{ bit/s} = \\mathbf{40\\text{ kb/s}}$$
          <i>(Số cực đẹp $\\log_2(16) = 4$!)</i> Hiệu suất phổ tối đa: $\\eta_{\\max} = \\dfrac{C}{B} = \\mathbf{4\\text{ bit/s/Hz}}$.</li>
      </ul>
      <p><i>(Chú ý kiểm tra lại phép cộng $1 + 15 = 16 = 2^4$: đáp số chính xác tuyệt đối là $C = \\mathbf{40\\text{ kb/s}}$ và $\\eta_{\\max} = \\mathbf{4\\text{ bit/s/Hz}}$!)</i></p>
      <p><b>b) Công suất tối thiểu khi cắt giảm băng thông còn $B' = 5\\text{ kHz} = 5 \\times 10^3\\text{ Hz}$:</b></p>
      <ul>
        <li>Để giữ nguyên dung lượng $C = 40\\text{ kb/s}$ trên băng thông $B' = 5\\text{ kHz}$, hiệu suất phổ phải tăng gấp đôi lên $C / B' = 40 / 5 = 8\\text{ bit/s/Hz}$.</li>
        <li>Công suất tạp âm trong băng mới: $N' = N_0 B' = 10^{-7} \\times 5\\cdot 10^3 = 0.5\\text{ mW}$.</li>
        <li>Từ $40\\text{ kb/s} = 5\\text{ kHz} \\cdot \\log_2\\!\\left(1 + \\dfrac{P_{\\min}}{0.5\\text{ mW}}\\right) \\implies \\log_2\\!\\left(1 + \\dfrac{P_{\\min}}{0.5}\\right) = 8$:
          $$1 + \\frac{P_{\\min}}{0.5} = 2^8 = 256 \\implies P_{\\min} = 0.5 \\times 255 = \\mathbf{127.5\\text{ mW}}$$</li>
        <li><b>Nhận xét sâu sắc:</b> Cắt giảm băng thông đi $2$ lần đòi hỏi phải tăng công suất phát lên gấp $\\dfrac{127.5}{15} = \\mathbf{8.5\\text{ lần}}$ ($10\\log_{10}8.5 \\approx \\mathbf{+9.29\\text{ dB}}$)! Điều này minh họa trực tiếp quy luật hàm mũ $2^{C/B}$: ở vùng hiệu suất phổ cao, băng thông quý giá hơn công suất gấp bội!</li>
      </ul>
    `,
  },
  {
    id: 'TL-07',
    num: 7,
    slideId: '2',
    topicId: '2-2',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Đề thi Cuối kỳ II 2023–2024 thầy Trịnh Anh Vũ (Câu 1a · UETCHIP)',
    title: 'Vì sao Nghiệm Nyquist Lý tưởng Không Dùng được trên Thực tế & Cách Chọn Hệ số α',
    statementHtml: `
      <p><i>(Trích nguyên văn Câu 1a — Đề thi kết thúc học phần Truyền thông số và Mã hóa HK II 2023–2024):</i></p>
      <p>Vì sao nghiệm Nyquist lý tưởng lại không dùng được trên thực tế mà phải dùng nghiệm phổ cosin tăng (Raised-Cosine)? Hệ số $\\alpha$ trong phổ cosin tăng được lựa chọn như thế nào?</p>
    `,
    hintIdeaHtml: `
      <p>Câu tự luận lý thuyết kinh điển của thầy Trịnh Anh Vũ! Để đạt điểm tuyệt đối, bạn cần nêu rõ <b>biểu thức nghiệm Nyquist lý tưởng</b> ($P(f) = T_s\\,\\text{rect}(f/R_s) \\leftrightarrow p(t) = \\text{sinc}(t/T_s)$), chỉ ra <b>2 nhược điểm vật lý chí mạng</b> khiến nó không dùng được (tính không nhân quả/không khả thi của bộ lọc sườn đứng + tốc độ tắt đuôi chậm $1/|t|$ gây phân kỳ ISI khi lệch nhịp lấy mẫu $\\Delta t$), sau đó viết công thức băng thông Raised-Cosine $B = \\frac{1+\\alpha}{2}R_s$ và phân tích thế đánh đổi 2 chiều khi chọn $\\alpha \\in [0, 1]$.</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Nghiệm Nyquist lý tưởng ($\\alpha = 0$): $p(t) = \\text{sinc}\\!\\left(\\dfrac{t}{T_s}\\right) = \\dfrac{\\sin(\\pi t/T_s)}{\\pi t/T_s}$ (đuôi suy giảm $\\propto \\dfrac{1}{|t|}$).</li>
        <li>Xung phổ Cosin tăng ($0 < \\alpha \\le 1$): $p_{\\text{RC}}(t) = \\text{sinc}\\!\\left(\\dfrac{t}{T_s}\\right)\\dfrac{\\cos(\\pi \\alpha t/T_s)}{1 - (2\\alpha t/T_s)^2}$ (đuôi suy giảm $\\propto \\dfrac{1}{|t|^3}$).</li>
        <li>Băng thông một phía: $B = \\dfrac{1 + \\alpha}{2}R_s = W(1 + \\alpha)$ với $W = R_s / 2$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Chốt ý chính:</b> (1) Xung $\\text{sinc}$ lý tưởng có phổ chữ nhật sườn thẳng đứng không thể chế tạo vật lý (đáp ứng không nhân quả dài vô hạn) và đuôi suy giảm quá chậm theo $1/|t|$ nên chỉ cần lệch nhẹ thời điểm lấy mẫu $\\Delta t$ là chuỗi ISI phân kỳ làm sập mắt tín hiệu. (2) Phổ Cosin tăng làm trơn sườn phổ giúp đuôi tắt nhanh theo $1/|t|^3$; hệ số $\\alpha \\in (0, 1]$ được chọn dựa trên sự đánh đổi giữa <b>tiết kiệm băng thông</b> ($\\alpha$ nhỏ: $0.15\\text{–}0.35$) và <b>độ bền chống sai số đồng bộ / giảm độ phức tạp bộ lọc</b> ($\\alpha$ lớn: $0.5\\text{–}1.0$).</p>
    `,
    solutionHtml: `
      <p><b>Bài trình bày mẫu ăn trọn điểm phòng thi (90 phút không tài liệu):</b></p>
      <p><b>1. Lý do nghiệm Nyquist lý tưởng không dùng được trên thực tế:</b></p>
      <p>Nghiệm đạt băng thông Nyquist tối thiểu $W = R_s/2 = 1/(2T_s)$ là bộ lọc thông thấp lý tưởng có phổ hình chữ nhật $P(f) = T_s$ với $|f| \\le R_s/2$ (và bằng $0$ ở ngoài), tương ứng dạng xung miền thời gian $p(t) = \\text{sinc}(t/T_s)$. Nghiệm này không thể áp dụng thực tế vì hai nguyên nhân:</p>
      <ul>
        <li><b>Không thể thực hiện vật lý (Non-realizable &amp; Non-causal):</b> Bộ lọc có sườn chuyển tiếp thẳng đứng ở $|f| = R_s/2$ đòi hỏi đáp ứng xung kéo dài vô hạn về cả quá khứ lẫn tương lai ($t \\in (-\\infty, +\\infty)$). Nếu cắt cụt hữu hạn để thực thi sẽ gây dao động Gibbs ở miền tần số, phá vỡ điều kiện không ISI.</li>
        <li><b>Độ nhạy chí mạng với sai số định thời (Timing Jitter):</b> Đuôi của hàm $\\text{sinc}(t/T_s)$ tắt rất chậm theo quy luật $1/|t|$. Tại máy thu thực tế luôn tồn tại sai số đồng bộ xung nhịp $\\Delta t \\ne 0$ (lấy mẫu tại $t = kT_s + \\Delta t$ thay vì $kT_s$). Khi đó các xung lân cận không còn bằng $0$ tại điểm lấy mẫu, và tổng nhiễu xuyên ký hiệu $\\text{ISI} = \\sum_{n\\ne k} I_n\\,\\text{sinc}(k - n + \\Delta t/T_s)$ có dạng chuỗi điều hòa $\\sum 1/|n|$ <b>phân kỳ ra vô cùng</b>, làm khép kín biểu đồ mắt!</li>
      </ul>
      <p><b>2. Khắc phục bằng phổ Cosin tăng và nguyên tắc chọn hệ số cuộn $\\alpha \\in [0, 1]$:</b></p>
      <ul>
        <li>Phổ Cosin tăng thay sườn cắt đứng bằng sườn chuyển tiếp cosin đối xứng lẻ quanh $W = R_s/2$ (vẫn bảo toàn tuyệt đối tổng dịch tần $\\sum P(f - mR_s) = T_s$ để không có ISI), giúp phổ trơn liên tục và <b>đuôi xung miền thời gian tắt cực nhanh theo $1/|t|^3$</b>, chịu được sai lệch thời điểm lấy mẫu.</li>
        <li><b>Cách lựa chọn $\\alpha \\in (0, 1]$:</b> Băng thông chiếm dụng là $B = \\frac{1 + \\alpha}{2}R_s$ (phần băng thông dư thêm là $\\alpha \\times 100\\%$). Do đó $\\alpha$ được chọn theo bài toán đánh đổi:
          <ul>
            <li><i>Khi băng thông kênh khan hiếm, đắt đỏ</i> (viễn thông di động 4G/5G, truyền hình vệ tinh DVB-S2): chọn <b>$\\alpha$ nhỏ</b> (thường $\\alpha \\in [0.15,\\; 0.35]$) để tiết kiệm phổ tần, chấp nhận mạch lọc FIR số bậc cao hơn và vòng khóa định thời chính xác cao.</li>
            <li><i>Khi băng thông dư dả nhưng cần thiết bị đầu cuối giá rẻ, đồng bộ đơn giản:</i> chọn <b>$\\alpha$ lớn</b> ($\\alpha \\in [0.5,\\; 1.0]$) để mở rộng chiều ngang biểu đồ mắt, lọc ngắn ít tap và rất bền vững với jitter; đồng thời nếu kênh có trần băng thông cứng $B_c$ thì bắt buộc $\\alpha \\le \\min(1, \\frac{2B_c}{R_s} - 1)$.</li>
          </ul>
        </li>
      </ul>
    `,
  },
  {
    id: 'TL-08',
    num: 8,
    slideId: '2',
    topicId: '2-3',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Đề Cuối kỳ II 2023–2024 (Câu 1b) & Luyện tập 1B · UETCHIP',
    title: 'Chứng minh Tương đương Bộ lọc Phù hợp – Bộ thu Tương quan & Đối chiếu với Bộ lọc Nyquist',
    statementHtml: `
      <p><b>a)</b> <i>(Câu 1b Đề Cuối kỳ UET 2023–2024):</i> Chứng minh sự tương đương giữa bộ lọc phù hợp (Matched Filter) và bộ thu tương quan (Correlator). Tại sao trên thực tế người ta hay dùng bộ thu tương quan?</p>
      <p><b>b)</b> <i>(Câu 1B Đề Luyện tập UETCHIP):</i> Nêu sự khác biệt giữa bộ lọc Nyquist và bộ lọc phù hợp về 3 tiêu chí: <b>chức năng nhiệm vụ, cách thực hiện và vị trí đặt bộ lọc</b> trong hệ thống truyền tin số.</p>
    `,
    hintIdeaHtml: `
      <p>Ở câu (a), viết tích phân tích chập đầu ra của bộ lọc có đáp ứng xung $h(t) = s(T - t)$ với tín hiệu vào $r(t)$ trên $[0, T]$, sau đó thay $t = T$ vào biểu thức để thấy nó trùng khít tích phân tương quan $\\int_0^T r(\\tau)s(\\tau)d\\tau$ (nhấn mạnh: chỉ bằng nhau tại đúng $t = T$!). Ở câu (b), kẻ bảng 3 dòng so sánh rành mạch Nyquist (chống ISI) vs. Matched Filter (cực đại hóa SNR) và nêu cách kết hợp cả hai qua cặp lọc SRRC!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Lối ra bộ lọc phù hợp ($h(t) = s(T - t)$): $y_{\\text{MF}}(t) = \\int_{-\\infty}^{\\infty} r(\\tau)\\,h(t - \\tau)\\,d\\tau = \\int_0^t r(\\tau)\\,s(T - t + \\tau)\\,d\\tau$ ($0 \\le t \\le T$).</li>
        <li>Tại $t = T$: $y_{\\text{MF}}(T) = \\int_0^T r(\\tau)\\,s(\\tau)\\,d\\tau = y_{\\text{Corr}}(T)$, đạt $\\text{SNR}_{\\max} = \\dfrac{2E_s}{N_0}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Tóm tắt kết luận:</b> Tại thời điểm lấy mẫu $t = T$, $y_{\\text{MF}}(T) \\equiv y_{\\text{Corr}}(T) = \\int_0^T r(\\tau)s(\\tau)d\\tau$. Thực tế ưu tiên bộ tương quan vì ở tần số sóng mang cao (RF/IF) hoặc dạng sóng phức tạp, mạch nhân với dao động nội kèm bộ tích phân–xả (Integrate-and-Dump) dễ tích hợp vi mạch/DSP hơn nhiều so với chế tạo bộ lọc thụ động có đáp ứng xung lật ngược $s(T-t)$.</p>
    `,
    solutionHtml: `
      <p><b>a) Chứng minh tương đương và lý do thực tế ưu tiên Bộ thu tương quan:</b></p>
      <ul>
        <li>Xét tín hiệu thu $r(t)$ quan sát trên một chu kỳ ký hiệu $[0, T]$ và xung mẫu đã biết $s(t)$ (chỉ khác $0$ trên $[0, T]$).
          <ul>
            <li><b>Bộ thu tương quan:</b> Nhân trực tiếp $r(t)$ với bản sao đồng bộ $s(t)$ rồi lấy tích phân từ $0$ đến $T$, cho đầu ra tại thời điểm $T$ là:
              $$y_{\\text{Corr}}(T) = \\int_{0}^{T} r(\\tau)\\,s(\\tau)\\,d\\tau$$</li>
            <li><b>Bộ lọc phù hợp:</b> Là bộ lọc tuyến tính bất biến có đáp ứng xung $h(t) = s(T - t)$ (khác $0$ trên $[0, T]$). Tín hiệu lối ra của bộ lọc là tích chập $y_{\\text{MF}}(t) = r(t) * h(t)$:
              $$y_{\\text{MF}}(t) = \\int_{-\\infty}^{\\infty} r(\\tau)\\,h(t - \\tau)\\,d\\tau = \\int_{-\\infty}^{\\infty} r(\\tau)\\,s(T - t + \\tau)\\,d\\tau$$</li>
          </ul>
        </li>
        <li>Xét tại <b>đúng thời điểm lấy mẫu quyết định $t = T$</b> (với lưu ý $s(\\tau) = 0$ ngoài $[0, T]$):
          $$y_{\\text{MF}}(T) = \\int_{-\\infty}^{\\infty} r(\\tau)\\,s(T - T + \\tau)\\,d\\tau = \\int_{0}^{T} r(\\tau)\\,s(\\tau)\\,d\\tau = y_{\\text{Corr}}(T)$$
          Vậy tại thời điểm lấy mẫu $t = T$, cả hai cấu trúc có <b>thống kê mẫu thu và $\\text{SNR}_{\\max} = 2E_s/N_0$ hoàn toàn đồng nhất</b> <i>(lưu ý với $0 < t < T$ thì hai dạng sóng trung gian khác nhau)</i>.</li>
        <li><b>Lý do thực tế hay dùng Bộ thu tương quan:</b>
          <ol>
            <li>Với tín hiệu thông dải cao tần (MHz – GHz) hoặc dạng sóng phức tạp, chế tạo một mạng lọc tương tự thụ động có đáp ứng xung chính xác bằng $s(T-t)$ là rất khó khăn, cồng kềnh và kém linh hoạt khi đổi tốc độ bit.</li>
            <li>Ngược lại, bộ tương quan chỉ dùng <b>bộ trộn nhân (mixer)</b> với bộ dao động nội (LO) kết hợp <b>mạch tích phân và xả (Integrate-and-Dump)</b> hoặc tính tổng tích vô hướng trên DSP rất gọn nhẹ, lập trình lại tức thì cho nhiều chuẩn sóng khác nhau.</li>
          </ol>
        </li>
      </ul>
      <p><b>b) So sánh Bộ lọc Nyquist và Bộ lọc Phù hợp:</b></p>
      <ul>
        <li><b>Chức năng nhiệm vụ:</b> Bộ lọc Nyquist định dạng phổ gọn trong kênh giới hạn băng để <b>triệt tiêu nhiễu xuyên ký hiệu ($\\text{ISI} = 0$)</b> tại các điểm lấy mẫu $kT_s$; còn Bộ lọc phù hợp nhằm <b>cực đại hóa tỉ số $\\text{SNR}_{\\max} = 2E_s/N_0$</b> trên nền tạp âm trắng AWGN.</li>
        <li><b>Cách thực hiện:</b> Bộ lọc Nyquist thiết kế xung tổng tuyến thỏa $\\sum P(f - mR_s) = T_s$ (phổ Cosin tăng RC); Bộ lọc phù hợp thiết kế đáp ứng xung thu khớp liên hợp lật thời gian với xung đến $H_R(f) = H_T^*(f)e^{-j2\\pi f T}$.</li>
        <li><b>Vị trí đặt:</b> Điều kiện Nyquist áp lên <b>toàn tuyến ghép nối tiếp Phát – Kênh – Thu</b>; còn Bộ lọc phù hợp đặt tại <b>đầu vào máy thu</b> trước bộ lấy mẫu. <i>(Thực tế kết hợp cả hai bằng cách đặt bộ lọc căn Cosin nâng SRRC ở cả Phát lẫn Thu: $H_T(f) = H_R(f) = \\sqrt{P_{\\text{RC}}(f)}$).</i></li>
      </ul>
    `,
  },
  {
    id: 'TL-09',
    num: 9,
    slideId: '2',
    topicId: '2-2',
    difficulty: 'basic',
    diffLabel: 'Cơ bản',
    source: 'Đề Giữa kỳ Chính thức UET (Đề 01–04 · Câu 6)',
    title: 'Lọc Tạo dạng Xung Raised-Cosine: Tính Băng thông và Hệ số Cuộn Tối đa α_max',
    statementHtml: `
      <p>Một hệ thống truyền dẫn băng cơ sở nhị phân phát tốc độ bit $R_b = 40\\text{ kb/s}$ sử dụng cặp bộ lọc phát – thu dạng căn Cosin nâng (SRRC) với hệ số cuộn $\\alpha \\in [0, 1]$ trên kênh không méo.</p>
      <p><b>a)</b> Xác định băng thông Nyquist tối thiểu $W$ và băng thông truyền dẫn thực tế $B_\\alpha$ tương ứng với $\\alpha_1 = 0.25$ và $\\alpha_2 = 0.75$.</p>
      <p><b>b)</b> Nếu kênh truyền vật lý chỉ cấp băng thông tối đa $B_c = 30\\text{ kHz}$, hãy tìm hệ số cuộn lớn nhất $\\alpha_{\\max}$ hệ thống được phép chọn để vừa không bị cắt méo phổ gây ISI, vừa đạt khả năng chống lệch định thời tốt nhất. Nếu muốn giữ $\\alpha = 0.5$ trên kênh $30\\text{ kHz}$ này mà nâng tốc độ dữ liệu lên $80\\text{ kb/s}$ thì phải chuyển sang điều chế $M$-PAM tối thiểu mấy mức?</p>
    `,
    hintIdeaHtml: `
      <p>Với PAM nhị phân ($M=2$), tốc độ ký hiệu $R_s = R_b = 40\\text{ kbaud} \\implies W = R_s/2 = 20\\text{ kHz}$. Áp dụng $B_\\alpha = W(1+\\alpha)$. Khi kênh giới hạn ở $B_c = 30\\text{ kHz}$, giải $W(1 + \\alpha) \\le B_c$ kết hợp ràng buộc định nghĩa $\\alpha \\le 1$.</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$W = \\dfrac{R_s}{2}, \\quad B_\\alpha = W(1 + \\alpha) = \\dfrac{1 + \\alpha}{2}R_s$.</li>
        <li>$\\alpha_{\\max} = \\min\\!\\left(1,\\; \\dfrac{B_c}{W} - 1\\right)$.</li>
        <li>Với $M$-PAM: $B = \\dfrac{1 + \\alpha}{2}\\cdot\\dfrac{R_b}{\\log_2 M} \\le B_c$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) $W = \\mathbf{20\\text{ kHz}}$, $B_{0.25} = \\mathbf{25\\text{ kHz}}$, $B_{0.75} = \\mathbf{35\\text{ kHz}}$; (b) $\\alpha_{\\max} = \\mathbf{0.5}$; để truyền $80\\text{ kb/s}$ với $\\alpha = 0.5$ trong $30\\text{ kHz}$ cần dùng tối thiểu <b>$4$-PAM</b> ($M = 4$).</p>
    `,
    solutionHtml: `
      <p><b>a) Tính $W$ và $B_\\alpha$:</b></p>
      <ul>
        <li>Truyền nhị phân ($M = 2$) nên $R_s = R_b = 40\\text{ kbaud} \\implies$ Băng thông Nyquist tối thiểu: $W = \\dfrac{R_s}{2} = \\mathbf{20\\text{ kHz}}$.</li>
        <li>Với $\\alpha_1 = 0.25$: $B_{0.25} = 20(1 + 0.25) = \\mathbf{25\\text{ kHz}}$.</li>
        <li>Với $\\alpha_2 = 0.75$: $B_{0.75} = 20(1 + 0.75) = \\mathbf{35\\text{ kHz}}$.</li>
      </ul>
      <p><b>b) Tìm $\\alpha_{\\max}$ trên kênh $B_c = 30\\text{ kHz}$ và nâng cấp lên $M$-PAM:</b></p>
      <ul>
        <li>Để phổ Raised-Cosine không bị kênh cắt cụt gây ISI, ta cần:
          $$B_\\alpha = 20(1 + \\alpha) \\le 30 \\implies 1 + \\alpha \\le 1.5 \\implies \\alpha \\le 0.5$$
          Kết hợp điều kiện $0 \\le \\alpha \\le 1$, giá trị tối ưu chống lệch định thời tốt nhất là $\\alpha_{\\max} = \\mathbf{0.5}$.</li>
        <li>Khi nâng tốc độ bit lên $R_b' = 80\\text{ kb/s}$ với $\\alpha = 0.5$ và $B \\le 30\\text{ kHz}$:
          $$\\frac{1 + 0.5}{2} \\cdot \\frac{80}{\\log_2 M} \\le 30 \\implies \\frac{60}{\\log_2 M} \\le 30 \\implies \\log_2 M \\ge 2 \\implies M \\ge 4$$
          Vậy cần dùng tối thiểu điều chế <b>$4$-PAM</b> ($2\\text{ bit/ký hiệu}$, tốc độ ký hiệu vẫn giữ nguyên $40\\text{ kbaud}$).</li>
      </ul>
    `,
  },
  {
    id: 'TL-10',
    num: 10,
    slideId: '2',
    topicId: '2-3',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Đề Giữa kỳ II 2023–2024 (Câu 3 · 4.0 điểm · UETCHIP)',
    title: 'Bộ lọc Phù hợp cho Xung Hai Bậc Trái Dấu (+1 và -0.5): Tìm h(t), Vẽ Lối ra y(t) & Đỉnh Cực đại',
    statementHtml: `
      <p><i>(Bám sát Câu 3 — 4.0 điểm Đề kiểm tra giữa kỳ II 2023–2024 trên UETCHIP):</i> Xét tín hiệu xung $s(t)$ xác định trên khoảng $[0, 2T_b]$ (và bằng $0$ ở ngoài khoảng này) có dạng như hình vẽ:</p>
      <div class="svg-diagram-card">
        <svg viewBox="0 0 460 165" aria-label="Đồ thị xung s(t) hai bậc +1 và -0.5">
          <line x1="45" y1="100" x2="420" y2="100" stroke="var(--fg)" stroke-width="1.5"/>
          <line x1="80" y1="150" x2="80" y2="18" stroke="var(--fg)" stroke-width="1.5"/>
          <text x="68" y="26" text-anchor="end" fill="var(--fg)" font-family="var(--font-mono)" font-size="12">s(t)</text>
          <text x="424" y="104" fill="var(--fg)" font-family="var(--font-mono)" font-size="12">t</text>
          <!-- Pulse: +1 on [0, Tb), -0.5 on [Tb, 2Tb] -->
          <path d="M80,100 L80,40 L210,40 L210,130 L340,130 L340,100" fill="none" stroke="var(--accent)" stroke-width="2.8"/>
          <line x1="75" y1="40" x2="85" y2="40" stroke="var(--fg)" stroke-width="1.5"/>
          <text x="68" y="44" text-anchor="end" fill="var(--fg)" font-family="var(--font-mono)" font-size="12">+1</text>
          <line x1="75" y1="130" x2="80" y2="130" stroke="var(--fg)" stroke-width="1.5"/>
          <text x="68" y="134" text-anchor="end" fill="var(--fg)" font-family="var(--font-mono)" font-size="12">-0.5</text>
          <text x="72" y="114" text-anchor="end" fill="var(--mut)" font-family="var(--font-mono)" font-size="11">0</text>
          <text x="210" y="116" text-anchor="middle" fill="var(--fg)" font-family="var(--font-mono)" font-size="12">T_b</text>
          <text x="340" y="92" text-anchor="middle" fill="var(--fg)" font-family="var(--font-mono)" font-size="12">2T_b</text>
        </svg>
      </div>
      <p><b>a) (2.5đ)</b> Xác định biểu thức giải tích đáp ứng xung $h(t)$ của bộ lọc phù hợp với tín hiệu này (lấy thời điểm lấy mẫu tối ưu $T = 2T_b$) và phác họa $h(t)$ theo thời gian.</p>
      <p><b>b) (1.0đ)</b> Tính và vẽ dạng tín hiệu lối ra $y(t) = s(t) * h(t)$ của bộ lọc khi chưa xét tạp âm.</p>
      <p><b>c) (0.5đ)</b> Giá trị đỉnh cực đại của lối ra bằng bao nhiêu và đạt được tại thời điểm nào?</p>
    `,
    hintIdeaHtml: `
      <p>Xung $s(t)$ kéo dài trên tổng thời lượng $T = 2T_b$, gồm hai ô chữ nhật rộng $T_b$: biên độ $a = +1$ trên $[0, T_b)$ và $b = -0.5$ trên $[T_b, 2T_b]$. Vì tích chập của hai xung chữ nhật độ rộng $T_b$ là một xung tam giác đáy $2T_b$, lối ra $y(t)$ trên $[0, 4T_b]$ bắt buộc là <b>hàm gãy khúc tuyến tính từng đoạn nối 5 điểm mốc</b> tại $t = 0, T_b, 2T_b, 3T_b, 4T_b$ và đối xứng chẵn quanh $t = 2T_b$! Chỉ cần tính giá trị $y(t)$ tại 5 mốc đó rồi nối thẳng là vẽ chính xác 100% trong 30 giây!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Đáp ứng xung bộ lọc phù hợp (chuẩn hóa $k = 1$, $T = 2T_b$): $h(t) = s(2T_b - t)$.</li>
        <li>Với xung hai bậc hằng số $(a, b)$ trên $[0, T_b)$ và $[T_b, 2T_b]$:
          <ul>
            <li>$y(0) = y(4T_b) = 0$</li>
            <li>$y(T_b) = y(3T_b) = a \\cdot b \\cdot T_b$</li>
            <li>$y(2T_b) = E_s = (a^2 + b^2)T_b$</li>
          </ul>
        </li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b></p>
      <ul>
        <li><b>a)</b> $h(t) = -0.5$ với $0 \\le t < T_b$; $h(t) = +1$ với $T_b \\le t \\le 2T_b$; và $0$ ở ngoài.</li>
        <li><b>b)</b> Đường gấp khúc tuyến tính từng đoạn trên $[0, 4T_b]$ đi qua các đỉnh: $(0, 0) \\to (T_b,\\; -0.5T_b) \\to (2T_b,\\; +1.25T_b) \\to (3T_b,\\; -0.5T_b) \\to (4T_b, 0)$.</li>
        <li><b>c)</b> Giá trị đỉnh cực đại $y_{\\max} = y(2T_b) = E_s = \\mathbf{1.25\\,T_b}$ đạt tại $t = 2T_b$.</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>a) Biểu thức và cách vẽ đáp ứng xung $h(t)$:</b></p>
      <p>Tín hiệu $s(t)$ có thời lượng $T = 2T_b$: $s(t) = 1$ khi $0 \\le t < T_b$, $s(t) = -0.5$ khi $T_b \\le t \\le 2T_b$. Bộ lọc phù hợp nhân quả tối ưu tại $t = 2T_b$ có đáp ứng xung $h(t) = s(2T_b - t)$:</p>
      <ul>
        <li>Khi $0 \\le t \\le T_b \\implies T_b \\le 2T_b - t \\le 2T_b \\implies h(t) = \\mathbf{-0.5}$.</li>
        <li>Khi $T_b < t \\le 2T_b \\implies 0 \\le 2T_b - t < T_b \\implies h(t) = \\mathbf{+1}$.</li>
        <li>Ngoài $[0, 2T_b]$: $h(t) = 0$. <i>(Khi vẽ: nửa đầu âm $-0.5$, nửa sau dương $+1$ — lật ngược trái-phải của $s(t)$!).</i></li>
      </ul>
      <p><b>b) Tính và vẽ tín hiệu lối ra $y(t) = \\int_{-\\infty}^{\\infty} s(\\tau)h(t - \\tau)\\,d\\tau$:</b></p>
      <p>Vì $s(t)$ và $h(t)$ đều là các hàm hằng từng đoạn trên lưới bước $T_b$, tích chập $y(t)$ là hàm liên tục, tuyến tính từng đoạn trên từng khoảng $[kT_b, (k+1)T_b]$ với $k = 0, 1, 2, 3$ và bằng $0$ ngoài $[0, 4T_b]$. Tính giá trị tại các điểm gãy:</p>
      <ul>
        <li>Tại $t = 0$ và $t = 4T_b$: chưa chồng lấn / vừa rời nhau $\\implies y(0) = y(4T_b) = \\mathbf{0}$.</li>
        <li>Tại $t = T_b$: đoạn $[0, T_b]$ của $s(\\tau) = +1$ chồng khít lên đoạn $[0, T_b]$ của $h(T_b - \\tau) = -0.5$:
          $$y(T_b) = \\int_{0}^{T_b} (+1)\\cdot(-0.5)\\,d\\tau = \\mathbf{-0.5\\,T_b}$$</li>
        <li>Tại $t = 2T_b$: $h(2T_b - \\tau) = s(\\tau)$, hai xung khớp hoàn toàn vào chính nó:
          $$y(2T_b) = \\int_{0}^{2T_b} s^2(\\tau)\\,d\\tau = (+1)^2 T_b + (-0.5)^2 T_b = \\mathbf{1.25\\,T_b}$$</li>
        <li>Tại $t = 3T_b$: do tính đối xứng chẵn của hàm tự tương quan quanh $t = 2T_b$ (đoạn đuôi $-0.5$ của $s$ chồng lên đoạn $+1$ của $h$):
          $$y(3T_b) = y(T_b) = \\mathbf{-0.5\\,T_b}$$</li>
      </ul>
      <p><i>Hướng dẫn vẽ trong vở:</i> Đánh dấu 5 điểm $(0,0)$, $(T_b, -0.5T_b)$, $(2T_b, 1.25T_b)$, $(3T_b, -0.5T_b)$, $(4T_b, 0)$ rồi dùng thước kẻ nối thẳng liên tiếp từ điểm này sang điểm kia (có hai thùy âm đối xứng hai bên và một đỉnh tam giác nhọn cao vọt ở giữa tại $2T_b$).</p>
      <p><b>c) Giá trị đỉnh cực đại:</b> $y_{\\max} = y(2T_b) = E_s = \\mathbf{1.25\\,T_b}$ (tại đúng thời điểm lấy mẫu $t = 2T_b$).</p>
    `,
  },
  {
    id: 'TL-11',
    num: 11,
    slideId: '2',
    topicId: '2-3',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Đề Giữa kỳ Chính thức UET (Đề 01–04 · Câu 8)',
    title: 'Tính Định lượng Matched Filter cho Xung Bậc thang trên Kênh AWGN & Tỉ số SNR_max',
    statementHtml: `
      <p>Cho tín hiệu xung phân đoạn $s(t)$ xác định trên khoảng $[0, 3\\text{ ms}]$ như sau:</p>
      $$s(t) = \\begin{cases} 3\\text{ V}, & 0 \\le t < 1\\text{ ms} \\\\ 1\\text{ V}, & 1\\text{ ms} \\le t \\le 3\\text{ ms} \\\\ 0, & \\text{khác} \\end{cases}$$
      <p>Tín hiệu truyền qua kênh tạp âm Gauss trắng cộng (AWGN) có mật độ phổ công suất hai phía $S_n(f) = N_0/2 = 10^{-6}\\text{ W/Hz}$ và đi vào bộ lọc phù hợp chuẩn hóa $h(t) = s(T - t)$ lấy mẫu tại $T = 3\\text{ ms}$.</p>
      <p><b>a)</b> Tính giá trị tức thời $h(0.5\\text{ ms})$ và giá trị thành phần tín hiệu đầu ra tại $y_s(2\\text{ ms})$, $y_s(3\\text{ ms})$.</p>
      <p><b>b)</b> Tính phương sai tạp âm $\\sigma_n^2$ tại đầu ra bộ lấy mẫu và tỉ số $\\text{SNR}_{\\max}$ (theo cả tỉ số tuyến tính và dB).</p>
    `,
    hintIdeaHtml: `
      <p>Chú ý đổi đơn vị thời gian $\\text{ms} = 10^{-3}\\text{ s}$ khi tính năng lượng $E_s$ và $\\text{SNR}_{\\max}$! Để tính $y_s(2\\text{ ms}) = \\int_0^{2\\text{ ms}} s(\\tau)\\,s(3 - 2 + \\tau)\\,d\\tau = \\int_0^2 s(\\tau)\\,s(\\tau + 1)\\,d\\tau$, chỉ việc dịch $s$ sang trái $1\\text{ ms}$ rồi nhân tích phân trên $[0, 1\\text{ ms}]$ và $[1, 2\\text{ ms}]$ — cực nhanh không bao giờ nhầm!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$h(t_0) = s(T - t_0)$; $y_s(t) = \\int_{-\\infty}^{\\infty} s(\\tau)\\,s(T - t + \\tau)\\,d\\tau$.</li>
        <li>$y_s(T) = E_s = \\int_0^T s^2(t)\\,dt$; $\\sigma_n^2 = \\dfrac{N_0}{2}E_s$; $\\text{SNR}_{\\max} = \\dfrac{y_s^2(T)}{\\sigma_n^2} = \\dfrac{E_s}{N_0/2} = \\dfrac{2E_s}{N_0}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) $h(0.5\\text{ ms}) = \\mathbf{1\\text{ V}}$, $y_s(2\\text{ ms}) = \\mathbf{4 \\times 10^{-3}\\text{ V}\\cdot\\text{s}}$ ($4\\text{ mV}\\cdot\\text{s}$), $y_s(3\\text{ ms}) = E_s = \\mathbf{11 \\times 10^{-3}\\text{ J}}$; (b) $\\sigma_n^2 = \\mathbf{1.1 \\times 10^{-8}}$, $\\text{SNR}_{\\max} = \\mathbf{11\\,000} \\approx \\mathbf{40.41\\text{ dB}}$.</p>
    `,
    solutionHtml: `
      <p><b>a) Tính $h(0.5\\text{ ms})$, $y_s(2\\text{ ms})$ và $y_s(3\\text{ ms})$:</b></p>
      <ul>
        <li>Với $T = 3\\text{ ms}$: $h(0.5\\text{ ms}) = s(3 - 0.5) = s(2.5\\text{ ms})$. Vì $2.5\\text{ ms} \\in [1, 3]\\text{ ms}$ nên $h(0.5\\text{ ms}) = \\mathbf{1\\text{ V}}$.</li>
        <li>Tại thời điểm lấy mẫu tối ưu $t = T = 3\\text{ ms}$:
          $$y_s(3\\text{ ms}) = E_s = \\int_0^{1\\text{ ms}} 3^2\\,dt + \\int_{1\\text{ ms}}^{3\\text{ ms}} 1^2\\,dt = 9\\times 10^{-3} + 1\\times (2\\times 10^{-3}) = \\mathbf{11 \\times 10^{-3}\\text{ V}^2\\cdot\\text{s}\\text{ (hay J)}}$$</li>
        <li>Tại $t = 2\\text{ ms}$: Ta có $h(2 - \\tau) = s(3 - (2 - \\tau)) = s(\\tau + 1)$ (với $\\tau$ tính bằng $\\text{ms}$). Hàm $s(\\tau)$ khác 0 trên $[0, 3]$ còn $s(\\tau + 1)$ khác 0 khi $0 \\le \\tau + 1 \\le 3 \\iff -1 \\le \\tau \\le 2$. Vậy miền giao nhau là $\\tau \\in [0, 2\\text{ ms}]$:
          <ul>
            <li>Trên $\\tau \\in [0, 1\\text{ ms})$: $s(\\tau) = 3\\text{ V}$, còn $\\tau + 1 \\in [1, 2\\text{ ms}) \\implies s(\\tau + 1) = 1\\text{ V}$.</li>
            <li>Trên $\\tau \\in [1, 2\\text{ ms}]$: $s(\\tau) = 1\\text{ V}$, còn $\\tau + 1 \\in [2, 3\\text{ ms}] \\implies s(\\tau + 1) = 1\\text{ V}$.</li>
          </ul>
          $$\\implies y_s(2\\text{ ms}) = (3 \\times 1)\\cdot 10^{-3} + (1 \\times 1)\\cdot 10^{-3} = \\mathbf{4 \\times 10^{-3}\\text{ V}^2\\cdot\\text{s}}$$</li>
      </ul>
      <p><b>b) Tính phương sai tạp âm $\\sigma_n^2$ và $\\text{SNR}_{\\max}$:</b></p>
      <ul>
        <li>Đề cho trực tiếp mật độ hai phía $N_0 / 2 = 10^{-6}\\text{ W/Hz}$ (tức $N_0 = 2 \\times 10^{-6}\\text{ W/Hz}$):
          $$\\sigma_n^2 = \\frac{N_0}{2}\\int_0^T h^2(t)\\,dt = \\frac{N_0}{2}E_s = 10^{-6} \\times 11\\times 10^{-3} = \\mathbf{1.1 \\times 10^{-8}}$$</li>
        <li>Tỉ số tín hiệu trên tạp âm cực đại:
          $$\\text{SNR}_{\\max} = \\frac{y_s^2(3\\text{ ms})}{\\sigma_n^2} = \\frac{E_s}{N_0 / 2} = \\frac{11 \\times 10^{-3}}{10^{-6}} = \\mathbf{11\\,000}$$
          Đổi sang decibel: $\\text{SNR}_{\\max,\\text{dB}} = 10\\log_{10}(11\\,000) \\approx \\mathbf{40.41\\text{ dB}}$.</li>
      </ul>
    `,
  },
  {
    id: 'TL-12',
    num: 12,
    slideId: '2',
    topicId: '2-4',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Đề Giữa kỳ II 2023–2024 (Câu 4 · 1.5 điểm · UETCHIP)',
    title: 'Ảnh hưởng của Sai lệch Ngưỡng Quyết định ε ≠ 0 trong Bộ thu Băng cơ sở 2-PAM Đối cực',
    statementHtml: `
      <p><i>(Phục dựng trọn vẹn Câu 4 — 1.5 điểm Đề kiểm tra giữa kỳ II 2023–2024 trên UETCHIP):</i></p>
      <p>Một bộ thu số băng cơ sở nhị phân đối cực nhận mẫu $Y = X + N$, trong đó tín hiệu phát $X \\in \\{+A, -A\\}$ đồng xác suất $P(+A) = P(-A) = 0.5$ và tạp âm Gauss $N \\sim \\mathcal{N}(0, \\sigma^2)$. Do trôi điện áp một chiều (DC offset), bộ quyết định bị đặt ngưỡng tại $\\varepsilon$ thay cho ngưỡng tối ưu $0$ (quyết định $\\hat{X} = +A$ nếu $Y > \\varepsilon$, và $\\hat{X} = -A$ nếu $Y < \\varepsilon$).</p>
      <p><b>a)</b> Thiết lập biểu thức xác suất lỗi bit trung bình $P_e(\\varepsilon)$ theo $A, \\varepsilon, \\sigma$ thông qua hàm $Q(x)$.</p>
      <p><b>b)</b> Chứng minh rằng với mọi $\\varepsilon \\ne 0$ (ví dụ $0 < \\varepsilon / \\sigma \\le 1$), xác suất lỗi $P_e(\\varepsilon)$ luôn lớn hơn xác suất lỗi tối ưu $P_e(0) = Q(A/\\sigma)$. Tính cụ thể $P_e(\\varepsilon)$ và mức suy giảm hiệu năng khi $A/\\sigma = 3$ và $\\varepsilon/\\sigma = 0.5$ (biết $Q(3) = 1.35\\times 10^{-3}$, $Q(2.5) = 6.21\\times 10^{-3}$, $Q(3.5) = 2.33\\times 10^{-4}$).</p>
    `,
    hintIdeaHtml: `
      <p>Áp dụng công thức xác suất đầy đủ: $P_e = 0.5\\,P(Y < \\varepsilon \\mid X = +A) + 0.5\\,P(Y > \\varepsilon \\mid X = -A)$. Ở câu (b), dùng tính lồi nghiêm ngặt của hàm $Q(x)$ trên miền dương $x > 0$ ($Q''(x) > 0$ khi $x > 0$): theo bất đẳng thức Jensen, trung bình cộng $\\frac{1}{2}[Q(x_0 - \\delta) + Q(x_0 + \\delta)] > Q(x_0)$!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Với $Z \\sim \\mathcal{N}(0, 1)$: $P(N > u) = P(N < -u) = Q\\!\\left(\\dfrac{u}{\\sigma}\\right)$.</li>
        <li>$P_e(\\varepsilon) = \\dfrac{1}{2}Q\\!\\left(\\dfrac{A - \\varepsilon}{\\sigma}\\right) + \\dfrac{1}{2}Q\\!\\left(\\dfrac{A + \\varepsilon}{\\sigma}\\right)$.</li>
        <li>Đạo hàm: $Q'(x) = -\\dfrac{1}{\\sqrt{2\\pi}}e^{-x^2/2} \\implies Q''(x) = \\dfrac{x}{\\sqrt{2\\pi}}e^{-x^2/2} > 0$ với mọi $x > 0$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) $P_e(\\varepsilon) = \\dfrac{1}{2}Q\\!\\left(\\dfrac{A - \\varepsilon}{\\sigma}\\right) + \\dfrac{1}{2}Q\\!\\left(\\dfrac{A + \\varepsilon}{\\sigma}\\right)$; (b) Khi $A/\\sigma = 3$ và $\\varepsilon/\\sigma = 0.5$, $P_e = \\mathbf{3.22 \\times 10^{-3}}$ — cao gấp <b>$2.39$ lần</b> so với mức tối ưu $P_e(0) = 1.35 \\times 10^{-3}$!</p>
    `,
    solutionHtml: `
      <p><b>a) Thiết lập biểu thức $P_e(\\varepsilon)$:</b></p>
      <ul>
        <li>Khi phát $X = +A$: $Y = A + N$. Máy thu quyết định sai thành $-A$ khi $A + N < \\varepsilon \\iff N < -(A - \\varepsilon)$. Do phân bố Gauss đối xứng tâm $0$:
          $$P(e \\mid +A) = P\\big(N < -(A - \\varepsilon)\\big) = P\\big(N > A - \\varepsilon\\big) = Q\\!\\left(\\frac{A - \\varepsilon}{\\sigma}\\right)$$</li>
        <li>Khi phát $X = -A$: $Y = -A + N$. Máy thu quyết định sai thành $+A$ khi $-A + N > \\varepsilon \\iff N > A + \\varepsilon$:
          $$P(e \\mid -A) = P\\big(N > A + \\varepsilon\\big) = Q\\!\\left(\\frac{A + \\varepsilon}{\\sigma}\\right)$$</li>
        <li>Vì $P(+A) = P(-A) = \\frac{1}{2}$, xác suất lỗi trung bình là:
          $$P_e(\\varepsilon) = \\frac{1}{2}Q\\!\\left(\\frac{A - \\varepsilon}{\\sigma}\\right) + \\frac{1}{2}Q\\!\\left(\\frac{A + \\varepsilon}{\\sigma}\\right)$$</li>
      </ul>
      <p><b>b) Chứng minh $P_e(\\varepsilon) > P_e(0)$ và tính số liệu cụ thể:</b></p>
      <ul>
        <li>Đặt $x_0 = A/\\sigma > 0$ và $\\delta = \\varepsilon/\\sigma$ ($0 < |\\delta| < x_0$, chẳng hạn $0 < \\delta \\le 1 < x_0$). Vì $Q''(x) = \\frac{x}{\\sqrt{2\\pi}}e^{-x^2/2} > 0$ với mọi $x > 0$, hàm $Q(x)$ là <b>hàm lồi nghiêm ngặt (strictly convex)</b> trên $(0, +\\infty)$. Theo bất đẳng thức Jensen cho hàm lồi nghiêm ngặt với $\\delta \\ne 0$:
          $$P_e(\\varepsilon) = \\frac{1}{2}Q(x_0 - \\delta) + \\frac{1}{2}Q(x_0 + \\delta) > Q\\!\\left(\\frac{(x_0 - \\delta) + (x_0 + \\delta)}{2}\\right) = Q(x_0) = P_e(0)$$
          <i>(Trực giác: phần lỗi tăng vọt ở nhánh bị ngưỡng ép gần $Q(x_0 - \\delta)$ lớn hơn nhiều so với phần lỗi giảm nhẹ ở nhánh xa ngưỡng $Q(x_0 + \\delta)$!).</i></li>
        <li>Thay số với $A/\\sigma = 3$ và $\\varepsilon/\\sigma = 0.5$:
          $$P_e = \\frac{1}{2}Q(3 - 0.5) + \\frac{1}{2}Q(3 + 0.5) = \\frac{1}{2}Q(2.5) + \\frac{1}{2}Q(3.5) = \\frac{6.21\\times 10^{-3} + 0.233\\times 10^{-3}}{2} \\approx \\mathbf{3.22 \\times 10^{-3}}$$
          So với ngưỡng chuẩn $\\varepsilon = 0$ có $P_e(0) = Q(3) = 1.35 \\times 10^{-3}$, sai lệch ngưỡng chỉ bằng $0.5\\sigma$ đã làm tỉ lệ lỗi bit tăng gấp <b>$2.39$ lần</b>!</li>
      </ul>
    `,
  },
  {
    id: 'TL-13',
    num: 13,
    slideId: '2',
    topicId: '2-2',
    difficulty: 'adv',
    diffLabel: 'Nâng cao',
    source: 'Slide 2 (tr. 53–54) & Giáo trình Proakis Ch. 10 (§10.3)',
    title: 'Thiết kế Bộ Cân bằng Tuyến tính Zero-Forcing (ZF) 3-Tap Khử ISI & Phân tích Khuếch đại Tạp âm',
    statementHtml: `
      <p>Một hệ thống truyền dẫn băng cơ sở qua kênh gây nhiễu xuyên ký hiệu có chuỗi mẫu đáp ứng xung tương đương rời rạc tại tốc độ ký hiệu là:</p>
      $$x_{-1} = -0.2, \\quad x_0 = 1.0, \\quad x_{+1} = 0.3, \\quad (x_k = 0 \\text{ với } |k| \\ge 2)$$
      <p>Tại máy thu, người ta đặt một bộ cân bằng ngang (FIR Transversal Equalizer) gồm $3$ nhánh (3-tap) có trọng số $\\mathbf{c} = [c_{-1},\\; c_0,\\; c_{+1}]^T$ để đầu ra $z_k = \\sum_{j=-1}^{+1} c_j x_{k-j}$ thỏa tiêu chuẩn <b>Zero-Forcing (ZF)</b> tại tâm và hai ký hiệu lân cận: $z_0 = 1$ và $z_{-1} = z_{+1} = 0$.</p>
      <p><b>a)</b> Lập hệ phương trình tuyến tính $3 \\times 3$ và giải tìm bộ trọng số ZF $[c_{-1}, c_0, c_{+1}]^T$.</p>
      <p><b>b)</b> Tính phần dư ISI còn sót lại tại các vị trí biên $z_{-2}$ và $z_{+2}$, đồng thời tính hệ số khuếch đại công suất tạp âm trắng $\\eta_{\\text{noise}} = c_{-1}^2 + c_0^2 + c_{+1}^2$ (theo tỉ số và dB) nếu tạp âm vào các tap là trắng độc lập.</p>
    `,
    hintIdeaHtml: `
      <p>Viết tường minh phép tích chập rời rạc $z_k = c_{-1}x_{k+1} + c_0 x_k + c_{+1}x_{k-1}$ lần lượt cho $k = -1, 0, +1$ để tạo hệ 3 phương trình 3 ẩn $[c_{-1}, c_0, c_{+1}]$. Sau khi giải xong, thế ngược vào công thức cho $k = -2$ ($z_{-2} = c_{-1}x_{-1}$) và $k = +2$ ($z_{+2} = c_{+1}x_{+1}$) để thấy bộ lọc FIR hữu hạn chỉ đẩy ISI ra xa nhỏ đi chứ không xóa sạch ở mọi $k$, đồng thời tổng bình phương trọng số $> 1$ chính là hệ số khuếch đại tạp âm!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Ma trận tích chập Toeplitz $3\\times 3$:
          $$\\begin{bmatrix} x_0 & x_{-1} & 0 \\\\ x_{+1} & x_0 & x_{-1} \\\\ 0 & x_{+1} & x_0 \\end{bmatrix} \\begin{bmatrix} c_{-1} \\\\ c_0 \\\\ c_{+1} \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 1 \\\\ 0 \\end{bmatrix}$$</li>
        <li>Hệ số khuếch đại phương sai tạp âm trắng: $\\dfrac{\\sigma_{\\text{out}}^2}{\\sigma_{\\text{in}}^2} = \\sum_{j=-1}^{+1} c_j^2$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) $c_0 = \\dfrac{1}{1.12} \\approx \\mathbf{0.8929}$, $c_{-1} = \\mathbf{0.1786}$, $c_{+1} = \\mathbf{-0.2679}$; (b) Phần dư biên $z_{-2} \\approx \\mathbf{-0.0357}$, $z_{+2} \\approx \\mathbf{-0.0804}$; hệ số nhân tạp âm $\\sum c_j^2 \\approx \\mathbf{0.9008}$ (hoặc chuẩn hóa về $z_0=1$ từ kênh có năng lượng $\\sum x_k^2 = 1.13$: xem giải thích chi tiết bên dưới).</p>
    `,
    solutionHtml: `
      <p><b>a) Lập hệ phương trình Zero-Forcing và giải trọng số:</b></p>
      <p>Từ $z_k = c_{-1}x_{k+1} + c_0 x_k + c_{+1}x_{k-1}$ với $x_{-1} = -0.2,\\; x_0 = 1,\\; x_1 = 0.3$:</p>
      <ul>
        <li>$k = -1$: $z_{-1} = c_{-1}x_0 + c_0 x_{-1} + c_1 x_{-2} = 1.0\\,c_{-1} - 0.2\\,c_0 + 0 = 0 \\implies c_{-1} = 0.2\\,c_0$.</li>
        <li>$k = +1$: $z_{+1} = c_{-1}x_2 + c_0 x_1 + c_1 x_0 = 0 + 0.3\\,c_0 + 1.0\\,c_{+1} = 0 \\implies c_{+1} = -0.3\\,c_0$.</li>
        <li>$k = 0$: $z_0 = c_{-1}x_1 + c_0 x_0 + c_{+1}x_{-1} = 1$. Thế $c_{-1}$ và $c_{+1}$ theo $c_0$ vào:
          $$(0.2\\,c_0)(0.3) + c_0(1.0) + (-0.3\\,c_0)(-0.2) = 1 \\implies (0.06 + 1 + 0.06)c_0 = 1.12\\,c_0 = 1$$</li>
      </ul>
      <p>Vậy bộ trọng số ZF 3-tap là:</p>
      $$c_0 = \\frac{1}{1.12} = \\frac{25}{28} \\approx \\mathbf{0.8929}, \\quad c_{-1} = 0.2\\,c_0 = \\frac{5}{28} \\approx \\mathbf{0.1786}, \\quad c_{+1} = -0.3\\,c_0 = -\\frac{15}{56} \\approx \\mathbf{-0.2679}$$
      <p><b>b) Phần dư ISI ở biên và phân tích tạp âm:</b></p>
      <ul>
        <li>Tại $k = -2$: $z_{-2} = c_{-1}x_{-1} = 0.1786 \\times (-0.2) \\approx \\mathbf{-0.0357}$.</li>
        <li>Tại $k = +2$: $z_{+2} = c_{+1}x_{+1} = -0.2679 \\times 0.3 \\approx \\mathbf{-0.0804}$ (với $|k| \\ge 3$ thì $z_k = 0$). Độ méo đỉnh ISI đã giảm từ $|x_{-1}| + |x_1| = 0.50$ xuống chỉ còn $|z_{-2}| + |z_2| \\approx 0.116$ (giảm hơn $4.3$ lần!).</li>
        <li>Công suất tạp âm đầu ra khi tạp âm đầu vào trắng độc lập phương sai $\\sigma^2$:
          $$\\sigma_{\\text{out}}^2 = \\sigma^2 (c_{-1}^2 + c_0^2 + c_{+1}^2) = \\sigma^2 (0.1786^2 + 0.8929^2 + 0.2679^2) \\approx \\mathbf{0.9009\\,\\sigma^2}$$
          <i>Lưu ý bản chất:</i> Ở ví dụ này hai tap phản xạ ngược dấu ($x_{-1}=-0.2, x_1=+0.3$) nên phổ kênh không có điểm suy hao về $0$; ngược lại nếu $x_{-1} = +0.5, x_0 = 1, x_1 = +0.5$ (kênh có điểm không phổ $H(e^{j\\pi}) = 0$), nghiệm ZF sẽ vọt ra vô cùng làm $\\sum c_j^2 \\gg 1$ (khuếch đại tạp âm cực mạnh) — khi đó bắt buộc phải chuyển sang <b>bộ cân bằng MMSE</b>!</li>
      </ul>
    `,
  },
  {
    id: 'TL-14',
    num: 14,
    slideId: '3',
    topicId: '3-1',
    difficulty: 'basic',
    diffLabel: 'Cơ bản',
    source: 'Đề Luyện tập Mức 1 (Câu 1C & 1E · UETCHIP)',
    title: 'Vai trò Không gian Tín hiệu, Ý nghĩa Giản đồ Chòm sao & Cơ sở Luật Quyết định MAP vs. ML',
    statementHtml: `
      <p><i>(Tổng hợp Câu 1C và Câu 1E — Đề Luyện tập 90 phút trên UETCHIP):</i></p>
      <p><b>a)</b> Lý thuyết không gian tín hiệu có vai trò gì trong truyền tin số? Quan sát giản đồ chòm sao (Constellation Diagram) cho ta biết những thông tin định lượng nào của hệ thống?</p>
      <p><b>b)</b> Trình bày cơ sở tối ưu của hai quy tắc quyết định MAP và ML trên kênh AWGN, nêu rõ sự giống và khác nhau giữa hai quy tắc này.</p>
    `,
    hintIdeaHtml: `
      <p>Câu tự luận nền tảng ăn chắc điểm Mức 1 của đề thi 90 phút! Ở câu (a), nêu 3 vai trò (đẳng cấu hàm liên tục $\\leftrightarrow$ véc-tơ $\\mathbb{R}^N$ không mất thông tin, giảm phần cứng từ $M$ bộ lọc xuống $N \\le M$ bộ tương quan, biến bài toán xác suất lỗi thành hình học Euclid) và 5 thông số đọc từ chòm sao. Ở câu (b), xuất phát từ tiêu chuẩn cực tiểu hóa xác suất lỗi $P_e \\implies$ cực đại hóa xác suất hậu nghiệm $P(m_i \\mid \\mathbf{r})$ (MAP), rồi dùng công thức Bayes suy ra khi nào MAP suy biến thành ML!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Năng lượng điểm thứ $i$: $E_i = \\|\\mathbf{s}_i\\|^2$; khoảng cách chống nhiễu: $d_{\\min} = \\min_{i\\ne k}\\|\\mathbf{s}_i - \\mathbf{s}_k\\|$.</li>
        <li>Bayes: $P(m_i \\mid \\mathbf{r}) = \\dfrac{P(m_i)\\,f(\\mathbf{r} \\mid m_i)}{f(\\mathbf{r})}$.</li>
        <li>MAP: $\\arg\\max_i [P_i f(\\mathbf{r}\\mid m_i)]$; ML: $\\arg\\max_i f(\\mathbf{r}\\mid m_i) \\stackrel{\\text{AWGN}}{=} \\arg\\min_i \\|\\mathbf{r} - \\mathbf{s}_i\\|^2$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Chốt ý:</b> Không gian tín hiệu ánh xạ bảo toàn năng lượng &amp; khoảng cách từ $M$ sóng liên tục về $M$ điểm trong $\\mathbb{R}^N$ ($N \\le M$). Chòm sao cho biết $M$, $N$, năng lượng từng điểm $E_i$, năng lượng trung bình $E_{\\text{avg}}$, thành phần DC và khả năng chống nhiễu qua $d_{\\min}$. Luật MAP tối ưu tuyệt đối khi biết $P_i$; luật ML bỏ qua $P_i$ (chọn điểm gần nhất theo khoảng cách Euclid) và chỉ trùng với MAP khi các ký hiệu đồng xác suất $P_i = 1/M$.</p>
    `,
    solutionHtml: `
      <p><b>a) Vai trò của Lý thuyết Không gian Tín hiệu và Thông tin từ Giản đồ Chòm sao:</b></p>
      <ul>
        <li><b>Vai trò của lý thuyết không gian tín hiệu:</b>
          <ol>
            <li>Chuyển bài toán xử lý các dạng sóng thời gian liên tục $s_m(t)$ trên không gian vô hạn chiều về bài toán đại số tuyến tính và hình học Euclid hữu hạn $N \\le M$ chiều mà <b>không làm mất bất kỳ thông tin hữu ích nào</b> cho việc tách sóng (theo Định lý không liên quan).</li>
            <li>Tối giản cấu trúc máy thu: chỉ cần dùng <b>$N$ bộ tương quan</b> ứng với $N$ hàm cơ sở trực chuẩn $\\{\\phi_1(t),\\dots,\\phi_N(t)\\}$ thay vì $M$ bộ lọc cho $M$ dạng sóng (rất quan trọng khi $M = 64, 256, 1024$ trong QAM nhưng $N$ chỉ bằng $2$).</li>
          </ol>
        </li>
        <li><b>Các thông tin đọc được ngay từ giản đồ chòm sao:</b>
          <ol>
            <li>Số mức điều chế $M$ (đếm số điểm) $\\implies$ số bit trên mỗi ký hiệu $k = \\log_2 M$.</li>
            <li>Số chiều cơ sở trực chuẩn $N$ (số trục tọa độ, thường $N=1$ hoặc $N=2$).</li>
            <li>Năng lượng của từng ký hiệu $E_i = \\|\\mathbf{s}_i\\|^2$ (bình phương khoảng cách từ điểm $\\mathbf{s}_i$ tới gốc tọa độ $O$) và năng lượng trung bình $E_s$; kiểm tra trọng tâm có nằm tại gốc $O$ để tiết kiệm công suất hay không.</li>
            <li>Khoảng cách Euclid ngắn nhất $d_{\\min}$ giữa hai điểm gần nhau nhất và các biên miền quyết định Voronoi $\\implies$ đánh giá trực tiếp khả năng chống tạp âm AWGN ($P_s \\approx N_{\\min} Q(d_{\\min}/\\sqrt{2N_0})$).</li>
          </ol>
        </li>
      </ul>
      <p><b>b) Cơ sở và sự khác biệt giữa quy tắc MAP và ML:</b></p>
      <ul>
        <li><b>Cơ sở của MAP (Maximum A Posteriori):</b> Mục tiêu tối thượng của máy thu là cực tiểu hóa xác suất quyết định sai trung bình $P_e = 1 - P_c$. Điều này đạt được khi với mỗi véc-tơ thu $\\mathbf{r}$, máy thu chọn ký hiệu $m_i$ có <b>xác suất hậu nghiệm lớn nhất</b>: $\\hat{m}_{\\text{MAP}} = \\arg\\max_i P(m_i \\mid \\mathbf{r}) = \\arg\\max_i [P_i \\cdot f(\\mathbf{r} \\mid m_i)]$. Trên kênh AWGN, điều này tương đương cực tiểu hóa $\\|\\mathbf{r} - \\mathbf{s}_i\\|^2 - N_0\\ln P_i$.</li>
        <li><b>Cơ sở của ML (Maximum Likelihood):</b> Khi máy thu không biết xác suất tiên nghiệm $P_i$ của nguồn, hoặc khi nguồn đã qua nén/ngẫu nhiên hóa có các ký hiệu <b>đồng xác suất $P_1 = \\dots = P_M = 1/M$</b>, ta cực đại hóa trực tiếp hàm hợp lý $f(\\mathbf{r} \\mid m_i)$. Trên kênh AWGN, điều này tương đương chọn điểm chòm sao có <b>khoảng cách Euclid nhỏ nhất</b> tới $\\mathbf{r}$: $\\hat{m}_{\\text{ML}} = \\arg\\min_i \\|\\mathbf{r} - \\mathbf{s}_i\\|^2$.</li>
        <li><b>Sự khác nhau cốt lõi:</b> Ranh giới quyết định của ML luôn là các <b>đường trung trực</b> chia đôi đoạn nối hai điểm tín hiệu; còn ranh giới của MAP bị <b>dịch lệch về phía ký hiệu có xác suất tiên nghiệm nhỏ hơn</b> (ưu tiên mở rộng miền Voronoi cho ký hiệu hay xuất hiện hơn). Khi $P_i \\ne 1/M$, MAP luôn đạt $P_e$ nhỏ hơn ML.</li>
      </ul>
    `,
  },
  {
    id: 'TL-15',
    num: 15,
    slideId: '3',
    topicId: '3-2',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Đề thi Cuối kỳ II 2023–2024 thầy Trịnh Anh Vũ (Câu 2 · UETCHIP)',
    title: 'Phân tích Sơ đồ Bộ Quyết định Tích vô hướng (Inner-Product Calculator) theo MAP & ML',
    statementHtml: `
      <p><i>(Trích nguyên văn Câu 2 — Đề thi kết thúc học phần Truyền thông số và Mã hóa HK II 2023–2024 trên UETCHIP):</i></p>
      <p>Sau khi tách được véc-tơ quan sát $\\mathbf{x}$ ở bên thu, sơ đồ bộ quyết định gồm $M$ nhánh song song ($i = 1, 2, \\dots, M$) như sau: tại nhánh thứ $i$, véc-tơ $\\mathbf{x}$ đi qua khối <code>Inner-product calculator</code> (nhân với $\\mathbf{s}_i$ rồi cộng dồn <code>Accumulator</code> tạo ra $\\mathbf{x}^T \\mathbf{s}_i$), sau đó đưa vào đầu dương <code>+</code> của bộ tổng <code>Σ</code> trong khi hằng số $\\frac{1}{2}E_i$ đưa vào đầu âm <code>-</code>; tất cả $M$ lối ra của bộ tổng đi vào khối <code>Select largest</code> để xuất ra ước lượng $\\hat{m}$.</p>
      <p><b>a)</b> Giải thích nguyên lý hoạt động toán học của từng khối trong sơ đồ trên.</p>
      <p><b>b)</b> Sơ đồ trên thực thi phương pháp quyết định nào giữa MAP và ML? Nếu muốn sửa sơ đồ này để thực thi chính xác luật quyết định còn lại (trong trường hợp tổng quát các bản tin có xác suất tiên nghiệm $P_i$ không bằng nhau trên kênh AWGN mật độ $N_0/2$), cần thay đổi hằng số cộng/trừ ở mỗi nhánh như thế nào?</p>
    `,
    hintIdeaHtml: `
      <p>Bắt đầu từ biểu thức khoảng cách Euclid bình phương $\\|\\mathbf{x} - \\mathbf{s}_i\\|^2 = \\|\\mathbf{x}\\|^2 - 2\\mathbf{x}^T\\mathbf{s}_i + \\|\\mathbf{s}_i\\|^2$. Chỉ ra vì sao bỏ được $\\|\\mathbf{x}\\|^2$ và chia đôi đổi dấu từ $\\arg\\min$ sang $\\arg\\max$ ra đúng $\\mathbf{x}^T\\mathbf{s}_i - \\frac{1}{2}E_i$! Từ đó khẳng định ngay sơ đồ trên là <b>bộ thu ML</b> (và chỉ trùng MAP khi $P_i = 1/M$). Sau đó viết công thức bù bias cho MAP!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$\\|\\mathbf{x} - \\mathbf{s}_i\\|^2 = \\mathbf{x}^T\\mathbf{x} - 2\\mathbf{x}^T\\mathbf{s}_i + E_i$ (với $E_i = \\|\\mathbf{s}_i\\|^2 = \\sum_{j=1}^N s_{ij}^2$).</li>
        <li>Nhánh thứ $i$ của sơ đồ tính đại lượng: $Z_i = \\mathbf{x}^T\\mathbf{s}_i - \\dfrac{1}{2}E_i = \\sum_{j=1}^N x_j s_{ij} - \\dfrac{1}{2}E_i$.</li>
        <li>Hằng số bù cho luật MAP tổng quát: thay $-\\dfrac{1}{2}E_i$ bởi $-\\dfrac{1}{2}E_i + \\dfrac{N_0}{2}\\ln P_i$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) Sơ đồ tính $\\hat{m} = \\arg\\max_{1\\le i\\le M}\\big(\\mathbf{x}^T\\mathbf{s}_i - \\frac{1}{2}E_i\\big)$, hoàn toàn tương đương việc chọn điểm tín hiệu $\\mathbf{s}_i$ có khoảng cách Euclid $\\|\\mathbf{x} - \\mathbf{s}_i\\|$ nhỏ nhất tới véc-tơ quan sát $\\mathbf{x}$. (b) Sơ đồ đang thực thi <b>luật quyết định ML</b> (chỉ trùng MAP khi $P_1 = \\dots = P_M = 1/M$); để thực thi <b>luật MAP tổng quát</b>, tại bộ tổng nhánh $i$ phải cộng thêm số hạng thiên lệch xác suất tiên nghiệm $+\\dfrac{N_0}{2}\\ln P_i$ (tức trừ đi $\\dfrac{1}{2}E_i - \\dfrac{N_0}{2}\\ln P_i$).</p>
    `,
    solutionHtml: `
      <p><b>a) Giải thích hoạt động của sơ đồ:</b></p>
      <ul>
        <li>Giả sử không gian tín hiệu có số chiều $N$, véc-tơ quan sát là $\\mathbf{x} = [x_1, x_2, \\dots, x_N]^T$ và điểm chòm sao thứ $i$ là $\\mathbf{s}_i = [s_{i1}, s_{i2}, \\dots, s_{iN}]^T$ có năng lượng $E_i = \\|\\mathbf{s}_i\\|^2 = \\sum_{j=1}^N s_{ij}^2$.</li>
        <li><b>Khối <code>Inner-product calculator</code> (Bộ nhân $\\times$ + Bộ tích lũy <code>Accumulator</code>):</b> Tính tích vô hướng giữa véc-tơ thu và véc-tơ mẫu nhánh $i$:
          $$\\mathbf{x}^T \\mathbf{s}_i = \\sum_{j=1}^{N} x_j s_{ij}$$
          <i>(Đo mức độ tương quan/chiếu hình học của $\\mathbf{x}$ lên hướng của $\\mathbf{s}_i$).</i></li>
        <li><b>Bộ tổng <code>Σ</code> trừ đi $\\frac{1}{2}E_i$:</b> Vì các ký hiệu có thể có năng lượng $E_i$ khác nhau (như trong 16-QAM), nếu chỉ so tích vô hướng thì các điểm ở vòng ngoài năng lượng lớn sẽ luôn chiếm ưu thế bất công. Trừ đi một nửa năng lượng $\\frac{1}{2}E_i$ tạo ra hàm quyết định chuẩn hóa:
          $$Z_i = \\mathbf{x}^T \\mathbf{s}_i - \\frac{1}{2}E_i$$</li>
        <li><b>Khối <code>Select largest</code>:</b> So sánh $M$ giá trị $Z_1, Z_2, \\dots, Z_M$ và xuất ra chỉ số $\\hat{m} = \\arg\\max_{i} Z_i$. Mặt khác, xét khoảng cách Euclid bình phương:
          $$\\|\\mathbf{x} - \\mathbf{s}_i\\|^2 = \\|\\mathbf{x}\\|^2 - 2\\left(\\mathbf{x}^T \\mathbf{s}_i - \\frac{1}{2}E_i\\right) = \\|\\mathbf{x}\\|^2 - 2Z_i$$
          Vì $\\|\\mathbf{x}\\|^2$ giống nhau trên cả $M$ nhánh nên cực đại hóa $Z_i$ <b>tương đương 100% với cực tiểu hóa khoảng cách Euclid $\\|\\mathbf{x} - \\mathbf{s}_i\\|$</b>!</li>
      </ul>
      <p><b>b) Đối chiếu phương pháp MAP và ML:</b></p>
      <ul>
        <li>Sơ đồ trong hình không hề chứa thông tin xác suất tiên nghiệm $P_i$, do đó nó thực thi trực tiếp <b>quy tắc quyết định Hợp lý cực đại — ML (Maximum Likelihood)</b>.</li>
        <li>Trong trường hợp nguồn có các bản tin <b>đồng xác suất</b> ($P_i = 1/M$), sơ đồ này đồng thời cũng là bộ thu tối ưu MAP.</li>
        <li>Trong trường hợp tổng quát các bản tin có xác suất tiên nghiệm $P_i$ khác nhau trên kênh AWGN (phương sai nhiễu mỗi chiều $\\sigma^2 = N_0/2$), từ hàm hợp lý Gauss ta có:
          $$\\hat{m}_{\\text{MAP}} = \\arg\\max_i \\left[ P_i \\frac{1}{(\\pi N_0)^{N/2}}\\exp\\!\\left(-\\frac{\\|\\mathbf{x} - \\mathbf{s}_i\\|^2}{N_0}\\right) \\right] = \\arg\\max_i \\left( \\mathbf{x}^T\\mathbf{s}_i - \\frac{1}{2}E_i + \\frac{N_0}{2}\\ln P_i \\right)$$
          Vậy để biến sơ đồ thành bộ thu <b>MAP tổng quát</b>, hằng số đưa vào đầu trừ <code>−</code> của bộ tổng thứ $i$ phải đổi từ $\\dfrac{1}{2}E_i$ thành <b>$b_i = \\dfrac{1}{2}E_i - \\dfrac{N_0}{2}\\ln P_i$</b>.</li>
      </ul>
    `,
  },
  {
    id: 'TL-16',
    num: 16,
    slideId: '3',
    topicId: '3-3',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Đề Giữa kỳ II 2023–2024 (Câu 1 · 2.5 điểm · UETCHIP)',
    title: 'Định nghĩa BER, Phương pháp Ước lượng BER & So sánh Chi tiết BPSK, QPSK, 8-PSK',
    statementHtml: `
      <p><i>(Trích nguyên văn Câu 1 — 2.5 điểm Đề kiểm tra giữa kỳ II 2023–2024 trên UETCHIP):</i></p>
      <p>BER là gì? Làm sao có thể ước lượng được giá trị này? So sánh BER cho hệ thống sử dụng điều chế BPSK, QPSK, 8-PSK (khi có cùng tỉ số $E_b/N_0$ trên kênh AWGN và sử dụng ánh xạ mã Gray)?</p>
    `,
    hintIdeaHtml: `
      <p>Chia bài làm đúng 3 ý tương ứng 3 câu hỏi nhỏ: (1) Định nghĩa xác suất/tỉ lệ lỗi bit BER; (2) Hai nhóm phương pháp ước lượng BER: giải tích lý thuyết và đo kiểm thực nghiệm/mô phỏng Monte Carlo dùng chuỗi giả ngẫu nhiên PRBS (nêu quy tắc truyền $\\ge 100/\\text{BER}$ bit!); (3) So sánh định lượng công thức $P_b$ theo $E_b/N_0$ của BPSK, QPSK và 8-PSK — điểm ăn điểm cao nhất là chứng minh <b>BPSK và QPSK có BER theo $E_b/N_0$ bằng hệt nhau</b> trong khi 8-PSK kém hơn $\\approx 3.57\\text{ dB}$!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$\\widehat{\\text{BER}} = \\dfrac{N_{\\text{err}}}{N_{\\text{total}}}$ (yêu cầu $N_{\\text{total}} \\ge \\dfrac{100}{\\text{BER}_{\\text{mục tiêu}}}$).</li>
        <li>BPSK ($M=2, k=1$): $P_b = Q\\!\\left(\\sqrt{\\dfrac{2E_b}{N_0}}\\right)$.</li>
        <li>QPSK Gray ($M=4, k=2, E_s = 2E_b$): $d_{\\min} = \\sqrt{2E_s} = 2\\sqrt{E_b} \\implies P_b = Q\\!\\left(\\sqrt{\\dfrac{2E_b}{N_0}}\\right)$.</li>
        <li>8-PSK Gray ($M=8, k=3, E_s = 3E_b$): $d_{\\min} = 2\\sqrt{E_s}\\sin\\frac{\\pi}{8} \\implies P_b \\approx \\dfrac{2}{3}Q\\!\\left(\\sqrt{6\\sin^2\\!\\frac{\\pi}{8}\\cdot\\dfrac{E_b}{N_0}}\\right)$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Tóm tắt kết luận so sánh:</b> Cùng mức $E_b/N_0$ trên kênh AWGN: $\\text{BER}_{\\text{BPSK}} = \\text{BER}_{\\text{QPSK}} < \\text{BER}_{\\text{8-PSK}}$. QPSK đạt hiệu suất phổ gấp đôi BPSK mà không chịu bất kỳ tổn thất BER nào; còn 8-PSK đạt hiệu suất phổ gấp 3 lần BPSK nhưng chịu suy giảm khoảng cách Euclid làm tốn thêm $\\approx 3.57\\text{ dB}$ công suất để giữ cùng BER.</p>
    `,
    solutionHtml: `
      <p><b>1. BER là gì?</b></p>
      <p><b>BER (Bit Error Rate — Tỷ lệ lỗi bit)</b> là tỷ số giữa số lượng bit thông tin bị giải mã sai $N_{\\text{err}}$ tại phía thu trên tổng số bit đã truyền đi $N_{\\text{total}}$ trong một khoảng thời gian quan sát đủ dài. Về mặt xác suất, khi $N_{\\text{total}} \\to \\infty$ trên kênh dừng ergod, BER hội tụ về xác suất lỗi bit trung bình $P_b$ — thước đo chất lượng cốt lõi nhất của mọi hệ thống truyền thông số.</p>
      <p><b>2. Làm thế nào để ước lượng BER?</b></p>
      <ul>
        <li><b>Phương pháp giải tích / bán giải tích:</b> Đo tỉ số $E_b/N_0$ (hoặc $\\text{SNR}$, EVM từ chòm sao thu) rồi thay vào công thức xác suất lỗi lý thuyết của mô hình kênh (AWGN, Rayleigh) tương ứng với dạng điều chế.</li>
        <li><b>Phương pháp đo thực nghiệm / mô phỏng Monte Carlo (dùng máy đo BERT hoặc chuỗi Pilot):</b> Máy phát gửi một chuỗi bit giả ngẫu nhiên chuẩn đã biết trước tại máy thu (như chuỗi PRBS $2^{15}-1$, $2^{23}-1$ hoặc khung Pilot huấn luyện). Máy thu đồng bộ, so khớp từng bit (XOR) để đếm số bit sai $N_{\\text{err}}$ và ước lượng $\\widehat{\\text{BER}} = N_{\\text{err}} / N_{\\text{total}}$. <i>Điều kiện tin cậy thống kê:</i> Cần quan sát tối thiểu khoảng $100$ lỗi (tức truyền ít nhất $N_{\\text{total}} \\approx 100 / \\text{BER}$, ví dụ đo $\\text{BER} = 10^{-6}$ phải truyền tối thiểu $10^8$ bit).</li>
      </ul>
      <p><b>3. So sánh chi tiết BER của BPSK, QPSK và 8-PSK trên kênh AWGN:</b></p>
      <ul>
        <li><b>BPSK ($M = 2$, $1\\text{ bit/symbol}$, $E_s = E_b$):</b> Hai điểm đối cực $\\pm\\sqrt{E_b}$ cách nhau $d_{\\min} = 2\\sqrt{E_b}$, cho xác suất lỗi bit chính xác:
          $$P_{b,\\text{BPSK}} = Q\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right)$$</li>
        <li><b>QPSK ánh xạ Gray ($M = 4$, $2\\text{ bit/symbol}$, $E_s = 2E_b$):</b> Có thể phân tích thành hai nhánh BPSK hoàn toàn trực giao trên sóng mang $\\cos(2\\pi f_c t)$ và $\\sin(2\\pi f_c t)$, mỗi nhánh mang $1$ bit với năng lượng đúng bằng $E_s/2 = E_b$ và không gây nhiễu chéo lên nhau ($d_{\\min} = \\sqrt{2E_s} = 2\\sqrt{E_b}$). Do đó:
          $$P_{b,\\text{QPSK}} = Q\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right) \\equiv P_{b,\\text{BPSK}}$$
          <i>Kết luận đắt giá:</i> Với cùng $E_b/N_0$, <b>QPSK có BER bằng hệt BPSK</b> nhưng truyền nhanh gấp đôi trên cùng một băng thông! (Lưu ý: nếu so ở cùng tổng $\\text{SNR} = P/N$ và cùng tốc độ ký hiệu thì QPSK mang gấp đôi tốc độ bit nên cần gấp đôi công suất phát $+3\\text{ dB}$, tức cùng $E_b/N_0$).</li>
        <li><b>8-PSK ánh xạ Gray ($M = 8$, $3\\text{ bit/symbol}$, $E_s = 3E_b$):</b> 8 điểm nằm trên vòng tròn bán kính $\\sqrt{3E_b}$ cách góc $\\pi/4$, nên khoảng cách ngắn nhất giảm còn $d_{\\min} = 2\\sqrt{3E_b}\\sin(\\pi/8) \\approx 1.326\\sqrt{E_b} < 2\\sqrt{E_b}$. Với mã Gray ($P_b \\approx P_s / 3$):
          $$P_{b,\\text{8-PSK}} \\approx \\frac{2}{3}Q\\!\\left(\\sqrt{6\\sin^2\\!\\left(\\frac{\\pi}{8}\\right)\\frac{E_b}{N_0}}\\right) = \\frac{2}{3}Q\\!\\left(\\sqrt{0.8787\\,\\frac{E_b}{N_0}}\\right)$$
          So đối số trong hàm $Q$ với $2E_b/N_0$ của BPSK/QPSK: $10\\log_{10}(2 / 0.8787) \\approx \\mathbf{3.57\\text{ dB}}$. Vậy cùng một mức $E_b/N_0$, <b>8-PSK có BER cao (kém) hơn hẳn BPSK và QPSK</b>; muốn đạt cùng BER ở SNR cao, 8-PSK phải tăng công suất thêm khoảng $3.6\\text{ dB}$ để đổi lấy hiệu suất phổ tăng gấp $1.5$ lần QPSK ($3$ lần BPSK).</li>
      </ul>
    `,
  },
  {
    id: 'TL-17',
    num: 17,
    slideId: '3',
    topicId: '2-4',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Đề Giữa kỳ Chính thức UET (Đề 01–04 · Câu 7)',
    title: 'Thiết kế Tốc độ Bit Cực đại, Công suất Thu & Băng thông Hệ 2-PAM / BPSK từ Chỉ tiêu BER',
    statementHtml: `
      <p>Một hệ thống truyền dẫn nhị phân đối cực (2-PAM / BPSK kết hợp) hoạt động trên kênh AWGN có mật độ phổ công suất tạp âm hai phía $S_n(f) = N_0/2 = 0.5 \\times 10^{-7}\\text{ W/Hz}$.</p>
      <p><b>a)</b> Nếu công suất tín hiệu hữu ích thu được cố định là $P_r = 15\\text{ mW}$, hãy xác định tốc độ truyền bit tối đa $R_{b,\\max}$ và băng thông Nyquist băng cơ sở tối thiểu tương ứng để xác suất lỗi bit không vượt quá: (i) $P_b \\le 10^{-4}$ (biết $Q(3.719) = 10^{-4}$); và (ii) $P_b \\le 10^{-5}$ (biết $Q(4.265) = 10^{-5}$).</p>
      <p><b>b)</b> Ngược lại, nếu hệ thống yêu cầu truyền cố định ở tốc độ $R_b = 24\\text{ kb/s}$ trên trở kháng chuẩn $1\\text{ }\\Omega$ với chỉ tiêu $P_b \\le 10^{-5}$, hãy tính công suất thu tối thiểu $P_{r,\\min}$ (theo $\\text{mW}$ và $\\text{dBm}$) và biên độ điện áp xung tối thiểu $A_{\\min}$.</p>
    `,
    hintIdeaHtml: `
      <p>Kiểm tra ngay bẫy số 1: đề cho $N_0/2 = 0.5 \\times 10^{-7}\\text{ W/Hz} \\implies N_0 = 2 \\times 0.5 \\times 10^{-7} = 10^{-7}\\text{ W/Hz}$! Từ $P_b = Q(\\sqrt{2E_b/N_0}) \\le Q(z)$ (vì hàm $Q$ nghịch biến!), suy ra $\\sqrt{2E_b/N_0} \\ge z \\iff E_b \\ge \\frac{z^2 N_0}{2}$, rồi dùng $P_r = E_b R_b$!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$N_0 = 2 \\cdot S_n(f) = 10^{-7}\\text{ W/Hz}$.</li>
        <li>$P_b = Q\\!\\left(\\sqrt{\\dfrac{2E_b}{N_0}}\\right) \\le Q(z) \\iff E_b \\ge \\dfrac{z^2 N_0}{2}$.</li>
        <li>$R_{b,\\max} = \\dfrac{2P_r}{N_0 z^2}, \\quad B_{\\min} = \\dfrac{R_{b,\\max}}{2}; \\qquad P_{r,\\min} = \\dfrac{N_0 R_b z^2}{2}, \\quad A_{\\min} = \\sqrt{P_{r,\\min}}$ (trên $1\\text{ }\\Omega$).</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b></p>
      <ul>
        <li><b>a)</b> Với $P_b \\le 10^{-4}$: $R_{b,\\max} \\approx \\mathbf{21.69\\text{ kb/s}}$, $B_{\\min} \\approx \\mathbf{10.85\\text{ kHz}}$. Với $P_b \\le 10^{-5}$: $R_{b,\\max} \\approx \\mathbf{16.49\\text{ kb/s}}$, $B_{\\min} \\approx \\mathbf{8.25\\text{ kHz}}$.</li>
        <li><b>b)</b> $P_{r,\\min} \\approx \\mathbf{21.83\\text{ mW}}$ ($\\approx \\mathbf{13.39\\text{ dBm}}$), biên độ $A_{\\min} \\approx \\mathbf{147.74\\text{ mV}}$.</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>Bước 0 — Quy đổi mật độ tạp âm một phía:</b> $N_0 = 2 \\times (0.5 \\times 10^{-7}) = 10^{-7}\\text{ W/Hz}$.</p>
      <p><b>a) Tìm tốc độ bit cực đại khi $P_r = 15\\text{ mW} = 1.5 \\times 10^{-2}\\text{ W}$:</b></p>
      <p>Từ $P_b = Q\\!\\left(\\sqrt{\\dfrac{2P_r}{N_0 R_b}}\\right) \\le Q(z)$, do $Q(\\cdot)$ giảm đơn điệu nên $\\dfrac{2P_r}{N_0 R_b} \\ge z^2 \\iff R_b \\le \\dfrac{2P_r}{N_0 z^2}$:</p>
      <ul>
        <li><b>Trường hợp (i) $P_b \\le 10^{-4}$ ($z_4 = 3.719$):</b>
          $$R_{b,\\max}^{(4)} = \\frac{2 \\times 1.5 \\times 10^{-2}}{10^{-7} \\times (3.719)^2} = \\frac{3 \\times 10^5}{13.83096} \\approx 21\\,690.5\\text{ bit/s} \\approx \\mathbf{21.69\\text{ kb/s}}$$
          Băng thông Nyquist tối thiểu: $B_{\\min}^{(4)} = R_{b,\\max}^{(4)} / 2 \\approx \\mathbf{10.85\\text{ kHz}}$.</li>
        <li><b>Trường hợp (ii) $P_b \\le 10^{-5}$ ($z_5 = 4.265$):</b>
          $$R_{b,\\max}^{(5)} = \\frac{3 \\times 10^5}{(4.265)^2} = \\frac{3 \\times 10^5}{18.1902} \\approx 16\\,492.4\\text{ bit/s} \\approx \\mathbf{16.49\\text{ kb/s}}$$
          Băng thông Nyquist tối thiểu: $B_{\\min}^{(5)} = 16.4924 / 2 \\approx \\mathbf{8.25\\text{ kHz}}$.</li>
      </ul>
      <p><b>b) Tìm công suất và biên độ tối thiểu cho $R_b = 24\\text{ kb/s} = 2.4 \\times 10^4\\text{ bit/s}$, $P_b \\le 10^{-5}$:</b></p>
      <ul>
        <li>Năng lượng tối thiểu trên mỗi bit: $E_{b,\\min} = \\dfrac{z_5^2 N_0}{2} = \\dfrac{18.1902 \\times 10^{-7}}{2} \\approx 9.0951 \\times 10^{-7}\\text{ J}$ (tỉ số $E_b/N_0 = 9.095 \\leftrightarrow 9.59\\text{ dB}$).</li>
        <li>Công suất thu tối thiểu:
          $$P_{r,\\min} = E_{b,\\min} \\cdot R_b = 9.0951 \\times 10^{-7} \\times 2.4 \\times 10^4 \\approx 0.021828\\text{ W} = \\mathbf{21.83\\text{ mW}}$$
          Đổi sang $\\text{dBm}$: $P_{\\text{dBm}} = 10\\log_{10}(21.828) \\approx \\mathbf{13.39\\text{ dBm}}$.</li>
        <li>Với xung chữ nhật lưỡng cực $\\pm A$ độ rộng $T_b$ trên tải $1\\text{ }\\Omega$, công suất trung bình là $P_r = A^2 \\implies A_{\\min} = \\sqrt{0.021828} \\approx 0.14774\\text{ V} = \\mathbf{147.74\\text{ mV}}$.</li>
      </ul>
    `,
  },
  {
    id: 'TL-18',
    num: 18,
    slideId: '3',
    topicId: '3-1',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Slide 3 (Example 24) & Đề 01–04 UET (Câu 9)',
    title: 'Thuật toán Trực chuẩn hóa Gram–Schmidt cho Tập 4 Dạng sóng Xung & Xác định Số chiều N, d_min',
    statementHtml: `
      <p>Cho tập $M = 4$ dạng sóng tín hiệu xác định trên khoảng $[0, 3\\text{ s}]$ (chia thành 3 khe thời gian $[0,1), [1,2), [2,3]$):</p>
      <ul>
        <li>$s_1(t) = +2$ trên $[0, 2)$, bằng $0$ trên $[2, 3]$.</li>
        <li>$s_2(t) = +2$ trên $[0, 1)$, bằng $-2$ trên $[1, 2)$, bằng $0$ trên $[2, 3]$.</li>
        <li>$s_3(t) = 0$ trên $[0, 1)$, bằng $+2$ trên $[1, 3]$.</li>
        <li>$s_4(t) = +2$ trên $[0, 1)$, bằng $+4$ trên $[1, 2)$, bằng $+2$ trên $[2, 3]$.</li>
      </ul>
      <p><b>a)</b> Thực hiện thuật toán trực chuẩn hóa Gram–Schmidt theo thứ tự $s_1, s_2, s_3, s_4$ để tìm hệ hàm cơ sở trực chuẩn $\\{\\phi_k(t)\\}$ và xác định số chiều $N$ của không gian tín hiệu (cùng số bộ tương quan tối thiểu cần dùng tại máy thu).</p>
      <p><b>b)</b> Viết véc-tơ tọa độ $\\mathbf{s}_1, \\mathbf{s}_2, \\mathbf{s}_3, \\mathbf{s}_4$ trên hệ cơ sở vừa tìm được và tính khoảng cách Euclid tối thiểu $d_{\\min}$ của tập tín hiệu.</p>
    `,
    hintIdeaHtml: `
      <p>Biểu diễn mỗi hàm bậc thang hằng số trên 3 khe rộng $1\\text{ s}$ dưới dạng bộ ba biên độ: $s_1 \\equiv (2, 2, 0)$, $s_2 \\equiv (2, -2, 0)$, $s_3 \\equiv (0, 2, 2)$, $s_4 \\equiv (2, 4, 2)$ (tích phân $\\int_0^3 a(t)b(t)dt$ đúng bằng tích vô hướng của hai bộ ba này!). Chú ý cực kỳ thú vị ở bước 4: kiểm tra xem $s_4$ có phải bằng $s_1 + s_3$ không!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$\\phi_1 = \\dfrac{s_1}{\\|s_1\\|}$; $g_2 = s_2 - \\langle s_2, \\phi_1\\rangle\\phi_1$, $\\phi_2 = \\dfrac{g_2}{\\|g_2\\|}$.</li>
        <li>$g_3 = s_3 - \\langle s_3, \\phi_1\\rangle\\phi_1 - \\langle s_3, \\phi_2\\rangle\\phi_2$, $\\phi_3 = \\dfrac{g_3}{\\|g_3\\|}$.</li>
        <li>Nếu $g_4 \\equiv 0 \\implies s_4$ phụ thuộc tuyến tính vào $\\{\\phi_1, \\phi_2, \\phi_3\\}$, không sinh thêm hàm cơ sở mới!</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b></p>
      <ul>
        <li><b>a)</b> Số chiều $N = \\mathbf{3} < M = 4$ (chỉ cần $3$ bộ tương quan!): $\\phi_1(t) \\equiv \\big(\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}, 0\\big)$, $\\phi_2(t) \\equiv \\big(\\frac{1}{\\sqrt{2}}, -\\frac{1}{\\sqrt{2}}, 0\\big)$, $\\phi_3(t) \\equiv (0, 0, 1)$ (do $g_4(t) \\equiv 0$).</li>
        <li><b>b)</b> $\\mathbf{s}_1 = [2\\sqrt{2}, 0, 0]^T$, $\\mathbf{s}_2 = [0, 2\\sqrt{2}, 0]^T$, $\\mathbf{s}_3 = [\\sqrt{2}, -\\sqrt{2}, 2]^T$, $\\mathbf{s}_4 = [3\\sqrt{2}, -\\sqrt{2}, 2]^T$; khoảng cách tối thiểu $d_{\\min} = \\mathbf{2\\sqrt{2} \\approx 2.828}$.</li>
      </ul>
    `,
    solutionHtml: `
      <p><b>a) Trực chuẩn hóa Gram–Schmidt từng bước (biểu diễn dạng bộ 3 mức biên độ trên 3 khe rộng $1\\text{ s}$):</b></p>
      <ul>
        <li><b>Bước 1 (Xét $s_1 \\equiv (2, 2, 0)$):</b> Năng lượng $E_1 = \\int_0^3 s_1^2(t)dt = 2^2 + 2^2 + 0^2 = 8 \\implies \\|g_1\\| = \\sqrt{8} = 2\\sqrt{2}$.
          $$\\phi_1(t) = \\frac{s_1(t)}{2\\sqrt{2}} \\equiv \\left(\\frac{1}{\\sqrt{2}},\\; \\frac{1}{\\sqrt{2}},\\; 0\\right)$$</li>
        <li><b>Bước 2 (Xét $s_2 \\equiv (2, -2, 0)$):</b> Tính hệ số chiếu lên $\\phi_1$:
          $$c_{21} = \\langle s_2, \\phi_1 \\rangle = 2\\cdot\\frac{1}{\\sqrt{2}} + (-2)\\cdot\\frac{1}{\\sqrt{2}} + 0 = 0 \\quad (s_2 \\perp \\phi_1!)$$
          Do đó $g_2(t) = s_2(t) \\equiv (2, -2, 0)$, $\\|g_2\\| = \\sqrt{4 + 4} = 2\\sqrt{2}$:
          $$\\phi_2(t) = \\frac{g_2(t)}{2\\sqrt{2}} \\equiv \\left(\\frac{1}{\\sqrt{2}},\\; -\\frac{1}{\\sqrt{2}},\\; 0\\right)$$</li>
        <li><b>Bước 3 (Xét $s_3 \\equiv (0, 2, 2)$):</b>
          $$c_{31} = \\langle s_3, \\phi_1 \\rangle = 0 + \\frac{2}{\\sqrt{2}} + 0 = \\sqrt{2}; \\qquad c_{32} = \\langle s_3, \\phi_2 \\rangle = 0 - \\frac{2}{\\sqrt{2}} + 0 = -\\sqrt{2}$$
          Phần dư trực giao:
          $$g_3(t) = s_3 - \\sqrt{2}\\,\\phi_1 - (-\\sqrt{2})\\,\\phi_2 \\equiv (0, 2, 2) - (1, 1, 0) + (1, -1, 0) = (0, 0, 2)$$
          Chuẩn $\\|g_3\\| = \\sqrt{0 + 0 + 4} = 2 \\implies \\phi_3(t) = \\dfrac{g_3(t)}{2} \\equiv \\mathbf{(0,\\; 0,\\; 1)}$.</li>
        <li><b>Bước 4 (Xét $s_4 \\equiv (2, 4, 2)$):</b> Nhận thấy ngay $s_4(t) = s_1(t) + s_3(t)$ (hoặc tính hình chiếu $c_{41} = \\frac{2+4}{\\sqrt{2}} = 3\\sqrt{2}$, $c_{42} = \\frac{2-4}{\\sqrt{2}} = -\\sqrt{2}$, $c_{43} = 2 \\implies g_4 = (2,4,2) - (3,3,0) - (-1,1,0) - (0,0,2) = (0,0,0)$). Vì $g_4(t) \\equiv 0$, không sinh thêm hàm cơ sở thứ 4!</li>
      </ul>
      <p><b>Kết luận câu a:</b> Không gian tín hiệu có số chiều <b>$N = 3$</b> (máy thu tối ưu chỉ cần <b>$3$ bộ tương quan</b> cho $M = 4$ tín hiệu).</p>
      <p><b>b) Véc-tơ tọa độ và khoảng cách Euclid tối thiểu $d_{\\min}$:</b></p>
      <ul>
        <li>$\\mathbf{s}_1 = [2\\sqrt{2},\\; 0,\\; 0]^T$ ($E_1 = 8$)</li>
        <li>$\\mathbf{s}_2 = [0,\\; 2\\sqrt{2},\\; 0]^T$ ($E_2 = 8$)</li>
        <li>$\\mathbf{s}_3 = [\\sqrt{2},\\; -\\sqrt{2},\\; 2]^T$ ($E_3 = 2 + 2 + 4 = 8$)</li>
        <li>$\\mathbf{s}_4 = \\mathbf{s}_1 + \\mathbf{s}_3 = [3\\sqrt{2},\\; -\\sqrt{2},\\; 2]^T$ ($E_4 = 18 + 2 + 4 = 24$)</li>
      </ul>
      <p>Tính 6 khoảng cách đôi một giữa 4 điểm:</p>
      <ul>
        <li>$d_{12} = \\sqrt{(2\\sqrt{2})^2 + (-2\\sqrt{2})^2} = \\sqrt{16} = 4$.</li>
        <li>$d_{13} = \\|\\mathbf{s}_1 - \\mathbf{s}_3\\| = \\sqrt{(\\sqrt{2})^2 + (\\sqrt{2})^2 + (-2)^2} = \\sqrt{2 + 2 + 4} = \\sqrt{8} = 2\\sqrt{2}$.</li>
        <li>$d_{14} = \\|\\mathbf{s}_1 - (\\mathbf{s}_1 + \\mathbf{s}_3)\\| = \\|\\mathbf{s}_3\\| = \\sqrt{8} = 2\\sqrt{2}$.</li>
        <li>$d_{34} = \\|\\mathbf{s}_3 - (\\mathbf{s}_1 + \\mathbf{s}_3)\\| = \\|\\mathbf{s}_1\\| = \\sqrt{8} = 2\\sqrt{2}$.</li>
        <li>$d_{23} = \\sqrt{(-\\sqrt{2})^2 + (3\\sqrt{2})^2 + (-2)^2} = \\sqrt{2 + 18 + 4} = \\sqrt{24} = 2\\sqrt{6}$; $d_{24} = \\sqrt{18 + 18 + 4} = \\sqrt{40}$.</li>
      </ul>
      <p>Vậy khoảng cách Euclid nhỏ nhất là $d_{\\min} = \\min(4, 2\\sqrt{2}, 2\\sqrt{6}, \\sqrt{40}) = \\mathbf{2\\sqrt{2} \\approx 2.828}$.</p>
    `,
  },
  {
    id: 'TL-19',
    num: 19,
    slideId: '3',
    topicId: '3-4',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Đề Giữa kỳ Chính thức UET (Đề 02 & Đề 04 · Câu 10)',
    title: 'Phép Quay Ma trận 45° và Phép Tịnh tiến Chòm sao 2D: Tác động lên Năng lượng & Xác suất Lỗi',
    statementHtml: `
      <p>Cho chòm sao tín hiệu 2 chiều $\\mathcal{A}$ gồm $M = 4$ điểm đồng xác suất có tọa độ $(\\pm 1, \\pm 1)^T$. Người ta tạo chòm sao mới $\\mathcal{B}$ bằng cách quay mọi điểm của $\\mathcal{A}$ quanh gốc tọa độ một góc $45^\\circ$ cùng chiều kim đồng hồ (CW), sau đó tịnh tiến toàn bộ chòm sao đi một véc-tơ $\\mathbf{c} = [1, 1]^T$: $\\mathbf{s}_i^{(B)} = R_{\\text{CW}}(45^\\circ)\\,\\mathbf{s}_i^{(A)} + \\mathbf{c}$.</p>
      <p><b>a)</b> Viết ma trận quay $R_{\\text{CW}}(45^\\circ)$ và xác định tọa độ tường minh của 4 điểm thuộc chòm sao $\\mathcal{B}$.</p>
      <p><b>b)</b> Tính tỉ số năng lượng ký hiệu trung bình $\\dfrac{E_{s,B}}{E_{s,A}}$ và tỉ số khoảng cách Euclid tối thiểu $\\dfrac{d_{\\min,B}}{d_{\\min,A}}$. Khi truyền qua cùng kênh AWGN và tách sóng ML tối ưu, chòm sao nào tốt hơn về hiệu quả công suất (chênh lệch bao nhiêu dB)?</p>
    `,
    hintIdeaHtml: `
      <p>Kiểm tra dấu ma trận quay CW bằng véc-tơ đơn vị $[1, 0]^T \\to \\frac{1}{\\sqrt{2}}[1, -1]^T$. Nhớ định lý dời hình cứng: quay + tịnh tiến bảo toàn mọi khoảng cách nên $d_{\\min,B} = d_{\\min,A}$ (xác suất lỗi ML của hai chòm sao bằng hệt nhau!), còn vì trọng tâm chòm $\\mathcal{A}$ là $[0, 0]^T$, phép tịnh tiến $\\mathbf{c}$ làm năng lượng trung bình tăng thêm đúng $\\|\\mathbf{c}\\|^2$!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$R_{\\text{CW}}(\\theta) = \\begin{bmatrix}\\cos\\theta & \\sin\\theta \\\\ -\\sin\\theta & \\cos\\theta\\end{bmatrix} \\xrightarrow{\\theta=45^\\circ} \\dfrac{1}{\\sqrt{2}}\\begin{bmatrix}1 & 1 \\\\ -1 & 1\\end{bmatrix}$.</li>
        <li>Khi $\\bar{\\mathbf{s}}_A = \\mathbf{0}$: $E_{s,B} = E_{s,A} + \\|\\mathbf{c}\\|^2$; $d_{\\min,B} = d_{\\min,A}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) $R_{\\text{CW}} = \\dfrac{1}{\\sqrt{2}}\\begin{bmatrix}1 & 1 \\\\ -1 & 1\\end{bmatrix}$, 4 điểm của $\\mathcal{B}$ là $(1+\\sqrt{2}, 1)^T$, $(1-\\sqrt{2}, 1)^T$, $(1, 1+\\sqrt{2})^T$, $(1, 1-\\sqrt{2})^T$; (b) $\\dfrac{E_{s,B}}{E_{s,A}} = \\mathbf{2}$, $\\dfrac{d_{\\min,B}}{d_{\\min,A}} = \\mathbf{1}$; chòm $\\mathcal{A}$ tiết kiệm hơn chòm $\\mathcal{B}$ đúng <b>$3.01\\text{ dB}$</b> công suất phát cho cùng một xác suất lỗi!</p>
    `,
    solutionHtml: `
      <p><b>a) Ma trận quay cùng chiều kim đồng hồ $45^\\circ$ và tọa độ 4 điểm mới:</b></p>
      $$R_{\\text{CW}}(45^\\circ) = \\begin{bmatrix} \\cos 45^\\circ & \\sin 45^\\circ \\\\ -\\sin 45^\\circ & \\cos 45^\\circ \\end{bmatrix} = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 \\\\ -1 & 1 \\end{bmatrix}$$
      <p>Nhân $R_{\\text{CW}}$ với 4 điểm $(\\pm 1, \\pm 1)^T$ (biến hình vuông nghiêng thành hình thoi nằm trên hai trục tọa độ: $(\\pm\\sqrt{2}, 0)^T$ và $(0, \\pm\\sqrt{2})^T$) rồi cộng $\\mathbf{c} = [1, 1]^T$:</p>
      <ul>
        <li>$(1, 1)^T \\xrightarrow{R_{\\text{CW}}} (\\sqrt{2}, 0)^T \\xrightarrow{+\\mathbf{c}} \\mathbf{(1 + \\sqrt{2},\\; 1)^T}$</li>
        <li>$(-1, -1)^T \\xrightarrow{R_{\\text{CW}}} (-\\sqrt{2}, 0)^T \\xrightarrow{+\\mathbf{c}} \\mathbf{(1 - \\sqrt{2},\\; 1)^T}$</li>
        <li>$(-1, 1)^T \\xrightarrow{R_{\\text{CW}}} (0, \\sqrt{2})^T \\xrightarrow{+\\mathbf{c}} \\mathbf{(1,\\; 1 + \\sqrt{2})^T}$</li>
        <li>$(1, -1)^T \\xrightarrow{R_{\\text{CW}}} (0, -\\sqrt{2})^T \\xrightarrow{+\\mathbf{c}} \\mathbf{(1,\\; 1 - \\sqrt{2})^T}$</li>
      </ul>
      <p><b>b) Tỉ số năng lượng, tỉ số khoảng cách và so sánh hiệu quả công suất:</b></p>
      <ul>
        <li>Chòm $\\mathcal{A}$ có 4 điểm cách đều gốc tọa độ: $E_{s,A} = 1^2 + 1^2 = 2$, trọng tâm $\\bar{\\mathbf{s}}_A = [0, 0]^T$, và khoảng cách cạnh hình vuông $d_{\\min,A} = 2$.</li>
        <li>Do phép quay trực giao và phép tịnh tiến là các phép dời hình đẳng cự nên mọi khoảng cách đôi một giữa các điểm được bảo toàn:
          $$d_{\\min,B} = d_{\\min,A} = 2 \\implies \\frac{d_{\\min,B}}{d_{\\min,A}} = \\mathbf{1}$$</li>
        <li>Năng lượng trung bình của chòm $\\mathcal{B}$ (kiểm tra trực tiếp hoặc dùng định lý trọng tâm):
          $$E_{s,B} = E_{s,A} + \\|\\mathbf{c}\\|^2 = 2 + (1^2 + 1^2) = 4 \\implies \\frac{E_{s,B}}{E_{s,A}} = \\frac{4}{2} = \\mathbf{2}$$</li>
        <li><b>Kết luận kỹ thuật:</b> Vì hai chòm sao có hình học tương đối giống hệt nhau ($d_{\\min}$ và các miền Voronoi như nhau) nên chúng cho <b>cùng một xác suất lỗi ký hiệu $P_s$</b> trên kênh AWGN, nhưng chòm $\\mathcal{B}$ tiêu tốn gấp đôi công suất phát do lãng phí năng lượng vào thành phần tịnh tiến DC $\\mathbf{c} = [1,1]^T$. Vậy chòm $\\mathcal{A}$ ưu việt hơn chòm $\\mathcal{B}$ đúng $10\\log_{10}(2) \\approx \\mathbf{3.01\\text{ dB}}$!</li>
      </ul>
    `,
  },
  {
    id: 'TL-20',
    num: 20,
    slideId: '3',
    topicId: '3-4',
    difficulty: 'adv',
    diffLabel: 'Nâng cao',
    source: 'Đề Giữa kỳ Chính thức UET (Đề 01 & Đề 03 · Câu 10) & Proakis Bài tập Ch. 8',
    title: 'So sánh Hai Cấu hình Chòm sao 8-QAM (Lưới Chữ nhật vs. Hai Vòng tròn Lồng nhau 1 + √3)',
    statementHtml: `
      <p>Xét hai phương án thiết kế chòm sao $8$-QAM đồng xác suất có cùng khoảng cách Euclid tối thiểu giữa hai điểm lân cận là $d_{\\min} = 2a$:</p>
      <ul>
        <li><b>Chòm sao I (Lưới chữ nhật $2 \\times 4$):</b> Gồm 8 điểm có tọa độ $(\\pm a, \\pm a)$ và $(\\pm 3a, \\pm a)$.</li>
        <li><b>Chòm sao II (Ngôi sao hai vòng tròn — $(4,4)$ Star 8-QAM):</b> Vòng trong gồm 4 điểm $(\\pm a, \\pm a)$; vòng ngoài gồm 4 điểm nằm trên hai trục tọa độ $(\\pm b, 0)$ và $(0, \\pm b)$, trong đó bán kính $b > 0$ được chọn vừa đủ nhỏ nhất sao cho khoảng cách từ mọi điểm vòng ngoài tới điểm vòng trong gần nhất cũng bằng đúng $2a$.</li>
      </ul>
      <p><b>a)</b> Tìm giá trị $b$ theo $a$ của Chòm sao II.</p>
      <p><b>b)</b> Tính năng lượng trung bình trên mỗi bit $E_{b,\\text{I}}$ và $E_{b,\\text{II}}$ theo $a$. Chòm sao nào tiết kiệm công suất phát hơn và tiết kiệm được bao nhiêu $\\text{dB}$ ở vùng SNR cao? So sánh thêm với chòm sao 8-PSK chuẩn cùng $d_{\\min} = 2a$.</p>
    `,
    hintIdeaHtml: `
      <p>Ở câu (a), xét điểm vòng ngoài trên trục hoành dương $(b, 0)$ và điểm vòng trong góc phần tư thứ nhất $(a, a)$: cho bình phương khoảng cách $(b - a)^2 + (0 - a)^2 = (2a)^2 = 4a^2$ giải ra ngay $b = (1 + \\sqrt{3})a$! Ở câu (b), tính $E_s = \\frac{1}{8}\\sum(x_i^2 + y_i^2)$ rồi chia cho $\\log_2 8 = 3$ để ra $E_b$. Vì cả hai đã chuẩn hóa chung $d_{\\min} = 2a$, chòm nào có $E_b$ nhỏ hơn thì thắng!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Khoảng cách vòng ngoài – vòng trong: $(b - a)^2 + a^2 = 4a^2 \\implies b - a = \\sqrt{3}a$.</li>
        <li>Năng lượng bit: $E_b = \\dfrac{E_s}{3} = \\dfrac{1}{24}\\sum_{i=1}^8 (x_i^2 + y_i^2)$.</li>
        <li>Với 8-PSK có $d_{\\min} = 2R\\sin(\\pi/8) = 2a \\implies E_{s,\\text{8-PSK}} = R^2 = \\dfrac{a^2}{\\sin^2(\\pi/8)} = \\dfrac{2a^2}{1 - \\cos(\\pi/4)}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) $b = (1 + \\sqrt{3})a \\approx \\mathbf{2.732\\,a}$; (b) $E_{b,\\text{I}} = \\mathbf{2.00\\,a^2}$, $E_{b,\\text{II}} = \\dfrac{3 + \\sqrt{3}}{3}a^2 \\approx \\mathbf{1.577\\,a^2}$, $E_{b,\\text{8-PSK}} \\approx \\mathbf{2.276\\,a^2}$. <b>Chòm sao II $(1+\\sqrt{3})$ tối ưu nhất</b>: tiết kiệm <b>$1.03\\text{ dB}$</b> so với Chòm chữ nhật I và tiết kiệm <b>$1.59\\text{ dB}$</b> so với 8-PSK!</p>
    `,
    solutionHtml: `
      <p><b>a) Xác định bán kính vòng ngoài $b$ của Chòm sao II:</b></p>
      <ul>
        <li>Bốn điểm vòng trong $(\\pm a, \\pm a)$ tạo thành hình vuông cạnh $2a$ (khoảng cách gần nhất nội bộ vòng trong đã bằng $2a$).</li>
        <li>Xét điểm vòng ngoài $(b, 0)$ ($b > a$): hai điểm vòng trong gần nó nhất là $(a, a)$ và $(a, -a)$. Đặt khoảng cách này bằng $2a$:
          $$(b - a)^2 + (0 - a)^2 = (2a)^2 \\implies (b - a)^2 = 3a^2 \\implies b = \\mathbf{(1 + \\sqrt{3})a \\approx 2.732\\,a}$$
          <i>(Kiểm tra khoảng cách giữa hai điểm vòng ngoài kề nhau $(b,0)$ và $(0,b)$: $\\sqrt{2}b = \\sqrt{2}(1+\\sqrt{3})a \\approx 3.86a > 2a$, thỏa mãn $d_{\\min} = 2a$!).</i></li>
      </ul>
      <p><b>b) Tính $E_b$ và so sánh hiệu quả công suất:</b></p>
      <ul>
        <li><b>Chòm sao I (Chữ nhật $2\\times 4$):</b> Có 4 điểm trong với $x^2+y^2 = a^2+a^2 = 2a^2$ và 4 điểm ngoài với $x^2+y^2 = (3a)^2 + a^2 = 10a^2$:
          $$E_{s,\\text{I}} = \\frac{4(2a^2) + 4(10a^2)}{8} = 6a^2 \\implies E_{b,\\text{I}} = \\frac{E_{s,\\text{I}}}{3} = \\mathbf{2a^2}$$</li>
        <li><b>Chòm sao II (Hai vòng tròn $1+\\sqrt{3}$):</b> Có 4 điểm trong với $r_{\\text{in}}^2 = 2a^2$ và 4 điểm ngoài với $r_{\\text{out}}^2 = b^2 = (1 + \\sqrt{3})^2 a^2 = (4 + 2\\sqrt{3})a^2$:
          $$E_{s,\\text{II}} = \\frac{4(2a^2) + 4(4 + 2\\sqrt{3})a^2}{8} = (3 + \\sqrt{3})a^2 \\approx 4.732\\,a^2 \\implies E_{b,\\text{II}} = \\frac{3 + \\sqrt{3}}{3}a^2 \\approx \\mathbf{1.5774\\,a^2}$$</li>
        <li><b>Chòm sao 8-PSK chuẩn cùng $d_{\\min} = 2a$:</b> Bán kính vòng tròn $R$ thỏa $2R\\sin(\\pi/8) = 2a \\implies E_{s,\\text{8-PSK}} = R^2 = \\dfrac{a^2}{\\sin^2(22.5^\\circ)} = \\dfrac{2a^2}{1 - \\frac{\\sqrt{2}}{2}} = (4 + 2\\sqrt{2})a^2 \\approx 6.8284\\,a^2 \\implies E_{b,\\text{8-PSK}} \\approx \\mathbf{2.2761\\,a^2}$.</li>
        <li><b>Kết luận độ lợi công suất (cùng $d_{\\min} = 2a$):</b>
          <ul>
            <li>Chòm sao II tốt hơn Chòm chữ nhật I: $10\\log_{10}\\!\\left(\\dfrac{2}{1.5774}\\right) \\approx \\mathbf{+1.03\\text{ dB}}$.</li>
            <li>Chòm sao II tốt hơn 8-PSK chuẩn: $10\\log_{10}\\!\\left(\\dfrac{2.2761}{1.5774}\\right) \\approx \\mathbf{+1.59\\text{ dB}}$!</li>
          </ul>
        </li>
      </ul>
    `,
  },
];
