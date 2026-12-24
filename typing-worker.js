/* 代码闯关的判题线程：JSCPP 是同步执行，放在 Worker 里，页面和计时器都不会被卡住 */
self.window = self;
importScripts('jscpp.js?v=20261225');

self.postMessage({ type: 'ready' });

self.onmessage = function (e) {
  var d = e.data || {};
  if (d.type !== 'run') return;
  var code = d.code || '';
  var cases = d.cases || [];
  var timeout = d.timeout || 3000;

  for (var i = 0; i < cases.length; i++) {
    var out = [];
    var sent = 0;
    var asked = false;
    var buf = '';
    var flush = function (idx) {
      return function () {
        if (!buf) return;
        self.postMessage({ type: 'out', index: idx, text: buf });
        sent += buf.length;
        buf = '';
      };
    }(i);
    var res = { type: 'case', index: i, ok: true, out: '', error: '' };
    try {
      self.window.JSCPP.run(code, '', {
        stdio: {
          // 每个用例的输入一次给完，程序再读就算到了输入末尾；
          // 第一次取输入时告诉页面「现在要喂这一串」，页面把它像打字一样显示出来
          drain: (function (idx) {
            return function () {
              var text = (cases[idx] && cases[idx].in) || '';
              if (!asked) {
                asked = true;
                self.postMessage({ type: 'ask', index: idx, text: text });
              }
              return text;
            };
          })(i),
          needInput: function () { return ''; },
          write: function (s) {
            s = String(s);
            if (out.length < 4000) out.push(s);
            // 边跑边把输出发回页面，让学生看到一行行冒出来（小批量发送，避免刷屏卡顿）
            if (sent + buf.length < 6000) {
              buf += s;
              if (buf.length >= 24 || buf.indexOf('\n') >= 0) flush();
            }
          }
        },
        maxTimeout: timeout,
        // 无符号溢出按 C 标准静默截断（unsigned char sum = 300 得 44），
        // 否则 jscpp 会直接报 "overflow when casting" 把整个程序停掉
        unsigned_overflow: 'ignore'
      });
    } catch (err) {
      var msg = String(err && err.message ? err.message : err);
      // C++ 里 main 不写 return 0 也算正常结束（自动返回 0）。
      // 运行器会拿这条报错，但它是 main 的隐式返回，不是学生的错：
      // 这种报错没有行号（<position unavailable>），带行号的是真的漏了 return。
      if (/you must return a value/i.test(msg) && !/^\s*\d+:\d+/.test(msg)) {
        res.ok = true;
        res.error = '';
      } else {
        res.ok = false;
        res.error = msg;
      }
    }
    flush();
    res.out = out.join('');
    self.postMessage(res);
    if (!res.ok) break;
  }
  self.postMessage({ type: 'done' });
};
