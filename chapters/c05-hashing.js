CH((() => {
  const R = 12
  const P = d => { const t = (d - 45) * Math.PI / 180; return [+(R * Math.cos(t)).toFixed(2), +(R * Math.sin(t)).toFixed(2)] }
  const arc = (a, b) => {
    if (b <= a) b += 360
    const n = Math.max(1, Math.round((b - a) / 18)), out = []
    for (let i = 1; i < n; i++) out.push(P(a + (b - a) * i / n))
    return out
  }
  const L = (from, to, a, b) => { const v = arc(a, b); return v.length ? { from, to, via: v } : { from, to } }
  const srv = (d, title, tone, noteAt) => ({ kind: 'box', at: P(d), size: [2.4, 2.4, 2], tone: tone || 'blue', title, noteAt: noteAt || 'top' })
  const key = (d, title, noteAt) => ({ kind: 'box', at: P(d), size: [1.7, 1.7, 1.2], tone: 'yellow', title, noteAt: noteAt || 'top' })
  const A = { k1: 0, r1: 45, k2: 90, r2: 135, k3: 180, r3: 220, k0: 255, r4: 285, r0: 320 }
  const V = { v00: 270, v10: 330, v01: 30, kv: 70, v11: 105, v02: 150, v12: 210 }

  return {
    id: 'c05', mod: 2, num: '5', title: 'Consistent hashing',
    subtitle: 'Chia key cho nhiều server sao cho thêm hay bớt một máy chỉ dời một phần nhỏ dữ liệu.',
    minutes: 15, level: 'Trung bình',
    legend: [['req', 'request'], ['ping', 'tìm server'], ['kill', 'server mất']],
    goals: [
      ['Vì sao hash % N vỡ khi đổi số server', 2],
      ['Vòng băm và quy tắc theo chiều kim đồng hồ', 4],
      ['Thêm, bớt server chỉ dời một đoạn', 6],
      ['Hai vấn đề của cách cơ bản', 7],
      ['Virtual node và đánh đổi bộ nhớ', 9]
    ],
    scene: {
      chips: [
        { id: 'n', label: 'Số server' },
        { id: 'moved', label: 'Key phải dời' },
        { id: 'skew', label: 'Lệch tải' }
      ],
      nodes: {
        client: { kind: 'device', at: [-8, 8], size: [4.4, 3.6, 0.9], label: 'cache client' },
        hash: { kind: 'box', at: [-2, 2], size: [2.6, 2.6, 1.8], tone: 'yellow', title: 'h % N' },
        m0: { kind: 'box', at: [-3.5, -11.5], size: [2.2, 2.2, 1.6], tone: 'blue', title: 'S0', noteAt: 'right' },
        m1: { kind: 'box', at: [1.5, -6.5], size: [2.2, 2.2, 1.6], tone: 'blue', title: 'S1', noteAt: 'right' },
        m2: { kind: 'box', at: [6.5, -1.5], size: [2.2, 2.2, 1.6], tone: 'blue', title: 'S2', noteAt: 'right' },
        m3: { kind: 'box', at: [11.5, 3.5], size: [2.2, 2.2, 1.6], tone: 'blue', title: 'S3', noteAt: 'right' },
        r0: srv(A.r0, 'S0'),
        r1: srv(A.r1, 'S1', 'blue', 'bottom'),
        r2: srv(A.r2, 'S2', 'blue', 'bottom'),
        r3: srv(A.r3, 'S3'),
        r4: srv(A.r4, 'S4'),
        k0: key(A.k0, 'k0'),
        k1: key(A.k1, 'k1'),
        k2: key(A.k2, 'k2', 'bottom'),
        k3: key(A.k3, 'k3'),
        v00: srv(V.v00, 's0_0'),
        v10: srv(V.v10, 's1_0', 'purple'),
        v01: srv(V.v01, 's0_1', 'blue', 'bottom'),
        v11: srv(V.v11, 's1_1', 'purple', 'bottom'),
        v02: srv(V.v02, 's0_2', 'blue', 'bottom'),
        v12: srv(V.v12, 's1_2', 'purple'),
        kv: key(V.kv, 'k', 'bottom')
      },
      links: {
        ch: { from: 'client', to: 'hash' },
        h0: { from: 'hash', to: 'm0' },
        h1: { from: 'hash', to: 'm1' },
        h2: { from: 'hash', to: 'm2' },
        h3: { from: 'hash', to: 'm3' },
        d01: L('r0', 'r1', A.r0, A.r1),
        d12: L('r1', 'r2', A.r1, A.r2),
        d23: L('r2', 'r3', A.r2, A.r3),
        d30: L('r3', 'r0', A.r3, A.r0),
        s3k0: L('r3', 'k0', A.r3, A.k0),
        sk0r0: L('k0', 'r0', A.k0, A.r0),
        sr0k1: L('r0', 'k1', A.r0, A.k1),
        sk1r1: L('k1', 'r1', A.k1, A.r1),
        sr1k2: L('r1', 'k2', A.r1, A.k2),
        sk2r2: L('k2', 'r2', A.k2, A.r2),
        sr2k3: L('r2', 'k3', A.r2, A.k3),
        sk3r3: L('k3', 'r3', A.k3, A.r3),
        sk0r4: L('k0', 'r4', A.k0, A.r4),
        sr4r0: L('r4', 'r0', A.r4, A.r0),
        sk1k2: L('k1', 'k2', A.k1, A.k2),
        w1: L('v00', 'v10', V.v00, V.v10),
        w2: L('v10', 'v01', V.v10, V.v01),
        w3: L('v01', 'kv', V.v01, V.kv),
        w4: L('kv', 'v11', V.kv, V.v11),
        w5: L('v11', 'v02', V.v11, V.v02),
        w6: L('v02', 'v12', V.v02, V.v12),
        w7: L('v12', 'v00', V.v12, V.v00)
      },
      steps: [
        {
          short: 'hash % N', title: 'Chia key bằng hash % N', chapter: ['Bài toán', 'red'],
          body: '<p>Muốn <span class="term">scale ngang</span> (thêm máy thay vì nâng cấp máy) thì phải chia request và dữ liệu đều cho các server. Cách dễ nhất: <code>server = hash(key) % N</code>, với N là số server.</p><p>Ví dụ 4 server cache và 8 key. Key k3 có hash 16, mà 16 % 4 = 0, nên k3 nằm ở S0. Mỗi server nhận đúng 2 key. Rất ổn, miễn là N không đổi.</p>',
          show: ['client', 'hash', 'm0', 'm1', 'm2', 'm3'], focus: ['hash'],
          linkStyle: { sk1k2: 'hidden' },
          notes: { m0: ['k3 k7', 'info'], m1: ['k1 k5', 'info'], m2: ['k0 k4', 'info'], m3: ['k2 k6', 'info'] },
          flows: [{ on: 'ch' }, [{ on: 'h0', kind: 'ping' }, { on: 'h1', kind: 'ping' }, { on: 'h2', kind: 'ping' }, { on: 'h3', kind: 'ping' }]],
          chips: { n: ['4'], moved: ['—'], skew: ['đều', 'good'] }
        },
        {
          short: 'Rehash', title: 'Mất một server: gần hết key đổi chỗ', chapter: ['Bài toán', 'red'],
          body: '<p>S1 chết. Ba máy còn lại được đánh số lại 0, 1, 2 và công thức thành <code>hash % 3</code>. Hash của key không đổi, nhưng số dư thì đổi: 6 trên 8 key nhảy sang server khác, không chỉ 2 key từng nằm trên S1.</p><p>Client hỏi nhầm chỗ, cache trượt hàng loạt và mọi request dội xuống database. Ta cần cách chỉ dời phần dữ liệu của máy vừa mất.</p>',
          callout: { kind: 'warn', title: 'Bão cache miss', text: 'Với hash % N, đổi N gần như xáo trộn toàn bộ. Thêm máy để giảm tải lại gây ra đợt tải lớn nhất.' },
          focus: ['m1'], linkStyle: { h1: 'cut' },
          notes: { m0: ['k1 k4 k6', 'warn'], m1: ['chết', 'bad'], m2: ['k0 k3 k5', 'warn'], m3: ['k2 k7', 'warn'] },
          flows: [{ on: 'ch' }, [{ on: 'h0', kind: 'ping' }, { on: 'h1', kind: 'kill' }, { on: 'h2', kind: 'ping' }, { on: 'h3', kind: 'ping' }]],
          chips: { n: ['4 → 3', 'warn'], moved: ['6/8 key', 'bad'] }
        },
        {
          short: 'Vòng băm', title: 'Uốn không gian băm thành vòng', chapter: ['Kỹ thuật', 'violet'],
          body: '<p>Hàm băm trả về số trong một khoảng cố định; với SHA-1 là từ 0 tới 2<sup>160</sup> − 1. Nối hai đầu lại, ta có <b>vòng băm</b> (hash ring).</p><p>Đặt server lên vòng bằng cách băm tên hoặc IP của nó. Vị trí của một server không phụ thuộc có bao nhiêu server khác. Không còn phép <code>% N</code> nào nữa.</p>',
          hide: ['client', 'hash', 'm0', 'm1', 'm2', 'm3'], show: ['r0', 'r1', 'r2', 'r3'], focus: ['r0', 'r1', 'r2', 'r3'],
          notes: { m0: null, m1: null, m2: null, m3: null, r0: ['hash(tên server)', 'info'] },
          flows: [{ on: 'd01', kind: 'ping' }, { on: 'd12', kind: 'ping' }, { on: 'd23', kind: 'ping' }, { on: 'd30', kind: 'ping' }],
          chips: { n: ['4'], moved: ['—'], skew: ['—'] }
        },
        {
          short: 'Tìm server', title: 'Đi theo chiều kim đồng hồ', chapter: ['Kỹ thuật', 'violet'],
          body: '<p>Băm key bằng cùng hàm đó để đặt key lên vòng. Từ vị trí của key, đi theo chiều kim đồng hồ; server đầu tiên gặp là nơi giữ key.</p><p>Ở đây k0 thuộc S0, k1 thuộc S1, k2 thuộc S2, k3 thuộc S3. Mỗi server sở hữu đoạn vòng từ server liền trước tới chính nó; đoạn đó gọi là <span class="term">partition</span>.</p>',
          show: ['k0', 'k1', 'k2', 'k3'], focus: ['k0', 'k1', 'k2', 'k3'],
          linkStyle: { d01: 'hidden', d12: 'hidden', d23: 'hidden', d30: 'hidden' },
          notes: { r0: null },
          flows: [[{ on: 'sk0r0', kind: 'ping' }, { on: 'sk1r1', kind: 'ping' }, { on: 'sk2r2', kind: 'ping' }, { on: 'sk3r3', kind: 'ping' }]],
          chips: { skew: ['đều', 'good'] }
        },
        {
          short: 'Thêm', title: 'Thêm S4: chỉ một đoạn bị dời', chapter: ['Kỹ thuật', 'violet'],
          body: '<p>S4 rơi vào giữa k0 và S0. Từ k0 đi theo chiều kim đồng hồ, giờ gặp S4 trước, nên chỉ k0 chuyển sang S4; k1, k2, k3 đứng yên.</p><p>Tìm key bị ảnh hưởng: từ S4 đi <b>ngược</b> chiều kim đồng hồ tới server gần nhất (S3). Mọi key trong đoạn từ S3 tới S4 chuyển sang S4; phần còn lại của vòng không bị đụng tới.</p>',
          show: ['r4'], focus: ['r4', 'k0'],
          linkStyle: { sk0r0: 'hidden', s3k0: 'hot', sk0r4: 'hot' },
          notes: { r4: ['nhận k0', 'ok'] },
          flows: [{ on: 'sk0r4', kind: 'ping' }, [{ on: 'sk1r1', kind: 'ping' }, { on: 'sk2r2', kind: 'ping' }, { on: 'sk3r3', kind: 'ping' }]],
          chips: { n: ['5', 'good'], moved: ['1/4 key', 'good'] }
        },
        {
          short: 'Bớt', title: 'Bớt S1: chỉ key của S1 đi tiếp', chapter: ['Kỹ thuật', 'violet'],
          body: '<p>S1 rời vòng. k1 đi tiếp theo chiều kim đồng hồ, gặp S2, nên chuyển sang S2. Các key khác vẫn ở chỗ cũ.</p><p>Đoạn bị ảnh hưởng: từ S1 đi ngược tới server gần nhất (S0). Key trong đoạn đó chuyển cho server kế tiếp theo chiều kim đồng hồ, tức S2. Trung bình chỉ khoảng k/n key phải dời, với k là số key và n là số server.</p>',
          hide: ['r1'], focus: ['k1', 'r2'],
          linkStyle: { s3k0: null, sk0r4: null, sr0k1: 'hot', sk1k2: 'hot' },
          notes: { r4: null, r2: ['nhận k1', 'ok'] },
          flows: [{ on: 'sk1k2', kind: 'ping' }, { on: 'sk2r2', kind: 'ping' }],
          chips: { n: ['4'], moved: ['1/4 key', 'good'] }
        },
        {
          short: 'Hai vấn đề', title: 'Hai vấn đề của cách cơ bản', chapter: ['Bài toán', 'red'],
          body: '<p><b>Partition không đều.</b> Server vào ra bất cứ lúc nào, nên không giữ được các đoạn bằng nhau. Sau khi S1 rời đi, S2 ôm một đoạn lớn gấp mấy lần S0.</p><p><b>Key dồn cục.</b> Dù server cách đều, key vẫn có thể tụ vào một đoạn. Kết quả: một server gánh gần hết dữ liệu, server khác gần như rảnh.</p>',
          focus: ['r2', 'r0'],
          linkStyle: { sr0k1: null, sk1k2: null },
          notes: { r2: ['k1 k2 · đoạn lớn', 'bad'], r0: ['0 key', 'info'] },
          flows: [[{ on: 'sk1k2', kind: 'ping' }, { on: 'sk2r2', kind: 'ping' }], { on: 'sk2r2', kind: 'ping' }],
          chips: { skew: ['lệch nặng', 'bad'] }
        },
        {
          short: 'Virtual node', title: 'Virtual node: mỗi server nhiều vị trí', chapter: ['Kỹ thuật', 'violet'],
          body: '<p>Mỗi server được đặt lên vòng ở nhiều chỗ, gọi là <span class="term">virtual node</span>. Khối xanh là S0 với s0_0, s0_1, s0_2; khối tím là S1 với s1_0, s1_1, s1_2. Hệ thống thật dùng hàng trăm vnode cho mỗi server.</p><p>Tra cứu vẫn vậy: từ key đi theo chiều kim đồng hồ tới vnode đầu tiên, rồi quy về server thật. Key k gặp s1_1 trước, nên thuộc S1.</p>',
          hide: ['r0', 'r2', 'r3', 'r4', 'k0', 'k1', 'k2', 'k3'], show: ['v00', 'v10', 'v01', 'v11', 'v02', 'v12', 'kv'], focus: ['kv', 'v11'],
          notes: { r2: null, r0: null, v11: ['→ S1', 'ok'] },
          flows: [{ on: 'w4', kind: 'ping' }],
          chips: { n: ['2 · 6 vnode'], moved: ['—'], skew: ['giảm', 'good'] }
        },
        {
          short: 'Đánh đổi', title: 'Càng nhiều vnode, tải càng đều', chapter: ['Kỹ thuật', 'violet'],
          body: '<p>Mỗi server giữ nhiều đoạn nhỏ rải khắp vòng, nên chỗ lệch bù trừ cho nhau. Thí nghiệm cho thấy độ lệch chuẩn của tải khoảng 10% giá trị trung bình với 100 vnode, và khoảng 5% với 200 vnode.</p><p>Đổi lại phải lưu thông tin của mọi vnode. Chọn số vnode theo nhu cầu cân bằng và bộ nhớ. Server mạnh hơn có thể nhận nhiều vnode hơn để gánh nhiều hơn.</p>',
          focus: ['v00', 'v01', 'v02', 'v10', 'v11', 'v12'],
          notes: { v11: null, v00: ['S0 · 3 đoạn', 'info'], v10: ['S1 · 3 đoạn', 'info'] },
          flows: [[{ on: 'w1', kind: 'ping' }, { on: 'w3', kind: 'ping' }, { on: 'w5', kind: 'ping' }], [{ on: 'w2', kind: 'ping' }, { on: 'w4', kind: 'ping' }, { on: 'w6', kind: 'ping' }, { on: 'w7', kind: 'ping' }]],
          chips: { skew: ['~5–10%', 'good'] }
        },
        {
          short: 'Tổng kết', title: 'Consistent hashing trong một trang', chapter: ['Tổng kết', 'ink'],
          body: '<ul class="takeaways"><li>hash % N dời gần hết key khi N đổi, gây bão cache miss.</li><li>Server và key cùng nằm trên vòng băm; key thuộc server đầu tiên theo chiều kim đồng hồ.</li><li>Thêm hoặc bớt server chỉ dời khoảng k/n key, trong một đoạn xác định.</li><li>Virtual node làm partition và tải đều hơn, đổi lại tốn bộ nhớ.</li><li>Lợi ích: dễ scale ngang, giảm hotspot.</li><li>Có mặt trong Amazon Dynamo, Cassandra, Discord, Akamai CDN, Google Maglev.</li></ul>',
          callout: { kind: 'next', title: 'Bài sau', text: 'Thiết kế key-value store: ghép consistent hashing với sao chép dữ liệu và xử lý lỗi.' },
          focus: [], notes: { v00: null, v10: null },
          flows: [{ on: 'w4', kind: 'ping' }, { on: 'w1', kind: 'ping' }]
        }
      ]
    }
  }
})())
