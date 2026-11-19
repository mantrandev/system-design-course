CH({
  id: 'c06', mod: 2, num: '6', title: 'Thiết kế key-value store',
  subtitle: 'Từ một hash table trong RAM tới một kho phân tán tự chia, tự sao chép và tự chữa lành.',
  minutes: 24, level: 'Nâng cao',
  legend: [['req', 'request'], ['res', 'response'], ['write', 'ghi'], ['msg', 'sao chép'], ['ping', 'heartbeat, so sánh'], ['kill', 'mất liên lạc'], ['slow', 'chậm']],
  goals: [
    ['Định lý CAP và chọn CP hay AP', 4],
    ['Chia dữ liệu và sao chép trên vòng hash', 6],
    ['Quorum N, W, R chỉnh mức nhất quán', 7],
    ['Vector clock phát hiện xung đột', 9],
    ['Gossip, hinted handoff, Merkle tree', 12],
    ['Đường ghi và đường đọc trong một node', 13]
  ],
  scene: {
    chips: [
      { id: 'data', label: 'Dữ liệu' },
      { id: 'rep', label: 'Bản sao' },
      { id: 'quorum', label: 'Quorum' },
      { id: 'cons', label: 'Nhất quán' }
    ],
    nodes: {
      client: { kind: 'device', at: [-11, 11], size: [4.6, 3.8, 0.9], label: 'client A' },
      clientB: { kind: 'device', at: [3, 16], size: [4.6, 3.8, 0.9], label: 'client B' },
      kv: { kind: 'box', at: [0, 0], size: [3, 3, 2.6], tone: 'blue', title: 'KV', lines: 2 },
      disk: { kind: 'cyl', at: [7, -7], r: 1.4, h: 2.2, tone: 'purple', title: 'Disk' },
      n1: { kind: 'cyl', at: [-1, 1], r: 1.3, h: 2, tone: 'purple', title: 'n1' },
      n2: { kind: 'cyl', at: [2, -12], r: 1.3, h: 2, tone: 'purple', title: 'n2' },
      n3: { kind: 'cyl', at: [12, -2], r: 1.3, h: 2, tone: 'purple', title: 'n3', noteAt: 'right' },
      s0: { kind: 'cyl', at: [-6.25, -6.75], r: 1.3, h: 2, tone: 'purple', title: 's0' },
      s1: { kind: 'cyl', at: [1.25, -14.25], r: 1.3, h: 2, tone: 'purple', title: 's1' },
      s2: { kind: 'cyl', at: [11.5, -11.5], r: 1.3, h: 2, tone: 'purple', title: 's2', noteAt: 'right' },
      s2x: { kind: 'cyl', at: [11.5, -11.5], r: 1.3, h: 2, tone: 'rose', title: 's2' },
      s3: { kind: 'cyl', at: [14.25, -1.25], r: 1.3, h: 2, tone: 'purple', title: 's3', noteAt: 'right' },
      s4: { kind: 'cyl', at: [6.75, 6.25], r: 1.3, h: 2, tone: 'purple', title: 's4', noteAt: 'bottom' },
      s5: { kind: 'cyl', at: [-3.5, 3.5], r: 1.3, h: 2, tone: 'purple', title: 's5' },
      root: { kind: 'box', at: [-3, -11], size: [2.6, 2.6, 1.6], tone: 'yellow', title: 'Root' },
      h12: { kind: 'box', at: [-2, 0], size: [2.6, 2.6, 1.6], tone: 'yellow', title: 'H12' },
      h34: { kind: 'box', at: [8, -10], size: [2.6, 2.6, 1.6], tone: 'yellow', title: 'H34' },
      b1: { kind: 'box', at: [1.5, 8.5], size: [2.4, 2.4, 1.6], tone: 'purple', title: 'k1-3', noteAt: 'bottom' },
      b2: { kind: 'box', at: [6.5, 3.5], size: [2.4, 2.4, 1.6], tone: 'purple', title: 'k4-6', noteAt: 'bottom' },
      b3: { kind: 'box', at: [11.5, -1.5], size: [2.4, 2.4, 1.6], tone: 'purple', title: 'k7-9', noteAt: 'bottom' },
      b4: { kind: 'box', at: [16.5, -6.5], size: [2.4, 2.4, 1.6], tone: 'purple', title: 'k10+', noteAt: 'bottom' },
      node: { kind: 'box', at: [-5, 5], size: [2.6, 2.6, 2.4], tone: 'blue', title: 'Node', lines: 2 },
      log: { kind: 'cyl', at: [-4.5, -6.5], r: 1.3, h: 2, tone: 'purple', title: 'Log', label: 'commit log' },
      mem: { kind: 'box', at: [5, 3], size: [2.6, 2.6, 1.8], tone: 'yellow', title: 'Mem', label: 'memtable' },
      bloom: { kind: 'box', at: [5, -7], size: [2.4, 2.4, 1.6], tone: 'yellow', title: 'Bloom' },
      sst1: { kind: 'cyl', at: [6.5, -16.5], r: 1.2, h: 1.7, tone: 'purple', title: 'SST1', noteAt: 'right' },
      sst2: { kind: 'cyl', at: [11, -12], r: 1.2, h: 1.7, tone: 'purple', title: 'SST2', noteAt: 'right' },
      sst3: { kind: 'cyl', at: [15.5, -7.5], r: 1.2, h: 1.7, tone: 'purple', title: 'SST3', noteAt: 'right' }
    },
    links: {
      ck: { from: 'client', to: 'kv', label: 'put / get' },
      kd: { from: 'kv', to: 'disk', label: 'dữ liệu nguội' },
      cn1: { from: 'client', to: 'n1' },
      n12: { from: 'n1', to: 'n2', style: 'flow' },
      n13: { from: 'n1', to: 'n3', style: 'flow' },
      n23: { from: 'n2', to: 'n3', style: 'dashed', both: true },
      cs5: { from: 'client', to: 's5' },
      cb4: { from: 'clientB', to: 's4' },
      r01: { from: 's0', to: 's1', style: 'dashed' },
      r12: { from: 's1', to: 's2', style: 'dashed' },
      r12x: { from: 's1', to: 's2x', style: 'dashed' },
      r23: { from: 's2', to: 's3', style: 'dashed' },
      r23x: { from: 's2x', to: 's3', style: 'dashed' },
      r34: { from: 's3', to: 's4', style: 'dashed' },
      r45: { from: 's4', to: 's5', style: 'dashed' },
      r50: { from: 's5', to: 's0', style: 'dashed' },
      d51: { from: 's5', to: 's1' },
      d52: { from: 's5', to: 's2' },
      d53: { from: 's5', to: 's3' },
      d14: { from: 's1', to: 's4' },
      th1: { from: 'root', to: 'h12' },
      th2: { from: 'root', to: 'h34' },
      tb1: { from: 'h12', to: 'b1' },
      tb2: { from: 'h12', to: 'b2' },
      tb3: { from: 'h34', to: 'b3' },
      tb4: { from: 'h34', to: 'b4' },
      cnd: { from: 'client', to: 'node' },
      nlog: { from: 'node', to: 'log', label: '1' },
      nmem: { from: 'node', to: 'mem', label: '2' },
      flush: { from: 'mem', to: 'sst3', label: '3 · flush' },
      nbl: { from: 'node', to: 'bloom' },
      bls: { from: 'bloom', to: 'sst2' }
    },
    steps: [
      {
        short: 'Yêu cầu', title: 'Kho chỉ có put và get', chapter: ['Yêu cầu', 'sand'],
        body: '<p><span class="term">Key-value store</span> (kho khoá-giá trị) lưu từng cặp: một key duy nhất trỏ tới một value. Value là gì cũng được (chuỗi, danh sách, object); kho không cần hiểu nó. Key nên ngắn để tra nhanh. API chỉ có <code>put(key, value)</code> và <code>get(key)</code>.</p><p>Yêu cầu: mỗi cặp dưới 10 KB, tổng dữ liệu rất lớn, vẫn trả lời khi có máy hỏng, tự co giãn khi thêm bớt máy, độ trễ thấp, và chỉnh được mức nhất quán.</p>',
        callout: { kind: 'insight', title: 'Ý chính', text: 'Không có thiết kế hoàn hảo. Mỗi lựa chọn cân giữa tốc độ đọc, tốc độ ghi, bộ nhớ, và giữa nhất quán với sẵn sàng.' },
        show: ['client', 'kv'], focus: ['kv'],
        flows: [{ on: 'ck', kind: 'write' }, { on: 'ck', kind: 'res', back: true }, { on: 'ck' }, { on: 'ck', kind: 'res', back: true }],
        chips: { data: ['—'], rep: ['—'], quorum: ['—'], cons: ['—'] }
      },
      {
        short: '1 máy', title: 'Một máy: hash table trong RAM', chapter: ['Thiết kế', 'blue'],
        body: '<p>Bản đơn giản nhất là một <span class="term">hash table</span> (bảng băm) nằm trong RAM: tra một key gần như tức thì. Nhưng RAM đắt và có hạn. Hai mẹo kéo dài: nén dữ liệu, và chỉ giữ phần hay dùng trong RAM, phần nguội đẩy xuống đĩa.</p><p>Dù vậy một máy vẫn sớm đầy. Ta cần chia cặp key-value ra nhiều máy: một <span class="term">distributed hash table</span> (bảng băm phân tán).</p>',
        changes: [['+', 'Đĩa cho dữ liệu nguội'], ['~', 'RAM chỉ giữ dữ liệu nóng']],
        show: ['disk'], focus: ['kv', 'disk'],
        notes: { kv: ['hash table · RAM', 'warn'] },
        flows: [{ on: 'ck' }, { on: 'kd', kind: 'slow' }, { on: 'kd', kind: 'res', back: true }, { on: 'ck', kind: 'res', back: true }],
        chips: { data: ['1 máy', 'warn'] }
      },
      {
        short: 'CAP', title: 'CAP: chỉ giữ được hai trong ba', chapter: ['Thiết kế', 'blue'],
        body: '<p>Khi dữ liệu nằm trên nhiều node, định lý <span class="term">CAP</span> nói chỉ đạt tối đa hai trong ba: <b>Consistency</b> (mọi client thấy cùng dữ liệu cùng lúc), <b>Availability</b> (luôn có câu trả lời dù vài node chết), <b>Partition tolerance</b> (vẫn chạy khi mạng giữa các node bị đứt).</p><p>Mạng chắc chắn sẽ có lúc đứt, nên P là bắt buộc. Hệ CA chỉ có trên giấy; thực tế chỉ có CP hoặc AP.</p>',
        callout: { kind: 'tip', title: 'Lúc mạng ổn', text: 'Ghi vào n1 được chép sang n2 và n3 ngay. Vừa nhất quán vừa sẵn sàng, chưa phải chọn gì.' },
        hide: ['kv', 'disk'], show: ['n1', 'n2', 'n3'], focus: ['n1', 'n2', 'n3'], notes: { kv: null },
        flows: [{ on: 'cn1', kind: 'write' }, [{ on: 'n12', kind: 'msg' }, { on: 'n13', kind: 'msg' }], { on: 'cn1', kind: 'res', back: true }],
        chips: { data: ['3 node'], rep: ['3'], cons: ['C + A', 'good'] }
      },
      {
        short: 'Đứt mạng', title: 'Mạng đứt: chọn CP hay AP', chapter: ['Thiết kế', 'blue'],
        body: '<p>n3 mất liên lạc với n1 và n2. Bản ghi mới ở n1 không tới được n3, nên n3 đang giữ dữ liệu cũ.</p><p><b>CP</b>: chặn ghi cho tới khi mạng lành, chấp nhận trả lỗi. Hợp với ngân hàng, nơi số dư sai là không chấp nhận được. <b>AP</b>: vẫn nhận đọc và ghi, n3 có thể trả bản cũ, mạng lành thì đồng bộ lại. Hợp với giỏ hàng, mạng xã hội.</p>',
        callout: { kind: 'tip', title: 'Hỏi sớm', text: 'Với sản phẩm này, sai một chút hay ngừng một chút thì tệ hơn? Câu trả lời quyết định CP hay AP.' },
        linkStyle: { n13: 'cut', n23: 'cut' },
        notes: { n3: ['bị cô lập · bản cũ', 'bad'] },
        flows: [{ on: 'cn1', kind: 'write' }, [{ on: 'n12', kind: 'msg' }, { on: 'n13', kind: 'kill' }], { on: 'cn1', kind: 'res', back: true }],
        chips: { cons: ['CP hoặc AP', 'warn'] }
      },
      {
        short: 'Ring', title: 'Chia dữ liệu bằng consistent hashing', chapter: ['Đào sâu', 'violet'],
        body: '<p>Hai mục tiêu khi chia: dữ liệu rải đều, và thêm bớt máy thì dời ít dữ liệu nhất. <span class="term">Consistent hashing</span> (bài 5) làm được cả hai: đặt server lên một vòng hash, băm key lên cùng vòng, rồi đi theo chiều kim đồng hồ tới server đầu tiên gặp.</p><p>Thêm máy chỉ lấy bớt một đoạn vòng của hàng xóm. Máy mạnh nhận nhiều <span class="term">virtual node</span> (điểm ảo trên vòng) hơn nên gánh nhiều key hơn.</p>',
        changes: [['+', '6 node trên vòng hash'], ['-', 'n1, n2, n3']],
        hide: ['n1', 'n2', 'n3'], show: ['s0', 's1', 's2', 's3', 's4', 's5'], focus: ['s0'],
        notes: { n3: null, s0: ['key0 thuộc s0', 'info'] },
        linkStyle: { d51: 'hidden', d52: 'hidden', d53: 'hidden', d14: 'hidden' },
        flows: [{ on: 'cs5' }, { on: 'r50' }, { on: 'r50', kind: 'res', back: true }, { on: 'cs5', kind: 'res', back: true }],
        chips: { data: ['6 node', 'good'] }
      },
      {
        short: 'Bản sao', title: 'Sao chép ra N server liền kề', chapter: ['Đào sâu', 'violet'],
        body: '<p>Mỗi key được chép ra <b>N</b> server. Từ vị trí của key, đi theo chiều kim đồng hồ và lấy N server đầu tiên. Với N = 3, key0 nằm ở s0, s1, s2.</p><p>Có virtual node thì vài điểm liền nhau có thể thuộc cùng một máy thật. Khi đi vòng, bỏ qua máy đã chọn để đủ N máy khác nhau.</p>',
        callout: { kind: 'tip', title: 'Rải ra nhiều nơi', text: 'Máy trong cùng data center hay chết cùng lúc (mất điện, đứt mạng). Đặt bản sao ở nhiều data center, nối bằng mạng tốc độ cao.' },
        focus: ['s0', 's1', 's2'],
        notes: { s0: ['bản 1', 'ok'], s1: ['bản 2', 'ok'], s2: ['bản 3', 'ok'] },
        flows: [{ on: 'cs5', kind: 'write' }, { on: 'r50', kind: 'write' }, { on: 'r01', kind: 'msg' }, { on: 'r12', kind: 'msg' }, { on: 'cs5', kind: 'res', back: true }],
        chips: { rep: ['N = 3', 'good'] }
      },
      {
        short: 'Quorum', title: 'Quorum: chờ bao nhiêu xác nhận?', chapter: ['Đào sâu', 'violet'],
        body: '<p>Node nhận request làm <span class="term">coordinator</span> (điều phối) và gửi tới cả N bản sao. Ghi thành công khi có <b>W</b> bản xác nhận; đọc chờ ít nhất <b>R</b> bản trả lời. W = 1 vẫn ghi đủ N nơi, chỉ là chờ một xác nhận.</p><p>Nếu <b>W + R &gt; N</b>, nhóm đọc và nhóm ghi luôn chung ít nhất một node có bản mới nhất: nhất quán mạnh. W, R nhỏ thì nhanh; lớn thì chắc nhưng phải chờ node chậm.</p>',
        callout: { kind: 'insight', title: 'Cấu hình hay gặp', text: 'N = 3, W = R = 2. Đọc nhanh: R = 1, W = N. Ghi nhanh: W = 1, R = N.' },
        focus: ['s5'], linkStyle: { d51: null, d52: null },
        notes: { s5: ['coordinator', 'info'], s0: null, s1: null, s2: ['chậm', 'warn'] },
        flows: [{ on: 'cs5', kind: 'write' }, [{ on: 'r50', kind: 'write' }, { on: 'd51', kind: 'write' }, { on: 'd52', kind: 'slow', ms: 2400 }], [{ on: 'r50', kind: 'res', back: true }, { on: 'd51', kind: 'res', back: true }], { on: 'cs5', kind: 'res', back: true }],
        chips: { quorum: ['W 2 · R 2', 'good'], cons: ['mạnh', 'good'] }
      },
      {
        short: 'Xung đột', title: 'Nhất quán cuối cùng sinh ra xung đột', chapter: ['Đào sâu', 'violet'],
        body: '<p>Có ba mức: <b>strong</b> (đọc luôn thấy bản mới nhất), <b>weak</b> (có thể thấy bản cũ), và <span class="term">eventual consistency</span> (cho đủ thời gian, mọi bản sao sẽ giống nhau). Strong bắt node chặn thao tác mới tới khi tất cả thống nhất, hại tính sẵn sàng. Dynamo và Cassandra chọn eventual; ta cũng vậy.</p><p>Cái giá: hai client sửa cùng key cùng lúc qua hai node khác nhau, để lại hai phiên bản mâu thuẫn.</p>',
        show: ['clientB'], focus: ['s0', 's1'],
        linkStyle: { d51: 'hidden', d52: 'hidden', d14: null },
        notes: { s5: null, s2: null, s0: ['v1: name=Huế', 'warn'], s1: ['v2: name=Vinh', 'warn'] },
        flows: [[{ on: 'cs5', kind: 'write' }, { on: 'cb4', kind: 'write' }], [{ on: 'r50', kind: 'write' }, { on: 'd14', kind: 'write', back: true }], [{ on: 'cs5', kind: 'res', back: true }, { on: 'cb4', kind: 'res', back: true }]],
        chips: { cons: ['eventual', 'warn'] }
      },
      {
        short: 'Vector clock', title: 'Vector clock: ai sinh ra từ ai', chapter: ['Đào sâu', 'violet'],
        body: '<p>Mỗi lần ghi tạo một phiên bản mới, kèm một <span class="term">vector clock</span>: danh sách cặp (server, bộ đếm). Server xử lý lần ghi tăng bộ đếm của chính nó, chưa có thì thêm cặp mới bằng 1.</p><p>Nếu mọi bộ đếm của Y đều ≥ của X thì X là tổ tiên của Y: ghi đè an toàn. Nếu mỗi bên có một bộ đếm lớn hơn bên kia thì hai bản là anh em: xung đột. Client đọc cả hai, gộp lại, ghi một bản mới.</p>',
        callout: { kind: 'warn', title: 'Giá phải trả', text: 'Client phải tự viết logic gộp. Danh sách cặp dài dần; thường cắt cặp cũ nhất khi quá ngưỡng, chấp nhận đôi khi đoán sai quan hệ.' },
        focus: ['s0', 's1'], linkStyle: { d14: 'hidden' },
        notes: { s0: ['s5:2 · s0:1', 'warn'], s1: ['s5:2 · s1:1', 'warn'], client: ['gộp: s5:3 s0:1 s1:1', 'ok'] },
        flows: [[{ on: 'r50', kind: 'res', back: true }, { on: 'r01', kind: 'ping' }], { on: 'cs5', kind: 'res', back: true }, { wait: 300 }, { on: 'cs5', kind: 'write' }, { on: 'r50', kind: 'write' }],
        chips: { cons: ['client tự gộp', 'good'] }
      },
      {
        short: 'Gossip', title: 'Gossip: phát hiện node chết', chapter: ['Sự cố', 'red'],
        body: '<p>Một node nói s2 chết thì chưa đủ tin; cần ít nhất hai nguồn độc lập. Cho mọi node hỏi thăm nhau (all-to-all) thì quá tốn khi có hàng trăm node.</p><p><span class="term">Gossip protocol</span>: mỗi node giữ bảng thành viên kèm bộ đếm heartbeat, định kỳ tăng bộ đếm của mình và gửi bảng cho vài node ngẫu nhiên. Bộ đếm của ai đứng yên quá lâu thì người đó bị coi là offline, và tin này lan ra cả cụm.</p>',
        hide: ['clientB', 's2'], show: ['s2x'], focus: ['s2x'],
        notes: { s0: ['bảng thành viên', 'info'], s1: null, client: null, s2x: ['heartbeat đứng yên', 'bad'] },
        flows: [[{ on: 'r01', kind: 'ping' }, { on: 'r34', kind: 'ping' }], [{ on: 'r45', kind: 'ping' }, { on: 'r50', kind: 'ping' }], [{ on: 'r12x', kind: 'kill' }, { on: 'r23x', kind: 'kill', back: true }]],
        chips: { data: ['5/6 node sống', 'warn'] }
      },
      {
        short: 'Tạm chết', title: 'Sloppy quorum và hinted handoff', chapter: ['Sự cố', 'red'],
        body: '<p>Quorum chặt sẽ chặn ghi khi một bản sao chết. <span class="term">Sloppy quorum</span> nới ra: lấy W node <b>còn sống</b> đầu tiên trên vòng để ghi, R node còn sống để đọc, bỏ qua node chết.</p><p>s2 chết nên s3 nhận ghi thay, kèm một ghi chú "của s2". Khi s2 sống lại, s3 trả dữ liệu cho nó. Đó là <span class="term">hinted handoff</span>: xử lý lỗi tạm thời mà không mất tính sẵn sàng.</p>',
        focus: ['s3'], linkStyle: { d51: null, d53: null },
        notes: { s0: null, s2x: ['tạm chết', 'bad'], s3: ['giữ hộ s2', 'warn'] },
        flows: [{ on: 'cs5', kind: 'write' }, [{ on: 'r50', kind: 'write' }, { on: 'd51', kind: 'write' }, { on: 'd53', kind: 'write' }], { on: 'cs5', kind: 'res', back: true }, { wait: 300 }, { on: 'r23x', kind: 'msg', back: true }],
        chips: { quorum: ['sloppy', 'warn'] }
      },
      {
        short: 'Merkle', title: 'Merkle tree: chỉ đồng bộ phần khác', chapter: ['Sự cố', 'red'],
        body: '<p>Node chết hẳn thì cần <span class="term">anti-entropy</span>: so dữ liệu giữa các bản sao và kéo bản mới về. So từng key thì quá chậm, nên mỗi bản sao dựng một <span class="term">Merkle tree</span>: chia key thành bucket, băm từng bucket, rồi băm dần lên tới gốc.</p><p>So gốc trước. Khớp là xong. Khác thì đi xuống nhánh khác, tới đúng bucket lệch. Lượng truyền tỉ lệ với phần khác, không với tổng dữ liệu.</p>',
        callout: { kind: 'tip', title: 'Mất cả data center', text: 'Sao chép qua nhiều data center. Một nơi tắt hẳn, client vẫn đọc ghi ở nơi khác.' },
        hide: ['client', 's0', 's1', 's2x', 's3', 's4', 's5'], show: ['root', 'h12', 'h34', 'b1', 'b2', 'b3', 'b4'], focus: ['b3'],
        notes: { s2x: null, s3: null, root: ['gốc khác nhau', 'bad'], h12: ['khớp · bỏ qua', 'ok'], h34: ['khác', 'bad'], b3: ['chỉ sync bucket này', 'warn'] },
        flows: [[{ on: 'th1', kind: 'ping' }, { on: 'th2', kind: 'ping' }], [{ on: 'tb3', kind: 'ping' }, { on: 'tb4', kind: 'ping' }], { on: 'tb3', kind: 'msg' }],
        chips: { data: ['đồng bộ lại', 'good'] }
      },
      {
        short: 'Ghi, đọc', title: 'Bên trong một node: ghi và đọc', chapter: ['Đào sâu', 'violet'],
        body: '<p><b>Ghi</b>: (1) nối vào <span class="term">commit log</span> trên đĩa để sập máy không mất; (2) ghi vào <span class="term">memtable</span> trong RAM; (3) memtable đầy thì đổ xuống đĩa thành <span class="term">SSTable</span>, file cặp key-value đã sắp theo key. Chỉ nối thêm, không sửa tại chỗ, nên ghi rất nhanh.</p><p><b>Đọc</b>: hỏi memtable trước. Không có thì hỏi <span class="term">Bloom filter</span> (trả lời "chắc chắn không có" hoặc "có thể có") để biết SSTable nào đáng mở, thay vì mở tất cả.</p>',
        callout: { kind: 'insight', title: 'Mọi node như nhau', text: 'Node nào cũng nhận API, điều phối, sao chép, phát hiện lỗi và lưu trữ. Không có node trung tâm, không có điểm hỏng duy nhất.' },
        hide: ['root', 'h12', 'h34', 'b1', 'b2', 'b3', 'b4'], show: ['client', 'node', 'log', 'mem', 'bloom', 'sst1', 'sst2', 'sst3'], focus: ['log', 'mem', 'bloom'],
        notes: { root: null, h12: null, h34: null, b3: null, sst2: ['có thể có', 'ok'] },
        flows: [{ on: 'cnd', kind: 'write' }, { on: 'nlog', kind: 'write' }, { on: 'nmem', kind: 'write' }, { on: 'flush', kind: 'write' }, { on: 'cnd', kind: 'res', back: true }, { wait: 400 }, { on: 'cnd' }, { on: 'nmem', kind: 'ping' }, { on: 'nmem', kind: 'kill', back: true }, { on: 'nbl', kind: 'ping' }, { on: 'bls' }, { on: 'bls', kind: 'res', back: true }, { on: 'nbl', kind: 'res', back: true }, { on: 'cnd', kind: 'res', back: true }]
      },
      {
        short: 'Tổng kết', title: 'Mỗi yêu cầu, một kỹ thuật', chapter: ['Tổng kết', 'ink'],
        body: '<ul class="takeaways"><li>Dữ liệu lớn: chia bằng consistent hashing.</li><li>Đọc luôn được: sao chép N bản, nhiều data center.</li><li>Ghi luôn được: eventual consistency, vector clock gộp xung đột.</li><li>Chỉnh nhất quán: quorum N, W, R.</li><li>Phát hiện lỗi: gossip.</li><li>Lỗi tạm thời: sloppy quorum, hinted handoff.</li><li>Lỗi vĩnh viễn: Merkle tree.</li><li>Ghi nhanh: commit log, memtable, SSTable; đọc nhanh nhờ Bloom filter.</li></ul>',
        callout: { kind: 'next', title: 'Bài sau', text: 'Sinh ID duy nhất trong hệ phân tán: vì sao auto_increment không đủ.' },
        hide: ['node', 'log', 'mem', 'bloom', 'sst1', 'sst2', 'sst3'], show: ['s0', 's1', 's2', 's3', 's4', 's5'], focus: [],
        notes: { sst2: null },
        linkStyle: { d53: 'hidden' },
        flows: [{ on: 'cs5', kind: 'write' }, [{ on: 'r50', kind: 'write' }, { on: 'd51', kind: 'write' }, { on: 'd52', kind: 'write' }], [{ on: 'r50', kind: 'res', back: true }, { on: 'd51', kind: 'res', back: true }], { on: 'cs5', kind: 'res', back: true }]
      }
    ]
  }
})
