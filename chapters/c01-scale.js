CH({
  id: 'c01', mod: 1, num: '1', title: 'Từ 1 máy chủ tới hàng triệu người dùng',
  subtitle: 'Mỗi bước giải quyết đúng một điểm nghẽn, rồi lộ ra điểm nghẽn tiếp theo.',
  minutes: 18, level: 'Cơ bản',
  legend: [['req', 'request'], ['res', 'response'], ['write', 'ghi dữ liệu'], ['msg', 'message / sao chép'], ['ping', 'tra cứu']],
  goals: [
    ['Vì sao tách web tier và data tier', 2],
    ['Load balancer gỡ điểm hỏng duy nhất ở web tier', 3],
    ['Replication: ghi vào master, đọc từ replica', 4],
    ['Cache và CDN giảm tải ở đâu', 6],
    ['Stateless web tier để tự động co giãn', 7],
    ['Message queue và sharding', 10]
  ],
  scene: {
    chips: [
      { id: 'users', label: 'Người dùng' },
      { id: 'web', label: 'Web server' },
      { id: 'spof', label: 'Điểm hỏng duy nhất' },
      { id: 'read', label: 'Độ trễ đọc' }
    ],
    nodes: {
      users: { kind: 'device', at: [-8, 12], size: [4.6, 3.8, 0.9], label: 'người dùng' },
      dns: { kind: 'box', at: [-12, 0], size: [2.6, 2.6, 2], tone: 'yellow', title: 'DNS' },
      dc2: { kind: 'box', at: [-19, 3], size: [3, 3, 1.4], tone: 'slab', title: 'DC 2' },
      cdn: { kind: 'box', at: [4, 16], size: [2.6, 2.6, 1.6], tone: 'green', title: 'CDN', noteAt: 'right' },
      lb: { kind: 'box', at: [-3, 7], size: [2.4, 2.4, 1.6], tone: 'green', title: 'LB' },
      web1: { kind: 'box', at: [-3, -2.5], size: [2.6, 2.6, 2.6], tone: 'blue', title: 'Web 1', lines: 2 },
      web2: { kind: 'box', at: [7, 7.5], size: [2.6, 2.6, 2.6], tone: 'blue', title: 'Web 2', lines: 2 },
      cache: { kind: 'box', at: [-5.5, -13], size: [2.6, 2.6, 2], tone: 'yellow', title: 'Cache', noteAt: 'right' },
      dbm: { kind: 'cyl', at: [5, -5], r: 1.4, h: 2.4, tone: 'purple', label: 'master' },
      dbr: { kind: 'cyl', at: [14, -5.5], r: 1.2, h: 2, tone: 'purple', label: 'replica' },
      queue: { kind: 'box', at: [17, 8.5], size: [3.2, 2, 1.4], tone: 'orange', title: 'Queue' },
      worker: { kind: 'box', at: [24, 6.5], size: [2.4, 2.4, 2.2], tone: 'blue', title: 'Worker', lines: 1 },
      s0: { kind: 'cyl', at: [2, -9], r: 1.1, h: 1.8, tone: 'purple', title: 'S0' },
      s1: { kind: 'cyl', at: [6, -5], r: 1.1, h: 1.8, tone: 'purple', title: 'S1', noteAt: 'right' },
      s2: { kind: 'cyl', at: [10, -1], r: 1.1, h: 1.8, tone: 'purple', title: 'S2' }
    },
    links: {
      q: { from: 'users', to: 'dns', style: 'dashed', both: true },
      a: { from: 'users', to: 'web1' },
      u: { from: 'users', to: 'lb' },
      l1: { from: 'lb', to: 'web1' },
      l2: { from: 'lb', to: 'web2' },
      w1m: { from: 'web1', to: 'dbm' },
      w2m: { from: 'web2', to: 'dbm' },
      rep: { from: 'dbm', to: 'dbr', style: 'flow' },
      w2r: { from: 'web2', to: 'dbr' },
      c: { from: 'web1', to: 'cache' },
      cd: { from: 'users', to: 'cdn' },
      g: { from: 'users', to: 'dc2', style: 'dashed', label: 'geoDNS' },
      mq: { from: 'web2', to: 'queue' },
      wk: { from: 'queue', to: 'worker' },
      k0: { from: 'web1', to: 's0' },
      k1: { from: 'web1', to: 's1' },
      k2: { from: 'web1', to: 's2' }
    },
    steps: [
      {
        short: '1 máy', title: 'Mọi thứ chạy trên một máy', chapter: ['Bắt đầu', 'sand'],
        body: '<p>Người dùng gõ tên miền, <span class="term">DNS</span> (dịch vụ đổi tên miền thành địa chỉ IP) trả về IP, rồi trình duyệt gửi request HTTP thẳng tới máy chủ.</p><p>Web app, database, cache: tất cả nằm chung một máy. Đơn giản, rẻ, đủ cho vài trăm người dùng.</p>',
        callout: { kind: 'insight', title: 'Ý chính', text: 'Thiết kế lớn nào cũng bắt đầu từ một máy. Câu hỏi luôn là: khi tải tăng, cái gì gãy trước?' },
        show: ['users', 'dns', 'web1'], focus: ['web1'],
        notes: { web1: ['app + DB + cache', 'info'] },
        flows: [{ on: 'q' }, { on: 'q', kind: 'res', back: true }, { on: 'a' }, { on: 'a', kind: 'res', back: true }],
        chips: { users: ['~100'], web: ['1'], spof: ['cả hệ thống', 'bad'], read: ['—'] }
      },
      {
        short: 'Tách DB', title: 'Tách database ra máy riêng', chapter: ['Kỹ thuật', 'violet'],
        body: '<p>Tách <b>web tier</b> (xử lý request) và <b>data tier</b> (lưu dữ liệu) để mỗi bên tăng cấu hình độc lập.</p><p>Chọn <span class="term">SQL</span> (bảng, join, giao dịch) là mặc định an toàn. Cân nhắc <span class="term">NoSQL</span> khi cần độ trễ cực thấp, dữ liệu không có quan hệ, hoặc khối lượng cực lớn.</p>',
        changes: [['+', 'Database riêng'], ['~', 'Web chỉ còn chạy app']],
        show: ['dbm'], focus: ['dbm'], notes: { web1: null },
        flows: [{ on: 'a' }, { on: 'w1m' }, { on: 'w1m', kind: 'res', back: true }, { on: 'a', kind: 'res', back: true }],
        chips: { users: ['~10K'], spof: ['web, DB', 'bad'], read: ['15 ms', 'good'] }
      },
      {
        short: 'Load balancer', title: 'Thêm load balancer và máy thứ hai', chapter: ['Kỹ thuật', 'violet'],
        body: '<p><span class="term">Scale up</span> (nâng cấp máy) có trần phần cứng và không có dự phòng. <span class="term">Scale out</span> (thêm máy) mới đi xa được.</p><p>Người dùng giờ chỉ thấy IP công khai của <span class="term">load balancer</span>. Các web server nói chuyện với nhau qua IP nội bộ. Một máy chết, LB dồn traffic sang máy còn lại.</p>',
        changes: [['+', 'Load balancer'], ['+', 'Web 2'], ['-', 'Kết nối thẳng tới web']],
        show: ['lb', 'web2'], focus: ['lb'], linkStyle: { a: 'hidden' },
        flows: [{ on: 'u' }, { on: 'l1' }, { on: 'l1', kind: 'res', back: true }, { on: 'u', kind: 'res', back: true }, { on: 'u' }, { on: 'l2' }, { on: 'l2', kind: 'res', back: true }, { on: 'u', kind: 'res', back: true }],
        chips: { users: ['~100K'], web: ['2'], spof: ['database', 'warn'] }
      },
      {
        short: 'Replication', title: 'Một master ghi, nhiều replica đọc', chapter: ['Kỹ thuật', 'violet'],
        body: '<p>Mọi lệnh ghi (insert, update, delete) vào <b>master</b>. Master sao chép dữ liệu sang các <b>replica</b>, nơi chỉ phục vụ đọc. Ứng dụng thường đọc nhiều hơn ghi, nên số replica thường nhiều hơn.</p><p>Replica chết: đọc tạm từ master hoặc replica khác. Master chết: đẩy một replica lên làm master mới, nhưng dữ liệu replica có thể hơi cũ.</p>',
        callout: { kind: 'tip', title: 'Lợi ích', text: 'Đọc song song nhanh hơn, dữ liệu nằm ở nhiều nơi nên khó mất, và hệ thống vẫn chạy khi một DB hỏng.' },
        show: ['dbr'], focus: ['dbm', 'dbr'],
        flows: [{ on: 'u' }, { on: 'l1' }, { on: 'w1m', kind: 'write' }, { on: 'rep', kind: 'msg' }, { on: 'u' }, { on: 'l2' }, { on: 'w2r' }, { on: 'w2r', kind: 'res', back: true }],
        chips: { users: ['~500K'], spof: ['không còn', 'good'], read: ['15 ms', 'good'] }
      },
      {
        short: 'Cache', title: 'Cache: đừng hỏi DB câu đã hỏi', chapter: ['Kỹ thuật', 'violet'],
        body: '<p>Cache là bộ nhớ tạm trong RAM, nhanh hơn DB nhiều lần. Web server hỏi cache trước; trượt thì hỏi DB rồi ghi kết quả vào cache. Kiểu này gọi là <span class="term">read-through</span>.</p><p>Hợp với dữ liệu đọc nhiều, ít đổi. Cần <b>thời hạn hết hạn</b> (không quá ngắn, không quá dài), chính sách <b>đuổi</b> khi đầy (thường là LRU), và nhiều máy cache để tránh điểm hỏng duy nhất.</p>',
        callout: { kind: 'warn', title: 'Cẩn thận', text: 'Cache mất hết khi khởi động lại. Dữ liệu quan trọng vẫn phải nằm ở nơi lưu bền.' },
        show: ['cache'], focus: ['cache'], notes: { cache: ['hit · 2 ms', 'ok'] },
        flows: [{ on: 'u' }, { on: 'l1' }, { on: 'c', kind: 'ping' }, { on: 'c', kind: 'res', back: true }, { on: 'l1', kind: 'res', back: true }, { on: 'u', kind: 'res', back: true }],
        chips: { read: ['2 ms', 'good'] }
      },
      {
        short: 'CDN', title: 'CDN phục vụ file tĩnh gần người dùng', chapter: ['Kỹ thuật', 'violet'],
        body: '<p><span class="term">CDN</span> là mạng máy chủ rải khắp nơi, giữ bản sao ảnh, video, CSS, JS. Người dùng lấy file từ điểm gần nhất.</p><p>Lần đầu CDN chưa có file: nó lấy từ máy gốc rồi giữ theo <span class="term">TTL</span> (thời gian sống). Người sau lấy thẳng từ CDN.</p>',
        callout: { kind: 'tip', title: 'Lưu ý', text: 'CDN tính tiền theo lưu lượng: đừng đẩy file ít người xem lên. Đổi file trước hạn bằng API của nhà cung cấp hoặc thêm phiên bản vào URL, ví dụ logo.png?v=2.' },
        show: ['cdn'], focus: ['cdn'], notes: { cdn: ['ảnh, JS, CSS', 'info'] },
        flows: [[{ on: 'cd' }, { on: 'u' }], [{ on: 'cd', kind: 'res', back: true }, { on: 'l2' }], { on: 'l2', kind: 'res', back: true }, { on: 'u', kind: 'res', back: true }],
        chips: { users: ['~1M'] }
      },
      {
        short: 'Stateless', title: 'Đưa session ra khỏi web server', chapter: ['Kỹ thuật', 'violet'],
        body: '<p>Nếu web server nhớ session, mọi request của một người phải quay về đúng máy đó (<span class="term">sticky session</span>). Thêm, bớt máy hay xử lý máy chết đều khó.</p><p>Chuyển session sang kho dùng chung (Redis, NoSQL). Giờ request nào cũng tới được máy nào: đó là <span class="term">stateless web tier</span>, và tự động co giãn (autoscaling) trở nên dễ.</p>',
        focus: ['cache', 'web1', 'web2'], notes: { cache: ['session + cache', 'ok'] },
        flows: [{ on: 'u' }, { on: 'l1' }, { on: 'c', kind: 'ping' }, { on: 'c', kind: 'res', back: true }, { on: 'u' }, { on: 'l2' }, { on: 'w2m' }, { on: 'w2m', kind: 'res', back: true }],
        chips: { web: ['2 → N', 'good'] }
      },
      {
        short: 'Data center', title: 'Nhiều data center', chapter: ['Kỹ thuật', 'violet'],
        body: '<p><span class="term">geoDNS</span> trả về IP của data center gần người dùng nhất. Một data center sập thì dồn toàn bộ traffic sang nơi còn sống.</p><p>Khó nhất là <b>đồng bộ dữ liệu</b> giữa các nơi, kèm theo việc điều hướng traffic và triển khai giống nhau ở mọi nơi.</p>',
        show: ['dc2'], focus: ['dc2'],
        flows: [[{ on: 'g' }, { on: 'u' }], [{ on: 'g', kind: 'res', back: true }, { on: 'l1' }], { on: 'l1', kind: 'res', back: true }, { on: 'u', kind: 'res', back: true }],
        chips: { users: ['~5M'] }
      },
      {
        short: 'Queue', title: 'Message queue tách việc nặng', chapter: ['Kỹ thuật', 'violet'],
        body: '<p><span class="term">Message queue</span> là bộ đệm bền giữa bên gửi (producer) và bên xử lý (consumer). Hai bên không cần chạy cùng lúc và co giãn độc lập.</p><p>Ví dụ: xử lý ảnh mất vài giây. Web server bỏ job vào queue rồi trả lời ngay; worker lấy job ra làm. Queue dài thì thêm worker.</p>',
        callout: { kind: 'tip', title: 'Đi kèm khi lớn', text: 'Log tập trung, metric (máy, tầng, kinh doanh) và tự động hoá build/test/deploy trở thành bắt buộc.' },
        show: ['queue', 'worker'], focus: ['queue'],
        flows: [{ on: 'u' }, { on: 'l2' }, { on: 'mq', kind: 'msg' }, [{ on: 'wk', kind: 'msg' }, { on: 'l2', kind: 'res', back: true }], { on: 'u', kind: 'res', back: true }]
      },
      {
        short: 'Sharding', title: 'Chia database thành shard', chapter: ['Kỹ thuật', 'violet'],
        body: '<p>Một DB to mấy cũng có trần. <span class="term">Sharding</span> chia dữ liệu ra nhiều DB cùng cấu trúc, mỗi shard giữ một phần. Ví dụ <code>user_id % 3</code> chọn shard.</p><p>Chọn <b>sharding key</b> sao cho dữ liệu chia đều. Ba vấn đề phải tính: chia lại khi một shard đầy (bài consistent hashing), key nóng như tài khoản người nổi tiếng, và join giữa các shard (thường phải phi chuẩn hoá).</p>',
        callout: { kind: 'warn', title: 'Đánh đổi', text: 'Sharding tăng sức chứa nhưng làm truy vấn chéo và vận hành phức tạp hơn nhiều.' },
        hide: ['dbm', 'dbr'], show: ['s0', 's1', 's2'], focus: ['s0', 's1', 's2'],
        notes: { s1: ['user_id % 3', 'info'] },
        flows: [{ on: 'u' }, { on: 'l1' }, [{ on: 'k0', kind: 'write' }, { on: 'k1', kind: 'write' }, { on: 'k2', kind: 'write' }], { on: 'l1', kind: 'res', back: true }, { on: 'u', kind: 'res', back: true }],
        chips: { users: ['10M+', 'good'] }
      },
      {
        short: 'Tổng kết', title: 'Công thức lên hàng triệu người dùng', chapter: ['Tổng kết', 'ink'],
        body: '<ul class="takeaways"><li>Giữ web tier stateless.</li><li>Dự phòng ở mọi tầng.</li><li>Cache càng nhiều càng tốt.</li><li>File tĩnh lên CDN.</li><li>Nhiều data center.</li><li>Chia data tier bằng sharding.</li><li>Tách thành các service độc lập.</li><li>Giám sát và tự động hoá.</li></ul>',
        callout: { kind: 'next', title: 'Bài sau', text: 'Ước lượng nhanh: cần bao nhiêu máy, bao nhiêu dung lượng?' },
        focus: [],
        flows: [[{ on: 'u' }, { on: 'cd' }], { on: 'l1' }, { on: 'c', kind: 'ping' }, { on: 'k1' }, { on: 'k1', kind: 'res', back: true }, { on: 'l1', kind: 'res', back: true }, { on: 'u', kind: 'res', back: true }]
      }
    ]
  }
})
