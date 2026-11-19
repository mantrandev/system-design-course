CH({
  id: 'c13', mod: 4, num: '13', title: 'Thiết kế search autocomplete',
  subtitle: 'Mỗi lần gõ một ký tự, trả về 5 gợi ý phổ biến nhất trong dưới 100 ms.',
  minutes: 18, level: 'Nâng cao',
  legend: [['req', 'request'], ['res', 'response'], ['ping', 'tra cứu'], ['write', 'ghi dữ liệu'], ['msg', 'log / job'], ['slow', 'chậm'], ['fail', 'bị lọc']],
  goals: [
    ['Yêu cầu và ước lượng QPS', 2],
    ['Trie lưu chuỗi theo tiền tố', 4],
    ['Cache top k ở mỗi node: O(1)', 5],
    ['Thu thập dữ liệu theo lô, không realtime', 6],
    ['Query service: cache trình duyệt, lấy mẫu', 8],
    ['Cập nhật, xoá và sharding trie', 10],
    ['Đa ngôn ngữ, theo quốc gia, xu hướng', 11]
  ],
  scene: {
    chips: [
      { id: 'qps', label: 'QPS' },
      { id: 'lat', label: 'Độ trễ gợi ý' },
      { id: 'topk', label: 'Lấy top 5' },
      { id: 'data', label: 'Dữ liệu mới / ngày' }
    ],
    nodes: {
      user: { kind: 'device', at: [-19, 9], size: [4.4, 3.6, 0.9], label: 'người dùng' },
      lb: { kind: 'box', at: [-14.5, 4.5], size: [2.4, 2.4, 1.6], tone: 'green', title: 'LB' },
      api: { kind: 'box', at: [-10, 0], size: [2.6, 2.6, 2.4], tone: 'blue', title: 'API', lines: 2 },
      freqdb: { kind: 'cyl', at: [-3, 7], r: 1.4, h: 2.2, tone: 'purple', title: 'Freq', noteAt: 'right' },
      filter: { kind: 'box', at: [-4, -6], size: [2.4, 2.4, 1.6], tone: 'rose', title: 'Filter' },
      tcache: { kind: 'box', at: [2, -12], size: [2.8, 2.8, 2], tone: 'yellow', title: 'Trie', sub: 'cache' },
      triedb: { kind: 'cyl', at: [10, -4], r: 1.4, h: 2.2, tone: 'purple', title: 'TrieDB', noteAt: 'right' },
      logs: { kind: 'cyl', at: [-9, 15], r: 1.3, h: 2, tone: 'purple', title: 'Logs' },
      agg: { kind: 'box', at: [-4, 10], size: [2.4, 2.4, 2], tone: 'blue', title: 'Agg', lines: 1 },
      aggdata: { kind: 'cyl', at: [1, 5], r: 1.3, h: 2, tone: 'purple', title: 'Tuần' },
      workers: { kind: 'box', at: [5.5, 0.5], size: [2.4, 2.4, 2.2], tone: 'blue', title: 'Worker', lines: 1 },
      smm: { kind: 'box', at: [-5, -19], size: [2.4, 2.4, 1.6], tone: 'yellow', title: 'Map', noteAt: 'left' },
      s1: { kind: 'cyl', at: [4, -20], r: 1.1, h: 1.8, tone: 'purple', title: 'S1', noteAt: 'right' },
      s2: { kind: 'cyl', at: [9, -15], r: 1.1, h: 1.8, tone: 'purple', title: 'S2', noteAt: 'right' },
      s3: { kind: 'cyl', at: [14, -10], r: 1.1, h: 1.8, tone: 'purple', title: 'S3', noteAt: 'right' },
      cdn: { kind: 'box', at: [-25.5, 2.5], size: [2.4, 2.4, 1.6], tone: 'green', title: 'CDN' },
      tr: { kind: 'box', at: [-6, 14], size: [2, 2, 1.2], tone: 'slab', title: 'root' },
      tc: { kind: 'box', at: [-2, 10], size: [2, 2, 1.2], tone: 'slab', title: 'c' },
      tca: { kind: 'box', at: [-0.5, 3.5], size: [2, 2, 1.2], tone: 'slab', title: 'ca' },
      tco: { kind: 'box', at: [5, 9], size: [2, 2, 1.2], tone: 'slab', title: 'co', noteAt: 'bottom' },
      tcar: { kind: 'box', at: [1.5, -2.5], size: [2, 2, 1.2], tone: 'yellow', title: 'car', noteAt: 'right' },
      tcat: { kind: 'box', at: [5.5, 1.5], size: [2, 2, 1.2], tone: 'yellow', title: 'cat', noteAt: 'right' },
      tcow: { kind: 'box', at: [9, 5], size: [2, 2, 1.2], tone: 'yellow', title: 'cow', noteAt: 'right' }
    },
    links: {
      ul: { from: 'user', to: 'lb' },
      la: { from: 'lb', to: 'api' },
      af: { from: 'api', to: 'freqdb' },
      ac: { from: 'api', to: 'tcache' },
      ai: { from: 'api', to: 'filter' },
      fc: { from: 'filter', to: 'tcache' },
      dc: { from: 'triedb', to: 'tcache', label: 'snapshot' },
      alog: { from: 'api', to: 'logs', style: 'dashed' },
      lg: { from: 'logs', to: 'agg' },
      ga: { from: 'agg', to: 'aggdata' },
      aw: { from: 'aggdata', to: 'workers' },
      wd: { from: 'workers', to: 'triedb' },
      cm: { from: 'tcache', to: 'smm' },
      c1: { from: 'tcache', to: 's1' },
      c2: { from: 'tcache', to: 's2' },
      c3: { from: 'tcache', to: 's3' },
      uc: { from: 'user', to: 'cdn' },
      t0: { from: 'tr', to: 'tc' },
      t1: { from: 'tc', to: 'tca' },
      t2: { from: 'tc', to: 'tco' },
      t3: { from: 'tca', to: 'tcar' },
      t4: { from: 'tca', to: 'tcat' },
      t5: { from: 'tco', to: 'tcow' }
    },
    steps: [
      {
        short: 'Yêu cầu', title: 'Bài toán: gợi ý khi đang gõ', chapter: ['Yêu cầu', 'red'],
        body: '<p><span class="term">Autocomplete</span> (còn gọi typeahead) gợi ý cụm tìm kiếm ngay khi người dùng gõ. Phạm vi: chỉ khớp <b>đầu</b> chuỗi, trả về 5 gợi ý xếp theo <b>độ phổ biến</b> (số lần được tìm), tiếng Anh chữ thường, không sửa chính tả, 10 triệu DAU.</p><p>Năm yêu cầu: nhanh (dưới 100 ms, không thì giật), đúng tiền tố, đã sắp xếp, scale được, và vẫn chạy khi một phần hệ thống hỏng.</p>',
        callout: { kind: 'insight', title: 'Ý chính', text: 'Đọc cực nhiều, dữ liệu đổi chậm. Hãy tính sẵn mọi thứ có thể.' },
        show: ['user'], focus: ['user'],
        notes: { user: ['ca|', 'info'] },
        chips: { qps: ['—'], lat: ['—'], topk: ['—'], data: ['—'] }
      },
      {
        short: 'Ước lượng', title: 'Mỗi phím gõ là một request', chapter: ['Yêu cầu', 'red'],
        body: '<p>Gõ <code>card</code> sinh bốn request: <code>c</code>, <code>ca</code>, <code>car</code>, <code>card</code>. Giả sử mỗi người tìm 10 lần một ngày, mỗi lần khoảng 20 ký tự (4 từ × 5 ký tự, 1 byte mỗi ký tự).</p><p>10 triệu × 10 × 20 / 86400 s ≈ 23000 QPS, giờ cao điểm gấp đôi. Nếu 20% truy vấn là mới: 10 triệu × 10 × 20 byte × 20% = 0.4 GB dữ liệu mới mỗi ngày.</p>',
        show: ['lb', 'api'], focus: ['api'], notes: { user: null },
        flows: [{ on: 'ul' }, { on: 'la' }, { on: 'ul' }, { on: 'la' }, { on: 'ul' }, { on: 'la' }],
        chips: { qps: ['~23K · đỉnh 46K', 'warn'], data: ['0.4 GB'] }
      },
      {
        short: 'Bản đầu', title: 'Bản đầu: bảng tần suất', chapter: ['Thiết kế', 'blue'],
        body: `<p>Hai phần. <b>Thu thập dữ liệu</b>: mỗi lần ai đó tìm, tăng cột <code>frequency</code> của chuỗi đó trong bảng. <b>Query service</b>: với tiền tố gõ vào, lấy 5 chuỗi có tần suất cao nhất.</p><p>Bằng SQL: <code>WHERE query LIKE 'ca%' ORDER BY frequency DESC LIMIT 5</code>. Ổn khi bảng nhỏ. Khi bảng có hàng tỉ dòng, database thành nút nghẽn.</p>`,
        show: ['freqdb'], focus: ['freqdb'],
        notes: { freqdb: ['query · frequency', 'info'] },
        flows: [{ on: 'ul' }, { on: 'la' }, { on: 'af', kind: 'slow', ms: 1600 }, { on: 'af', kind: 'res', back: true }, { on: 'la', kind: 'res', back: true }, { on: 'ul', kind: 'res', back: true }],
        chips: { lat: ['> 100 ms', 'bad'], topk: ['quét bảng', 'bad'] }
      },
      {
        short: 'Trie', title: 'Trie: cây tiền tố', chapter: ['Đào sâu', 'violet'],
        body: '<p><span class="term">Trie</span> (cây tiền tố, đọc là "try") lưu chuỗi gọn theo ký tự. Gốc là chuỗi rỗng; mỗi node là một tiền tố và có tối đa 26 con. Node ứng với cụm từng được tìm thì lưu thêm tần suất.</p><p>Lấy top k cho tiền tố <code>ca</code>: đi xuống node <code>ca</code> (O(p), p là độ dài tiền tố), duyệt cả cây con để gom các cụm (O(c)), rồi sắp xếp (O(c log c)). Cây con lớn thì rất chậm.</p>',
        hide: ['freqdb'], show: ['tr', 'tc', 'tca', 'tco', 'tcar', 'tcat', 'tcow'], focus: ['tca'],
        notes: { freqdb: null, tcar: ['40', 'info'], tcat: ['25', 'info'], tcow: ['18', 'info'] },
        flows: [{ on: 't0', kind: 'ping' }, { on: 't1', kind: 'ping' }, [{ on: 't3', kind: 'ping' }, { on: 't4', kind: 'ping' }], [{ on: 't3', kind: 'res', back: true }, { on: 't4', kind: 'res', back: true }]],
        chips: { topk: ['O(p + c log c)', 'warn'] }
      },
      {
        short: 'Tối ưu', title: 'Cache sẵn top k ở mỗi node', chapter: ['Đào sâu', 'violet'],
        body: '<p>Hai tối ưu. Một: giới hạn độ dài tiền tố, ví dụ 50 ký tự, vì hiếm ai gõ dài hơn; tìm node tiền tố thành O(1). Hai: mỗi node lưu sẵn <b>top k</b> cụm phổ biến nhất trong cây con của nó.</p><p>Giờ chỉ cần tới node <code>ca</code> và đọc danh sách có sẵn: O(1). Đổi lại tốn thêm nhiều bộ nhớ, nhưng tốc độ quan trọng hơn: đáng đổi.</p>',
        focus: ['tca', 'tc'],
        notes: { tcar: null, tcat: null, tcow: null, tca: ['car 40 · cat 25', 'ok'], tc: ['car · cat · cow', 'ok'] },
        flows: [{ on: 't0', kind: 'ping' }, { on: 't1', kind: 'ping' }, { on: 't1', kind: 'res', back: true }, { on: 't0', kind: 'res', back: true }],
        chips: { topk: ['O(1)', 'good'], lat: ['< 100 ms', 'good'] }
      },
      {
        short: 'Thu thập', title: 'Dựng trie theo lô, không theo từng lần tìm', chapter: ['Đào sâu', 'violet'],
        body: '<p>Cập nhật trie mỗi lần tìm sẽ kéo chậm query service, và top gợi ý cũng ít khi đổi. Nên tách đường dữ liệu: API ghi <b>analytics log</b> (chỉ nối thêm, không index). <b>Aggregator</b> gom log thành bảng tần suất theo tuần. <b>Worker</b> định kỳ dựng trie mới, lưu vào <b>trie DB</b>; <b>trie cache</b> giữ bản trong RAM.</p><p>Tần suất gom tuỳ sản phẩm: mạng xã hội cần gần realtime, máy tìm kiếm thường gom mỗi tuần là đủ.</p>',
        hide: ['tr', 'tc', 'tca', 'tco', 'tcar', 'tcat', 'tcow'], show: ['logs', 'agg', 'aggdata', 'workers', 'triedb', 'tcache'], focus: ['agg', 'workers'],
        notes: { tca: null, tc: null },
        flows: [{ on: 'alog', kind: 'msg' }, { on: 'lg', kind: 'msg' }, { on: 'ga', kind: 'write' }, { on: 'aw', kind: 'msg' }, { on: 'wd', kind: 'write' }, { on: 'dc', kind: 'write' }]
      },
      {
        short: 'Trie DB', title: 'Lưu trie ở đâu', chapter: ['Đào sâu', 'violet'],
        body: '<p>Cách một: <b>document store</b> như MongoDB. Trie dựng lại mỗi tuần, nên chụp cả cây, <span class="term">serialize</span> (đóng gói thành chuỗi byte) rồi lưu nguyên khối.</p><p>Cách hai: <b>key-value store</b>. Mỗi tiền tố là một key, dữ liệu của node (top k) là value. Ví dụ key <code>ca</code> → <code>[car:40, cat:25]</code>. Đọc một tiền tố chỉ là một lần get.</p>',
        focus: ['triedb'],
        notes: { triedb: ['ca → [car, cat]', 'info'] },
        flows: [{ on: 'wd', kind: 'write' }, { on: 'dc', kind: 'write' }]
      },
      {
        short: 'Truy vấn', title: 'Query service nhanh như chớp', chapter: ['Đào sâu', 'violet'],
        body: '<p>Request qua load balancer tới API server, API đọc top k từ trie cache. Cache trượt (máy cache hết RAM hoặc vừa chết) thì nạp lại từ trie DB, các lần sau lại trúng.</p><p>Thêm ba mẹo: trình duyệt gửi <span class="term">AJAX</span> nên không tải lại trang; <b>cache ở trình duyệt</b>, ví dụ <code>Cache-Control: private, max-age=3600</code> giữ gợi ý một giờ cho riêng người đó; <b>lấy mẫu</b> chỉ ghi log 1 trên N request.</p>',
        focus: ['api', 'tcache'],
        notes: { triedb: null, user: ['cache 1 giờ', 'ok'] },
        flows: [{ on: 'ul' }, { on: 'la' }, { on: 'ac', kind: 'ping' }, { on: 'ac', kind: 'res', back: true }, { on: 'la', kind: 'res', back: true }, { on: 'ul', kind: 'res', back: true }, { on: 'alog', kind: 'msg' }]
      },
      {
        short: 'Cập nhật', title: 'Tạo, cập nhật, xoá trên trie', chapter: ['Đào sâu', 'violet'],
        body: '<p><b>Tạo</b>: worker dựng từ dữ liệu đã gom. <b>Cập nhật</b>: thường dựng trie mới mỗi tuần rồi thay cả cây. Sửa trực tiếp một node chậm, vì mọi node tổ tiên tới tận gốc cũng phải sửa danh sách top k; chỉ hợp khi trie nhỏ.</p><p><b>Xoá</b>: gợi ý độc hại, bạo lực phải biến mất ngay. Đặt <b>filter layer</b> trước trie cache để chặn theo luật; dữ liệu gốc được xoá dần khỏi DB cho lần dựng sau.</p>',
        show: ['filter'], focus: ['filter'],
        notes: { user: null, filter: ['chặn gợi ý xấu', 'warn'] },
        linkStyle: { ac: 'hidden' },
        flows: [{ on: 'ul' }, { on: 'la' }, { on: 'ai' }, { on: 'fc', kind: 'ping' }, { on: 'fc', kind: 'res', back: true }, { on: 'ai', kind: 'fail', back: true }]
      },
      {
        short: 'Sharding', title: 'Trie quá lớn cho một máy', chapter: ['Đào sâu', 'violet'],
        body: '<p>Chia theo ký tự đầu: hai máy thì <code>a–m</code> và <code>n–z</code>; tối đa 26 máy, muốn nhiều hơn thì chia tiếp theo ký tự thứ hai. Nhưng từ bắt đầu bằng <code>s</code> nhiều hơn hẳn <code>x</code>: dữ liệu lệch.</p><p>Sửa bằng <b>shard map manager</b>: dựa trên phân bố lịch sử, giữ bảng tra "tiền tố nào ở shard nào". Ví dụ riêng <code>s</code> một shard, còn <code>t–z</code> gộp chung một shard.</p>',
        show: ['smm', 's1', 's2', 's3'], focus: ['smm', 's1', 's2', 's3'],
        notes: { filter: null, smm: ['tiền tố → shard', 'info'], s1: ['a–r', 'info'], s2: ['s', 'info'], s3: ['t–z', 'info'] },
        flows: [{ on: 'ai' }, { on: 'fc' }, { on: 'cm', kind: 'ping' }, { on: 'cm', kind: 'res', back: true }, { on: 'c2', kind: 'ping' }, { on: 'c2', kind: 'res', back: true }, { on: 'fc', kind: 'res', back: true }]
      },
      {
        short: 'Mở rộng', title: 'Câu hỏi mở rộng', chapter: ['Đào sâu', 'violet'],
        body: '<p><b>Nhiều ngôn ngữ</b>: lưu ký tự <span class="term">Unicode</span> trong node trie. <b>Mỗi nước một xu hướng</b>: dựng trie riêng theo quốc gia, đặt trên CDN cho gần người dùng.</p><p><b>Từ khoá đang nổi</b> (tin nóng): trie dựng mỗi tuần không theo kịp. Hướng đi: chia nhỏ tập dữ liệu, tăng trọng số cho truy vấn gần đây, và xử lý dữ liệu dạng <span class="term">stream</span> bằng Kafka, Spark Streaming, Storm.</p>',
        show: ['cdn'], focus: ['cdn'],
        notes: { smm: null, s1: null, s2: null, s3: null },
        flows: [{ on: 'uc', kind: 'ping' }, { on: 'uc', kind: 'res', back: true }]
      },
      {
        short: 'Tổng kết', title: 'Autocomplete hoàn chỉnh', chapter: ['Tổng kết', 'ink'],
        body: '<ul class="takeaways"><li>Mỗi phím gõ một request: ~23K QPS.</li><li>Trie, giới hạn tiền tố và top k sẵn ở node: O(1).</li><li>Dựng trie theo lô từ log đã gom, không cập nhật từng lần tìm.</li><li>Trie cache trong RAM, trie DB làm bản bền.</li><li>Cache trình duyệt, AJAX, lấy mẫu log.</li><li>Filter layer để xoá gợi ý xấu ngay.</li><li>Shard theo phân bố thực tế, không chia đều chữ cái.</li></ul>',
        callout: { kind: 'next', title: 'Bài sau', text: 'YouTube: tải lên, chuyển mã và phát video cho hàng tỉ lượt xem.' },
        focus: [],
        flows: [{ on: 'ul' }, { on: 'la' }, { on: 'ai' }, { on: 'fc', kind: 'ping' }, { on: 'c2', kind: 'ping' }, { on: 'c2', kind: 'res', back: true }, { on: 'fc', kind: 'res', back: true }, { on: 'ai', kind: 'res', back: true }, { on: 'la', kind: 'res', back: true }, { on: 'ul', kind: 'res', back: true }]
      }
    ]
  }
})
