CH({
  id: 'c07', mod: 2, num: '7', title: 'Sinh ID duy nhất trong hệ phân tán',
  subtitle: 'Bốn cách sinh ID, và vì sao chia 64 bit thành từng phần lại thắng.',
  minutes: 14, level: 'Trung bình',
  legend: [['req', 'xin ID'], ['res', 'trả ID'], ['write', 'ghi DB'], ['ping', 'lấy một phần'], ['fail', 'lỗi']],
  goals: [
    ['Vì sao auto_increment không đủ', 1],
    ['Multi-master, UUID, ticket server và nhược điểm', 4],
    ['Bố cục 64 bit của Snowflake', 5],
    ['Timestamp 41 bit dùng được bao lâu', 6],
    ['Sequence 12 bit và giới hạn mỗi ms', 7],
    ['Đồng hồ lệch và các điểm mở rộng', 8]
  ],
  scene: {
    chips: [
      { id: 'len', label: 'Độ dài' },
      { id: 'sort', label: 'Theo thời gian' },
      { id: 'spof', label: 'Điểm hỏng duy nhất' },
      { id: 'rate', label: 'Sức sinh ID' }
    ],
    nodes: {
      web1: { kind: 'box', at: [-11, 5], size: [2.6, 2.6, 2.4], tone: 'blue', title: 'Web 1', lines: 2 },
      web2: { kind: 'box', at: [-3, 13], size: [2.6, 2.6, 2.4], tone: 'blue', title: 'Web 2', lines: 2 },
      db: { kind: 'cyl', at: [1, 1], r: 1.5, h: 2.4, tone: 'purple', title: 'DB' },
      db1: { kind: 'cyl', at: [-3, -3], r: 1.4, h: 2.2, tone: 'purple', title: 'DB 1' },
      db2: { kind: 'cyl', at: [5, 5], r: 1.4, h: 2.2, tone: 'purple', title: 'DB 2' },
      u1: { kind: 'box', at: [-3, -3], size: [2.4, 2.4, 1.6], tone: 'yellow', title: 'UUID' },
      u2: { kind: 'box', at: [5, 5], size: [2.4, 2.4, 1.6], tone: 'yellow', title: 'UUID' },
      tk: { kind: 'cyl', at: [1, 1], r: 1.5, h: 2.4, tone: 'purple', title: 'Ticket' },
      gen1: { kind: 'box', at: [-3, -3], size: [2.8, 2.8, 2.2], tone: 'blue', title: 'Gen 1', lines: 1, noteAt: 'bottom' },
      gen2: { kind: 'box', at: [5, 5], size: [2.8, 2.8, 2.2], tone: 'blue', title: 'Gen 2', lines: 1 },
      clock: { kind: 'box', at: [-14, -6], size: [2.6, 2.6, 2.8], tone: 'yellow', title: 'Clock', sub: '41 bit' },
      cfg: { kind: 'box', at: [-8, -12], size: [2.6, 2.6, 2.8], tone: 'slab', title: 'DC+Máy', sub: '10 bit' },
      seq: { kind: 'box', at: [-2, -18], size: [2.6, 2.6, 2.8], tone: 'orange', title: 'Seq', sub: '12 bit' }
    },
    links: {
      w1db: { from: 'web1', to: 'db' },
      w2db: { from: 'web2', to: 'db' },
      w1d1: { from: 'web1', to: 'db1' },
      w2d2: { from: 'web2', to: 'db2' },
      w1u1: { from: 'web1', to: 'u1' },
      w2u2: { from: 'web2', to: 'u2' },
      w1tk: { from: 'web1', to: 'tk' },
      w2tk: { from: 'web2', to: 'tk' },
      w1g1: { from: 'web1', to: 'gen1' },
      w2g2: { from: 'web2', to: 'gen2' },
      clk: { from: 'clock', to: 'gen1' },
      cf: { from: 'cfg', to: 'gen1' },
      sq: { from: 'seq', to: 'gen1' }
    },
    steps: [
      {
        short: 'Yêu cầu', title: 'Vì sao auto_increment không đủ', chapter: ['Yêu cầu', 'sand'],
        body: '<p>Trong một database, cột <code>auto_increment</code> cho ID tăng dần miễn phí. Nhưng một máy DB không gánh nổi tải lớn, còn nhiều DB thì khó giữ ID không trùng mà vẫn nhanh.</p><p>Yêu cầu chốt sau khi hỏi lại: ID duy nhất, chỉ gồm chữ số, vừa <b>64 bit</b>, tăng theo thời gian (ID tạo buổi tối lớn hơn ID buổi sáng, không cần tăng đúng 1), và sinh được <b>hơn 10000 ID mỗi giây</b>.</p>',
        callout: { kind: 'insight', title: 'Ý chính', text: 'Hỏi kỹ yêu cầu trước: 64 bit và sắp theo thời gian sẽ loại bớt phần lớn phương án.' },
        show: ['web1', 'web2', 'db'], focus: ['db'],
        notes: { db: ['auto_increment', 'warn'] },
        flows: [[{ on: 'w1db', kind: 'write' }, { on: 'w2db', kind: 'write' }], [{ on: 'w1db', kind: 'res', back: true }, { on: 'w2db', kind: 'res', back: true }]],
        chips: { len: ['—'], sort: ['—'], spof: ['—'], rate: ['—'] }
      },
      {
        short: 'Multi-master', title: 'Multi-master: mỗi DB nhảy k bước', chapter: ['Phương án', 'blue'],
        body: '<p>Dùng k database, mỗi cái vẫn <code>auto_increment</code> nhưng bước nhảy là k thay vì 1. Với k = 2: DB 1 phát 1, 3, 5…; DB 2 phát 2, 4, 6…. Không bao giờ trùng, thêm DB thì tăng sức sinh ID.</p><p>Nhược điểm: khó trải ra nhiều data center; ID từ hai máy không xếp đúng thời gian (DB 1 có thể đã tới 901 khi DB 2 mới tới 400); thêm hay bớt một DB là phải đổi bước nhảy của tất cả.</p>',
        changes: [['+', 'DB 1, DB 2'], ['-', 'DB đơn']],
        hide: ['db'], show: ['db1', 'db2'], focus: ['db1', 'db2'],
        notes: { db: null, db1: ['1, 3, 5, 7…', 'info'], db2: ['2, 4, 6, 8…', 'info'] },
        flows: [[{ on: 'w1d1', kind: 'write' }, { on: 'w2d2', kind: 'write' }], [{ on: 'w1d1', kind: 'res', back: true }, { on: 'w2d2', kind: 'res', back: true }]],
        chips: { len: ['64 bit', 'good'], sort: ['không', 'bad'], spof: ['không', 'good'], rate: ['k × 1 DB', 'warn'] }
      },
      {
        short: 'UUID', title: 'UUID: tự sinh, không hỏi ai', chapter: ['Phương án', 'blue'],
        body: '<p><span class="term">UUID</span> là số 128 bit gần như ngẫu nhiên, ví dụ <code>3f2a9c1e-…</code>. Xác suất trùng nhỏ tới mức sinh một tỷ UUID mỗi giây suốt khoảng 100 năm mới có 50% khả năng trùng một lần. Mỗi web server tự sinh, không cần phối hợp.</p><p>Ưu: đơn giản, không đồng bộ, co giãn cùng web server. Nhược: dài 128 bit (ta cần 64), không tăng theo thời gian, có cả chữ cái.</p>',
        changes: [['+', 'Bộ sinh UUID trong mỗi web'], ['-', 'DB 1, DB 2']],
        hide: ['db1', 'db2'], show: ['u1', 'u2'], focus: ['u1', 'u2'],
        notes: { db1: null, db2: null, u1: ['3f2a9c1e-…', 'info'], u2: ['b71d04aa-…', 'info'] },
        flows: [[{ on: 'w1u1', kind: 'ping' }, { on: 'w2u2', kind: 'ping' }], [{ on: 'w1u1', kind: 'res', back: true }, { on: 'w2u2', kind: 'res', back: true }]],
        chips: { len: ['128 bit', 'bad'], sort: ['không', 'bad'], spof: ['không', 'good'], rate: ['rất cao', 'good'] }
      },
      {
        short: 'Ticket', title: 'Ticket server: một nơi phát số', chapter: ['Phương án', 'blue'],
        body: '<p><span class="term">Ticket server</span> (cách Flickr từng làm) gom việc phát ID về một database trung tâm dùng <code>auto_increment</code>. Web server nào cần ID thì hỏi nó số tiếp theo.</p><p>Ưu: ID là số, dễ làm, đủ cho hệ vừa và nhỏ. Nhược: <b>điểm hỏng duy nhất</b>; nó sập là mọi nơi cần ID đều đứng. Thêm ticket server thứ hai thì lại phải giải bài đồng bộ giữa chúng.</p>',
        changes: [['+', 'Ticket server'], ['-', 'UUID']],
        hide: ['u1', 'u2'], show: ['tk'], focus: ['tk'],
        notes: { u1: null, u2: null, tk: ['sập là cả hệ đứng', 'bad'] },
        flows: [[{ on: 'w1tk' }, { on: 'w2tk' }], [{ on: 'w1tk', kind: 'res', back: true }, { on: 'w2tk', kind: 'res', back: true }], { wait: 300 }, [{ on: 'w1tk', kind: 'fail' }, { on: 'w2tk', kind: 'fail' }]],
        chips: { len: ['64 bit', 'good'], sort: ['có', 'good'], spof: ['ticket server', 'bad'], rate: ['1 DB', 'warn'] }
      },
      {
        short: 'Snowflake', title: 'Snowflake: chia 64 bit thành từng phần', chapter: ['Thiết kế', 'violet'],
        body: '<p>Không phương án nào ở trên đạt đủ yêu cầu. Ý tưởng <span class="term">Snowflake</span> của Twitter: chia ID thành nhiều phần, mỗi phần lấy từ một nguồn, rồi ghép lại. Mỗi máy tự sinh, không cần hỏi máy khác.</p><table class="compare"><thead><tr><th>Phần</th><th>Bit</th><th>Ý nghĩa</th></tr></thead><tbody><tr><td>Dấu</td><td>1</td><td>luôn 0, để dành</td></tr><tr><td>Thời gian</td><td>41</td><td>ms từ epoch</td></tr><tr><td>Data center</td><td>5</td><td>tối đa 32</td></tr><tr><td>Máy</td><td>5</td><td>32 máy mỗi DC</td></tr><tr><td>Sequence</td><td>12</td><td>đếm trong 1 ms</td></tr></tbody></table>',
        changes: [['+', 'Gen 1, Gen 2 ghép ID'], ['-', 'Ticket server']],
        hide: ['tk'], show: ['gen1', 'gen2', 'clock', 'cfg', 'seq'], focus: ['gen1'],
        notes: { tk: null, gen1: ['0 | 41 | 5 | 5 | 12', 'info'] },
        flows: [[{ on: 'w1g1' }, { on: 'w2g2' }], [{ on: 'clk', kind: 'ping' }, { on: 'cf', kind: 'ping' }, { on: 'sq', kind: 'ping' }], [{ on: 'w1g1', kind: 'res', back: true }, { on: 'w2g2', kind: 'res', back: true }]],
        chips: { len: ['64 bit', 'good'], sort: ['có', 'good'], spof: ['không', 'good'], rate: ['—'] }
      },
      {
        short: 'Thời gian', title: '41 bit thời gian: sắp xếp và tuổi thọ', chapter: ['Thiết kế', 'violet'],
        body: '<p>41 bit đứng ngay sau bit dấu là số mili giây tính từ một <span class="term">epoch</span> (mốc thời gian gốc) tự chọn; Twitter chọn 04/11/2010. Thời gian nằm ở bit cao nên ID sinh sau luôn lớn hơn: sắp theo ID là sắp theo thời gian. Muốn biết ID tạo lúc nào, tách 41 bit đó ra rồi cộng epoch.</p><p>2^41 − 1 ms ≈ 69 năm. Chọn epoch gần hiện tại để kéo dài hạn dùng; hết hạn thì phải đổi epoch hoặc chuyển đổi ID.</p>',
        focus: ['clock'],
        notes: { gen1: null, clock: ['ms từ 04/11/2010', 'info'] },
        flows: [{ on: 'w1g1' }, { on: 'clk', kind: 'ping' }, { on: 'w1g1', kind: 'res', back: true }],
        chips: { sort: ['theo ms', 'good'] }
      },
      {
        short: 'Sequence', title: 'Máy, data center và sequence', chapter: ['Thiết kế', 'violet'],
        body: '<p><b>DC ID</b> và <b>machine ID</b> được gán lúc khởi động và gần như không đổi. Đổi nhầm là sinh ID trùng, nên mọi thay đổi phải duyệt kỹ. Nhờ hai phần này, Gen 1 và Gen 2 không bao giờ đụng nhau.</p><p><b>Sequence</b> 12 bit đếm ID đã sinh trong cùng một mili giây trên một máy, sang mili giây mới thì về 0. 2^12 = 4096 ID mỗi ms, tức khoảng 4 triệu ID mỗi giây một máy, dư xa mức 10000.</p>',
        focus: ['cfg', 'seq'],
        notes: { clock: null, cfg: ['DC 3 · máy 17', 'info'], seq: ['0, 1, 2… mỗi ms', 'info'], gen2: ['DC 3 · máy 18', 'info'] },
        flows: [[{ on: 'w1g1' }, { on: 'w2g2' }], [{ on: 'cf', kind: 'ping' }, { on: 'sq', kind: 'ping' }], [{ on: 'w1g1', kind: 'res', back: true }, { on: 'w2g2', kind: 'res', back: true }], [{ on: 'w1g1' }, { on: 'w2g2' }], { on: 'sq', kind: 'ping' }, [{ on: 'w1g1', kind: 'res', back: true }, { on: 'w2g2', kind: 'res', back: true }]],
        chips: { rate: ['4096/ms/máy', 'good'] }
      },
      {
        short: 'Mở rộng', title: 'Đồng hồ lệch, chỉnh bit, luôn sẵn sàng', chapter: ['Thảo luận', 'amber'],
        body: '<p><b>Đồng hồ</b>: thiết kế giả định mọi máy cùng giờ. Thực tế đồng hồ lệch, có khi còn lùi lại, và ID có thể sai thứ tự hoặc trùng. <span class="term">NTP</span> (Network Time Protocol) là cách phổ biến để kéo đồng hồ các máy về gần nhau.</p><p><b>Chỉnh độ dài</b>: hệ ít tải mà cần sống lâu thì bớt bit sequence, thêm bit thời gian. <b>Sẵn sàng cao</b>: bộ sinh ID nằm trên đường đi của mọi lần ghi, nên phải luôn sống.</p>',
        focus: ['clock'],
        notes: { cfg: null, seq: null, gen2: null, clock: ['lệch giờ? dùng NTP', 'warn'] },
        flows: [[{ on: 'w1g1' }, { on: 'w2g2' }], { on: 'clk', kind: 'ping' }, [{ on: 'w1g1', kind: 'res', back: true }, { on: 'w2g2', kind: 'res', back: true }]],
        chips: { sort: ['phụ thuộc đồng hồ', 'warn'] }
      },
      {
        short: 'Tổng kết', title: 'Chọn cách sinh ID theo yêu cầu', chapter: ['Tổng kết', 'ink'],
        body: '<ul class="takeaways"><li>auto_increment một máy không co giãn được.</li><li>Multi-master: không trùng nhưng không theo thời gian, khó thêm máy.</li><li>UUID: không phối hợp, nhưng 128 bit và không sắp được.</li><li>Ticket server: đơn giản nhưng là điểm hỏng duy nhất.</li><li>Snowflake: 1 + 41 + 5 + 5 + 12 bit, mỗi máy tự sinh, sắp theo thời gian.</li><li>41 bit thời gian dùng được ~69 năm; 4096 ID mỗi ms mỗi máy.</li><li>Nhớ nhắc đồng hồ lệch (NTP) và tính sẵn sàng.</li></ul>',
        callout: { kind: 'next', title: 'Bài sau', text: 'Rút gọn URL: dùng chính bộ sinh ID này để tạo link ngắn 7 ký tự.' },
        focus: [], notes: { clock: null },
        flows: [[{ on: 'w1g1' }, { on: 'w2g2' }], [{ on: 'clk', kind: 'ping' }, { on: 'cf', kind: 'ping' }, { on: 'sq', kind: 'ping' }], [{ on: 'w1g1', kind: 'res', back: true }, { on: 'w2g2', kind: 'res', back: true }]],
        chips: { sort: ['có', 'good'] }
      }
    ]
  }
})
