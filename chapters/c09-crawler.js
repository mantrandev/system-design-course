CH({
  id: 'c09', mod: 3, num: '9', title: 'Thiết kế web crawler',
  subtitle: 'Một vòng lặp tải, tách link, lọc trùng, cộng thêm luật lịch sự và ưu tiên để chạy ở quy mô tỷ trang.',
  minutes: 20, level: 'Nâng cao',
  legend: [['req', 'request'], ['res', 'trang tải về'], ['msg', 'URL'], ['write', 'lưu'], ['ping', 'tra cứu'], ['fail', 'bị loại']],
  goals: [
    ['Ước lượng 400 trang/s và 30 PB', 2],
    ['Các thành phần và vòng lặp crawl', 5],
    ['Vì sao BFS thuần không đủ', 6],
    ['Frontier: lịch sự, ưu tiên, độ tươi', 8],
    ['Tối ưu downloader và robots.txt', 9],
    ['Bền, dễ mở rộng, tránh bẫy', 11]
  ],
  scene: {
    chips: [
      { id: 'qps', label: 'Trang / giây' },
      { id: 'store', label: 'Lưu 5 năm' },
      { id: 'dup', label: 'Trang trùng' },
      { id: 'host', label: 'Request mỗi host' }
    ],
    nodes: {
      seed: { kind: 'box', at: [-19, 3], size: [2.4, 2.4, 1.6], tone: 'slab', title: 'Seed' },
      robots: { kind: 'box', at: [-19, 3], size: [2.4, 2.4, 1.8], tone: 'yellow', title: 'Robots' },
      frontier: { kind: 'box', at: [-11, 11], size: [3.2, 2.2, 1.6], tone: 'orange', title: 'URLs', label: 'URL frontier' },
      ustore: { kind: 'cyl', at: [-4, 18], r: 1.3, h: 2, tone: 'purple', title: 'URL DB' },
      dns: { kind: 'box', at: [-12, -4], size: [2.4, 2.4, 1.8], tone: 'yellow', title: 'DNS' },
      dl: { kind: 'box', at: [-4, 4], size: [2.6, 2.6, 2.4], tone: 'blue', title: 'Tải', lines: 2, label: 'downloader' },
      useen: { kind: 'box', at: [3, 11], size: [2.4, 2.4, 1.8], tone: 'yellow', title: 'Đã có?', label: 'URL seen' },
      web: { kind: 'box', at: [-5, -11], size: [2.6, 2.6, 2], tone: 'rose', title: 'Web' },
      parser: { kind: 'box', at: [3, -3], size: [2.6, 2.6, 2.2], tone: 'blue', title: 'Parse', lines: 1 },
      filt: { kind: 'box', at: [10, 4], size: [2.4, 2.4, 1.8], tone: 'green', title: 'Lọc', label: 'URL filter' },
      store: { kind: 'cyl', at: [2, -18], r: 1.4, h: 2.2, tone: 'purple', title: 'HTML', noteAt: 'left' },
      cseen: { kind: 'box', at: [10, -10], size: [2.4, 2.4, 1.8], tone: 'yellow', title: 'Trùng?', label: 'content seen' },
      ext: { kind: 'box', at: [17, -3], size: [2.6, 2.6, 2.2], tone: 'blue', title: 'Links', lines: 1, label: 'extractor' },
      png: { kind: 'box', at: [10, -3], size: [2, 2, 1.4], tone: 'blue', title: 'PNG' },
      prior: { kind: 'box', at: [-12, 12], size: [2.6, 2.6, 2.2], tone: 'blue', title: 'Prio', lines: 1, label: 'prioritizer' },
      f1: { kind: 'box', at: [-12, -1], size: [2.8, 1.6, 1.2], tone: 'orange', title: 'Cao' },
      f2: { kind: 'box', at: [-6.5, 6.5], size: [2.8, 1.6, 1.2], tone: 'orange', title: 'Vừa' },
      f3: { kind: 'box', at: [-1, 12], size: [2.8, 1.6, 1.2], tone: 'orange', title: 'Thấp' },
      router: { kind: 'box', at: [-0.5, 0.5], size: [2.6, 2.6, 1.8], tone: 'green', title: 'Router' },
      map: { kind: 'box', at: [-7, -6], size: [2.4, 2.4, 1.6], tone: 'yellow', title: 'Map', label: 'host → hàng' },
      b1: { kind: 'box', at: [-0.5, -10.5], size: [2.8, 1.6, 1.2], tone: 'orange', title: 'a.com' },
      b2: { kind: 'box', at: [5, -5], size: [2.8, 1.6, 1.2], tone: 'orange', title: 'b.org' },
      b3: { kind: 'box', at: [10.5, 0.5], size: [2.8, 1.6, 1.2], tone: 'orange', title: 'c.vn' },
      w1: { kind: 'box', at: [5, -16], size: [2.2, 2.2, 1.8], tone: 'blue', title: 'W1' },
      w2: { kind: 'box', at: [10.5, -10.5], size: [2.2, 2.2, 1.8], tone: 'blue', title: 'W2' },
      w3: { kind: 'box', at: [16, -5], size: [2.2, 2.2, 1.8], tone: 'blue', title: 'W3' }
    },
    links: {
      sf: { from: 'seed', to: 'frontier' },
      fd: { from: 'frontier', to: 'dl' },
      dd: { from: 'dl', to: 'dns', style: 'dashed', both: true },
      dr: { from: 'dl', to: 'robots', style: 'dashed' },
      dw: { from: 'dl', to: 'web', labelAt: 0.58 },
      dp: { from: 'dl', to: 'parser' },
      pc: { from: 'parser', to: 'cseen' },
      cs: { from: 'cseen', to: 'store' },
      ce: { from: 'cseen', to: 'ext' },
      cp: { from: 'cseen', to: 'png', style: 'dashed' },
      ef: { from: 'ext', to: 'filt' },
      fu: { from: 'filt', to: 'useen' },
      uf: { from: 'useen', to: 'frontier' },
      uu: { from: 'useen', to: 'ustore' },
      pf1: { from: 'prior', to: 'f1' },
      pf2: { from: 'prior', to: 'f2' },
      pf3: { from: 'prior', to: 'f3' },
      f1r: { from: 'f1', to: 'router' },
      f2r: { from: 'f2', to: 'router' },
      f3r: { from: 'f3', to: 'router' },
      rm: { from: 'router', to: 'map', style: 'dashed', both: true },
      rb1: { from: 'router', to: 'b1' },
      rb2: { from: 'router', to: 'b2' },
      rb3: { from: 'router', to: 'b3' },
      bw1: { from: 'b1', to: 'w1' },
      bw2: { from: 'b2', to: 'w2' },
      bw3: { from: 'b3', to: 'w3' }
    },
    steps: [
      {
        short: 'Yêu cầu', title: 'Tải trang, nhặt link, lặp lại', chapter: ['Yêu cầu', 'sand'],
        body: '<p><span class="term">Web crawler</span> (con bọ web) bắt đầu từ vài URL, tải trang, nhặt link trong trang, rồi tải tiếp các link đó. Dùng để lập chỉ mục cho máy tìm kiếm, lưu trữ web, khai phá dữ liệu, hay dò vi phạm bản quyền.</p><p>Phạm vi chốt: phục vụ máy tìm kiếm; 1 tỷ trang HTML mỗi tháng; tính cả trang mới và trang vừa sửa; lưu 5 năm; bỏ qua trang trùng nội dung.</p>',
        callout: { kind: 'insight', title: 'Bốn đức tính', text: 'Co giãn (chạy song song), bền (web đầy HTML hỏng và bẫy), lịch sự (không dồn request vào một site), dễ mở rộng (thêm loại nội dung mà không làm lại).' },
        show: ['seed', 'frontier', 'dl', 'web'], focus: ['dl'],
        flows: [{ on: 'sf', kind: 'msg' }, { on: 'fd', kind: 'msg' }, { on: 'dw' }, { on: 'dw', kind: 'res', back: true }],
        chips: { qps: ['—'], store: ['—'], dup: ['—'], host: ['—'] }
      },
      {
        short: 'Ước lượng', title: 'Ước lượng tải và dung lượng', chapter: ['Yêu cầu', 'sand'],
        body: '<p>1 tỷ trang / 30 ngày / 86400 giây ≈ <b>400 trang/s</b>. Lúc cao điểm lấy gấp đôi: khoảng <b>800 trang/s</b>.</p><p>Trang trung bình 500 KB: 1 tỷ × 500 KB = <b>500 TB mỗi tháng</b>. Giữ 5 năm: 500 TB × 12 × 5 = <b>30 PB</b>. Không máy nào chứa nổi: kho lưu trữ phải phân tán ngay từ đầu.</p>',
        callout: { kind: 'tip', title: 'Mẹo', text: 'Ghi các giả định lên bảng trước khi tính, để người phỏng vấn sửa sớm nếu khác ý.' },
        focus: ['dl'],
        notes: { dw: ['~400 trang/s', 'info'] },
        flows: [{ on: 'fd', kind: 'msg' }, [{ on: 'dw' }, { on: 'dw', ms: 900 }], [{ on: 'dw', kind: 'res', back: true }, { on: 'dw', kind: 'res', back: true, ms: 900 }]],
        chips: { qps: ['~400 /s'], store: ['30 PB', 'warn'] }
      },
      {
        short: 'Tải trang', title: 'Seed, frontier, downloader, parser', chapter: ['Thiết kế', 'blue'],
        body: '<p><b>Seed URL</b> là điểm xuất phát: chia web theo quốc gia hoặc chủ đề, rồi chọn trang có nhiều link đi ra. <b>URL frontier</b> giữ URL chờ tải; tạm coi là hàng đợi FIFO.</p><p><b>Downloader</b> lấy URL từ frontier, hỏi <b>DNS resolver</b> đổi tên miền ra IP, rồi tải trang. <b>Content parser</b> kiểm tra trang có hỏng không. Nó tách riêng để không làm chậm việc tải.</p>',
        changes: [['+', 'DNS resolver'], ['+', 'Content parser']],
        show: ['dns', 'parser'], focus: ['dns', 'parser'],
        notes: { dw: null },
        flows: [{ on: 'sf', kind: 'msg' }, { on: 'fd', kind: 'msg' }, { on: 'dd', kind: 'ping' }, { on: 'dd', kind: 'res', back: true }, { on: 'dw' }, { on: 'dw', kind: 'res', back: true }, { on: 'dp', kind: 'res' }]
      },
      {
        short: 'Lọc trùng', title: 'Content seen: bỏ trang trùng nội dung', chapter: ['Thiết kế', 'blue'],
        body: '<p>Gần 30% trang trên web là nội dung lặp lại ở URL khác. <b>Content seen?</b> chặn chúng: không so từng ký tự mà so <b>hash</b> của hai trang, nhanh hơn rất nhiều.</p><p>Trang mới thì vào <b>content storage</b>: phần lớn nằm trên đĩa vì quá lớn, trang hay đọc giữ trong RAM để giảm độ trễ. Trang trùng thì bỏ luôn.</p>',
        changes: [['+', 'Content seen?'], ['+', 'Kho HTML']],
        show: ['cseen', 'store'], focus: ['cseen'],
        notes: { cseen: ['so hash', 'info'] },
        flows: [{ on: 'fd', kind: 'msg' }, { on: 'dw' }, { on: 'dw', kind: 'res', back: true }, { on: 'dp', kind: 'res' }, { on: 'pc', kind: 'res' }, { on: 'cs', kind: 'write' }, { wait: 300 }, { on: 'dp', kind: 'res' }, { on: 'pc', kind: 'fail' }],
        chips: { dup: ['~29% bị bỏ', 'good'] }
      },
      {
        short: 'Vòng lặp', title: 'Tách link, lọc, rồi quay về frontier', chapter: ['Thiết kế', 'blue'],
        body: '<p><b>URL extractor</b> nhặt link trong trang, đổi đường dẫn tương đối thành URL đầy đủ. <b>URL filter</b> bỏ loại file không cần, link lỗi, site trong danh sách đen. <b>URL seen?</b> (thường là Bloom filter hoặc hash table) loại URL đã tải hoặc đã nằm trong frontier.</p><p>Nhờ vậy không tải lại, không lặp vô hạn. URL thật sự mới mới vào frontier và vòng lặp tiếp tục.</p>',
        changes: [['+', 'Extractor, filter'], ['+', 'URL seen?, URL DB']],
        show: ['ext', 'filt', 'useen', 'ustore'], focus: ['ext', 'filt', 'useen'],
        notes: { cseen: null },
        flows: [{ on: 'pc', kind: 'res' }, { on: 'ce', kind: 'res' }, { on: 'ef', kind: 'msg' }, { on: 'fu', kind: 'msg' }, { on: 'uu', kind: 'ping' }, { on: 'uu', kind: 'res', back: true }, { on: 'uf', kind: 'msg' }, { on: 'fd', kind: 'msg' }]
      },
      {
        short: 'BFS', title: 'BFS thuần: bất lịch sự và không ưu tiên', chapter: ['Đào sâu', 'violet'],
        body: '<p>Web là đồ thị có hướng: trang là đỉnh, link là cạnh. DFS dễ lún sâu vô tận, nên crawler duyệt <b>BFS</b> bằng hàng đợi FIFO.</p><p>BFS thuần có hai lỗi. Link trong một trang phần lớn trỏ về cùng host, nên crawler dồn request vào một site: <b>bất lịch sự</b>, trông như tấn công DoS. Và mọi URL được coi như nhau, trong khi trang chủ một hãng lớn đáng tải trước một bài đăng ngẫu nhiên trên diễn đàn.</p>',
        focus: ['frontier', 'web'],
        notes: { frontier: ['a.com ×5 liên tiếp', 'bad'], web: ['a.com quá tải', 'bad'] },
        flows: [{ on: 'fd', kind: 'msg' }, [{ on: 'dw', ms: 700 }, { on: 'dw', ms: 900 }, { on: 'dw', ms: 1100 }, { on: 'dw', ms: 1300 }], { on: 'dw', kind: 'fail', back: true }],
        chips: { host: ['dồn dập', 'bad'] }
      },
      {
        short: 'Lịch sự', title: 'Frontier: mỗi host một hàng đợi', chapter: ['Đào sâu', 'violet'],
        body: '<p>Quy tắc: mỗi lúc chỉ tải một trang từ một host, giữa hai lần có nghỉ. <b>Router</b> tra <b>bảng ánh xạ</b> host → hàng đợi rồi bỏ URL vào đúng hàng. Mỗi hàng (<span class="term">back queue</span>) chỉ chứa URL của một host.</p><p>Mỗi worker gắn với một hàng, tải lần lượt từng URL và chờ một chút giữa hai lần. Nhờ vậy host nào cũng chỉ có một worker gõ cửa.</p>',
        changes: [['+', 'Router + bảng host → hàng'], ['+', 'Back queues, worker']],
        hide: ['seed', 'frontier', 'dl', 'web', 'dns', 'parser', 'cseen', 'store', 'ext', 'filt', 'useen', 'ustore'],
        show: ['router', 'map', 'b1', 'b2', 'b3', 'w1', 'w2', 'w3'], focus: ['b1', 'b2', 'b3'],
        notes: { frontier: null, web: null },
        flows: [{ on: 'rm', kind: 'ping' }, { on: 'rm', kind: 'res', back: true }, [{ on: 'rb1', kind: 'msg' }, { on: 'rb2', kind: 'msg' }, { on: 'rb3', kind: 'msg' }], [{ on: 'bw1', kind: 'msg' }, { on: 'bw2', kind: 'msg' }, { on: 'bw3', kind: 'msg' }], { wait: 500 }, [{ on: 'bw1', kind: 'msg' }, { on: 'bw2', kind: 'msg' }, { on: 'bw3', kind: 'msg' }]],
        chips: { host: ['1, có nghỉ', 'good'] }
      },
      {
        short: 'Ưu tiên', title: 'Ưu tiên, độ tươi và nơi lưu frontier', chapter: ['Đào sâu', 'violet'],
        body: '<p><b>Prioritizer</b> chấm điểm URL theo PageRank, lưu lượng site, tần suất cập nhật, rồi bỏ vào <span class="term">front queue</span> đúng mức. Hàng ưu tiên cao được chọn thường hơn. Front lo ưu tiên, back lo lịch sự.</p><p><b>Độ tươi</b>: tải lại định kỳ; trang quan trọng hoặc hay đổi thì tải lại thường hơn. Frontier có thể giữ hàng trăm triệu URL: phần lớn nằm trên đĩa, chỉ có buffer trong RAM cho đầu và đuôi hàng đợi.</p>',
        changes: [['+', 'Prioritizer'], ['+', 'Front queues theo mức']],
        show: ['prior', 'f1', 'f2', 'f3'], focus: ['prior', 'f1'],
        flows: [[{ on: 'pf1', kind: 'msg' }, { on: 'pf3', kind: 'msg' }], { on: 'pf2', kind: 'msg' }, { on: 'f1r', kind: 'msg' }, { on: 'rb2', kind: 'msg' }, { on: 'f1r', kind: 'msg' }, { on: 'rb1', kind: 'msg' }, { on: 'f2r', kind: 'msg' }, { on: 'rb3', kind: 'msg' }, [{ on: 'bw1', kind: 'msg' }, { on: 'bw2', kind: 'msg' }, { on: 'bw3', kind: 'msg' }]]
      },
      {
        short: 'Tải nhanh', title: 'Downloader: robots.txt và tăng tốc', chapter: ['Đào sâu', 'violet'],
        body: '<p><span class="term">robots.txt</span> là file site dùng để nói crawler được tải trang nào. Đọc nó trước khi tải, và cache lại để khỏi tải file này mỗi lần.</p><p>Tăng tốc: chia URL cho nhiều máy, mỗi máy nhiều luồng; tự giữ <b>DNS cache</b> vì mỗi lần hỏi DNS mất 10–200 ms và hay chặn luồng; đặt máy crawl gần site theo địa lý; đặt <b>timeout ngắn</b> để không chờ server chậm.</p>',
        changes: [['+', 'Cache robots.txt'], ['~', 'DNS có cache riêng']],
        hide: ['prior', 'f1', 'f2', 'f3', 'router', 'map', 'b1', 'b2', 'b3', 'w1', 'w2', 'w3'],
        show: ['robots', 'frontier', 'dl', 'web', 'dns', 'parser', 'cseen', 'store', 'ext', 'filt', 'useen', 'ustore'], focus: ['robots', 'dns'],
        notes: { dns: ['cache · cron làm mới', 'ok'], dw: ['N máy × M luồng', 'info'] },
        flows: [{ on: 'fd', kind: 'msg' }, [{ on: 'dr', kind: 'ping' }, { on: 'dd', kind: 'ping' }], [{ on: 'dr', kind: 'res', back: true }, { on: 'dd', kind: 'res', back: true }], { on: 'dw' }, { on: 'dw', kind: 'res', back: true }, { on: 'dp', kind: 'res' }],
        chips: { qps: ['800 /s đỉnh', 'good'] }
      },
      {
        short: 'Bền, mở rộng', title: 'Bền và dễ cắm thêm module', chapter: ['Đào sâu', 'violet'],
        body: '<p><b>Bền</b>: chia URL cho downloader bằng consistent hashing để thêm bớt máy dễ; lưu trạng thái crawl để sập thì chạy tiếp từ chỗ dừng; bắt lỗi cẩn thận thay vì để cả hệ sập; kiểm tra dữ liệu vào.</p><p><b>Dễ mở rộng</b>: mỗi loại nội dung là một module cắm vào. Muốn tải ảnh PNG thì cắm module PNG; muốn dò vi phạm bản quyền thì cắm module giám sát web. Phần lõi không đổi.</p>',
        changes: [['+', 'Module PNG cắm thêm']],
        show: ['png'], focus: ['png'],
        notes: { dns: null, dw: null },
        flows: [{ on: 'fd', kind: 'msg' }, { on: 'dw' }, { on: 'dw', kind: 'res', back: true }, { on: 'dp', kind: 'res' }, { on: 'pc', kind: 'res' }, [{ on: 'cp', kind: 'res' }, { on: 'ce', kind: 'res' }]]
      },
      {
        short: 'Bẫy', title: 'Nội dung trùng, bẫy nhện, nhiễu', chapter: ['Đào sâu', 'violet'],
        body: '<p><b>Trùng</b>: hash hoặc checksum phát hiện. <span class="term">Spider trap</span> (bẫy nhện) là trang sinh URL vô hạn, như <code>/foo/bar/foo/bar/…</code>. Giới hạn độ dài URL giúp một phần; site có số trang bất thường thì người kiểm tra tay rồi chặn hoặc thêm luật lọc. <b>Nhiễu</b> như quảng cáo, đoạn code, URL spam thì bỏ khi có thể.</p>',
        callout: { kind: 'tip', title: 'Nếu còn thời gian', text: 'Render phía server cho trang sinh link bằng JavaScript; lọc trang spam; replication và sharding cho tầng dữ liệu; server stateless để scale ngang; analytics.' },
        hide: ['png'], focus: ['filt'],
        notes: { filt: ['URL quá dài → bỏ', 'warn'], cseen: ['hash trùng → bỏ', 'warn'] },
        flows: [{ on: 'pc', kind: 'res' }, { on: 'ce', kind: 'res' }, { on: 'ef', kind: 'msg' }, { on: 'fu', kind: 'fail' }, { wait: 300 }, { on: 'ef', kind: 'msg' }, { on: 'fu', kind: 'msg' }, { on: 'uf', kind: 'msg' }]
      },
      {
        short: 'Tổng kết', title: 'Crawler tốt trong một trang', chapter: ['Tổng kết', 'ink'],
        body: '<ul class="takeaways"><li>~400 trang/s, đỉnh 800; 30 PB cho 5 năm.</li><li>Vòng lặp: frontier → tải → parse → lọc trùng → tách link → lọc URL → frontier.</li><li>Content seen so hash; URL seen dùng Bloom filter hoặc hash table.</li><li>BFS, nhưng frontier phải lo lịch sự (back queue theo host) và ưu tiên (front queue).</li><li>Tải lại theo lịch sử cập nhật để giữ độ tươi.</li><li>Cache robots.txt và DNS, timeout ngắn, crawl gần site.</li><li>Consistent hashing, lưu trạng thái, module cắm thêm, chặn spider trap.</li></ul>',
        callout: { kind: 'next', title: 'Bài sau', text: 'Hệ thống thông báo: gửi push, SMS, email cho hàng triệu người.' },
        focus: [], notes: { filt: null, cseen: null },
        flows: [{ on: 'fd', kind: 'msg' }, { on: 'dw' }, { on: 'dw', kind: 'res', back: true }, { on: 'dp', kind: 'res' }, { on: 'pc', kind: 'res' }, [{ on: 'cs', kind: 'write' }, { on: 'ce', kind: 'res' }], { on: 'ef', kind: 'msg' }, { on: 'fu', kind: 'msg' }, { on: 'uf', kind: 'msg' }]
      }
    ]
  }
})
