/* CppPad 本地运行线程：把 JSCPP 放到 Worker 里，避免运行时卡住界面 */
self.window = self;
importScripts('jscpp.js');

self.postMessage({ type: 'ready' });

self.onmessage = function (e) {
  var d = e.data || {};
  if (d.type !== 'run') return;
  var output = [];
  try {
    self.window.JSCPP.run(d.code, '', {
      stdio: {
        drain: function () {
          return d.input || '';
        },
        needInput: function () {
          if (d.eof) return '';
          throw new Error('__CPPPAD_NEED_INPUT__');
        },
        write: function (s) {
          if (output.length < 4000) output.push(String(s));
        }
      },
      maxTimeout: d.timeout,
      // 无符号溢出按 C 标准静默截断（unsigned char sum = 300 得 44），
      // 不这么设的话 jscpp 会直接报 "overflow when casting" 把整个程序停掉
      unsigned_overflow: 'ignore'
    });
    self.postMessage({ type: 'done', out: output.join(''), seq: d.seq });
  } catch (err) {
    self.postMessage({
      type: 'error',
      message: String(err && err.message ? err.message : err),
      out: output.join(''),
      seq: d.seq
    });
  }
};
