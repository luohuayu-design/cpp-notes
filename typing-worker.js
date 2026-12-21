/* 代码闯关的判题线程：JSCPP 是同步执行，放在 Worker 里，页面和计时器都不会被卡住 */
self.window = self;
importScripts('jscpp.js');

self.postMessage({ type: 'ready' });

self.onmessage = function (e) {
  var d = e.data || {};
  if (d.type !== 'run') return;
  var code = d.code || '';
  var cases = d.cases || [];
  var timeout = d.timeout || 3000;

  for (var i = 0; i < cases.length; i++) {
    var out = [];
    var res = { type: 'case', index: i, ok: true, out: '', error: '' };
    try {
      self.window.JSCPP.run(code, '', {
        stdio: {
          // 每个用例的输入一次给完，程序再读就算到了输入末尾
          drain: (function (idx) {
            return function () { return (cases[idx] && cases[idx].in) || ''; };
          })(i),
          needInput: function () { return ''; },
          write: function (s) {
            if (out.length < 4000) out.push(String(s));
          }
        },
        maxTimeout: timeout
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
    res.out = out.join('');
    self.postMessage(res);
    if (!res.ok) break;
  }
  self.postMessage({ type: 'done' });
};
