CH({
  id: 'c03', mod: 1, num: '3', title: 'Khung 4 bước cho buổi phỏng vấn',
  subtitle: 'Hiểu đề, phác thảo, đi sâu, tổng kết: một lộ trình cho 45 phút mơ hồ.',
  minutes: 14, level: 'Cơ bản',
  legend: [['ping', 'câu hỏi'], ['res', 'trả lời / phản hồi'], ['req', 'request'], ['write', 'ghi dữ liệu'], ['msg', 'job trong queue'], ['kill', 'tình huống lỗi']],
  goals: [
    ['Người phỏng vấn tìm tín hiệu gì', 2],
    ['Hỏi đúng để chốt phạm vi', 4],
    ['Phác thảo và xin đồng thuận', 6],
    ['Chọn chỗ đi sâu, giữ nhịp thời gian', 8],
    ['Kết bài: điểm nghẽn, lỗi, vận hành', 9],
    ['Chia 45 phút cho 4 bước', 11]
  ],
  scene: {
    chips: [
      { id: 'phase', label: 'Giai đoạn' },
      { id: 'budget', label: 'Nên dành' },
      { id: 'clock', label: 'Đã dùng' }
    ],
    nodes: {
      intv: { kind: 'device', at: [-20, 4], size: [4.4, 3.6, 0.9], screen: 'green', label: 'người phỏng vấn' },
      cand: { kind: 'device', at: [-7, 17], size: [4.4, 3.6, 0.9], label: 'bạn' },
      spec: { kind: 'box', at: [-8, 4], size: [2.6, 2.6, 2.2], tone: 'yellow', title: 'Spec', sub: 'yêu cầu' },
      app: { kind: 'device', at: [3, 11], size: [3.8, 3.2, 0.8], screen: 'blue', label: 'app' },
      api: { kind: 'box', at: [4, 4], size: [2.4, 2.4, 1.6], tone: 'green', title: 'API' },
      web: { kind: 'box', at: [5, -3], size: [2.6, 2.6, 2.6], tone: 'blue', title: 'Web', lines: 2 },
      db: { kind: 'cyl', at: [12, -8], r: 1.3, h: 2.2, tone: 'purple', title: 'DB', noteAt: 'bottom' },
      img: { kind: 'cyl', at: [15, 3], r: 1.3, h: 2.2, tone: 'purple', title: 'Ảnh', noteAt: 'left' },
      cache: { kind: 'box', at: [5, -17], size: [2.6, 2.6, 2.4], tone: 'yellow', title: 'Cache', sub: 'feed' },
      queue: { kind: 'box', at: [-5, -5], size: [3, 2, 1.4], tone: 'orange', title: 'Queue' },
      fan: { kind: 'box', at: [-5, -13], size: [2.6, 2.6, 2.2], tone: 'blue', title: 'Fanout', lines: 1 }
    },
    links: {
      qa: { from: 'cand', to: 'intv', style: 'dashed', both: true },
      note: { from: 'cand', to: 'spec', style: 'dashed' },
      a: { from: 'app', to: 'api' },
      w: { from: 'api', to: 'web' },
      d: { from: 'web', to: 'db' },
      i: { from: 'web', to: 'img' },
      c: { from: 'web', to: 'cache' },
      q: { from: 'web', to: 'queue' },
      f: { from: 'queue', to: 'fan' },
      fc: { from: 'fan', to: 'cache' }
    },
    steps: [
      {
        short: 'Bối cảnh', title: 'Đề bài mơ hồ là cố ý', chapter: ['Bắt đầu', 'sand'],
        body: '<p>Đề thường chỉ một câu: "thiết kế ứng dụng chia sẻ ảnh". Sản phẩm thật cần hàng trăm kỹ sư và nhiều năm; không ai mong bạn làm lại trong 45 phút.</p><p>Buổi phỏng vấn mô phỏng hai đồng nghiệp cùng gỡ một bài toán mở. Không có đáp án hoàn hảo. Điểm nằm ở quá trình: cách bạn thiết kế, bảo vệ lựa chọn và đón nhận góp ý.</p>',
        callout: { kind: 'insight', title: 'Ý chính', text: 'Bản thiết kế cuối ít quan trọng hơn con đường bạn đi tới nó.' },
        show: ['intv', 'cand'], focus: ['cand'],
        flows: [{ on: 'qa', kind: 'ping' }, { on: 'qa', kind: 'res', back: true }],
        chips: { phase: ['—'], budget: ['—'], clock: ['—'] }
      },
      {
        short: 'Tín hiệu', title: 'Người phỏng vấn tìm gì', chapter: ['Tư duy', 'blue'],
        body: '<p>Họ cần đủ <b>tín hiệu</b> để kết luận. Ngoài kỹ thuật: bạn có hợp tác tốt, giữ bình tĩnh khi bị ép, gỡ mơ hồ có cấu trúc, và đặt câu hỏi hay không.</p><p>Họ cũng soi <b>cờ đỏ</b>: <span class="term">over-engineering</span> (thiết kế phức tạp quá mức cần, mê sự "đẹp" mà quên đánh đổi và chi phí), cố chấp, nhìn vấn đề hẹp.</p>',
        callout: { kind: 'warn', title: 'Cờ đỏ phổ biến', text: 'Hệ thống thừa thành phần tốn tiền mỗi ngày nó chạy. Thiết kế vừa đủ cho yêu cầu luôn ghi điểm hơn.' },
        focus: ['intv'], notes: { intv: ['hợp tác? hỏi tốt?', 'info'] },
        flows: [{ on: 'qa', kind: 'ping' }, { on: 'qa', kind: 'res', back: true }]
      },
      {
        short: 'B1: Hỏi', title: 'Bước 1: hiểu đề, chốt phạm vi', chapter: ['Bước 1', 'violet'],
        body: '<p>Đừng trả lời ngay như thi đố vui. Lao vào giải khi chưa hiểu yêu cầu là cờ đỏ lớn và rất dễ thiết kế sai hệ thống.</p><p>Hỏi để chốt: làm những tính năng nào? bao nhiêu người dùng? tăng thế nào sau 3, 6, 12 tháng? công ty dùng công nghệ gì, có dịch vụ sẵn nào tận dụng được? Nếu được bảo "bạn tự giả định", hãy ghi giả định lên bảng.</p>',
        show: ['spec'], focus: ['spec'], notes: { intv: null },
        flows: [{ on: 'qa', kind: 'ping' }, { on: 'qa', kind: 'res', back: true }, { on: 'note', kind: 'write' }],
        chips: { phase: ['1 · phạm vi'], budget: ['3–10 phút'], clock: ['~8/45 phút'] }
      },
      {
        short: 'B1: Ví dụ', title: 'Ví dụ: hỏi gì cho app chia sẻ ảnh', chapter: ['Bước 1', 'violet'],
        body: '<p><b>Bạn:</b> Web hay mobile? <b>PV:</b> Cả hai.<br><b>Bạn:</b> Tính năng cốt lõi? <b>PV:</b> Đăng ảnh, xem feed của người mình theo dõi.<br><b>Bạn:</b> Feed theo thời gian hay xếp hạng? <b>PV:</b> Mới nhất trước.<br><b>Bạn:</b> Quy mô? <b>PV:</b> 100M DAU.<br><b>Bạn:</b> Có video không? <b>PV:</b> Chỉ ảnh.</p><p>Năm câu hỏi đã cắt bỏ cả video lẫn thuật toán xếp hạng: bài toán nhỏ đi một nửa.</p>',
        focus: ['spec'], notes: { spec: ['ảnh · feed · 100M DAU', 'ok'] },
        flows: [{ on: 'qa', kind: 'ping' }, { on: 'qa', kind: 'res', back: true }, { on: 'note', kind: 'write' }, { on: 'qa', kind: 'ping' }, { on: 'qa', kind: 'res', back: true }, { on: 'note', kind: 'write' }]
      },
      {
        short: 'B2: Phác', title: 'Bước 2: phác thảo và xin đồng thuận', chapter: ['Bước 2', 'violet'],
        body: '<p>Vẽ sơ đồ khối với các thành phần chính: client, API, web server, database, kho ảnh; thêm cache, CDN, queue khi cần. Đưa bản phác ra sớm và hỏi ý kiến; coi người phỏng vấn là đồng đội.</p><p>Ước lượng nhanh để xem bản phác có chịu nổi quy mô (hỏi trước họ có muốn bạn tính không). Vừa vẽ vừa nghĩ thành tiếng.</p>',
        show: ['app', 'api', 'web', 'db', 'img'], focus: ['api', 'web', 'db', 'img'],
        notes: { spec: null },
        flows: [{ on: 'a' }, { on: 'w' }, { on: 'd' }, { on: 'd', kind: 'res', back: true }, { on: 'w', kind: 'res', back: true }, { on: 'a', kind: 'res', back: true }],
        chips: { phase: ['2 · tổng thể'], budget: ['10–15 phút'], clock: ['~20/45 phút'] }
      },
      {
        short: 'B2: Luồng', title: 'Chạy thử bản phác bằng use case', chapter: ['Bước 2', 'violet'],
        body: '<p>Đi qua từng luồng cụ thể: <b>đăng ảnh</b> (ghi file vào kho ảnh, ghi bài vào DB) rồi <b>xem feed</b> (gom bài của người mình theo dõi, mới nhất trước). Chạy thử thường làm lộ trường hợp biên chưa nghĩ tới.</p><p>Có cần API và schema không? Tuỳ đề. Với đề rất rộng như "thiết kế Google Search" thì quá chi tiết; với đề hẹp như backend game nhiều người chơi thì nên có.</p>',
        focus: ['img', 'db'], notes: { img: ['đăng ảnh', 'info'], db: ['xem feed', 'info'] },
        flows: [{ on: 'a' }, { on: 'w' }, [{ on: 'i', kind: 'write' }, { on: 'd', kind: 'write' }], { on: 'a', kind: 'res', back: true }, { on: 'a' }, { on: 'w' }, { on: 'd' }, { on: 'd', kind: 'res', back: true }, { on: 'a', kind: 'res', back: true }]
      },
      {
        short: 'B3: Đi sâu', title: 'Bước 3: đi sâu vào phần quan trọng', chapter: ['Bước 3', 'violet'],
        body: '<p>Lúc này hai bên đã chốt phạm vi, có bản phác, có góp ý. Cùng người phỏng vấn chọn thành phần cần đào. Có người muốn ở tầng tổng thể; với ứng viên senior, họ hay hỏi hiệu năng, điểm nghẽn, ước lượng tài nguyên.</p><p>Ở đây: feed của người có hàng triệu follower. Đẩy bài vào feed từng người ngay lúc đăng (qua queue và worker) hay gom lúc đọc? Đề khác có điểm nóng khác: rút gọn URL là hàm băm, chat là độ trễ và trạng thái online.</p>',
        show: ['cache', 'queue', 'fan'], focus: ['queue', 'fan', 'cache'],
        notes: { img: null, db: null, cache: ['feed dựng sẵn', 'ok'] },
        flows: [{ on: 'a' }, { on: 'w' }, { on: 'q', kind: 'msg' }, { on: 'f', kind: 'msg' }, { on: 'fc', kind: 'write' }, { on: 'a' }, { on: 'w' }, { on: 'c', kind: 'ping' }, { on: 'c', kind: 'res', back: true }, { on: 'a', kind: 'res', back: true }],
        chips: { phase: ['3 · đi sâu'], budget: ['10–25 phút'], clock: ['~40/45 phút'] }
      },
      {
        short: 'B3: Nhịp', title: 'Đừng sa vào chi tiết vô ích', chapter: ['Bước 3', 'violet'],
        body: '<p>Thời gian ít, nên mỗi phút phải tạo ra tín hiệu. Giảng kỹ thuật toán xếp hạng nội bộ của một công ty nào đó tốn nhiều phút mà không chứng minh bạn thiết kế được hệ thống lớn.</p><p>Chọn phần rủi ro nhất trước, nói vì sao chọn nó, nêu đánh đổi, rồi hỏi người phỏng vấn có muốn đi tiếp hướng này không.</p>',
        callout: { kind: 'tip', title: 'Hai phương án', text: 'Khi có thể, đưa ra hai cách và so sánh. Ví dụ: đẩy feed lúc ghi thì đọc nhanh nhưng tốn công với người nổi tiếng; gom lúc đọc thì ngược lại.' },
        focus: ['fan'], notes: { cache: null, fan: ['đẩy lúc ghi?', 'warn'] },
        flows: [{ on: 'qa', kind: 'ping' }, { on: 'qa', kind: 'res', back: true }, { on: 'q', kind: 'msg' }, { on: 'f', kind: 'msg' }, { on: 'fc', kind: 'write' }]
      },
      {
        short: 'B4: Kết', title: 'Bước 4: tổng kết và mở rộng', chapter: ['Bước 4', 'violet'],
        body: '<p>Đừng bao giờ nói thiết kế đã hoàn hảo; luôn có chỗ cải thiện, và đây là lúc thể hiện tư duy phản biện. Tóm tắt lại thiết kế, nhất là khi bạn đã đưa nhiều phương án.</p><p>Hướng nên bàn: điểm nghẽn và cách gỡ; lỗi như server chết, mất mạng; vận hành: metric, log, cách rollout; scale tiếp từ 1M lên 10M người dùng; và việc sẽ làm nếu có thêm thời gian.</p>',
        focus: ['db'], notes: { fan: null, db: ['DB chết thì sao?', 'bad'] },
        flows: [{ on: 'a' }, { on: 'w' }, { on: 'd', kind: 'kill' }, { on: 'qa', kind: 'ping' }, { on: 'qa', kind: 'res', back: true }],
        chips: { phase: ['4 · tổng kết'], budget: ['3–5 phút'], clock: ['45/45 phút', 'good'] }
      },
      {
        short: 'Nên, không', title: 'Nên và không nên', chapter: ['Tư duy', 'blue'],
        body: '<table class="compare"><thead><tr><th>Nên</th><th>Không nên</th></tr></thead><tbody><tr><td>Hỏi lại cho rõ, đừng tin giả định của mình là đúng</td><td>Lao vào giải khi chưa rõ yêu cầu</td></tr><tr><td>Nghĩ thành tiếng, xin góp ý sớm và thường xuyên</td><td>Im lặng suy nghĩ một mình</td></tr><tr><td>Tổng thể trước, rồi đi sâu phần quan trọng nhất</td><td>Đào sâu một khối ngay từ đầu</td></tr><tr><td>Bí thì xin gợi ý; không bỏ cuộc</td><td>Coi là xong khi vẽ xong; chỉ xong khi người phỏng vấn nói xong</td></tr></tbody></table>',
        focus: ['cand', 'intv'], notes: { db: null },
        flows: [{ on: 'qa', kind: 'ping' }, { on: 'qa', kind: 'res', back: true }, { on: 'qa', kind: 'ping' }, { on: 'qa', kind: 'res', back: true }]
      },
      {
        short: 'Tổng kết', title: 'Lộ trình 45 phút', chapter: ['Tổng kết', 'ink'],
        body: '<ul class="takeaways"><li>Buổi phỏng vấn là làm việc nhóm với đề mở: quá trình quan trọng hơn đáp án.</li><li>Bước 1, hiểu đề và chốt phạm vi: 3–10 phút.</li><li>Bước 2, phác thảo và xin đồng thuận: 10–15 phút.</li><li>Bước 3, đi sâu phần quan trọng: 10–25 phút.</li><li>Bước 4, tổng kết, điểm nghẽn, lỗi, vận hành: 3–5 phút.</li><li>Tránh over-engineering; luôn nêu đánh đổi.</li></ul>',
        callout: { kind: 'next', title: 'Bài sau', text: 'Dùng khung 4 bước cho bài đầu tiên: thiết kế rate limiter.' },
        focus: [],
        flows: [{ on: 'qa', kind: 'ping' }, { on: 'note', kind: 'write' }, { on: 'a' }, { on: 'w' }, { on: 'c', kind: 'ping' }, { on: 'c', kind: 'res', back: true }, { on: 'a', kind: 'res', back: true }]
      }
    ]
  }
})
