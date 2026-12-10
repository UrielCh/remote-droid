// node_modules/.pnpm/preact@11.2.0_preact-render-to-string@6.8.3/node_modules/preact/dist/preact.mjs
var n;
var t;
var r;
var u;
var i;
var f;
var o;
var e;
var l;
var c;
var a;
var s;
var h = Symbol.for("pv");
var p = {};
var y = [];
var v = /^m(i|n|o|s|text|space)$/;
var w = Array.isArray;
var d = y.slice;
var _ = Object.assign;
function g(n) {
  n && n.parentNode && n.remove();
}
function k(n, t, r) {
  var u, i, f, o = {}, e = arguments.length;
  for (f in t)
    f == "key" ? u = t[f] : f == "ref" && typeof n != "function" ? i = t[f] : o[f] = t[f];
  return e > 2 && (o.children = e > 3 ? d.call(arguments, 2) : r), m(n, o, u, i, null);
}
function m(r, u, i, f, o) {
  var e = { type: r, props: u, key: i, ref: f, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: h, __v: o || ++t, __i: -1, __u: 0 };
  return !o && n.vnode && n.vnode(e), e;
}
function $(n) {
  return n.children;
}
function x(n, t) {
  this.props = n, this.context = t, this.__g = 0;
}
function S(n, t) {
  if (t == null)
    return n.__ && S(n.__, n.__i + 1);
  for (var r;t < n.__k.length; t++)
    if ((r = n.__k[t]) && r.__e)
      return r.__e;
  return typeof n.type != "function" || n.props.__P ? null : S(n);
}
function C(t) {
  var r, u = t.__v, i = u.__e, f = [], o = [], e = t.__P;
  e && ((r = _({ constructor: h }, u)).__v = u.__v + 1, n.vnode && n.vnode(r), z(e, r, u, t.__n, e.namespaceURI, 32 & u.__u ? [i] : null, f, i || S(u), 32 & u.__u, o), r.__v = u.__v, r.__.__k[r.__i] = r, E(f, r, o), u.__ = u.__e = null, r.__e != i && j(r));
}
function j(n) {
  if ((n = n.__) && n.__c && !n.props.__P)
    return n.__e = null, n.__k.some(function(t) {
      return t && (n.__e = t.__e);
    }), j(n);
}
function L(t) {
  (8 & t.__g || (t.__g |= 8, u.push(t), f++)) && i == n.debounceRendering || ((i = n.debounceRendering) || queueMicrotask)(H);
}
function H() {
  try {
    for (var n, t = 1;u.length; )
      u.length > t && u.sort(o), n = u.shift(), t = u.length, 8 & n.__g && C(n);
  } finally {
    (f = u.length) && (i || queueMicrotask)(H);
  }
}
function I(n, t, r, u, i, f, o, e, l, c, a) {
  var s, h, v, w, d, _, g = u.__k || y, k = t.length;
  for (l = q(r, t, g, l, k), s = 0;s < k; s++)
    (v = r.__k[s]) != null && (h = ~v.__i && g[v.__i] || p, v.__i = s, _ = z(n, v, h, i, f, o, e, l, c, a), w = v.__e, (h.ref != v.ref || 8 & h.__u) && (h.ref && G(h.ref, null, v, h), v.ref && a.push(v.ref, v.__c || w, v)), d = d || w, 4 & v.__u ? (l = A(v, l, n, !h.__v), h.__e && (h.__e = null)) : typeof v.type == "function" && _ !== undefined ? l = _ : w && (l = w.nextSibling), v.__u &= -21);
  return r.__e = d, l;
}
function q(n, t, r, u, i) {
  var f, o, e, l, c, a, s, p, y, v = r.length, d = v, _ = 0, g = 0, k = n.__k = Array(i);
  for (f = 0;f < i; f++)
    (o = t[f]) != null && typeof o != "boolean" && typeof o != "function" ? (typeof o != "object" || o.constructor === String ? o = k[f] = m(null, o) : w(o) ? o = k[f] = m($, { children: o }) : o.constructor === h && o.__b ? o = k[f] = m(o.type, o.props, o.key, o.ref, o.__v) : k[f] = o, l = f + _, o.__ = n, o.__b = n.__b + 1, e = null, ~(c = o.__i = P(o, r, l, d)) && (d--, (e = r[c]) && (e.__u |= 2)), e && e.__v ? (o.__u |= 16, c == l - 1 ? _-- : c == l + 1 ? _++ : c != l && (c > l ? _-- : _++, g = 1)) : (~c || (i > v ? _-- : i < v && _++), typeof o.type != "function" && (o.__u |= 4))) : k[f] = null;
  if (g) {
    for (a = [], s = [], f = 0;f < i; f++)
      if ((o = k[f]) && 16 & o.__u) {
        for (_ = 0, p = a.length;_ < p; )
          a[y = _ + p >> 1] < o.__i ? _ = y + 1 : p = y;
        a[_] = o.__i, s[f] = _ + 1;
      }
    for (_ = a.length;f--; )
      s[f] && (s[f] == _ ? _-- : k[f].__u |= 4);
  }
  if (d)
    for (f = 0;f < v; f++)
      !(e = r[f]) || 2 & e.__u || (e.__e == u && (u = S(e)), J(e, e));
  return u;
}
function A(n, t, r, u) {
  var i, f, o, e;
  if (typeof n.type == "function") {
    if (n.props.__P)
      return t;
    if (i = n.__k)
      for (f = 0;f < i.length; f++)
        i[f] && (i[f].__ = n, t = A(i[f], t, r, false));
    return t;
  }
  for (t && !t.parentNode && (t = S(n)) && !t.parentNode && (t = null), o = n.__e, e = t;e && e.nodeType == 8; )
    e = e.nextSibling;
  for (o != e && (!u && r.moveBefore && o.parentNode ? r.moveBefore(o, t) : r.insertBefore(o, t || null)), t = o;(t = t && t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"); )
    ;
  return t;
}
function P(n, t, r, u) {
  var i, { key: f, type: o } = n, e = t[r], l = e && !(2 & e.__u);
  if (e === null && f == null || l && f == e.key && o == e.type)
    return r;
  if (u > (l ? 1 : 0)) {
    for (i = r - 1;i >= 0; i--)
      if ((e = t[i]) && !(2 & e.__u) && f == e.key && o == e.type)
        return i;
    for (i = r + 1;i < t.length; i++)
      if ((e = t[i]) && !(2 & e.__u) && f == e.key && o == e.type)
        return i;
  }
  return -1;
}
function T(n, t, r) {
  r == null && (r = ""), t[0] == "-" ? n.setProperty(t, r) : n[t] = r;
}
function N(n, t, r, u, i) {
  var f, o;
  if (t == "style")
    if (typeof r == "string")
      n.style.cssText = r;
    else {
      if (typeof u == "string" && (n.style.cssText = u = ""), u)
        for (t in u)
          r && t in r || T(n.style, t);
      if (r)
        for (t in r)
          u && r[t] == u[t] || T(n.style, t, r[t]);
    }
  else if (t[0] == "o" && t[1] == "n")
    typeof r != "function" && (r = null), typeof u != "function" && (u = null), (n.__e || (n.__e = {}))[t] = r, r && u || (o = a[t] || (a[t] = V(t)), (n.__a || (n.__a = {}))[t] = c, f = t != (t = t.replace(l, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), r ? n.addEventListener(t, o, f) : n.removeEventListener(t, o, f));
  else {
    if (i == "http://www.w3.org/2000/svg")
      t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in n)
      try {
        return void (n[t] = r == null ? "" : r);
      } catch (n) {}
    if (typeof r == "function")
      return;
    r == null || r === false && t[4] != "-" ? n.removeAttribute(t) : n.setAttribute(t, t == "popover" && r == 1 ? "" : r);
  }
}
function V(t) {
  return function(r) {
    var u = this.__e;
    if (u) {
      if (u = u[t], r[e] == null)
        r[e] = c++;
      else if (r[e] < this.__a[t])
        return;
      return u(n.event ? n.event(r) : r);
    }
  };
}
function z(t, r, u, i, f, o, e, l, c, a) {
  var s, p, v, d, k, b, m, M, C, j, L, H, q, A, O, P, T, N, V = r.type;
  if (r.constructor !== h)
    return null;
  128 & u.__u && (c = 32 & u.__u, s = u.__c.__z) && (r.__u |= c, p = o = [], s.nodeType == 8 ? l = B(s, o) : o.push(s), l = o[0] || l), (s = n.__b) && s(r);
  n:
    if (typeof V == "function") {
      v = e.length;
      try {
        if (M = r.props, C = (s = V.prototype) && s.render, j = (s = V.contextType) && i[s.__c], L = s ? j ? j.props.value : s.__ : i, (d = u.__c) ? (r.__c = d, 2 & d.__g && (d.__g |= 1)) : (C ? r.__c = d = new V(M, L) : (r.__c = d = new x(M, L), d.constructor = V, d.render = K), j && j.sub(d), d.state || (d.state = {}), d.__n = i, d.__g |= 8, d.__h = [], d.__k = []), C && (d.__s || (d.__s = d.state), V.getDerivedStateFromProps && (d.__s == d.state && (d.__s = _({}, d.__s)), _(d.__s, V.getDerivedStateFromProps(M, d.__s)))), k = d.props, b = d.state, d.__v = r, u.__c) {
          if (M !== k && C && !V.getDerivedStateFromProps && d.componentWillReceiveProps && d.componentWillReceiveProps(M, L), r.__v == u.__v && !(8 & d.__g) || !(4 & d.__g) && d.shouldComponentUpdate && d.shouldComponentUpdate(M, d.__s, L) === false) {
            r.__v != u.__v && (d.props = M, d.state = d.__s, d.__g &= -9), r.__e = u.__e, r.__k = u.__k, r.__k.some(function(n) {
              n && (n.__ = r);
            }), y.push.apply(d.__h, d.__k), d.__k = [], d.__h.length && e.push(d), l = S(u);
            break n;
          }
          d.componentWillUpdate && d.componentWillUpdate(M, d.__s, L), C && d.componentDidUpdate && d.__h.push(function() {
            d.componentDidUpdate(k, b, m);
          });
        } else
          C && !V.getDerivedStateFromProps && d.componentWillMount && d.componentWillMount(), C && d.componentDidMount && d.__h.push(d.componentDidMount);
        d.context = L, d.props = M, d.__P = t, d.__g &= -5, H = n.__r, q = C ? 25 : 0;
        do {
          d.__g &= -9, H && H(r), s = d.render(d.props, d.state = d.__s, d.context);
        } while (8 & d.__g && ++q < 25);
        C && (y.push.apply(d.__h, d.__k), d.__k = []), d.state = d.__s, d.getChildContext && (i = _({}, i, d.getChildContext())), C && u.__c && d.getSnapshotBeforeUpdate && (m = d.getSnapshotBeforeUpdate(k, b)), A = s && s.type === $ && s.key == null ? s.props.children : s, M.__P && (s = l, f = (t = M.__P).namespaceURI, c = o = null, u.props && u.props.__P != t && (u.__k.some(function(n) {
          n && J(n, n);
        }), u.__k = null), l = u.__k ? S(u, 0) : null), l = I(t, w(A) ? A : [A], r, u, i, f, o, e, l, c, a), M.__P && (r.__e = null, l = s), r.__u &= -161, p && p.some(g), d.__h.length && e.push(d), 1 & d.__g && (d.__g &= -4);
      } catch (t) {
        if (e.length = v, r.__v = null, c || o)
          if (t && t.then) {
            if (r.__u |= 128 | c, o) {
              for (~(T = o.indexOf(l || undefined)) || (T = o.length);(N = o[T - 1]) && N.nodeType == 8; )
                T--;
              for (;T < o.length; T++)
                if (N = o[T])
                  if (o[T] = null, O) {
                    if (N == P)
                      break;
                  } else {
                    if (N.nodeType != 8)
                      break;
                    N.data.startsWith("$s") && (P = B(O = N));
                  }
            }
            if (!O) {
              for (;l && l.nodeType == 8 && l.nextSibling; )
                l = l.nextSibling;
              O = l;
            }
            (s = B(O = r.__c.__z || (r.__c.__z = O))) ? (r.__e = O, l = s) : r.__e = l, l = l && l.nextSibling;
          } else
            o && o.some(g);
        else
          r.__e = u.__e;
        r.__k || (r.__k = u.__k || []), t && t.then || D(r), n.__e(t, r, u);
      }
    } else
      l = r.__e = F(u.__e, r, u, i, f, o, e, c, a, t);
  return (s = n.diffed) && s(r), l;
}
function B(n, t) {
  if (n && n.nodeType == 8 && n.data.startsWith("$s"))
    for (var r = 1;n = n.nextSibling; ) {
      if (n.nodeType == 8) {
        if (n.data.startsWith("$s"))
          r++;
        else if (n.data.startsWith("/$s") && !--r)
          return n;
      }
      t && t.push(n);
    }
}
function D(n) {
  n && (n.__c && (n.__c.__g |= 4), n.__k && n.__k.some(D));
}
function E(t, r, u) {
  for (var i = 0;i < u.length; )
    G(u[i++], u[i++], u[i++]);
  n.__c && n.__c(r, t), t.some(function(r) {
    try {
      t = r.__h, r.__h = [], t.some(function(n) {
        n.call(r);
      });
    } catch (t) {
      n.__e(t, r.__v);
    }
  });
}
function F(t, r, u, i, f, o, e, l, c, a) {
  var s, h, y, _, k, b, m, M, $ = u.props || p, { props: x, type: C } = r;
  if (C == "svg" ? f = "http://www.w3.org/2000/svg" : C == "math" ? f = "http://www.w3.org/1998/Math/MathML" : f || (f = "http://www.w3.org/1999/xhtml"), o) {
    for (s = 0;s < o.length; s++)
      if ((k = o[s]) && (C ? k.localName == C : k.nodeType == 3)) {
        t = k, o[s] = null;
        break;
      }
  }
  if (!t) {
    if (M = a.ownerDocument || document, !C)
      return M.createTextNode(x);
    t = M.createElementNS(f, C, x.is ? x : a), l && (n.__m && n.__m(r, o), l = false), o = null;
  }
  if (C) {
    if (a = C == "template" && t.content || t, o = C == "textarea" && x.defaultValue != null ? null : o && d.call(a.childNodes), !l && o)
      for ($ = {}, s = 0;s < t.attributes.length; s++)
        $[(k = t.attributes[s]).name] = k.value;
    for (s in $)
      k = $[s], s == "dangerouslySetInnerHTML" ? y = k : s == "children" || (s in x) || s == "value" && ("defaultValue" in x) || s == "checked" && ("defaultChecked" in x) || N(t, s, null, k, f);
    for (s in x)
      k = x[s], s == "children" ? _ = k : s == "dangerouslySetInnerHTML" ? h = k : s == "value" ? b = k : s == "checked" ? m = k : l && typeof k != "function" || $[s] === k || N(t, s, k, $[s], f);
    h ? (l || y && (h.__html == y.__html || h.__html == t.innerHTML) || (t.innerHTML = h.__html), r.__k = []) : (y && (t.textContent = ""), (C == "foreignObject" || f == "http://www.w3.org/1998/Math/MathML" && v.test(C)) && (f = "http://www.w3.org/1999/xhtml"), I(a, w(_) ? _ : [_], r, u, i, f, o, e, o ? o[0] : u.__k && S(u, 0), l, c), o && o.some(g)), l && C != "textarea" || (s = "value", C == "progress" && b == null ? t.removeAttribute(s) : b == null || b === t[s] && (C != "progress" || b) || N(t, s, b, $[s], f), s = "checked", m != null && m != t[s] && N(t, s, m, $[s], f));
  } else
    $ === x || l && t.data == x || (t.data = x);
  return t;
}
function G(t, r, u, i) {
  try {
    typeof t == "function" ? r ? r.__x = t(r) || 1 : i && (i = i.__c || i.__e) && (r = i.__x) && (i.__x = null, typeof r == "function" ? r() : t(null)) : t.current = r;
  } catch (t) {
    n.__e(t, u);
  }
}
function J(t, r, u) {
  var i, f, o, e;
  if (n.unmount && n.unmount(t), !(i = t.ref) || i.current && i.current != t.__e || G(i, null, r, t), i = t.__c) {
    if (i.componentWillUnmount)
      try {
        i.componentWillUnmount();
      } catch (t) {
        n.__e(t, r);
      }
    i.__P = i.__n = null;
  }
  if (i = t.__k)
    for (e = 0;e < i.length; e++)
      i[e] && J(i[e], r, typeof t.type != "function" || u && !t.props.__P);
  !u && (i = t.__c) && (i = i.__z) && (f = B(i, o = [])) && (i == t.__e && o.some(g), g(f), g(i)), u || g(t.__e), t.__e = t.__c = t.__ = null;
}
function K(n, t, r) {
  return this.constructor(n, r);
}
function Q(t, r) {
  var u, i, f, o;
  n.__ && n.__(t, r), r.nodeType == 9 && (r = r.documentElement), i = (u = t && 32 & t.__u) ? null : r.__k, r.__k = m($, { children: [t] }), f = [], o = [], z(r, r.__k, i || p, p, r.namespaceURI, i ? null : r.firstChild ? d.call(r.childNodes) : null, f, i ? i.__e : r.firstChild, u, o), E(f, r.__k, o), r.__k.props.children = null;
}
function R(n, t) {
  n && typeof n == "object" && (n.__u |= 32), Q(n, t);
}
function U(n) {
  function t(n) {
    var r, u;
    return this.getChildContext || (r = new Set, (u = {})[t.__c] = this, this.getChildContext = function() {
      return u;
    }, this.shouldComponentUpdate = function(n) {
      this.props.value != n.value && r.forEach(function(n) {
        n.__g |= 4, L(n);
      });
    }, this.sub = function(n) {
      r.add(n);
      var t = n.componentWillUnmount;
      n.componentWillUnmount = function() {
        r.delete(n), t && t.call(n);
      };
    }), n.children;
  }
  return t.__c = "__cC" + s++, t.__ = n, t.Provider = (t.Consumer = function(n, t) {
    return n.children(t);
  }).contextType = t, t;
}
n = { __e: function(n, t, r, u) {
  for (var i, o, e;t = t.__; )
    if ((i = t.__c) && !(1 & i.__g)) {
      i.__g |= 4;
      try {
        if ((e = (o = i.constructor) && o.getDerivedStateFromError) && i.setState(o.getDerivedStateFromError(n)), i.componentDidCatch && (i.componentDidCatch(n, u || {}), e = 1), e && 8 & i.__g)
          return void (i.__g |= 2);
      } catch (t) {
        n = t;
      }
    }
  throw f = 0, n;
} }, t = 0, r = function(n) {
  return n != null && n.constructor === h;
}, x.prototype.setState = function(n, t) {
  var r = this.__s;
  r && r != this.state || (r = this.__s = _({}, this.state)), typeof n == "function" && (n = n(_({}, r), this.props)), n && (_(r, n), this.__v && (t && this.__k.push(t), L(this)));
}, x.prototype.forceUpdate = function(n) {
  this.__v && (this.__g |= 4, n && this.__h.push(n), L(this));
}, x.prototype.render = $, u = [], f = 0, o = function(n, t) {
  return n.__v.__b - t.__v.__b;
}, e = Symbol(), l = /(PointerCapture)$|Capture$/i, c = 0, a = {}, s = 0;

// node_modules/.pnpm/preact@11.2.0_preact-render-to-string@6.8.3/node_modules/preact/hooks/dist/hooks.mjs
var t2;
var r2;
var u2;
var i2;
var o2 = Object.is;
var f2 = 0;
var c2 = [];
var e2 = [];
var a2 = n;
var v2 = a2.__b;
var l2 = a2.__r;
var m2 = a2.diffed;
var h2 = a2.__c;
var s2 = a2.unmount;
var p2 = a2.__;
function y2(n, t) {
  a2.__h && a2.__h(r2, n, f2 || t), f2 = 0;
  var u = r2.__H || (r2.__H = { __: [], __h: [] });
  return n >= u.__.length && u.__.push({}), u.__[n];
}
function d2(n) {
  return f2 = 1, _2(G2, n);
}
function _2(n, u, i) {
  var f = y2(t2++, 2);
  if (f.t = n, !f.__c && (f.__ = [i ? i(u) : G2(undefined, u), function(n) {
    var t = (f.__N || f.__)[0], r = f.t(t, n);
    o2(t, r) || (f.__N = [r, f.__[1]], f.__c.setState({}));
  }], f.__c = r2, !r2.__f)) {
    r2.__f = true;
    var c = r2.shouldComponentUpdate;
    r2.shouldComponentUpdate = function(n, t, r) {
      var u = this.__H;
      if (!u)
        return true;
      var i = false, f = this.props != n;
      if (u.__.some(function(n) {
        n.__N && (i = true, o2(n.__[0], n.__N[0]) || (f = true));
      }), c) {
        var e = c.call(this, n, t, r);
        return i ? e || f : e;
      }
      return !i || f;
    };
  }
  return f.__;
}
function A2(n, u) {
  var i = y2(t2++, 3);
  !a2.__s && E2(i.__H, u) && (i.__P = true, i.__ = n, i.u = u, r2.__H.__h.push(i));
}
function T2(n) {
  return f2 = 5, w2(function() {
    return { current: n };
  }, []);
}
function w2(n, r) {
  var u = y2(t2++, 7);
  return E2(u.__H, r) && (u.__ = n(), u.__H = r), u.__;
}
function b(n, t) {
  return f2 = 8, w2(function() {
    return n;
  }, t);
}
function P2() {
  var n = y2(t2++, 11);
  if (!n.__) {
    for (var u = r2.__v;!u.__m && u.__; )
      u = u.__;
    var i = u.__m || (u.__m = [0, 0]);
    n.__ = "P" + i[0] + "-" + i[1]++;
  }
  return n.__;
}
function g2() {
  var n;
  do {
    for (;n = e2.shift(); )
      try {
        C2(n);
      } catch (t) {
        a2.__e(t, { __: (n = n.__P) && n.__v });
      }
    for (;n = c2.shift(); ) {
      var t = n.__H;
      if (n.__P && t)
        try {
          t.__h.some(C2), t.__h.some(D2), t.__h = [];
        } catch (r) {
          t.__h = [], a2.__e(r, n.__v);
        }
    }
  } while (e2.length);
}
a2.__b = function(n) {
  r2 = null, v2 && v2(n);
}, a2.__ = function(n, t) {
  n && t.__k && t.__k.__m && (n.__m = t.__k.__m), p2 && p2(n, t);
}, a2.__r = function(n) {
  l2 && l2(n), t2 = 0;
  var i = (r2 = n.__c).__H;
  i && (u2 == r2 ? r2.__h = [] : (i.__h.some(C2), i.__h.some(D2), t2 = 0), i.__h = [], i.__.some(function(n) {
    n.__N && (n.__ = n.__N), n.u = n.__N = undefined;
  })), u2 = r2;
}, a2.diffed = function(n) {
  m2 && m2(n);
  var t = n.__c;
  t && t.__H && (t.__H.__h.length && B2(c2.push(t)), t.__H.__.some(function(n) {
    n.u && (n.__H = n.u);
  })), u2 = r2 = null;
}, a2.__c = function(n, t) {
  t.some(function(n) {
    try {
      n.__h.some(C2), n.__h = n.__h.filter(function(n) {
        return !n.__ || D2(n);
      });
    } catch (t) {
      n.__h = [function() {
        throw t;
      }];
    }
  }), h2 && h2(n, t);
}, a2.unmount = function(n) {
  s2 && s2(n);
  var t, r, u = n.__c;
  u && u.__H && (u.__H.__.some(function(u) {
    try {
      if (u.__P && u.__c) {
        if (r === undefined) {
          for (r = n.__;r && (!r.__c || !r.__c.__P); )
            r = r.__;
          r = r && r.__c;
        }
        u.__P = r, B2(e2.push(u));
      } else
        C2(u);
    } catch (n) {
      t = n;
    }
  }), u.__H = undefined, t && a2.__e(t, u.__v));
};
var k2 = typeof requestAnimationFrame == "function";
function z2(n) {
  var t, r = function() {
    clearTimeout(u), k2 && cancelAnimationFrame(t), setTimeout(n);
  }, u = setTimeout(r, 35);
  k2 && (t = requestAnimationFrame(r));
}
function B2(n) {
  n != 1 && i2 == a2.requestAnimationFrame || ((i2 = a2.requestAnimationFrame) || z2)(g2);
}
function C2(n) {
  var t = r2, u = n.__c;
  typeof u == "function" && (n.__c = undefined, u()), r2 = t;
}
function D2(n) {
  var t = r2;
  n.__c = n.__(), r2 = t;
}
function E2(n, t) {
  return !n || n.length != t.length || t.some(function(t, r) {
    return !o2(t, n[r]);
  });
}
function G2(n, t) {
  return typeof t == "function" ? t(n) : t;
}
// node_modules/.pnpm/preact@11.2.0_preact-render-to-string@6.8.3/node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs
var f3 = Symbol.for("pv");
var o3 = 0;
function a3(t, e, n2, u, a, i) {
  e || (e = {});
  var c, l, p = e;
  if ("ref" in p && typeof t != "function")
    for (l in p = {}, e)
      l == "ref" ? c = e[l] : p[l] = e[l];
  var s = { type: t, props: p, key: n2, ref: c, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: f3, __v: --o3, __i: -1, __u: 0 };
  return (a || i) && (s.__source = a, s.__self = i), n.vnode && n.vnode(s), s;
}

// public/components/AuthModal.tsx
function AuthModal({
  open,
  onClose,
  api,
  serverStatus,
  deviceToken,
  onDeviceTokenChange,
  jwtToken,
  onJwtTokenChange,
  userProfile,
  onUserProfileChange,
  connectedDevices,
  onNotify,
  onRequestShutdown
}) {
  const dialogRef = T2(null);
  const titleId = P2();
  const baseId = P2();
  const [activeTab, setActiveTab] = d2("token");
  const [tokenDraft, setTokenDraft] = d2(deviceToken);
  const [authMode, setAuthMode] = d2("signin");
  const [email, setEmail] = d2("");
  const [password, setPassword] = d2("");
  const [busy, setBusy] = d2(false);
  const [inlineError, setInlineError] = d2(null);
  const [inlineSuccess, setInlineSuccess] = d2(null);
  const [shareEmail, setShareEmail] = d2("");
  const [shareSerial, setShareSerial] = d2("");
  A2(() => {
    setTokenDraft(deviceToken);
  }, [deviceToken]);
  A2(() => {
    const dialog = dialogRef.current;
    if (!dialog)
      return;
    if (open && !dialog.open) {
      dialog.returnValue = "";
      setInlineError(null);
      setInlineSuccess(null);
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);
  A2(() => {
    if (!open || !jwtToken)
      return;
    (async () => {
      try {
        const me = await api.getMe();
        onUserProfileChange(me);
      } catch {}
    })();
  }, [open, jwtToken]);
  const handleDialogClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = "";
    }
    onClose();
  };
  const handleSaveBearerToken = (e) => {
    e.preventDefault();
    const cleaned = tokenDraft.trim();
    onDeviceTokenChange(cleaned);
    setInlineError(null);
    setInlineSuccess(cleaned ? "Device BearerToken saved and active." : "Device BearerToken cleared.");
  };
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setInlineError(null);
    setInlineSuccess(null);
    try {
      if (authMode === "signup") {
        await api.signup(email.trim(), password);
      }
      const { access_token } = await api.signin(email.trim(), password);
      onJwtTokenChange(access_token);
      const me = await api.getMe();
      onUserProfileChange(me);
      setPassword("");
      setInlineSuccess(`Signed in as ${me.email} (${me.role}).`);
      if (me.tokens.length > 0 && !deviceToken) {
        onDeviceTokenChange(me.tokens[0]);
      }
    } catch (err) {
      setInlineError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };
  const handleIssueToken = async () => {
    setBusy(true);
    setInlineError(null);
    setInlineSuccess(null);
    try {
      const { token } = await api.issueDeviceToken();
      const me = await api.getMe();
      onUserProfileChange(me);
      onDeviceTokenChange(token);
      setInlineSuccess("Issued new device BearerToken and set as active.");
    } catch (err) {
      setInlineError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };
  const handleAllowAccess = async (e) => {
    e.preventDefault();
    if (!shareEmail.trim() || !shareSerial.trim())
      return;
    setBusy(true);
    setInlineError(null);
    setInlineSuccess(null);
    try {
      const updated = await api.allowDeviceAccess(shareEmail.trim(), shareSerial.trim());
      setInlineSuccess(`Granted access to ${shareSerial.trim()} for ${shareEmail.trim()} (${updated.length} authorized devices).`);
      onNotify("success", `Shared ${shareSerial.trim()} with ${shareEmail.trim()}`);
    } catch (err) {
      setInlineError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };
  const handleSignOut = () => {
    onJwtTokenChange("");
    onUserProfileChange(null);
    setInlineSuccess("Signed out of user account.");
  };
  const tabIds = {
    token: `${baseId}-tab-token`,
    account: `${baseId}-tab-account`,
    admin: `${baseId}-tab-admin`
  };
  return /* @__PURE__ */ a3("dialog", {
    ref: dialogRef,
    "aria-labelledby": titleId,
    onClose: handleDialogClose,
    ...{ closedby: "any" },
    children: /* @__PURE__ */ a3("div", {
      class: "dialog-shell",
      children: [
        /* @__PURE__ */ a3("div", {
          class: "dialog-header",
          children: [
            /* @__PURE__ */ a3("h1", {
              id: titleId,
              children: "Authentication & Server Access"
            }),
            /* @__PURE__ */ a3("form", {
              method: "dialog",
              children: /* @__PURE__ */ a3("button", {
                type: "submit",
                value: "close",
                class: "btn btn-sm",
                children: "Close"
              })
            })
          ]
        }),
        serverStatus && /* @__PURE__ */ a3("div", {
          class: "chip-row",
          children: [
            /* @__PURE__ */ a3("span", {
              class: `badge ${serverStatus.authRequired ? "badge-warn" : "badge-online"}`,
              children: serverStatus.authRequired ? "Auth Required" : "Open Access Mode"
            }),
            /* @__PURE__ */ a3("span", {
              class: "badge",
              children: [
                "DB: ",
                serverStatus.dbEnabled ? "Redis Connected" : "Disabled"
              ]
            }),
            serverStatus.adminTokenConfigured && /* @__PURE__ */ a3("span", {
              class: "badge badge-warn",
              children: "ADMIN_TOKEN Active"
            })
          ]
        }),
        /* @__PURE__ */ a3("div", {
          class: "tablist-scroller",
          role: "tablist",
          "aria-label": "Authentication sections",
          children: [
            /* @__PURE__ */ a3("button", {
              type: "button",
              role: "tab",
              id: tabIds.token,
              "aria-selected": activeTab === "token" ? "true" : "false",
              onClick: () => setActiveTab("token"),
              children: "Device BearerToken"
            }),
            /* @__PURE__ */ a3("button", {
              type: "button",
              role: "tab",
              id: tabIds.account,
              "aria-selected": activeTab === "account" ? "true" : "false",
              onClick: () => setActiveTab("account"),
              children: "Account & JWT"
            }),
            /* @__PURE__ */ a3("button", {
              type: "button",
              role: "tab",
              id: tabIds.admin,
              "aria-selected": activeTab === "admin" ? "true" : "false",
              onClick: () => setActiveTab("admin"),
              children: "Permissions & Pod"
            })
          ]
        }),
        inlineError && /* @__PURE__ */ a3("div", {
          role: "alert",
          class: "badge badge-offline",
          style: { padding: "0.5rem 0.75rem", borderRadius: "6px" },
          children: inlineError
        }),
        inlineSuccess && /* @__PURE__ */ a3("div", {
          role: "status",
          class: "badge badge-online",
          style: { padding: "0.5rem 0.75rem", borderRadius: "6px" },
          children: inlineSuccess
        }),
        /* @__PURE__ */ a3("div", {
          role: "tabpanel",
          "aria-labelledby": tabIds.token,
          hidden: activeTab !== "token",
          children: /* @__PURE__ */ a3("div", {
            style: { display: "flex", flexDirection: "column", gap: "0.75rem" },
            children: [
              /* @__PURE__ */ a3("p", {
                class: "muted",
                children: [
                  "Device endpoints (",
                  /* @__PURE__ */ a3("code", {
                    children: "/device/*"
                  }),
                  " and WebSockets) authenticate via a ",
                  /* @__PURE__ */ a3("code", {
                    children: "BearerToken"
                  }),
                  " issued from",
                  " ",
                  /* @__PURE__ */ a3("code", {
                    children: "PUT /user/token"
                  }),
                  " or configured via ",
                  /* @__PURE__ */ a3("code", {
                    children: "ADMIN_TOKEN"
                  }),
                  "."
                ]
              }),
              /* @__PURE__ */ a3("form", {
                onSubmit: handleSaveBearerToken,
                style: { display: "flex", flexDirection: "column", gap: "0.65rem" },
                children: [
                  /* @__PURE__ */ a3("div", {
                    class: "field",
                    children: [
                      /* @__PURE__ */ a3("label", {
                        for: `${baseId}-bearer`,
                        children: "Active Device BearerToken"
                      }),
                      /* @__PURE__ */ a3("input", {
                        id: `${baseId}-bearer`,
                        type: "password",
                        class: "input mono",
                        value: tokenDraft,
                        onInput: (e) => setTokenDraft(e.currentTarget.value),
                        placeholder: "Paste device token or ADMIN_TOKEN",
                        autofocus: true
                      })
                    ]
                  }),
                  /* @__PURE__ */ a3("div", {
                    class: "chip-row",
                    children: [
                      /* @__PURE__ */ a3("button", {
                        type: "submit",
                        class: "btn btn-primary",
                        children: "Apply Token"
                      }),
                      /* @__PURE__ */ a3("button", {
                        type: "button",
                        class: "btn",
                        onClick: () => {
                          setTokenDraft("");
                          onDeviceTokenChange("");
                          setInlineSuccess("Cleared device BearerToken.");
                        },
                        children: "Clear Token"
                      })
                    ]
                  })
                ]
              })
            ]
          })
        }),
        /* @__PURE__ */ a3("div", {
          role: "tabpanel",
          "aria-labelledby": tabIds.account,
          hidden: activeTab !== "account",
          children: /* @__PURE__ */ a3("div", {
            style: { display: "flex", flexDirection: "column", gap: "0.85rem" },
            children: !userProfile ? /* @__PURE__ */ a3("form", {
              onSubmit: handleAuthSubmit,
              style: { display: "flex", flexDirection: "column", gap: "0.65rem" },
              children: [
                /* @__PURE__ */ a3("div", {
                  class: "chip-row",
                  children: [
                    /* @__PURE__ */ a3("button", {
                      type: "button",
                      class: authMode === "signin" ? "btn btn-primary btn-sm" : "btn btn-sm",
                      onClick: () => setAuthMode("signin"),
                      children: "Sign In (/auth/signin)"
                    }),
                    /* @__PURE__ */ a3("button", {
                      type: "button",
                      class: authMode === "signup" ? "btn btn-primary btn-sm" : "btn btn-sm",
                      onClick: () => setAuthMode("signup"),
                      children: "Create Account (/auth/signup)"
                    })
                  ]
                }),
                /* @__PURE__ */ a3("p", {
                  class: "muted",
                  children: authMode === "signup" ? "The first account created in Redis automatically receives the admin role." : "Sign in with your account to inspect /user/me and issue up to 3 device tokens."
                }),
                /* @__PURE__ */ a3("div", {
                  class: "field",
                  children: [
                    /* @__PURE__ */ a3("label", {
                      for: `${baseId}-email`,
                      children: "Email Address"
                    }),
                    /* @__PURE__ */ a3("input", {
                      id: `${baseId}-email`,
                      type: "email",
                      inputMode: "email",
                      autocomplete: "email",
                      required: true,
                      class: "input",
                      value: email,
                      onInput: (e) => setEmail(e.currentTarget.value)
                    })
                  ]
                }),
                /* @__PURE__ */ a3("div", {
                  class: "field",
                  children: [
                    /* @__PURE__ */ a3("label", {
                      for: `${baseId}-password`,
                      children: "Password"
                    }),
                    /* @__PURE__ */ a3("input", {
                      id: `${baseId}-password`,
                      type: "password",
                      autocomplete: authMode === "signup" ? "new-password" : "current-password",
                      required: true,
                      class: "input",
                      value: password,
                      onInput: (e) => setPassword(e.currentTarget.value)
                    })
                  ]
                }),
                /* @__PURE__ */ a3("div", {
                  children: /* @__PURE__ */ a3("button", {
                    type: "submit",
                    class: "btn btn-primary",
                    disabled: busy,
                    children: busy ? "Working..." : authMode === "signup" ? "Sign Up & Sign In" : "Sign In"
                  })
                })
              ]
            }) : /* @__PURE__ */ a3("div", {
              style: { display: "flex", flexDirection: "column", gap: "0.75rem" },
              children: [
                /* @__PURE__ */ a3("div", {
                  class: "card",
                  children: [
                    /* @__PURE__ */ a3("div", {
                      class: "card-header",
                      children: [
                        /* @__PURE__ */ a3("div", {
                          children: [
                            /* @__PURE__ */ a3("strong", {
                              children: userProfile.email
                            }),
                            " ",
                            /* @__PURE__ */ a3("span", {
                              class: "badge badge-online",
                              children: userProfile.role
                            })
                          ]
                        }),
                        /* @__PURE__ */ a3("button", {
                          type: "button",
                          class: "btn btn-sm",
                          onClick: handleSignOut,
                          children: "Sign Out"
                        })
                      ]
                    }),
                    /* @__PURE__ */ a3("p", {
                      class: "muted",
                      children: [
                        "Authorized serials:",
                        " ",
                        /* @__PURE__ */ a3("code", {
                          children: userProfile.role === "admin" ? "* (all devices)" : userProfile.devices.length ? userProfile.devices.join(", ") : "none yet"
                        })
                      ]
                    })
                  ]
                }),
                /* @__PURE__ */ a3("div", {
                  class: "card",
                  children: [
                    /* @__PURE__ */ a3("div", {
                      class: "card-header",
                      children: [
                        /* @__PURE__ */ a3("h2", {
                          class: "card-title",
                          children: [
                            "Device Tokens (",
                            userProfile.tokens.length,
                            "/3)"
                          ]
                        }),
                        /* @__PURE__ */ a3("button", {
                          type: "button",
                          class: "btn btn-primary btn-sm",
                          disabled: busy || userProfile.tokens.length >= 3,
                          onClick: () => void handleIssueToken(),
                          children: "Issue Token (PUT /user/token)"
                        })
                      ]
                    }),
                    userProfile.tokens.length === 0 ? /* @__PURE__ */ a3("p", {
                      class: "muted",
                      children: "No device tokens issued yet. Issue one to control devices."
                    }) : /* @__PURE__ */ a3("ul", {
                      style: { listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.4rem" },
                      children: userProfile.tokens.map((tok, i) => /* @__PURE__ */ a3("li", {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "0.5rem",
                          padding: "0.35rem 0.5rem",
                          border: "1px solid var(--border-color)",
                          borderRadius: "6px"
                        },
                        children: [
                          /* @__PURE__ */ a3("code", {
                            style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
                            children: [
                              tok.slice(0, 18),
                              "…"
                            ]
                          }),
                          /* @__PURE__ */ a3("div", {
                            class: "chip-row",
                            children: [
                              /* @__PURE__ */ a3("button", {
                                type: "button",
                                class: deviceToken === tok ? "btn btn-primary btn-sm" : "btn btn-sm",
                                onClick: () => {
                                  onDeviceTokenChange(tok);
                                  setInlineSuccess(`Activated token #${i + 1}.`);
                                },
                                children: deviceToken === tok ? "Active" : "Use"
                              }),
                              /* @__PURE__ */ a3("button", {
                                type: "button",
                                class: "btn btn-sm",
                                onClick: () => {
                                  navigator.clipboard?.writeText(tok);
                                  setInlineSuccess(`Copied token #${i + 1} to clipboard.`);
                                },
                                children: "Copy"
                              })
                            ]
                          })
                        ]
                      }, i))
                    })
                  ]
                })
              ]
            })
          })
        }),
        /* @__PURE__ */ a3("div", {
          role: "tabpanel",
          "aria-labelledby": tabIds.admin,
          hidden: activeTab !== "admin",
          children: /* @__PURE__ */ a3("div", {
            style: { display: "flex", flexDirection: "column", gap: "0.85rem" },
            children: [
              /* @__PURE__ */ a3("div", {
                class: "card",
                children: [
                  /* @__PURE__ */ a3("h2", {
                    class: "card-title",
                    children: "Share Device Access (POST /user/allow)"
                  }),
                  /* @__PURE__ */ a3("p", {
                    class: "muted",
                    children: "Requires an admin JWT session. Grants a user access to a device serial (max 10 chars)."
                  }),
                  /* @__PURE__ */ a3("form", {
                    onSubmit: handleAllowAccess,
                    class: "form-row",
                    children: [
                      /* @__PURE__ */ a3("div", {
                        class: "field",
                        children: [
                          /* @__PURE__ */ a3("label", {
                            for: `${baseId}-share-email`,
                            children: "User Email"
                          }),
                          /* @__PURE__ */ a3("input", {
                            id: `${baseId}-share-email`,
                            type: "email",
                            inputMode: "email",
                            autocomplete: "email",
                            required: true,
                            class: "input",
                            value: shareEmail,
                            onInput: (e) => setShareEmail(e.currentTarget.value)
                          })
                        ]
                      }),
                      /* @__PURE__ */ a3("div", {
                        class: "field",
                        children: [
                          /* @__PURE__ */ a3("label", {
                            for: `${baseId}-share-serial`,
                            children: "Device Serial"
                          }),
                          /* @__PURE__ */ a3("input", {
                            id: `${baseId}-share-serial`,
                            type: "text",
                            required: true,
                            list: `${baseId}-serial-list`,
                            class: "input mono",
                            value: shareSerial,
                            onInput: (e) => setShareSerial(e.currentTarget.value)
                          }),
                          /* @__PURE__ */ a3("datalist", {
                            id: `${baseId}-serial-list`,
                            children: connectedDevices.map((d) => /* @__PURE__ */ a3("option", {
                              value: d.id
                            }, d.id))
                          })
                        ]
                      }),
                      /* @__PURE__ */ a3("button", {
                        type: "submit",
                        class: "btn btn-primary",
                        disabled: busy || !jwtToken,
                        children: "Allow Access"
                      })
                    ]
                  })
                ]
              }),
              /* @__PURE__ */ a3("div", {
                class: "card",
                children: [
                  /* @__PURE__ */ a3("h2", {
                    class: "card-title",
                    children: "Server Pod Control (GET /apoptose)"
                  }),
                  /* @__PURE__ */ a3("p", {
                    class: "muted",
                    children: "Shuts down / restarts the Remote-Droid server pod in 100ms. Requires admin wildcard device permission."
                  }),
                  /* @__PURE__ */ a3("div", {
                    children: /* @__PURE__ */ a3("button", {
                      type: "button",
                      class: "btn btn-danger",
                      onClick: () => {
                        dialogRef.current?.close();
                        onRequestShutdown();
                      },
                      children: "Apoptose Server Pod"
                    })
                  })
                ]
              })
            ]
          })
        })
      ]
    })
  });
}

// public/components/ConfirmDialog.tsx
function ConfirmDialog({ request, onDismiss }) {
  const dialogRef = T2(null);
  const titleId = P2();
  const descId = P2();
  A2(() => {
    const dialog = dialogRef.current;
    if (!dialog)
      return;
    if (request && !dialog.open) {
      dialog.returnValue = "";
      dialog.showModal();
    } else if (!request && dialog.open) {
      dialog.close();
    }
  }, [request]);
  const handleClose = () => {
    const dialog = dialogRef.current;
    const choice = dialog?.returnValue || "";
    if (dialog) {
      dialog.returnValue = "";
    }
    const activeReq = request;
    onDismiss();
    if (choice === "confirm" && activeReq) {
      activeReq.onConfirm();
    }
  };
  return /* @__PURE__ */ a3("dialog", {
    ref: dialogRef,
    "aria-labelledby": titleId,
    "aria-describedby": descId,
    onClose: handleClose,
    ...{ closedby: "closerequest" },
    children: request && /* @__PURE__ */ a3("div", {
      class: "dialog-shell",
      children: [
        /* @__PURE__ */ a3("div", {
          class: "dialog-header",
          children: /* @__PURE__ */ a3("h1", {
            id: titleId,
            children: request.title
          })
        }),
        /* @__PURE__ */ a3("p", {
          id: descId,
          children: request.description
        }),
        /* @__PURE__ */ a3("form", {
          method: "dialog",
          class: "dialog-footer",
          children: [
            /* @__PURE__ */ a3("button", {
              type: "submit",
              value: "cancel",
              class: "btn",
              autofocus: true,
              children: "Cancel"
            }),
            /* @__PURE__ */ a3("button", {
              type: "submit",
              value: "confirm",
              class: request.danger ? "btn btn-danger" : "btn btn-primary",
              children: request.confirmLabel
            })
          ]
        })
      ]
    })
  });
}

// public/icons/icons.tsx
var defaultContext = {
  color: undefined,
  size: undefined,
  class: undefined,
  className: undefined,
  style: undefined,
  attr: undefined
};
var defaultIconContext = U && U(defaultContext);
var CAMEL_PROPS = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/;
var CAMEL_REPLACE = /[A-Z0-9]/g;
function filterKebabCase(attrs) {
  const newAttrs = {};
  for (const key in attrs) {
    if (key.indexOf("-") === -1 && CAMEL_PROPS.test(key))
      newAttrs[key.replace(CAMEL_REPLACE, "-$&").toLowerCase()] = attrs[key];
    else
      newAttrs[key] = attrs[key];
  }
  return newAttrs;
}
function IconBase(props) {
  const elem = (conf) => {
    const { attr, size, title, class: clazz, className, ...svgProps } = props;
    let computedClazz = clazz || className || "";
    const computedSize = size || conf.size || "1em";
    if (conf.class) {
      computedClazz = `${computedClazz} ${conf.class}`;
    }
    if (conf.className) {
      computedClazz = `${computedClazz} ${conf.className}`;
    }
    let attrs = {
      stroke: conf.stroke || "currentColor",
      fill: conf.fill || "currentColor",
      strokeWidth: conf.strokeWidth || 0,
      class: computedClazz,
      "aria-hidden": title ? undefined : "true",
      ...conf.attr,
      ...attr,
      ...svgProps,
      height: computedSize,
      width: computedSize
    };
    attrs = filterKebabCase(attrs);
    return /* @__PURE__ */ a3("svg", {
      ...attrs,
      style: filterKebabCase({
        color: props.color || conf.color,
        ...conf.style,
        ...props.style
      }),
      xmlns: "http://www.w3.org/2000/svg",
      children: [
        title && /* @__PURE__ */ a3("title", {
          children: title
        }),
        props.children
      ]
    });
  };
  return defaultIconContext !== undefined ? /* @__PURE__ */ a3(defaultIconContext.Consumer, {
    children: (conf) => elem(conf)
  }) : elem(defaultIconContext);
}
function Tree2Element(tree) {
  return tree && tree.map((node, i) => k(node.tag, { key: i, ...filterKebabCase(node.attr) }, Tree2Element(node.child || [])));
}
function GenIcon(data) {
  return (props) => /* @__PURE__ */ a3(IconBase, {
    attr: { ...data.attr },
    ...props,
    children: Tree2Element(data.child || [])
  });
}
function IoMdHome(props) {
  return GenIcon({ tag: "svg", attr: { viewBox: "0 0 512 512" }, child: [{ tag: "path", attr: { d: "M208 448V320h96v128h97.6V256H464L256 64 48 256h62.4v192z" } }] })(props);
}
function MdOutlineKeyboardReturn(props) {
  return GenIcon({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { fill: "none", d: "M0 0h24v24H0V0z" } }, { tag: "path", attr: { d: "M19 7v4H5.83l3.58-3.59L8 6l-6 6 6 6 1.41-1.41L5.83 13H21V7h-2z" }, child: [] }] })(props);
}
function FaPowerOff(props) {
  return GenIcon({ tag: "svg", attr: { viewBox: "0 0 512 512" }, child: [{ tag: "path", attr: { d: "M288 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 224c0 17.7 14.3 32 32 32s32-14.3 32-32l0-224zM143.5 120.6c13.6-11.3 15.4-31.5 4.1-45.1s-31.5-15.4-45.1-4.1C49.7 115.4 16 181.8 16 256c0 132.5 107.5 240 240 240s240-107.5 240-240c0-74.2-33.8-140.6-86.6-184.6c-13.6-11.3-33.8-9.4-45.1 4.1s-9.4 33.8 4.1 45.1c38.9 32.3 63.5 81 63.5 135.4c0 97.2-78.8 176-176 176s-176-78.8-176-176c0-54.4 24.7-103.1 63.5-135.4z" } }] })(props);
}
function MdRecentApps(props) {
  return GenIcon({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M4 6h16v12H4V6zm2 2v8h12V8H6z" } }] })(props);
}
function MdVolumeUp(props) {
  return GenIcon({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" } }] })(props);
}
function MdVolumeDown(props) {
  return GenIcon({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z" } }] })(props);
}
function MdVolumeOff(props) {
  return GenIcon({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" } }] })(props);
}
function MdRefresh(props) {
  return GenIcon({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M17.65 6.35A7.958 7.958 0 0012 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0112 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" } }] })(props);
}
function MdScreenshot(props) {
  return GenIcon({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14zm-1-6h-3V8h-2v5H8l4 4 4-4z" } }] })(props);
}
function MdLock(props) {
  return GenIcon({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" } }] })(props);
}
function MdSmartphone(props) {
  return GenIcon({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z" } }] })(props);
}
function MdWifi(props) {
  return GenIcon({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z" } }] })(props);
}
function MdAirplanemodeActive(props) {
  return GenIcon({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" } }] })(props);
}
function MdFolder(props) {
  return GenIcon({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" } }] })(props);
}
function MdInsertDriveFile(props) {
  return GenIcon({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M6 2c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6H6zm7 7V3.5L18.5 9H13z" } }] })(props);
}
function MdShieldKey(props) {
  return GenIcon({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 6c1.66 0 3 1.34 3 3 0 1.31-.84 2.41-2 2.83V17h-2v-4.17c-1.16-.42-2-1.52-2-2.83 0-1.66 1.34-3 3-3z" } }] })(props);
}
function MdGridView(props) {
  return GenIcon({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M3 3v8h8V3H3zm6 6H5V5h4v4zm-6 4v8h8v-8H3zm6 6H5v-4h4v4zm4-16v8h8V3h-8zm6 6h-4V5h4v4zm-6 4v8h8v-8h-8zm6 6h-4v-4h4v4z" } }] })(props);
}
function MdFullscreen(props) {
  return GenIcon({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" } }] })(props);
}
function MdFullscreenExit(props) {
  return GenIcon({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z" } }] })(props);
}

// public/components/DeviceSidebar.tsx
function DeviceSidebar({
  devices,
  selectedSerial,
  viewMode,
  trackerConnected,
  loading,
  searchQuery,
  includeThumbnails,
  onSearchChange,
  onToggleThumbnails,
  onSelectDevice,
  onChangeViewMode,
  onRefresh
}) {
  const searchInputId = P2();
  const filtered = devices.filter((d) => {
    if (!searchQuery.trim())
      return true;
    const q = searchQuery.toLowerCase();
    const model = d.props?.["ro.product.model"] || d.props?.["ro.product.system.model"] || "";
    const brand = d.props?.["ro.product.manufacturer"] || "";
    return d.id.toLowerCase().includes(q) || model.toLowerCase().includes(q) || brand.toLowerCase().includes(q) || d.type.toLowerCase().includes(q);
  });
  return /* @__PURE__ */ a3("aside", {
    class: "device-sidebar",
    "aria-label": "Connected Android devices",
    children: [
      /* @__PURE__ */ a3("div", {
        class: "card-header",
        children: [
          /* @__PURE__ */ a3("div", {
            style: { display: "flex", alignItems: "center", gap: "0.45rem" },
            children: [
              /* @__PURE__ */ a3("h2", {
                class: "card-title",
                children: [
                  "Devices (",
                  devices.length,
                  ")"
                ]
              }),
              /* @__PURE__ */ a3("span", {
                class: `badge ${trackerConnected ? "badge-online" : "badge-warn"}`,
                "aria-label": trackerConnected ? "ADB live tracker connected" : "ADB live tracker reconnecting",
                children: [
                  /* @__PURE__ */ a3("span", {
                    class: "status-dot"
                  }),
                  trackerConnected ? "Live" : "Polling"
                ]
              })
            ]
          }),
          /* @__PURE__ */ a3("div", {
            class: "chip-row",
            children: [
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: viewMode === "grid" ? "btn btn-primary btn-sm btn-icon" : "btn btn-sm btn-icon",
                "aria-label": "Toggle multi-device grid overview",
                "aria-pressed": viewMode === "grid" ? "true" : "false",
                onClick: () => onChangeViewMode(viewMode === "grid" ? "studio" : "grid"),
                children: /* @__PURE__ */ a3(MdGridView, {
                  size: 18
                })
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm btn-icon",
                "aria-label": "Refresh connected devices",
                disabled: loading,
                onClick: onRefresh,
                children: /* @__PURE__ */ a3(MdRefresh, {
                  size: 18
                })
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ a3("search", {
        children: /* @__PURE__ */ a3("div", {
          class: "field",
          children: [
            /* @__PURE__ */ a3("label", {
              for: searchInputId,
              class: "visually-hidden",
              children: "Filter connected devices"
            }),
            /* @__PURE__ */ a3("input", {
              id: searchInputId,
              type: "search",
              class: "input",
              placeholder: "Filter serial or model…",
              value: searchQuery,
              onInput: (e) => onSearchChange(e.currentTarget.value)
            })
          ]
        })
      }),
      /* @__PURE__ */ a3("label", {
        class: "checkbox-label",
        children: [
          /* @__PURE__ */ a3("input", {
            type: "checkbox",
            checked: includeThumbnails,
            onChange: (e) => onToggleThumbnails(e.currentTarget.checked)
          }),
          /* @__PURE__ */ a3("span", {
            children: "Load device thumbnails"
          })
        ]
      }),
      filtered.length === 0 ? /* @__PURE__ */ a3("div", {
        class: "card",
        style: { textAlign: "center", padding: "1.25rem 0.75rem" },
        children: /* @__PURE__ */ a3("p", {
          class: "muted",
          children: devices.length === 0 ? "No Android devices detected over ADB. Connect a device via USB or TCP/IP with USB debugging enabled." : "No devices match your filter."
        })
      }) : /* @__PURE__ */ a3("ul", {
        class: "device-list",
        role: "list",
        children: filtered.map((d) => {
          const model = d.props?.["ro.product.model"] || d.props?.["ro.product.system.model"] || "";
          const manufacturer = d.props?.["ro.product.manufacturer"] || "";
          const androidVer = d.props?.["ro.build.version.release"] || "";
          const operator = d.props?.["gsm.sim.operator.alpha"] || "";
          const isSelected = viewMode === "studio" && selectedSerial === d.id;
          const isOnline = d.type === "device" || d.type === "emulator";
          return /* @__PURE__ */ a3("li", {
            children: /* @__PURE__ */ a3("button", {
              type: "button",
              class: "device-card-btn",
              "aria-current": isSelected ? "true" : undefined,
              onClick: () => {
                onSelectDevice(d.id);
                if (viewMode === "grid")
                  onChangeViewMode("studio");
              },
              children: [
                d.thumbnails ? /* @__PURE__ */ a3("img", {
                  src: d.thumbnails,
                  alt: `Screen preview of ${d.id}`,
                  width: d.w || 40,
                  height: d.h || 68,
                  class: "device-thumb"
                }) : /* @__PURE__ */ a3("span", {
                  style: {
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    inlineSize: "2.25rem",
                    blockSize: "3.2rem",
                    borderRadius: "6px",
                    background: "var(--bg-subtle)",
                    flex: "none"
                  },
                  children: /* @__PURE__ */ a3(MdSmartphone, {
                    size: 22
                  })
                }),
                /* @__PURE__ */ a3("span", {
                  class: "device-meta",
                  children: [
                    /* @__PURE__ */ a3("span", {
                      class: "device-serial mono",
                      children: d.id
                    }),
                    /* @__PURE__ */ a3("span", {
                      class: "device-sub",
                      children: [
                        [manufacturer, model].filter(Boolean).join(" ") || d.type,
                        androidVer ? ` • Android ${androidVer}` : ""
                      ]
                    }),
                    /* @__PURE__ */ a3("span", {
                      class: "chip-row",
                      style: { marginTop: "0.15rem" },
                      children: [
                        /* @__PURE__ */ a3("span", {
                          class: `badge ${isOnline ? "badge-online" : "badge-offline"}`,
                          children: [
                            /* @__PURE__ */ a3("span", {
                              class: "status-dot"
                            }),
                            d.type
                          ]
                        }),
                        operator && /* @__PURE__ */ a3("span", {
                          class: "badge",
                          children: operator
                        })
                      ]
                    })
                  ]
                })
              ]
            })
          }, d.id);
        })
      })
    ]
  });
}

// public/services/KeyCodes.ts
var KeyCodesMap = {
  KEYCODE_UNKNOWN: 0,
  KEYCODE_SOFT_LEFT: 1,
  KEYCODE_SOFT_RIGHT: 2,
  KEYCODE_HOME: 3,
  KEYCODE_BACK: 4,
  KEYCODE_CALL: 5,
  KEYCODE_ENDCALL: 6,
  KEYCODE_0: 7,
  KEYCODE_1: 8,
  KEYCODE_2: 9,
  KEYCODE_3: 10,
  KEYCODE_4: 11,
  KEYCODE_5: 12,
  KEYCODE_6: 13,
  KEYCODE_7: 14,
  KEYCODE_8: 15,
  KEYCODE_9: 16,
  KEYCODE_STAR: 17,
  KEYCODE_POUND: 18,
  KEYCODE_DPAD_UP: 19,
  KEYCODE_DPAD_DOWN: 20,
  KEYCODE_DPAD_LEFT: 21,
  KEYCODE_DPAD_RIGHT: 22,
  KEYCODE_DPAD_CENTER: 23,
  KEYCODE_VOLUME_UP: 24,
  KEYCODE_VOLUME_DOWN: 25,
  KEYCODE_POWER: 26,
  KEYCODE_CAMERA: 27,
  KEYCODE_CLEAR: 28,
  KEYCODE_A: 29,
  KEYCODE_B: 30,
  KEYCODE_C: 31,
  KEYCODE_D: 32,
  KEYCODE_E: 33,
  KEYCODE_F: 34,
  KEYCODE_G: 35,
  KEYCODE_H: 36,
  KEYCODE_I: 37,
  KEYCODE_J: 38,
  KEYCODE_K: 39,
  KEYCODE_L: 40,
  KEYCODE_M: 41,
  KEYCODE_N: 42,
  KEYCODE_O: 43,
  KEYCODE_P: 44,
  KEYCODE_Q: 45,
  KEYCODE_R: 46,
  KEYCODE_S: 47,
  KEYCODE_T: 48,
  KEYCODE_U: 49,
  KEYCODE_V: 50,
  KEYCODE_W: 51,
  KEYCODE_X: 52,
  KEYCODE_Y: 53,
  KEYCODE_Z: 54,
  KEYCODE_COMMA: 55,
  KEYCODE_PERIOD: 56,
  KEYCODE_ALT_LEFT: 57,
  KEYCODE_ALT_RIGHT: 58,
  KEYCODE_SHIFT_LEFT: 59,
  KEYCODE_SHIFT_RIGHT: 60,
  KEYCODE_TAB: 61,
  KEYCODE_SPACE: 62,
  KEYCODE_SYM: 63,
  KEYCODE_EXPLORER: 64,
  KEYCODE_ENVELOPE: 65,
  KEYCODE_ENTER: 66,
  KEYCODE_DEL: 67,
  KEYCODE_GRAVE: 68,
  KEYCODE_MINUS: 69,
  KEYCODE_EQUALS: 70,
  KEYCODE_LEFT_BRACKET: 71,
  KEYCODE_RIGHT_BRACKET: 72,
  KEYCODE_BACKSLASH: 73,
  KEYCODE_SEMICOLON: 74,
  KEYCODE_APOSTROPHE: 75,
  KEYCODE_SLASH: 76,
  KEYCODE_AT: 77,
  KEYCODE_NUM: 78,
  KEYCODE_HEADSETHOOK: 79,
  KEYCODE_FOCUS: 80,
  KEYCODE_PLUS: 81,
  KEYCODE_MENU: 82,
  KEYCODE_NOTIFICATION: 83,
  KEYCODE_SEARCH: 84,
  KEYCODE_MEDIA_PLAY_PAUSE: 85,
  KEYCODE_MEDIA_STOP: 86,
  KEYCODE_MEDIA_NEXT: 87,
  KEYCODE_MEDIA_PREVIOUS: 88,
  KEYCODE_MEDIA_REWIND: 89,
  KEYCODE_MEDIA_FAST_FORWARD: 90,
  KEYCODE_MUTE: 91,
  KEYCODE_PAGE_UP: 92,
  KEYCODE_PAGE_DOWN: 93,
  KEYCODE_PICTSYMBOLS: 94,
  KEYCODE_SWITCH_CHARSET: 95,
  KEYCODE_BUTTON_A: 96,
  KEYCODE_BUTTON_B: 97,
  KEYCODE_BUTTON_C: 98,
  KEYCODE_BUTTON_X: 99,
  KEYCODE_BUTTON_Y: 100,
  KEYCODE_BUTTON_Z: 101,
  KEYCODE_BUTTON_L1: 102,
  KEYCODE_BUTTON_R1: 103,
  KEYCODE_BUTTON_L2: 104,
  KEYCODE_BUTTON_R2: 105,
  KEYCODE_BUTTON_THUMBL: 106,
  KEYCODE_BUTTON_THUMBR: 107,
  KEYCODE_BUTTON_START: 108,
  KEYCODE_BUTTON_SELECT: 109,
  KEYCODE_BUTTON_MODE: 110,
  KEYCODE_ESCAPE: 111,
  KEYCODE_FORWARD_DEL: 112,
  KEYCODE_CTRL_LEFT: 113,
  KEYCODE_CTRL_RIGHT: 114,
  KEYCODE_CAPS_LOCK: 115,
  KEYCODE_SCROLL_LOCK: 116,
  KEYCODE_META_LEFT: 117,
  KEYCODE_META_RIGHT: 118,
  KEYCODE_FUNCTION: 119,
  KEYCODE_SYSRQ: 120,
  KEYCODE_BREAK: 121,
  KEYCODE_MOVE_HOME: 122,
  KEYCODE_MOVE_END: 123,
  KEYCODE_INSERT: 124,
  KEYCODE_FORWARD: 125,
  KEYCODE_MEDIA_PLAY: 126,
  KEYCODE_MEDIA_PAUSE: 127,
  KEYCODE_MEDIA_CLOSE: 128,
  KEYCODE_MEDIA_EJECT: 129,
  KEYCODE_MEDIA_RECORD: 130,
  KEYCODE_F1: 131,
  KEYCODE_F2: 132,
  KEYCODE_F3: 133,
  KEYCODE_F4: 134,
  KEYCODE_F5: 135,
  KEYCODE_F6: 136,
  KEYCODE_F7: 137,
  KEYCODE_F8: 138,
  KEYCODE_F9: 139,
  KEYCODE_F10: 140,
  KEYCODE_F11: 141,
  KEYCODE_F12: 142,
  KEYCODE_NUM_LOCK: 143,
  KEYCODE_NUMPAD_0: 144,
  KEYCODE_NUMPAD_1: 145,
  KEYCODE_NUMPAD_2: 146,
  KEYCODE_NUMPAD_3: 147,
  KEYCODE_NUMPAD_4: 148,
  KEYCODE_NUMPAD_5: 149,
  KEYCODE_NUMPAD_6: 150,
  KEYCODE_NUMPAD_7: 151,
  KEYCODE_NUMPAD_8: 152,
  KEYCODE_NUMPAD_9: 153,
  KEYCODE_NUMPAD_DIVIDE: 154,
  KEYCODE_NUMPAD_MULTIPLY: 155,
  KEYCODE_NUMPAD_SUBTRACT: 156,
  KEYCODE_NUMPAD_ADD: 157,
  KEYCODE_NUMPAD_DOT: 158,
  KEYCODE_NUMPAD_COMMA: 159,
  KEYCODE_NUMPAD_ENTER: 160,
  KEYCODE_NUMPAD_EQUALS: 161,
  KEYCODE_NUMPAD_LEFT_PAREN: 162,
  KEYCODE_NUMPAD_RIGHT_PAREN: 163,
  KEYCODE_VOLUME_MUTE: 164,
  KEYCODE_INFO: 165,
  KEYCODE_CHANNEL_UP: 166,
  KEYCODE_CHANNEL_DOWN: 167,
  KEYCODE_ZOOM_IN: 168,
  KEYCODE_ZOOM_OUT: 169,
  KEYCODE_TV: 170,
  KEYCODE_WINDOW: 171,
  KEYCODE_GUIDE: 172,
  KEYCODE_DVR: 173,
  KEYCODE_BOOKMARK: 174,
  KEYCODE_CAPTIONS: 175,
  KEYCODE_SETTINGS: 176,
  KEYCODE_TV_POWER: 177,
  KEYCODE_TV_INPUT: 178,
  KEYCODE_STB_POWER: 179,
  KEYCODE_STB_INPUT: 180,
  KEYCODE_AVR_POWER: 181,
  KEYCODE_AVR_INPUT: 182,
  KEYCODE_PROG_RED: 183,
  KEYCODE_PROG_GREEN: 184,
  KEYCODE_PROG_YELLOW: 185,
  KEYCODE_PROG_BLUE: 186,
  KEYCODE_APP_SWITCH: 187,
  KEYCODE_BUTTON_1: 188,
  KEYCODE_BUTTON_2: 189,
  KEYCODE_BUTTON_3: 190,
  KEYCODE_BUTTON_4: 191,
  KEYCODE_BUTTON_5: 192,
  KEYCODE_BUTTON_6: 193,
  KEYCODE_BUTTON_7: 194,
  KEYCODE_BUTTON_8: 195,
  KEYCODE_BUTTON_9: 196,
  KEYCODE_BUTTON_10: 197,
  KEYCODE_BUTTON_11: 198,
  KEYCODE_BUTTON_12: 199,
  KEYCODE_BUTTON_13: 200,
  KEYCODE_BUTTON_14: 201,
  KEYCODE_BUTTON_15: 202,
  KEYCODE_BUTTON_16: 203,
  KEYCODE_LANGUAGE_SWITCH: 204,
  KEYCODE_MANNER_MODE: 205,
  KEYCODE_3D_MODE: 206,
  KEYCODE_CONTACTS: 207,
  KEYCODE_CALENDAR: 208,
  KEYCODE_MUSIC: 209,
  KEYCODE_CALCULATOR: 210,
  KEYCODE_ZENKAKU_HANKAKU: 211,
  KEYCODE_EISU: 212,
  KEYCODE_MUHENKAN: 213,
  KEYCODE_HENKAN: 214,
  KEYCODE_KATAKANA_HIRAGANA: 215,
  KEYCODE_YEN: 216,
  KEYCODE_RO: 217,
  KEYCODE_KANA: 218,
  KEYCODE_ASSIST: 219,
  KEYCODE_BRIGHTNESS_DOWN: 220,
  KEYCODE_BRIGHTNESS_UP: 221,
  KEYCODE_MEDIA_AUDIO_TRACK: 222,
  KEYCODE_SLEEP: 223,
  KEYCODE_WAKEUP: 224,
  KEYCODE_PAIRING: 225,
  KEYCODE_MEDIA_TOP_MENU: 226,
  KEYCODE_11: 227,
  KEYCODE_12: 228,
  KEYCODE_LAST_CHANNEL: 229,
  KEYCODE_TV_DATA_SERVICE: 230,
  KEYCODE_VOICE_ASSIST: 231,
  KEYCODE_TV_RADIO_SERVICE: 232,
  KEYCODE_TV_TELETEXT: 233,
  KEYCODE_TV_NUMBER_ENTRY: 234,
  KEYCODE_TV_TERRESTRIAL_ANALOG: 235,
  KEYCODE_TV_TERRESTRIAL_DIGITAL: 236,
  KEYCODE_TV_SATELLITE: 237,
  KEYCODE_TV_SATELLITE_BS: 238,
  KEYCODE_TV_SATELLITE_CS: 239,
  KEYCODE_TV_SATELLITE_SERVICE: 240,
  KEYCODE_TV_NETWORK: 241,
  KEYCODE_TV_ANTENNA_CABLE: 242,
  KEYCODE_TV_INPUT_HDMI_1: 243,
  KEYCODE_TV_INPUT_HDMI_2: 244,
  KEYCODE_TV_INPUT_HDMI_3: 245,
  KEYCODE_TV_INPUT_HDMI_4: 246,
  KEYCODE_TV_INPUT_COMPOSITE_1: 247,
  KEYCODE_TV_INPUT_COMPOSITE_2: 248,
  KEYCODE_TV_INPUT_COMPONENT_1: 249,
  KEYCODE_TV_INPUT_COMPONENT_2: 250,
  KEYCODE_TV_INPUT_VGA_1: 251,
  KEYCODE_TV_AUDIO_DESCRIPTION: 252,
  KEYCODE_TV_AUDIO_DESCRIPTION_MIX_UP: 253,
  KEYCODE_TV_AUDIO_DESCRIPTION_MIX_DOWN: 254,
  KEYCODE_TV_ZOOM_MODE: 255,
  KEYCODE_TV_CONTENTS_MENU: 256,
  KEYCODE_TV_MEDIA_CONTEXT_MENU: 257,
  KEYCODE_TV_TIMER_PROGRAMMING: 258,
  KEYCODE_HELP: 259,
  KEYCODE_NAVIGATE_PREVIOUS: 260,
  KEYCODE_NAVIGATE_NEXT: 261,
  KEYCODE_NAVIGATE_IN: 262,
  KEYCODE_NAVIGATE_OUT: 263,
  KEYCODE_STEM_PRIMARY: 264,
  KEYCODE_STEM_1: 265,
  KEYCODE_STEM_2: 266,
  KEYCODE_STEM_3: 267,
  KEYCODE_DPAD_UP_LEFT: 268,
  KEYCODE_DPAD_DOWN_LEFT: 269,
  KEYCODE_DPAD_UP_RIGHT: 270,
  KEYCODE_DPAD_DOWN_RIGHT: 271,
  KEYCODE_MEDIA_SKIP_FORWARD: 272,
  KEYCODE_MEDIA_SKIP_BACKWARD: 273,
  KEYCODE_MEDIA_STEP_FORWARD: 274,
  KEYCODE_MEDIA_STEP_BACKWARD: 275,
  KEYCODE_SOFT_SLEEP: 276,
  KEYCODE_CUT: 277,
  KEYCODE_COPY: 278,
  KEYCODE_PASTE: 279,
  KEYCODE_SYSTEM_NAVIGATION_UP: 280,
  KEYCODE_SYSTEM_NAVIGATION_DOWN: 281,
  KEYCODE_SYSTEM_NAVIGATION_LEFT: 282,
  KEYCODE_SYSTEM_NAVIGATION_RIGHT: 283,
  KEYCODE_ALL_APPS: 284,
  KEYCODE_REFRESH: 285,
  KEYCODE_THUMBS_UP: 286,
  KEYCODE_THUMBS_DOWN: 287,
  KEYCODE_PROFILE_SWITCH: 288,
  KEYCODE_VIDEO_APP_1: 289,
  KEYCODE_VIDEO_APP_2: 290,
  KEYCODE_VIDEO_APP_3: 291,
  KEYCODE_VIDEO_APP_4: 292,
  KEYCODE_VIDEO_APP_5: 293,
  KEYCODE_VIDEO_APP_6: 294,
  KEYCODE_VIDEO_APP_7: 295,
  KEYCODE_VIDEO_APP_8: 296,
  KEYCODE_FEATURED_APP_1: 297,
  KEYCODE_FEATURED_APP_2: 298,
  KEYCODE_FEATURED_APP_3: 299,
  KEYCODE_FEATURED_APP_4: 300,
  KEYCODE_DEMO_APP_1: 301,
  KEYCODE_DEMO_APP_2: 302,
  KEYCODE_DEMO_APP_3: 303,
  KEYCODE_DEMO_APP_4: 304,
  KEYCODE_KEYBOARD_BACKLIGHT_DOWN: 305,
  KEYCODE_KEYBOARD_BACKLIGHT_UP: 306,
  KEYCODE_KEYBOARD_BACKLIGHT_TOGGLE: 307,
  KEYCODE_STYLUS_BUTTON_PRIMARY: 308,
  KEYCODE_STYLUS_BUTTON_SECONDARY: 309,
  KEYCODE_STYLUS_BUTTON_TERTIARY: 310,
  KEYCODE_STYLUS_BUTTON_TAIL: 311,
  KEYCODE_RECENT_APPS: 312,
  KEYCODE_MACRO_1: 313,
  KEYCODE_MACRO_2: 314,
  KEYCODE_MACRO_3: 315,
  KEYCODE_MACRO_4: 316,
  KEYCODE_EMOJI_PICKER: 317,
  KEYCODE_SCREENSHOT: 318,
  KEYCODE_DICTATE: 319,
  KEYCODE_NEW: 320,
  KEYCODE_CLOSE: 321,
  KEYCODE_DO_NOT_DISTURB: 322,
  KEYCODE_PRINT: 323,
  KEYCODE_LOCK: 324,
  KEYCODE_FULLSCREEN: 325,
  KEYCODE_F13: 326,
  KEYCODE_F14: 327,
  KEYCODE_F15: 328,
  KEYCODE_F16: 329,
  KEYCODE_F17: 330,
  KEYCODE_F18: 331,
  KEYCODE_F19: 332,
  KEYCODE_F20: 333,
  KEYCODE_F21: 334,
  KEYCODE_F22: 335,
  KEYCODE_F23: 336,
  KEYCODE_F24: 337
};

// public/services/RemoteDeviceWs.ts
var KEY_CODE_BY_KEY_OR_CODE = {
  Enter: KeyCodesMap.KEYCODE_ENTER,
  NumpadEnter: KeyCodesMap.KEYCODE_NUMPAD_ENTER,
  Backspace: KeyCodesMap.KEYCODE_DEL,
  Delete: KeyCodesMap.KEYCODE_FORWARD_DEL,
  ArrowLeft: KeyCodesMap.KEYCODE_DPAD_LEFT,
  ArrowRight: KeyCodesMap.KEYCODE_DPAD_RIGHT,
  ArrowUp: KeyCodesMap.KEYCODE_DPAD_UP,
  ArrowDown: KeyCodesMap.KEYCODE_DPAD_DOWN,
  Tab: KeyCodesMap.KEYCODE_TAB,
  Escape: KeyCodesMap.KEYCODE_ESCAPE,
  PageUp: KeyCodesMap.KEYCODE_PAGE_UP,
  PageDown: KeyCodesMap.KEYCODE_PAGE_DOWN,
  Home: KeyCodesMap.KEYCODE_MOVE_HOME,
  End: KeyCodesMap.KEYCODE_MOVE_END,
  Insert: KeyCodesMap.KEYCODE_INSERT,
  Space: KeyCodesMap.KEYCODE_SPACE,
  F1: KeyCodesMap.KEYCODE_F1,
  F2: KeyCodesMap.KEYCODE_F2,
  F3: KeyCodesMap.KEYCODE_F3,
  F4: KeyCodesMap.KEYCODE_F4,
  F5: KeyCodesMap.KEYCODE_F5,
  F6: KeyCodesMap.KEYCODE_F6,
  F7: KeyCodesMap.KEYCODE_F7,
  F8: KeyCodesMap.KEYCODE_F8,
  F9: KeyCodesMap.KEYCODE_F9,
  F10: KeyCodesMap.KEYCODE_F10,
  F11: KeyCodesMap.KEYCODE_F11,
  F12: KeyCodesMap.KEYCODE_F12
};
function decodeBase64Bytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0;i < bin.length; i++) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
}

class RemoteDeviceWs {
  phoneWs;
  onMJPEG = () => {};
  onVideoConfig = () => {};
  onVideoFrame = () => {};
  onStateChange = () => {};
  onServerError = () => {};
  constructor(baseUrl, options) {
    const opts = typeof options === "string" ? { token: options } : options ?? {};
    const initialMode = opts.initialStreamMode ?? (typeof VideoDecoder !== "undefined" ? "video" : "mjpeg");
    const phoneUrl = baseUrl.replace(/^http/, "ws");
    this.phoneWs = new WebSocket(phoneUrl);
    this.phoneWs.binaryType = "arraybuffer";
    this.phoneWs.onopen = () => {
      if (opts.token) {
        this.phoneWs.send(`auth ${opts.token}`);
      }
      if (opts.initialThrottleMs && opts.initialThrottleMs > 0) {
        this.phoneWs.send(`THROTTLE ${Math.round(opts.initialThrottleMs)}`);
      }
      if (initialMode === "video") {
        this.phoneWs.send("VIDEO on");
      } else if (initialMode === "mjpeg") {
        this.phoneWs.send("MJPEG on");
      }
      this.onStateChange("open");
    };
    this.phoneWs.onmessage = (message) => {
      if (message.data instanceof ArrayBuffer) {
        const buf = message.data;
        if (buf.byteLength < 2)
          return;
        const bytes = new Uint8Array(buf);
        if (bytes[0] === 255 && bytes[1] === 216) {
          this.onMJPEG(new Blob([buf], { type: "image/jpeg" }));
          return;
        }
        if (bytes[0] === 143) {
          try {
            const jsonStr = new TextDecoder().decode(bytes.subarray(1));
            const raw = JSON.parse(jsonStr);
            this.onVideoConfig({
              profileIndex: raw.profileIndex,
              constraintSet: raw.constraintSet,
              levelIndex: raw.levelIndex,
              encodedWidth: raw.encodedWidth,
              encodedHeight: raw.encodedHeight,
              croppedWidth: raw.croppedWidth,
              croppedHeight: raw.croppedHeight,
              frameRate: raw.frameRate,
              spsPps: raw.spsPpsBase64 ? decodeBase64Bytes(raw.spsPpsBase64) : new Uint8Array(0)
            });
          } catch {}
          return;
        }
        if ((bytes[0] === 107 || bytes[0] === 117) && buf.byteLength > 9) {
          const view = new DataView(buf);
          const pts = view.getBigInt64(1, false);
          this.onVideoFrame({
            keyframe: bytes[0] === 107,
            pts,
            data: bytes.subarray(9)
          });
          return;
        }
        return;
      }
      if (typeof message.data === "string") {
        try {
          const parsed = JSON.parse(message.data);
          const errText = parsed.error || parsed.message;
          if (errText && !errText.includes("no auth needed")) {
            this.onServerError(errText);
          }
        } catch {
          if (message.data.trim()) {
            this.onServerError(message.data.trim());
          }
        }
      }
    };
    this.phoneWs.onclose = () => {
      this.onStateChange("closed");
    };
    this.phoneWs.onerror = () => {
      this.onStateChange("error");
    };
  }
  safeSend(payload) {
    if (this.phoneWs.readyState !== WebSocket.OPEN)
      return false;
    this.phoneWs.send(payload);
    return true;
  }
  get isOpen() {
    return this.phoneWs.readyState === WebSocket.OPEN;
  }
  setMjpeg(mode) {
    return this.safeSend(`MJPEG ${mode}`);
  }
  setVideo(mode) {
    return this.safeSend(`VIDEO ${mode}`);
  }
  setThrottle(ms) {
    return this.safeSend(`THROTTLE ${Math.max(30, Math.round(ms))}`);
  }
  sendText(text) {
    if (!text)
      return false;
    return this.safeSend(`text ${text}`);
  }
  screenMouseUp(px, py) {
    return this.safeSend(`u ${px.toFixed(4)} ${py.toFixed(4)}`);
  }
  screenMouseDown(px, py) {
    return this.safeSend(`d ${px.toFixed(4)} ${py.toFixed(4)}`);
  }
  screenMouseDrag(px, py) {
    return this.safeSend(`m ${px.toFixed(4)} ${py.toFixed(4)}`);
  }
  screenMouseOut() {
    return this.safeSend("u");
  }
  screenScroll(px, py, hScroll, vScroll) {
    return this.safeSend(`scroll ${px.toFixed(4)} ${py.toFixed(4)} ${Math.round(hScroll)} ${Math.round(vScroll)}`);
  }
  rotateDevice() {
    return this.safeSend("rotate");
  }
  setNotificationPanel(open) {
    return this.safeSend(`panel ${open ? "open" : "close"}`);
  }
  keyPress(keyCode) {
    return this.safeSend(`key PRESS ${keyCode}`);
  }
  keyDown(keyCode) {
    return this.safeSend(`key DOWN ${keyCode}`);
  }
  keyUp(keyCode) {
    return this.safeSend(`key UP ${keyCode}`);
  }
  handleKeyboardEvent(event) {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return false;
    }
    const { key, code } = event;
    const mapped = KEY_CODE_BY_KEY_OR_CODE[key] ?? KEY_CODE_BY_KEY_OR_CODE[code];
    if (mapped !== undefined) {
      event.preventDefault();
      return this.keyPress(mapped);
    }
    if (key.length === 1) {
      event.preventDefault();
      if (key === " ") {
        return this.keyPress(KeyCodesMap.KEYCODE_SPACE);
      }
      return this.sendText(key);
    }
    return false;
  }
  screenKeypress(event) {
    this.handleKeyboardEvent(event);
  }
  close() {
    if (this.phoneWs.readyState === WebSocket.OPEN || this.phoneWs.readyState === WebSocket.CONNECTING) {
      this.phoneWs.close();
    }
  }
}

// public/services/RemoteDroidApi.ts
class ApiHttpError extends Error {
  status;
  constructor(status, message) {
    super(message);
    this.status = status;
    this.name = "ApiHttpError";
  }
}
async function parseApiResponse(response) {
  if (!response.ok) {
    let detail = response.statusText || `HTTP ${response.status}`;
    try {
      const text = await response.text();
      if (text) {
        try {
          const parsed = JSON.parse(text);
          if (Array.isArray(parsed.message)) {
            detail = parsed.message.join(", ");
          } else if (typeof parsed.message === "string") {
            detail = parsed.message;
          } else if (typeof parsed.error === "string") {
            detail = parsed.error;
          } else {
            detail = text;
          }
        } catch {
          detail = text;
        }
      }
    } catch {}
    throw new ApiHttpError(response.status, detail);
  }
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return await response.json();
  }
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
function normalizePrefix(prefix) {
  if (!prefix || prefix === "/")
    return "";
  const withLeading = prefix.startsWith("/") ? prefix : `/${prefix}`;
  return withLeading.replace(/\/+$/, "");
}
function readDocumentPrefix() {
  if (typeof document === "undefined")
    return;
  const meta = document.querySelector('meta[name="rdroid-prefix"]');
  const content = meta?.getAttribute("content");
  if (content === null || content === undefined)
    return;
  return normalizePrefix(content);
}

class RemoteDroidApi {
  baseUrl;
  cachedPrefix;
  deviceToken;
  jwtToken;
  constructor(baseUrl, options) {
    if (baseUrl) {
      this.baseUrl = baseUrl.replace(/\/+$/, "");
    } else if (typeof window !== "undefined") {
      const { protocol, host } = window.location;
      this.baseUrl = `${protocol}//${host}`;
    } else {
      this.baseUrl = "http://localhost:3009";
    }
    this.deviceToken = options?.deviceToken;
    this.jwtToken = options?.jwtToken;
  }
  setDeviceToken(token) {
    this.deviceToken = token?.trim() || undefined;
  }
  getDeviceToken() {
    return this.deviceToken;
  }
  setJwtToken(token) {
    this.jwtToken = token?.trim() || undefined;
  }
  getJwtToken() {
    return this.jwtToken;
  }
  getDeviceAuthHeaders(extra) {
    const headers = { ...extra };
    if (this.deviceToken) {
      headers.Authorization = `Bearer ${this.deviceToken}`;
    }
    return headers;
  }
  getJwtAuthHeaders(extra) {
    const headers = { ...extra };
    if (this.jwtToken) {
      headers.Authorization = `Bearer ${this.jwtToken}`;
    }
    return headers;
  }
  async getPrefix() {
    if (this.cachedPrefix !== undefined)
      return this.cachedPrefix;
    const metaPrefix = readDocumentPrefix();
    if (metaPrefix !== undefined) {
      this.cachedPrefix = metaPrefix;
      return this.cachedPrefix;
    }
    const candidatePrefixes = [];
    if (typeof window !== "undefined") {
      const pathname = window.location.pathname.replace(/\/index\.html$/, "").replace(/\/+$/, "");
      if (pathname && pathname !== "/") {
        candidatePrefixes.push(pathname);
      }
    }
    candidatePrefixes.push("");
    let lastError;
    for (const candidate of candidatePrefixes) {
      try {
        const url = new URL(`${candidate}/prefix`, this.baseUrl);
        const data = await parseApiResponse(await fetch(url));
        this.cachedPrefix = normalizePrefix(data.prefix);
        return this.cachedPrefix;
      } catch (err) {
        lastError = err;
      }
    }
    throw lastError;
  }
  async getApiBaseUrl() {
    const prefix = await this.getPrefix();
    return `${this.baseUrl}${prefix}`;
  }
  async getHealth() {
    const prefix = await this.getPrefix();
    const prefixedUrl = new URL(`${prefix}/health`, this.baseUrl);
    const res = await fetch(prefixedUrl);
    if (!res.ok && prefix) {
      const rootUrl = new URL("/health", this.baseUrl);
      return parseApiResponse(await fetch(rootUrl));
    }
    return parseApiResponse(res);
  }
  async ping() {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/ping`, this.baseUrl);
    const start = performance.now();
    const res = await fetch(url);
    const reply = await parseApiResponse(res);
    const latencyMs = Math.round(performance.now() - start);
    return { reply, latencyMs };
  }
  async getNodename() {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/info/nodename`, this.baseUrl);
    return parseApiResponse(await fetch(url));
  }
  async getServerStatus() {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/info/status`, this.baseUrl);
    return parseApiResponse(await fetch(url));
  }
  async apoptose() {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/apoptose`, this.baseUrl);
    return parseApiResponse(await fetch(url, { headers: this.getDeviceAuthHeaders() }));
  }
  async listDevices(options) {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/device`, this.baseUrl);
    if (options?.thumbnails)
      url.searchParams.set("thumbnails", options.thumbnails);
    if (options?.width)
      url.searchParams.set("width", String(options.width));
    if (options?.prefix)
      url.searchParams.set("prefix", options.prefix);
    if (options?.maxAge)
      url.searchParams.set("maxAge", String(options.maxAge));
    const response = await fetch(url, { headers: this.getDeviceAuthHeaders() });
    return parseApiResponse(response);
  }
  async signup(email, password) {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/auth/signup`, this.baseUrl);
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    return parseApiResponse(res);
  }
  async signin(email, password) {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/auth/signin`, this.baseUrl);
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const data = await parseApiResponse(res);
    this.jwtToken = data.access_token;
    return data;
  }
  async getMe() {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/user/me`, this.baseUrl);
    const res = await fetch(url, {
      method: "GET",
      headers: this.getJwtAuthHeaders()
    });
    return parseApiResponse(res);
  }
  async issueDeviceToken() {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/user/token`, this.baseUrl);
    const res = await fetch(url, {
      method: "PUT",
      headers: this.getJwtAuthHeaders()
    });
    return parseApiResponse(res);
  }
  async allowDeviceAccess(email, serial) {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/user/allow`, this.baseUrl);
    const res = await fetch(url, {
      method: "POST",
      headers: this.getJwtAuthHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ email, serial })
    });
    return parseApiResponse(res);
  }
  connectDeviceTracker(onEvent, onStatusChange) {
    let closedByClient = false;
    let ws = null;
    let reconnectTimer = null;
    const connect = async () => {
      if (closedByClient)
        return;
      try {
        const prefix = await this.getPrefix();
        const wsBase = this.baseUrl.replace(/^http/, "ws");
        const wsUrl = `${wsBase}${prefix}/device`;
        ws = new WebSocket(wsUrl);
        ws.onopen = () => {
          if (this.deviceToken && ws) {
            ws.send(`auth ${this.deviceToken}`);
          }
          onStatusChange?.(true);
        };
        ws.onmessage = (msg) => {
          if (typeof msg.data !== "string")
            return;
          const parts = msg.data.trim().split(/\s+/);
          if ((parts[0] === "online" || parts[0] === "offline") && parts[1]) {
            onEvent({
              status: parts[0],
              id: parts[1],
              type: parts[2] || parts[0]
            });
          }
        };
        ws.onclose = () => {
          onStatusChange?.(false);
          if (!closedByClient) {
            reconnectTimer = setTimeout(() => {
              connect();
            }, 4000);
          }
        };
        ws.onerror = () => {
          onStatusChange?.(false);
        };
      } catch {
        onStatusChange?.(false);
        if (!closedByClient) {
          reconnectTimer = setTimeout(() => {
            connect();
          }, 5000);
        }
      }
    };
    connect();
    return () => {
      closedByClient = true;
      if (reconnectTimer)
        clearTimeout(reconnectTimer);
      if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) {
        ws.close();
      }
    };
  }
}

// public/services/RemoteDroidDeviceApi.ts
class RemoteDroidDeviceApi {
  headers;
  baseUrl;
  serial;
  token;
  constructor(apiBaseUrl, serial, token) {
    const cleanBase = apiBaseUrl.replace(/\/+$/, "");
    this.serial = serial;
    this.token = token?.trim() || undefined;
    this.baseUrl = `${cleanBase}/device/${encodeURIComponent(serial)}/`;
    this.headers = {};
    if (this.token) {
      this.headers.Authorization = `Bearer ${this.token}`;
    }
  }
  jsonHeaders() {
    return {
      ...this.headers,
      "Content-Type": "application/json"
    };
  }
  createDeviceWs(options) {
    return new RemoteDeviceWs(this.baseUrl, { ...options, token: this.token });
  }
  get remoteDeviceWs() {
    return this.createDeviceWs();
  }
  async getScreenSize() {
    const url = new URL("screen-size", this.baseUrl);
    const res = await fetch(url, { headers: this.headers });
    return parseApiResponse(res);
  }
  async captureScreenBlob(format, options) {
    const url = new URL(format, this.baseUrl);
    if (options?.scall !== undefined)
      url.searchParams.set("scall", String(options.scall));
    if (options?.width !== undefined)
      url.searchParams.set("width", String(options.width));
    if (format !== "png") {
      if (options?.quality !== undefined)
        url.searchParams.set("quality", String(options.quality));
      if (options?.reload !== undefined)
        url.searchParams.set("reload", String(options.reload));
    } else if (options?.maxAge !== undefined) {
      url.searchParams.set("maxAge", String(options.maxAge));
    }
    const res = await fetch(url, { headers: this.headers });
    if (!res.ok) {
      throw new ApiHttpError(res.status, `Screenshot (${format}) failed: ${res.statusText || res.status}`);
    }
    return res.blob();
  }
  async tap(payload) {
    const url = new URL("tap", this.baseUrl);
    const res = await fetch(url, {
      method: "POST",
      headers: this.jsonHeaders(),
      body: JSON.stringify(payload)
    });
    await parseApiResponse(res);
  }
  async swipe(payload) {
    const url = new URL("swipe", this.baseUrl);
    const res = await fetch(url, {
      method: "POST",
      headers: this.jsonHeaders(),
      body: JSON.stringify(payload)
    });
    await parseApiResponse(res);
  }
  async pressKey(key) {
    const url = new URL(`press/${key}`, this.baseUrl);
    const res = await fetch(url, {
      method: "POST",
      headers: this.headers
    });
    await parseApiResponse(res);
  }
  async writeText(text, delay = 0) {
    const url = new URL("text", this.baseUrl);
    const res = await fetch(url, {
      method: "POST",
      headers: this.jsonHeaders(),
      body: JSON.stringify({ text, delay })
    });
    return parseApiResponse(res);
  }
  async pasteClipboard(text) {
    const url = new URL("past", this.baseUrl);
    const res = await fetch(url, {
      method: "POST",
      headers: this.jsonHeaders(),
      body: JSON.stringify({ text })
    });
    await parseApiResponse(res);
  }
  async getClipboard() {
    const url = new URL("clipboard", this.baseUrl);
    const res = await fetch(url, { headers: this.headers });
    return parseApiResponse(res);
  }
  async rotateDevice() {
    const url = new URL("rotate", this.baseUrl);
    const res = await fetch(url, { method: "POST", headers: this.headers });
    return parseApiResponse(res);
  }
  async setNotificationPanel(open) {
    const url = new URL("notifications", this.baseUrl);
    const res = await fetch(url, {
      method: "POST",
      headers: this.jsonHeaders(),
      body: JSON.stringify({ open })
    });
    return parseApiResponse(res);
  }
  async setScreenPower(on) {
    const url = new URL("screen-power", this.baseUrl);
    const res = await fetch(url, {
      method: "POST",
      headers: this.jsonHeaders(),
      body: JSON.stringify({ on })
    });
    return parseApiResponse(res);
  }
  async setConnectivity(target, mode) {
    const url = new URL(target, this.baseUrl);
    const res = await fetch(url, {
      method: "POST",
      headers: this.jsonHeaders(),
      body: JSON.stringify({ mode })
    });
    return parseApiResponse(res);
  }
  async reboot(type = "system") {
    const url = new URL("reboot", this.baseUrl);
    const res = await fetch(url, {
      method: "POST",
      headers: this.jsonHeaders(),
      body: JSON.stringify({ type })
    });
    await parseApiResponse(res);
  }
  async execOut(command, sudo = false) {
    const url = new URL("exec-out", this.baseUrl);
    const res = await fetch(url, {
      method: "POST",
      headers: this.jsonHeaders(),
      body: JSON.stringify({ command, sudo })
    });
    const out = await parseApiResponse(res);
    return typeof out === "string" ? out : JSON.stringify(out, null, 2);
  }
  async getProcesses() {
    const url = new URL("ps", this.baseUrl);
    const res = await fetch(url, { headers: this.headers });
    return parseApiResponse(res);
  }
  async getCmdServices() {
    const url = new URL("cmd", this.baseUrl);
    const res = await fetch(url, { headers: this.headers });
    const list = await parseApiResponse(res);
    return list.filter(Boolean);
  }
  async getProps(prefixs, maxAge) {
    const url = new URL("props", this.baseUrl);
    if (prefixs)
      url.searchParams.set("prefix", prefixs);
    if (maxAge !== undefined)
      url.searchParams.set("maxAge", String(maxAge));
    const res = await fetch(url, { headers: this.headers });
    return parseApiResponse(res);
  }
  async getSettings(namespace) {
    const url = new URL(`settings/${namespace}`, this.baseUrl);
    const res = await fetch(url, { headers: this.headers });
    return parseApiResponse(res);
  }
  async setSetting(namespace, key, value) {
    const url = new URL(`settings/${namespace}/${encodeURIComponent(key)}`, this.baseUrl);
    const res = await fetch(url, {
      method: "PUT",
      headers: this.jsonHeaders(),
      body: JSON.stringify({ value })
    });
    return parseApiResponse(res);
  }
  async getPackages() {
    const url = new URL("packages", this.baseUrl);
    const res = await fetch(url, { headers: this.headers });
    const list = await parseApiResponse(res);
    return [...list].filter(Boolean).sort((a, b) => a.localeCompare(b));
  }
  async getCmdPackages() {
    const url = new URL("cmd/package/list/packages", this.baseUrl);
    const res = await fetch(url, { headers: this.headers });
    const list = await parseApiResponse(res);
    return [...list].filter(Boolean).sort((a, b) => a.localeCompare(b));
  }
  async launchPackage(pkg) {
    const url = new URL(`launch/${encodeURIComponent(pkg)}`, this.baseUrl);
    const res = await fetch(url, { method: "POST", headers: this.headers });
    return parseApiResponse(res);
  }
  async forceStopPackage(pkg) {
    const url = new URL(`force-stop/${encodeURIComponent(pkg)}`, this.baseUrl);
    const res = await fetch(url, { method: "POST", headers: this.headers });
    return parseApiResponse(res);
  }
  async clearPackage(pkg) {
    const url = new URL(`clear/${encodeURIComponent(pkg)}`, this.baseUrl);
    const res = await fetch(url, { method: "POST", headers: this.headers });
    return parseApiResponse(res);
  }
  async uninstallPackage(pkg) {
    const url = new URL(`package/${encodeURIComponent(pkg)}`, this.baseUrl);
    const res = await fetch(url, { method: "DELETE", headers: this.headers });
    return parseApiResponse(res);
  }
  async installApkByUrl(link) {
    const url = new URL("install", this.baseUrl);
    const res = await fetch(url, {
      method: "POST",
      headers: this.jsonHeaders(),
      body: JSON.stringify({ link })
    });
    return parseApiResponse(res);
  }
  async installApkFile(file) {
    const url = new URL("install-apk", this.baseUrl);
    const res = await fetch(url, {
      method: "POST",
      headers: {
        ...this.headers,
        "Content-Type": "application/vnd.android.package-archive"
      },
      body: file
    });
    return parseApiResponse(res);
  }
  async startActivity(payload) {
    const url = new URL("start-activity", this.baseUrl);
    const res = await fetch(url, {
      method: "POST",
      headers: this.jsonHeaders(),
      body: JSON.stringify(payload)
    });
    return parseApiResponse(res);
  }
  async listDumpsysSections() {
    const url = new URL("dumpsys", this.baseUrl);
    const res = await fetch(url, { headers: this.headers });
    const list = await parseApiResponse(res);
    return [...list].filter(Boolean).sort((a, b) => a.localeCompare(b));
  }
  async getDumpsys(type, extra, grep) {
    const encodedType = encodeURIComponent(type.trim());
    const path = extra?.trim() ? `dumpsys/${encodedType}/${encodeURIComponent(extra.trim())}` : `dumpsys/${encodedType}`;
    const url = new URL(path, this.baseUrl);
    if (grep?.trim()) {
      url.searchParams.set("grep", grep.trim());
    }
    const res = await fetch(url, { headers: this.headers });
    const out = await parseApiResponse(res);
    return typeof out === "string" ? out : JSON.stringify(out, null, 2);
  }
  async listFiles(dirPath = "/sdcard") {
    const url = new URL("files", this.baseUrl);
    url.searchParams.set("path", dirPath);
    const res = await fetch(url, { headers: this.headers });
    return parseApiResponse(res);
  }
  async downloadFileBlob(filePath) {
    const url = new URL("files/download", this.baseUrl);
    url.searchParams.set("path", filePath);
    const res = await fetch(url, { headers: this.headers });
    if (!res.ok) {
      throw new ApiHttpError(res.status, `Download failed: ${res.statusText || res.status}`);
    }
    return res.blob();
  }
  async uploadFile(destPath, file) {
    const url = new URL("files/upload", this.baseUrl);
    url.searchParams.set("path", destPath);
    const res = await fetch(url, {
      method: "POST",
      headers: {
        ...this.headers,
        "Content-Type": "application/octet-stream"
      },
      body: file
    });
    return parseApiResponse(res);
  }
  async deleteFile(targetPath) {
    const url = new URL("files", this.baseUrl);
    url.searchParams.set("path", targetPath);
    const res = await fetch(url, { method: "DELETE", headers: this.headers });
    return parseApiResponse(res);
  }
  async getSms(from) {
    const url = new URL("SMS", this.baseUrl);
    if (from?.trim())
      url.searchParams.set("from", from.trim());
    const res = await fetch(url, { headers: this.headers });
    return parseApiResponse(res);
  }
  async deleteSms(id) {
    const url = new URL(`SMS/${id}`, this.baseUrl);
    const res = await fetch(url, { method: "DELETE", headers: this.headers });
    return parseApiResponse(res);
  }
  async getPhoneSubInfo(id) {
    const url = new URL(`phonesubinfo/${id}`, this.baseUrl);
    const res = await fetch(url, { headers: this.headers });
    const out = await parseApiResponse(res);
    return typeof out === "string" ? out : JSON.stringify(out);
  }
  async getLogs(size = 50000) {
    const url = new URL("log", this.baseUrl);
    url.searchParams.set("size", String(size));
    const res = await fetch(url, { headers: this.headers });
    const out = await parseApiResponse(res);
    return typeof out === "string" ? out : JSON.stringify(out, null, 2);
  }
  async forwardGet(remote, path) {
    const cleanRemote = encodeURIComponent(remote.trim());
    const cleanPath = path.replace(/^\/+/, "");
    const url = new URL(`fw/${cleanRemote}/${cleanPath}`, this.baseUrl);
    const res = await fetch(url, { headers: this.headers });
    const contentType = res.headers.get("content-type") || "text/plain";
    const body = await res.text();
    return { status: res.status, contentType, body };
  }
  async getChromeVersion() {
    try {
      const text = await this.getDumpsys("package", "com.android.chrome", "versionName");
      const versions = text.replace(/versionName=/g, "").split(/[\r\n]/g).map((a) => a.trim()).filter(Boolean);
      versions.sort((a, b) => Number(b.split(".")[0]) - Number(a.split(".")[0]));
      return versions[0] || "";
    } catch {
      return "";
    }
  }
  async getCdpJson(socketName = "localabstract:chrome_devtools_remote") {
    const url = new URL(`fw/${encodeURIComponent(socketName)}/json/list`, this.baseUrl);
    const req = await fetch(url, { method: "GET", headers: this.headers });
    return parseApiResponse(req);
  }
  patchWebSocketDebuggerUrl(wsUrl, socketName = "localabstract:chrome_devtools_remote") {
    const wsUrlObj = new URL(wsUrl);
    const pathname = wsUrlObj.pathname;
    const url = new URL(`fw/${encodeURIComponent(socketName)}${pathname}`, this.baseUrl);
    url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
    return url.toString();
  }
  sendCdpCommand(wsUrl, method, params, socketName = "localabstract:chrome_devtools_remote") {
    const tunneledUrl = this.patchWebSocketDebuggerUrl(wsUrl, socketName);
    const ws = new WebSocket(tunneledUrl);
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        ws.close();
        reject(new Error("CDP command timed out after 10s"));
      }, 1e4);
      ws.onopen = () => {
        if (this.token) {
          ws.send(`auth ${this.token}`);
        }
        ws.send(JSON.stringify({ id: 1, method, params: params ?? {} }));
      };
      ws.onmessage = (event) => {
        if (typeof event.data !== "string")
          return;
        try {
          const message = JSON.parse(event.data);
          if (message.id === 1) {
            clearTimeout(timeout);
            ws.close();
            if (message.error) {
              reject(new Error(message.error.message || "CDP error"));
            } else {
              resolve(message.result);
            }
          }
        } catch {}
      };
      ws.onerror = () => {
        clearTimeout(timeout);
        ws.close();
        reject(new Error("Failed to connect to CDP WebSocket tunnel"));
      };
    });
  }
  async getCdpTest(wsUrl) {
    const tunneledUrl = this.patchWebSocketDebuggerUrl(wsUrl);
    const ws = new WebSocket(tunneledUrl);
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        ws.close();
        reject(new Error("CDP DOM dump timed out"));
      }, 1e4);
      ws.onopen = () => {
        if (this.token) {
          ws.send(`auth ${this.token}`);
        }
        ws.send(JSON.stringify({ id: 1, method: "DOM.getDocument" }));
      };
      ws.onmessage = (event) => {
        if (typeof event.data !== "string")
          return;
        try {
          const message = JSON.parse(event.data);
          if (message.error) {
            clearTimeout(timeout);
            ws.close();
            reject(new Error(message.error.message || "CDP DOM error"));
            return;
          }
          if (message.id === 1 && message.result?.root) {
            const nodeId = message.result.root.nodeId;
            ws.send(JSON.stringify({ id: 2, method: "DOM.getOuterHTML", params: { nodeId } }));
          } else if (message.id === 2 && message.result?.outerHTML !== undefined) {
            clearTimeout(timeout);
            ws.close();
            resolve(message.result.outerHTML);
          }
        } catch {}
      };
      ws.onerror = () => {
        clearTimeout(timeout);
        ws.close();
        reject(new Error("CDP WebSocket error"));
      };
    });
  }
}

// public/PhoneScreen.tsx
function hasWebCodecsSupport() {
  const g = globalThis;
  return typeof g.VideoDecoder === "function" && typeof g.EncodedVideoChunk === "function";
}
function buildAvcCodecString(conf) {
  if (!conf.profileIndex || !conf.levelIndex) {
    return "avc1.42801f";
  }
  const p = conf.profileIndex.toString(16).padStart(2, "0");
  const c = (conf.constraintSet ?? 0).toString(16).padStart(2, "0");
  const l = conf.levelIndex.toString(16).padStart(2, "0");
  return `avc1.${p}${c}${l}`;
}
function prependAnnexBSpsPps(spsPps, frameData) {
  if (spsPps.byteLength === 0)
    return frameData;
  const startIdx = frameData[2] === 1 ? 3 : frameData[3] === 1 ? 4 : -1;
  const nalType = startIdx >= 0 && startIdx < frameData.byteLength ? frameData[startIdx] & 31 : 0;
  if (nalType === 7)
    return frameData;
  const combined = new Uint8Array(spsPps.byteLength + frameData.byteLength);
  combined.set(spsPps, 0);
  combined.set(frameData, spsPps.byteLength);
  return combined;
}
function PhoneScreen({ baseUrl, serial, token, compact = false, onSelectSerial, onNotify }) {
  const panelRef = T2(null);
  const canvasRef = T2(null);
  const modeSelectId = P2();
  const throttleSelectId = P2();
  const deviceApi = w2(() => new RemoteDroidDeviceApi(baseUrl, serial, token), [baseUrl, serial, token]);
  const [deviceWs, setDeviceWs] = d2(null);
  const [wsState, setWsState] = d2("connecting");
  const [wsReconnectNonce, setWsReconnectNonce] = d2(0);
  const [streamMode, setStreamMode] = d2("video");
  const [throttleMs, setThrottleMs] = d2(compact ? 500 : 250);
  const [screenSize, setScreenSize] = d2(null);
  const [canvasAspect, setCanvasAspect] = d2(0.5);
  const [isNativeFullscreen, setIsNativeFullscreen] = d2(false);
  const [isCssFullscreen, setIsCssFullscreen] = d2(false);
  const [deviceModel, setDeviceModel] = d2("");
  const [fps, setFps] = d2(0);
  const [pointerPct, setPointerPct] = d2(null);
  const [capturingFormat, setCapturingFormat] = d2(null);
  const isCardFullscreen = isNativeFullscreen || isCssFullscreen;
  const showFullControls = !compact || isCardFullscreen;
  const frameTimestampsRef = T2([]);
  const streamModeRef = T2(streamMode);
  streamModeRef.current = streamMode;
  const updateCanvasDimensions = b((width, height) => {
    const canvas = canvasRef.current;
    if (canvas && (canvas.width !== width || canvas.height !== height)) {
      canvas.width = width;
      canvas.height = height;
    }
    if (width > 0 && height > 0) {
      const nextRatio = Number((width / height).toFixed(4));
      setCanvasAspect((prev) => prev === nextRatio ? prev : nextRatio);
    }
  }, []);
  const recordRenderedFrame = b(() => {
    const now = performance.now();
    const recent = frameTimestampsRef.current.filter((t) => now - t <= 1000);
    recent.push(now);
    frameTimestampsRef.current = recent;
    setFps(recent.length);
  }, []);
  const drawBlobToCanvas = b((blob) => {
    const img = new window.Image;
    const objectUrl = URL.createObjectURL(blob);
    img.onload = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        updateCanvasDimensions(img.width, img.height);
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0);
      }
      URL.revokeObjectURL(objectUrl);
      recordRenderedFrame();
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
    };
    img.src = objectUrl;
  }, [recordRenderedFrame, updateCanvasDimensions]);
  A2(() => {
    if (typeof document === "undefined")
      return;
    const onFullscreenChange = () => {
      setIsNativeFullscreen(document.fullscreenElement === panelRef.current);
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);
  A2(() => {
    if (!isCssFullscreen || typeof window === "undefined")
      return;
    const onEsc = (e) => {
      if (e.key === "Escape" && document.activeElement !== canvasRef.current) {
        setIsCssFullscreen(false);
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [isCssFullscreen]);
  const handleToggleFullscreen = async () => {
    const panel = panelRef.current;
    if (!panel || typeof document === "undefined")
      return;
    if (document.fullscreenElement === panel) {
      await document.exitFullscreen().catch(() => {
        return;
      });
      return;
    }
    if (isCssFullscreen) {
      setIsCssFullscreen(false);
      return;
    }
    if (typeof panel.requestFullscreen === "function") {
      try {
        await panel.requestFullscreen();
        return;
      } catch {}
    }
    setIsCssFullscreen(true);
  };
  A2(() => {
    if (!hasWebCodecsSupport()) {
      setStreamMode("mjpeg");
    }
  }, []);
  A2(() => {
    let cancelled = false;
    (async () => {
      try {
        const [size, props] = await Promise.all([
          deviceApi.getScreenSize().catch(() => null),
          deviceApi.getProps("ro.product.model,ro.product.system.model,ro.build.version.release").catch(() => ({}))
        ]);
        if (cancelled)
          return;
        if (size) {
          setScreenSize(size);
          if (size.width > 0 && size.height > 0) {
            setCanvasAspect(Number((size.width / size.height).toFixed(4)));
          }
        }
        const model = props["ro.product.model"] || props["ro.product.system.model"] || "";
        const rel = props["ro.build.version.release"] || "";
        setDeviceModel([model, rel ? `Android ${rel}` : ""].filter(Boolean).join(" • "));
      } catch {}
    })();
    return () => {
      cancelled = true;
    };
  }, [deviceApi]);
  A2(() => {
    if (!serial)
      return;
    setWsState("connecting");
    const effectiveInitialMode = streamModeRef.current === "video" && !hasWebCodecsSupport() ? "mjpeg" : streamModeRef.current;
    let decoder = null;
    let spsPpsBytes = new Uint8Array(0);
    let awaitingKeyframe = true;
    const closeDecoder = () => {
      if (decoder) {
        try {
          if (decoder.state !== "closed")
            decoder.close();
        } catch {}
        decoder = null;
      }
      awaitingKeyframe = true;
    };
    const ensureDecoderConfigured = (conf) => {
      const g = globalThis;
      if (!g.VideoDecoder)
        return;
      spsPpsBytes = conf.spsPps;
      if (!decoder || decoder.state === "closed") {
        decoder = new g.VideoDecoder({
          output: (videoFrame) => {
            const canvas = canvasRef.current;
            if (canvas) {
              updateCanvasDimensions(videoFrame.displayWidth, videoFrame.displayHeight);
              const ctx = canvas.getContext("2d");
              ctx?.drawImage(videoFrame, 0, 0);
            }
            videoFrame.close();
            recordRenderedFrame();
          },
          error: () => {
            awaitingKeyframe = true;
          }
        });
      }
      try {
        decoder.configure({
          codec: buildAvcCodecString(conf),
          optimizeForLatency: true
        });
        awaitingKeyframe = true;
      } catch {
        try {
          decoder.configure({ codec: "avc1.42801f", optimizeForLatency: true });
          awaitingKeyframe = true;
        } catch {
          ws.setVideo("off");
          ws.setMjpeg("on");
          setStreamMode("mjpeg");
        }
      }
    };
    const ws = deviceApi.createDeviceWs({
      initialStreamMode: effectiveInitialMode,
      initialThrottleMs: throttleMs
    });
    ws.onStateChange = (st) => {
      setWsState(st);
    };
    ws.onMJPEG = (blob) => {
      drawBlobToCanvas(blob);
    };
    ws.onVideoConfig = (conf) => {
      ensureDecoderConfigured(conf);
    };
    ws.onVideoFrame = (frame) => {
      const g = globalThis;
      if (!decoder || decoder.state !== "configured" || !g.EncodedVideoChunk)
        return;
      if (awaitingKeyframe) {
        if (!frame.keyframe)
          return;
        awaitingKeyframe = false;
      }
      const chunkBytes = frame.keyframe ? prependAnnexBSpsPps(spsPpsBytes, frame.data) : frame.data;
      try {
        const chunk = new g.EncodedVideoChunk({
          type: frame.keyframe ? "key" : "delta",
          timestamp: Number(frame.pts),
          data: chunkBytes
        });
        decoder.decode(chunk);
      } catch {
        awaitingKeyframe = true;
      }
    };
    ws.onServerError = (err) => {
      if (err.includes("Scrcpy video unavailable") && streamModeRef.current === "video") {
        setStreamMode("mjpeg");
        ws.setMjpeg("on");
      }
      onNotify?.("error", `[${serial}] ${err}`);
    };
    setDeviceWs(ws);
    return () => {
      closeDecoder();
      ws.close();
    };
  }, [deviceApi, serial, wsReconnectNonce, drawBlobToCanvas, recordRenderedFrame]);
  A2(() => {
    const canvas = canvasRef.current;
    if (!canvas)
      return;
    let isDragging = false;
    let dragStart = [0, 0];
    const getNormalizedCoords = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      const px = Math.min(1, Math.max(0, (clientX - rect.left) / Math.max(1, rect.width)));
      const py = Math.min(1, Math.max(0, (clientY - rect.top) / Math.max(1, rect.height)));
      return [px, py];
    };
    const onMouseDown = (e) => {
      if (e.button !== 0)
        return;
      canvas.focus({ preventScroll: true });
      isDragging = true;
      dragStart = getNormalizedCoords(e.clientX, e.clientY);
      setPointerPct({ px: dragStart[0], py: dragStart[1] });
      deviceWs?.screenMouseDown(dragStart[0], dragStart[1]);
    };
    const onMouseMove = (e) => {
      const coords = getNormalizedCoords(e.clientX, e.clientY);
      setPointerPct({ px: coords[0], py: coords[1] });
      if (!isDragging)
        return;
      deviceWs?.screenMouseDrag(coords[0], coords[1]);
    };
    const finishPointerGesture = (endCoords) => {
      if (!isDragging)
        return;
      isDragging = false;
      const sentOverWs = deviceWs?.screenMouseUp(endCoords[0], endCoords[1]) ?? false;
      if (!sentOverWs) {
        const dx = Math.abs(endCoords[0] - dragStart[0]);
        const dy = Math.abs(endCoords[1] - dragStart[1]);
        if (dx < 0.015 && dy < 0.015) {
          deviceApi.tap({ px: dragStart[0], py: dragStart[1] }).catch((err) => {
            onNotify?.("error", err instanceof Error ? err.message : String(err));
          });
        } else {
          deviceApi.swipe({
            px1: dragStart[0],
            py1: dragStart[1],
            px2: endCoords[0],
            py2: endCoords[1],
            durartion: 300
          }).catch((err) => {
            onNotify?.("error", err instanceof Error ? err.message : String(err));
          });
        }
      }
    };
    const onWindowMouseUp = (e) => {
      if (!isDragging)
        return;
      finishPointerGesture(getNormalizedCoords(e.clientX, e.clientY));
    };
    const onMouseLeave = () => {
      setPointerPct(null);
    };
    const onWheel = (e) => {
      if (!deviceWs || !deviceWs.isOpen)
        return;
      e.preventDefault();
      const [px, py] = getNormalizedCoords(e.clientX, e.clientY);
      const vScroll = e.deltaY > 0 ? -1 : e.deltaY < 0 ? 1 : 0;
      const hScroll = e.deltaX > 0 ? -1 : e.deltaX < 0 ? 1 : 0;
      if (vScroll !== 0 || hScroll !== 0) {
        deviceWs.screenScroll(px, py, hScroll, vScroll);
      }
    };
    const onTouchStart = (e) => {
      if (e.touches.length !== 1)
        return;
      e.preventDefault();
      isDragging = true;
      dragStart = getNormalizedCoords(e.touches[0].clientX, e.touches[0].clientY);
      deviceWs?.screenMouseDown(dragStart[0], dragStart[1]);
    };
    const onTouchMove = (e) => {
      if (!isDragging || e.touches.length !== 1)
        return;
      e.preventDefault();
      const coords = getNormalizedCoords(e.touches[0].clientX, e.touches[0].clientY);
      deviceWs?.screenMouseDrag(coords[0], coords[1]);
    };
    const onTouchEnd = (e) => {
      if (!isDragging)
        return;
      const touch = e.changedTouches[0];
      if (!touch) {
        isDragging = false;
        return;
      }
      finishPointerGesture(getNormalizedCoords(touch.clientX, touch.clientY));
    };
    const onKeyDown = (e) => {
      if (deviceWs && deviceWs.isOpen) {
        deviceWs.handleKeyboardEvent(e);
      }
    };
    canvas.addEventListener("mousedown", onMouseDown);
    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseleave", onMouseLeave);
    canvas.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("mouseup", onWindowMouseUp);
    canvas.addEventListener("touchstart", onTouchStart, { passive: false });
    canvas.addEventListener("touchmove", onTouchMove, { passive: false });
    canvas.addEventListener("touchend", onTouchEnd);
    canvas.addEventListener("keydown", onKeyDown);
    return () => {
      canvas.removeEventListener("mousedown", onMouseDown);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseleave", onMouseLeave);
      canvas.removeEventListener("wheel", onWheel);
      window.removeEventListener("mouseup", onWindowMouseUp);
      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchend", onTouchEnd);
      canvas.removeEventListener("keydown", onKeyDown);
    };
  }, [deviceWs, deviceApi, onNotify]);
  const sendHardwareKey = async (keyCode) => {
    if (deviceWs && deviceWs.isOpen) {
      deviceWs.keyPress(keyCode);
      return;
    }
    try {
      await deviceApi.pressKey(keyCode);
    } catch (err) {
      onNotify?.("error", err instanceof Error ? err.message : String(err));
    }
  };
  const handleStreamModeChange = (next) => {
    setStreamMode(next);
    setFps(0);
    if (!deviceWs || !deviceWs.isOpen) {
      if (next !== "off")
        setWsReconnectNonce((n) => n + 1);
      return;
    }
    if (next === "video") {
      deviceWs.setMjpeg("off");
      deviceWs.setVideo("on");
    } else if (next === "mjpeg") {
      deviceWs.setVideo("off");
      deviceWs.setMjpeg("on");
    } else {
      deviceWs.setVideo("off");
      deviceWs.setMjpeg("off");
    }
  };
  const handleThrottleChange = (ms) => {
    setThrottleMs(ms);
    deviceWs?.setThrottle(ms);
  };
  const handleCaptureSnapshot = async (format, download) => {
    setCapturingFormat(format);
    try {
      const blob = await deviceApi.captureScreenBlob(format, format === "png" ? { maxAge: 0 } : { scall: 1, quality: 90, reload: true });
      drawBlobToCanvas(blob);
      if (download) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${serial}-${Date.now()}.${format}`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        onNotify?.("success", `Downloaded ${format.toUpperCase()} screenshot`);
      }
    } catch (err) {
      onNotify?.("error", err instanceof Error ? err.message : String(err));
    } finally {
      setCapturingFormat(null);
    }
  };
  const wsBadgeClass = wsState === "open" ? "badge badge-online" : wsState === "connecting" ? "badge badge-warn" : "badge badge-offline";
  return /* @__PURE__ */ a3("section", {
    ref: panelRef,
    class: isCssFullscreen ? "phone-panel phone-panel-fullscreen" : "phone-panel",
    "aria-label": `Screen control for device ${serial}`,
    children: [
      /* @__PURE__ */ a3("div", {
        class: "card-header",
        children: [
          /* @__PURE__ */ a3("div", {
            children: [
              /* @__PURE__ */ a3("div", {
                style: { display: "flex", alignItems: "center", gap: "0.45rem", flexWrap: "wrap" },
                children: [
                  /* @__PURE__ */ a3("strong", {
                    class: "mono",
                    children: serial
                  }),
                  /* @__PURE__ */ a3("span", {
                    class: wsBadgeClass,
                    children: [
                      /* @__PURE__ */ a3("span", {
                        class: "status-dot"
                      }),
                      "WS ",
                      wsState
                    ]
                  }),
                  streamMode !== "off" && wsState === "open" && /* @__PURE__ */ a3("span", {
                    class: "badge",
                    children: [
                      fps,
                      " fps"
                    ]
                  })
                ]
              }),
              /* @__PURE__ */ a3("div", {
                class: "muted",
                children: [
                  deviceModel || "Android Device",
                  screenSize ? ` • ${screenSize.width}×${screenSize.height}` : ""
                ]
              })
            ]
          }),
          /* @__PURE__ */ a3("div", {
            class: "chip-row",
            children: [
              compact && !isCardFullscreen && onSelectSerial && /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-primary btn-sm",
                onClick: () => onSelectSerial(serial),
                children: "Open Studio"
              }),
              showFullControls && /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm btn-icon",
                "aria-label": "Reconnect live screen WebSocket",
                onClick: () => setWsReconnectNonce((n) => n + 1),
                children: /* @__PURE__ */ a3(MdRefresh, {
                  size: 18
                })
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: isCardFullscreen ? "btn btn-primary btn-sm" : "btn btn-sm btn-icon",
                "aria-label": isCardFullscreen ? `Exit fullscreen for device ${serial}` : `Make device ${serial} card fullscreen`,
                "aria-pressed": isCardFullscreen ? "true" : "false",
                onClick: () => void handleToggleFullscreen(),
                children: isCardFullscreen ? /* @__PURE__ */ a3($, {
                  children: [
                    /* @__PURE__ */ a3(MdFullscreenExit, {
                      size: 18
                    }),
                    /* @__PURE__ */ a3("span", {
                      children: "Exit Fullscreen"
                    })
                  ]
                }) : /* @__PURE__ */ a3(MdFullscreen, {
                  size: 18
                })
              })
            ]
          })
        ]
      }),
      showFullControls && /* @__PURE__ */ a3("div", {
        class: "form-row",
        style: { justifyContent: "space-between" },
        children: [
          /* @__PURE__ */ a3("div", {
            style: { display: "flex", alignItems: "center", gap: "0.4rem", flexWrap: "wrap" },
            children: [
              /* @__PURE__ */ a3("label", {
                for: modeSelectId,
                class: "muted",
                children: "Stream:"
              }),
              /* @__PURE__ */ a3("select", {
                id: modeSelectId,
                class: "select",
                style: { inlineSize: "auto", minBlockSize: "1.75rem", padding: "0.15rem 0.45rem", fontSize: "0.8125rem" },
                value: streamMode,
                onChange: (e) => handleStreamModeChange(e.currentTarget.value),
                children: [
                  /* @__PURE__ */ a3("option", {
                    value: "video",
                    children: "Scrcpy H.264"
                  }),
                  /* @__PURE__ */ a3("option", {
                    value: "mjpeg",
                    children: "MJPEG"
                  }),
                  /* @__PURE__ */ a3("option", {
                    value: "off",
                    children: "Paused"
                  })
                ]
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm",
                onClick: () => {
                  if (deviceWs?.isOpen) {
                    deviceWs.setMjpeg("once");
                  } else {
                    handleCaptureSnapshot("png", false);
                  }
                },
                children: "Snap"
              })
            ]
          }),
          streamMode === "mjpeg" && /* @__PURE__ */ a3("div", {
            style: { display: "flex", alignItems: "center", gap: "0.35rem" },
            children: [
              /* @__PURE__ */ a3("label", {
                for: throttleSelectId,
                class: "muted",
                children: "Rate:"
              }),
              /* @__PURE__ */ a3("select", {
                id: throttleSelectId,
                class: "select",
                style: { inlineSize: "auto", minBlockSize: "1.75rem", padding: "0.15rem 0.45rem", fontSize: "0.8125rem" },
                value: String(throttleMs),
                onChange: (e) => handleThrottleChange(Number(e.currentTarget.value)),
                children: [
                  /* @__PURE__ */ a3("option", {
                    value: "50",
                    children: "20 fps (50ms)"
                  }),
                  /* @__PURE__ */ a3("option", {
                    value: "100",
                    children: "10 fps (100ms)"
                  }),
                  /* @__PURE__ */ a3("option", {
                    value: "250",
                    children: "4 fps (250ms)"
                  }),
                  /* @__PURE__ */ a3("option", {
                    value: "500",
                    children: "2 fps (500ms)"
                  }),
                  /* @__PURE__ */ a3("option", {
                    value: "1000",
                    children: "1 fps (1000ms)"
                  })
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ a3("div", {
        class: "phone-stage",
        children: [
          /* @__PURE__ */ a3("div", {
            class: "phone-bezel",
            children: [
              /* @__PURE__ */ a3("canvas", {
                ref: canvasRef,
                width: screenSize?.width || 540,
                height: screenSize?.height || 1080,
                tabIndex: 0,
                "aria-label": `Interactive screen of Android device ${serial}. Click, drag, or scroll with mouse wheel; focus and type to send keyboard input via Scrcpy.`,
                class: "phone-canvas",
                style: { "--canvas-ar": String(canvasAspect) }
              }),
              /* @__PURE__ */ a3("div", {
                class: "phone-nav-bar",
                children: [
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "phone-nav-btn",
                    "aria-label": "Android Back button",
                    onClick: () => void sendHardwareKey(KeyCodesMap.KEYCODE_BACK),
                    children: /* @__PURE__ */ a3(MdOutlineKeyboardReturn, {
                      size: 20
                    })
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "phone-nav-btn",
                    "aria-label": "Android Home button",
                    onClick: () => void sendHardwareKey(KeyCodesMap.KEYCODE_HOME),
                    children: /* @__PURE__ */ a3(IoMdHome, {
                      size: 20
                    })
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "phone-nav-btn",
                    "aria-label": "Android Recent Apps button",
                    onClick: () => void sendHardwareKey(KeyCodesMap.KEYCODE_APP_SWITCH),
                    children: /* @__PURE__ */ a3(MdRecentApps, {
                      size: 20
                    })
                  })
                ]
              })
            ]
          }),
          showFullControls && /* @__PURE__ */ a3("div", {
            class: "hardware-dock",
            "aria-label": "Hardware and Scrcpy buttons",
            children: [
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm btn-icon",
                "aria-label": "Power button",
                onClick: () => void sendHardwareKey(KeyCodesMap.KEYCODE_POWER),
                children: /* @__PURE__ */ a3(FaPowerOff, {
                  size: 16
                })
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm btn-icon",
                "aria-label": "Lock screen",
                onClick: () => void sendHardwareKey(KeyCodesMap.KEYCODE_LOCK),
                children: /* @__PURE__ */ a3(MdLock, {
                  size: 17
                })
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm btn-icon",
                "aria-label": "Volume up",
                onClick: () => void sendHardwareKey(KeyCodesMap.KEYCODE_VOLUME_UP),
                children: /* @__PURE__ */ a3(MdVolumeUp, {
                  size: 18
                })
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm btn-icon",
                "aria-label": "Volume down",
                onClick: () => void sendHardwareKey(KeyCodesMap.KEYCODE_VOLUME_DOWN),
                children: /* @__PURE__ */ a3(MdVolumeDown, {
                  size: 18
                })
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm btn-icon",
                "aria-label": "Mute volume",
                onClick: () => void sendHardwareKey(KeyCodesMap.KEYCODE_VOLUME_MUTE),
                children: /* @__PURE__ */ a3(MdVolumeOff, {
                  size: 18
                })
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm btn-icon",
                "aria-label": "Trigger Android screenshot key",
                onClick: () => void sendHardwareKey(KeyCodesMap.KEYCODE_SCREENSHOT),
                children: /* @__PURE__ */ a3(MdScreenshot, {
                  size: 18
                })
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm",
                style: { fontSize: "0.7rem", padding: "0.2rem 0.35rem" },
                "aria-label": "Rotate device via Scrcpy",
                onClick: () => {
                  if (!deviceWs?.rotateDevice()) {
                    deviceApi.rotateDevice().catch((err) => {
                      onNotify?.("error", err instanceof Error ? err.message : String(err));
                    });
                  }
                },
                children: "Rotate"
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm",
                style: { fontSize: "0.7rem", padding: "0.2rem 0.35rem" },
                "aria-label": "Expand notification shade via Scrcpy",
                onClick: () => {
                  if (!deviceWs?.setNotificationPanel(true)) {
                    deviceApi.setNotificationPanel(true).catch((err) => {
                      onNotify?.("error", err instanceof Error ? err.message : String(err));
                    });
                  }
                },
                children: "Shade"
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm",
                style: { fontSize: "0.7rem", padding: "0.2rem 0.35rem" },
                "aria-label": "Wake screen",
                onClick: () => void sendHardwareKey(KeyCodesMap.KEYCODE_WAKEUP),
                children: "Wake"
              })
            ]
          })
        ]
      }),
      showFullControls && /* @__PURE__ */ a3("div", {
        style: { display: "flex", flexDirection: "column", gap: "0.45rem" },
        children: [
          /* @__PURE__ */ a3("div", {
            class: "chip-row",
            style: { justifyContent: "space-between", alignItems: "center" },
            children: [
              /* @__PURE__ */ a3("span", {
                class: "muted",
                children: "Save Screenshot:"
              }),
              /* @__PURE__ */ a3("div", {
                class: "chip-row",
                children: [
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    disabled: capturingFormat !== null,
                    onClick: () => void handleCaptureSnapshot("png", true),
                    children: capturingFormat === "png" ? "…" : "PNG"
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    disabled: capturingFormat !== null,
                    onClick: () => void handleCaptureSnapshot("jpeg", true),
                    children: capturingFormat === "jpeg" ? "…" : "JPG"
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    disabled: capturingFormat !== null,
                    onClick: () => void handleCaptureSnapshot("webp", true),
                    children: capturingFormat === "webp" ? "…" : "WebP"
                  })
                ]
              })
            ]
          }),
          /* @__PURE__ */ a3("div", {
            class: "muted mono",
            style: { minBlockSize: "1.15rem" },
            children: pointerPct ? `Cursor: ${(pointerPct.px * 100).toFixed(1)}%, ${(pointerPct.py * 100).toFixed(1)}%${screenSize ? ` (${Math.round(pointerPct.px * screenSize.width)}, ${Math.round(pointerPct.py * screenSize.height)} px)` : ""}` : "Touch/drag, wheel-scroll, or focus canvas to type via Scrcpy."
          })
        ]
      })
    ]
  });
}

// public/components/tabs/AppsTab.tsx
function AppsTab({ deviceApi, active, onNotify, onConfirm }) {
  const baseId = P2();
  const [packages, setPackages] = d2([]);
  const [loadedOnce, setLoadedOnce] = d2(false);
  const [loadingPkgs, setLoadingPkgs] = d2(false);
  const [pkgFilter, setPkgFilter] = d2("");
  const [hideSystemPrefix, setHideSystemPrefix] = d2(false);
  const [selectedPkgDump, setSelectedPkgDump] = d2(null);
  const [apkUrl, setApkUrl] = d2("");
  const [apkFile, setApkFile] = d2(null);
  const [installing, setInstalling] = d2(false);
  const [actComponent, setActComponent] = d2("");
  const [actAction, setActAction] = d2("android.intent.action.VIEW");
  const [actData, setActData] = d2("https://example.com");
  const [actCategory, setActCategory] = d2("");
  const [actMimeType, setActMimeType] = d2("");
  const loadPackages = async (viaCmd = false) => {
    setLoadingPkgs(true);
    try {
      const list = viaCmd ? await deviceApi.getCmdPackages() : await deviceApi.getPackages();
      setPackages(list);
      setLoadedOnce(true);
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : String(err));
    } finally {
      setLoadingPkgs(false);
    }
  };
  A2(() => {
    setLoadedOnce(false);
    setPackages([]);
    setSelectedPkgDump(null);
  }, [deviceApi]);
  A2(() => {
    if (active && !loadedOnce && !loadingPkgs) {
      loadPackages(false);
    }
  }, [active, loadedOnce, deviceApi]);
  const filteredPackages = packages.filter((pkg) => {
    if (hideSystemPrefix && (pkg.startsWith("com.android.") || pkg.startsWith("android"))) {
      return false;
    }
    if (!pkgFilter.trim())
      return true;
    return pkg.toLowerCase().includes(pkgFilter.trim().toLowerCase());
  });
  const handleInstallUrl = async (e) => {
    e.preventDefault();
    if (!apkUrl.trim())
      return;
    setInstalling(true);
    try {
      const ok = await deviceApi.installApkByUrl(apkUrl.trim());
      if (ok) {
        onNotify("success", "APK downloaded and installed on device");
        setApkUrl("");
        loadPackages();
      } else {
        onNotify("error", "APK installation returned false");
      }
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : String(err));
    } finally {
      setInstalling(false);
    }
  };
  const handleInstallFile = async (e) => {
    e.preventDefault();
    if (!apkFile)
      return;
    setInstalling(true);
    try {
      await deviceApi.installApkFile(apkFile);
      onNotify("success", `Installed ${apkFile.name}`);
      setApkFile(null);
      loadPackages();
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : String(err));
    } finally {
      setInstalling(false);
    }
  };
  const handleStartActivity = async (e) => {
    e.preventDefault();
    const payload = {};
    if (actComponent.trim())
      payload.component = actComponent.trim();
    if (actAction.trim())
      payload.action = actAction.trim();
    if (actData.trim())
      payload.data = actData.trim();
    if (actCategory.trim())
      payload.category = actCategory.trim();
    if (actMimeType.trim())
      payload.mimeType = actMimeType.trim();
    try {
      await deviceApi.startActivity(payload);
      onNotify("success", "Started Android Activity");
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : String(err));
    }
  };
  const handleInspectPackage = async (pkg) => {
    try {
      const info = await deviceApi.getDumpsys("package", pkg, "versionName|versionCode|firstInstallTime|lastUpdateTime|userId");
      setSelectedPkgDump({ pkg, info: info || "(No matching package metadata)" });
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : String(err));
    }
  };
  return /* @__PURE__ */ a3("div", {
    style: { display: "flex", flexDirection: "column", gap: "1rem" },
    children: [
      /* @__PURE__ */ a3("div", {
        class: "split-two",
        children: [
          /* @__PURE__ */ a3("section", {
            class: "card",
            "aria-labelledby": `${baseId}-install-h`,
            children: [
              /* @__PURE__ */ a3("h3", {
                id: `${baseId}-install-h`,
                class: "card-title",
                children: "Install APK (/install & /install-apk)"
              }),
              /* @__PURE__ */ a3("form", {
                onSubmit: handleInstallUrl,
                class: "form-row",
                children: [
                  /* @__PURE__ */ a3("div", {
                    class: "field",
                    children: [
                      /* @__PURE__ */ a3("label", {
                        for: `${baseId}-apk-url`,
                        children: "APK Download URL"
                      }),
                      /* @__PURE__ */ a3("input", {
                        id: `${baseId}-apk-url`,
                        type: "url",
                        class: "input mono",
                        placeholder: "https://example.com/app.apk",
                        value: apkUrl,
                        onInput: (e) => setApkUrl(e.currentTarget.value)
                      })
                    ]
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "submit",
                    class: "btn btn-primary btn-sm",
                    disabled: installing || !apkUrl.trim(),
                    children: installing ? "Installing…" : "Install URL"
                  })
                ]
              }),
              /* @__PURE__ */ a3("form", {
                onSubmit: handleInstallFile,
                class: "form-row",
                children: [
                  /* @__PURE__ */ a3("div", {
                    class: "field",
                    children: [
                      /* @__PURE__ */ a3("label", {
                        for: `${baseId}-apk-file`,
                        children: "Upload Local .apk File"
                      }),
                      /* @__PURE__ */ a3("input", {
                        id: `${baseId}-apk-file`,
                        type: "file",
                        accept: ".apk,application/vnd.android.package-archive",
                        class: "input",
                        onChange: (e) => setApkFile(e.currentTarget.files?.[0] ?? null)
                      })
                    ]
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "submit",
                    class: "btn btn-primary btn-sm",
                    disabled: installing || !apkFile,
                    children: installing ? "Uploading…" : "Upload & Install"
                  })
                ]
              })
            ]
          }),
          /* @__PURE__ */ a3("section", {
            class: "card",
            "aria-labelledby": `${baseId}-act-h`,
            children: [
              /* @__PURE__ */ a3("h3", {
                id: `${baseId}-act-h`,
                class: "card-title",
                children: "Start Activity / Intent (POST /start-activity)"
              }),
              /* @__PURE__ */ a3("form", {
                onSubmit: handleStartActivity,
                style: { display: "flex", flexDirection: "column", gap: "0.55rem" },
                children: [
                  /* @__PURE__ */ a3("div", {
                    class: "form-row",
                    children: [
                      /* @__PURE__ */ a3("div", {
                        class: "field",
                        children: [
                          /* @__PURE__ */ a3("label", {
                            for: `${baseId}-act-action`,
                            children: "Action (-a)"
                          }),
                          /* @__PURE__ */ a3("input", {
                            id: `${baseId}-act-action`,
                            type: "text",
                            class: "input mono",
                            placeholder: "android.intent.action.VIEW",
                            value: actAction,
                            onInput: (e) => setActAction(e.currentTarget.value)
                          })
                        ]
                      }),
                      /* @__PURE__ */ a3("div", {
                        class: "field",
                        children: [
                          /* @__PURE__ */ a3("label", {
                            for: `${baseId}-act-data`,
                            children: "Data URI (-d)"
                          }),
                          /* @__PURE__ */ a3("input", {
                            id: `${baseId}-act-data`,
                            type: "text",
                            class: "input mono",
                            placeholder: "https://example.com",
                            value: actData,
                            onInput: (e) => setActData(e.currentTarget.value)
                          })
                        ]
                      })
                    ]
                  }),
                  /* @__PURE__ */ a3("div", {
                    class: "form-row",
                    children: [
                      /* @__PURE__ */ a3("div", {
                        class: "field",
                        children: [
                          /* @__PURE__ */ a3("label", {
                            for: `${baseId}-act-comp`,
                            children: "Component (-n, optional)"
                          }),
                          /* @__PURE__ */ a3("input", {
                            id: `${baseId}-act-comp`,
                            type: "text",
                            class: "input mono",
                            placeholder: "com.android.chrome/com.google.android.apps.chrome.Main",
                            value: actComponent,
                            onInput: (e) => setActComponent(e.currentTarget.value)
                          })
                        ]
                      }),
                      /* @__PURE__ */ a3("div", {
                        class: "field",
                        style: { maxInlineSize: "10rem" },
                        children: [
                          /* @__PURE__ */ a3("label", {
                            for: `${baseId}-act-cat`,
                            children: "Category (-c)"
                          }),
                          /* @__PURE__ */ a3("input", {
                            id: `${baseId}-act-cat`,
                            type: "text",
                            class: "input mono",
                            value: actCategory,
                            onInput: (e) => setActCategory(e.currentTarget.value)
                          })
                        ]
                      }),
                      /* @__PURE__ */ a3("div", {
                        class: "field",
                        style: { maxInlineSize: "9rem" },
                        children: [
                          /* @__PURE__ */ a3("label", {
                            for: `${baseId}-act-mime`,
                            children: "MIME (-t)"
                          }),
                          /* @__PURE__ */ a3("input", {
                            id: `${baseId}-act-mime`,
                            type: "text",
                            class: "input mono",
                            value: actMimeType,
                            onInput: (e) => setActMimeType(e.currentTarget.value)
                          })
                        ]
                      })
                    ]
                  }),
                  /* @__PURE__ */ a3("div", {
                    class: "chip-row",
                    children: [
                      /* @__PURE__ */ a3("button", {
                        type: "submit",
                        class: "btn btn-primary btn-sm",
                        children: "Start Activity"
                      }),
                      /* @__PURE__ */ a3("button", {
                        type: "button",
                        class: "btn btn-sm",
                        onClick: () => {
                          setActAction("android.settings.SETTINGS");
                          setActData("");
                          setActComponent("");
                        },
                        children: "Preset: Android Settings"
                      }),
                      /* @__PURE__ */ a3("button", {
                        type: "button",
                        class: "btn btn-sm",
                        onClick: () => {
                          setActAction("android.settings.WIFI_SETTINGS");
                          setActData("");
                          setActComponent("");
                        },
                        children: "Preset: Wi-Fi Settings"
                      })
                    ]
                  })
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ a3("section", {
        class: "card",
        "aria-labelledby": `${baseId}-pkg-h`,
        children: [
          /* @__PURE__ */ a3("div", {
            class: "card-header",
            children: [
              /* @__PURE__ */ a3("h3", {
                id: `${baseId}-pkg-h`,
                class: "card-title",
                children: [
                  "Installed Packages (",
                  filteredPackages.length,
                  "/",
                  packages.length,
                  ")"
                ]
              }),
              /* @__PURE__ */ a3("div", {
                class: "chip-row",
                children: [
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    disabled: loadingPkgs,
                    onClick: () => void loadPackages(false),
                    children: loadingPkgs ? "Loading…" : "Reload (/packages)"
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    disabled: loadingPkgs,
                    onClick: () => void loadPackages(true),
                    children: "Reload (/cmd/package)"
                  })
                ]
              })
            ]
          }),
          /* @__PURE__ */ a3("div", {
            class: "form-row",
            children: [
              /* @__PURE__ */ a3("search", {
                style: { flex: 1, minInlineSize: "12rem" },
                children: /* @__PURE__ */ a3("div", {
                  class: "field",
                  children: [
                    /* @__PURE__ */ a3("label", {
                      for: `${baseId}-pkg-search`,
                      children: "Filter packages"
                    }),
                    /* @__PURE__ */ a3("input", {
                      id: `${baseId}-pkg-search`,
                      type: "search",
                      class: "input mono",
                      placeholder: "com.android.chrome…",
                      value: pkgFilter,
                      onInput: (e) => setPkgFilter(e.currentTarget.value)
                    })
                  ]
                })
              }),
              /* @__PURE__ */ a3("label", {
                class: "checkbox-label",
                children: [
                  /* @__PURE__ */ a3("input", {
                    type: "checkbox",
                    checked: hideSystemPrefix,
                    onChange: (e) => setHideSystemPrefix(e.currentTarget.checked)
                  }),
                  /* @__PURE__ */ a3("span", {
                    children: "Hide com.android.*"
                  })
                ]
              })
            ]
          }),
          selectedPkgDump && /* @__PURE__ */ a3("div", {
            class: "card",
            style: { backgroundColor: "var(--bg-subtle)" },
            children: [
              /* @__PURE__ */ a3("div", {
                class: "card-header",
                children: [
                  /* @__PURE__ */ a3("strong", {
                    class: "mono",
                    children: selectedPkgDump.pkg
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    onClick: () => setSelectedPkgDump(null),
                    children: "Close Info"
                  })
                ]
              }),
              /* @__PURE__ */ a3("pre", {
                role: "region",
                "aria-label": `Package metadata for ${selectedPkgDump.pkg}`,
                tabIndex: 0,
                class: "terminal-block",
                children: /* @__PURE__ */ a3("code", {
                  children: selectedPkgDump.info
                })
              })
            ]
          }),
          /* @__PURE__ */ a3("div", {
            tabIndex: 0,
            role: "region",
            "aria-labelledby": `${baseId}-pkg-caption`,
            class: "table-wrapper",
            children: /* @__PURE__ */ a3("table", {
              class: "data-table",
              style: { "--label-2": '"Actions"' },
              children: [
                /* @__PURE__ */ a3("caption", {
                  id: `${baseId}-pkg-caption`,
                  children: "Installed Android application packages"
                }),
                /* @__PURE__ */ a3("thead", {
                  children: /* @__PURE__ */ a3("tr", {
                    children: [
                      /* @__PURE__ */ a3("th", {
                        scope: "col",
                        children: "Package Name"
                      }),
                      /* @__PURE__ */ a3("th", {
                        scope: "col",
                        children: "Actions"
                      })
                    ]
                  })
                }),
                /* @__PURE__ */ a3("tbody", {
                  children: filteredPackages.slice(0, 250).map((pkg) => /* @__PURE__ */ a3("tr", {
                    children: [
                      /* @__PURE__ */ a3("th", {
                        scope: "row",
                        children: pkg
                      }),
                      /* @__PURE__ */ a3("td", {
                        children: /* @__PURE__ */ a3("div", {
                          class: "chip-row",
                          children: [
                            /* @__PURE__ */ a3("button", {
                              type: "button",
                              class: "btn btn-primary btn-sm",
                              "aria-label": `Launch ${pkg}`,
                              onClick: () => void deviceApi.launchPackage(pkg).then((r) => onNotify(r.launched ? "success" : "info", r.launched ? `Launched ${pkg}` : r.output)).catch((err) => onNotify("error", err instanceof Error ? err.message : String(err))),
                              children: "Launch"
                            }),
                            /* @__PURE__ */ a3("button", {
                              type: "button",
                              class: "btn btn-sm",
                              "aria-label": `Force stop ${pkg}`,
                              onClick: () => void deviceApi.forceStopPackage(pkg).then(() => onNotify("success", `Force-stopped ${pkg}`)).catch((err) => onNotify("error", err instanceof Error ? err.message : String(err))),
                              children: "Force Stop"
                            }),
                            /* @__PURE__ */ a3("button", {
                              type: "button",
                              class: "btn btn-sm",
                              "aria-label": `Inspect version of ${pkg}`,
                              onClick: () => void handleInspectPackage(pkg),
                              children: "Info"
                            }),
                            /* @__PURE__ */ a3("button", {
                              type: "button",
                              class: "btn btn-sm",
                              "aria-label": `Clear data for ${pkg}`,
                              onClick: () => onConfirm({
                                title: `Clear app data for ${pkg}?`,
                                description: `This runs pm clear on ${pkg}, permanently deleting its local data, cache, and accounts on ${deviceApi.serial}.`,
                                confirmLabel: "Clear App Data",
                                danger: true,
                                onConfirm: async () => {
                                  await deviceApi.clearPackage(pkg);
                                  onNotify("success", `Cleared data for ${pkg}`);
                                }
                              }),
                              children: "Clear Data"
                            }),
                            /* @__PURE__ */ a3("button", {
                              type: "button",
                              class: "btn btn-danger btn-sm",
                              "aria-label": `Uninstall ${pkg}`,
                              onClick: () => onConfirm({
                                title: `Uninstall ${pkg}?`,
                                description: `This will uninstall ${pkg} from ${deviceApi.serial}.`,
                                confirmLabel: "Uninstall",
                                danger: true,
                                onConfirm: async () => {
                                  await deviceApi.uninstallPackage(pkg);
                                  onNotify("success", `Uninstalled ${pkg}`);
                                  loadPackages();
                                }
                              }),
                              children: "Uninstall"
                            })
                          ]
                        })
                      })
                    ]
                  }, pkg))
                })
              ]
            })
          }),
          filteredPackages.length > 250 && /* @__PURE__ */ a3("p", {
            class: "muted",
            children: [
              "Showing first 250 of ",
              filteredPackages.length,
              " matching packages. Refine filter to narrow results."
            ]
          })
        ]
      })
    ]
  });
}

// public/components/tabs/ControlsTab.tsx
var QUICK_KEYS = [
  { label: "Enter (66)", code: KeyCodesMap.KEYCODE_ENTER },
  { label: "Backspace (67)", code: KeyCodesMap.KEYCODE_DEL },
  { label: "Tab (61)", code: KeyCodesMap.KEYCODE_TAB },
  { label: "Escape (111)", code: KeyCodesMap.KEYCODE_ESCAPE },
  { label: "Menu (82)", code: KeyCodesMap.KEYCODE_MENU },
  { label: "Search (84)", code: KeyCodesMap.KEYCODE_SEARCH },
  { label: "App Switch (187)", code: KeyCodesMap.KEYCODE_APP_SWITCH },
  { label: "Notifications (83)", code: KeyCodesMap.KEYCODE_NOTIFICATION },
  { label: "Settings (176)", code: KeyCodesMap.KEYCODE_SETTINGS },
  { label: "Camera (27)", code: KeyCodesMap.KEYCODE_CAMERA },
  { label: "Play/Pause (85)", code: KeyCodesMap.KEYCODE_MEDIA_PLAY_PAUSE },
  { label: "Next Track (87)", code: KeyCodesMap.KEYCODE_MEDIA_NEXT },
  { label: "Prev Track (88)", code: KeyCodesMap.KEYCODE_MEDIA_PREVIOUS },
  { label: "Brightness + (221)", code: KeyCodesMap.KEYCODE_BRIGHTNESS_UP },
  { label: "Brightness - (220)", code: KeyCodesMap.KEYCODE_BRIGHTNESS_DOWN },
  { label: "Contacts (207)", code: KeyCodesMap.KEYCODE_CONTACTS }
];
var REBOOT_MODES = ["system", "recovery", "bootloader", "fastboot", "sideload"];
var ON_OFF_MODES = ["on", "off", "toggleOn", "toggleOff"];
function ControlsTab({ deviceApi, onNotify, onConfirm }) {
  const baseId = P2();
  const [textInput, setTextInput] = d2("");
  const [textDelay, setTextDelay] = d2(0);
  const [clipboardText, setClipboardText] = d2("");
  const [tapPx, setTapPx] = d2(50);
  const [tapPy, setTapPy] = d2(50);
  const [tapDuration, setTapDuration] = d2(0);
  const [swipePx1, setSwipePx1] = d2(50);
  const [swipePy1, setSwipePy1] = d2(75);
  const [swipePx2, setSwipePx2] = d2(50);
  const [swipePy2, setSwipePy2] = d2(25);
  const [swipeDuration, setSwipeDuration] = d2(400);
  const [selectedKeyName, setSelectedKeyName] = d2("KEYCODE_HOME");
  const [rebootMode, setRebootMode] = d2("system");
  const [busy, setBusy] = d2(false);
  const allKeyEntries = w2(() => Object.entries(KeyCodesMap).filter(([, code]) => code >= 1).sort((a, b) => a[0].localeCompare(b[0])), []);
  const runAction = async (label, fn) => {
    setBusy(true);
    try {
      await fn();
      onNotify("success", label);
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ a3("div", {
    style: { display: "flex", flexDirection: "column", gap: "1rem" },
    children: [
      /* @__PURE__ */ a3("div", {
        class: "split-two",
        children: [
          /* @__PURE__ */ a3("section", {
            class: "card",
            "aria-labelledby": `${baseId}-text-h`,
            children: [
              /* @__PURE__ */ a3("h3", {
                id: `${baseId}-text-h`,
                class: "card-title",
                children: "Type Text (POST /text)"
              }),
              /* @__PURE__ */ a3("form", {
                onSubmit: (e) => {
                  e.preventDefault();
                  if (!textInput)
                    return;
                  runAction("Sent text to device", async () => {
                    await deviceApi.writeText(textInput, textDelay);
                    setTextInput("");
                  });
                },
                style: { display: "flex", flexDirection: "column", gap: "0.6rem" },
                children: [
                  /* @__PURE__ */ a3("div", {
                    class: "form-row",
                    children: [
                      /* @__PURE__ */ a3("div", {
                        class: "field",
                        style: { flex: 3 },
                        children: [
                          /* @__PURE__ */ a3("label", {
                            for: `${baseId}-text`,
                            children: "Text to type"
                          }),
                          /* @__PURE__ */ a3("input", {
                            id: `${baseId}-text`,
                            type: "text",
                            class: "input",
                            placeholder: "Hello Android…",
                            value: textInput,
                            onInput: (e) => setTextInput(e.currentTarget.value)
                          })
                        ]
                      }),
                      /* @__PURE__ */ a3("div", {
                        class: "field",
                        style: { flex: 1, minInlineSize: "5.5rem" },
                        children: [
                          /* @__PURE__ */ a3("label", {
                            for: `${baseId}-delay`,
                            children: "Delay (s)"
                          }),
                          /* @__PURE__ */ a3("input", {
                            id: `${baseId}-delay`,
                            type: "number",
                            min: 0,
                            step: 0.01,
                            class: "input",
                            value: String(textDelay),
                            onInput: (e) => setTextDelay(Number(e.currentTarget.value))
                          })
                        ]
                      })
                    ]
                  }),
                  /* @__PURE__ */ a3("div", {
                    children: /* @__PURE__ */ a3("button", {
                      type: "submit",
                      class: "btn btn-primary btn-sm",
                      disabled: busy || !textInput,
                      children: "Type Text"
                    })
                  })
                ]
              })
            ]
          }),
          /* @__PURE__ */ a3("section", {
            class: "card",
            "aria-labelledby": `${baseId}-clip-h`,
            children: [
              /* @__PURE__ */ a3("h3", {
                id: `${baseId}-clip-h`,
                class: "card-title",
                children: "Scrcpy Clipboard & Display (/clipboard, /past, /screen-power)"
              }),
              /* @__PURE__ */ a3("form", {
                onSubmit: (e) => {
                  e.preventDefault();
                  if (!clipboardText)
                    return;
                  runAction("Set device clipboard & pasted via Scrcpy", () => deviceApi.pasteClipboard(clipboardText));
                },
                style: { display: "flex", flexDirection: "column", gap: "0.6rem" },
                children: [
                  /* @__PURE__ */ a3("div", {
                    class: "field",
                    children: [
                      /* @__PURE__ */ a3("label", {
                        for: `${baseId}-clip`,
                        children: "Clipboard text"
                      }),
                      /* @__PURE__ */ a3("input", {
                        id: `${baseId}-clip`,
                        type: "text",
                        class: "input",
                        placeholder: "Paste URL, OTP, or password…",
                        value: clipboardText,
                        onInput: (e) => setClipboardText(e.currentTarget.value)
                      })
                    ]
                  }),
                  /* @__PURE__ */ a3("div", {
                    class: "chip-row",
                    children: [
                      /* @__PURE__ */ a3("button", {
                        type: "submit",
                        class: "btn btn-primary btn-sm",
                        disabled: busy || !clipboardText,
                        children: "Set & Paste"
                      }),
                      /* @__PURE__ */ a3("button", {
                        type: "button",
                        class: "btn btn-sm",
                        disabled: busy,
                        onClick: () => void runAction("Read device clipboard via Scrcpy", async () => {
                          const { text } = await deviceApi.getClipboard();
                          setClipboardText(text);
                        }),
                        children: "Read Clipboard"
                      })
                    ]
                  })
                ]
              }),
              /* @__PURE__ */ a3("div", {
                class: "chip-row",
                children: [
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    disabled: busy,
                    onClick: () => void runAction("Rotated device via Scrcpy", () => deviceApi.rotateDevice()),
                    children: "Rotate Screen"
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    disabled: busy,
                    onClick: () => void runAction("Expanded notification panel", () => deviceApi.setNotificationPanel(true)),
                    children: "Open Shade"
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    disabled: busy,
                    onClick: () => void runAction("Collapsed notification panel", () => deviceApi.setNotificationPanel(false)),
                    children: "Close Shade"
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    disabled: busy,
                    onClick: () => void runAction("Turned physical display off (mirroring stays active)", () => deviceApi.setScreenPower(false)),
                    children: "Display Off"
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    disabled: busy,
                    onClick: () => void runAction("Turned physical display on", () => deviceApi.setScreenPower(true)),
                    children: "Display On"
                  })
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ a3("section", {
        class: "card",
        "aria-labelledby": `${baseId}-net-h`,
        children: [
          /* @__PURE__ */ a3("h3", {
            id: `${baseId}-net-h`,
            class: "card-title",
            children: "Wireless & Connectivity State (/wifi, /data, /airplane)"
          }),
          /* @__PURE__ */ a3("div", {
            class: "split-two",
            children: [
              /* @__PURE__ */ a3("div", {
                children: [
                  /* @__PURE__ */ a3("div", {
                    style: { display: "flex", alignItems: "center", gap: "0.35rem", marginBottom: "0.35rem", fontWeight: 600 },
                    children: [
                      /* @__PURE__ */ a3(MdWifi, {
                        size: 18
                      }),
                      " Wi-Fi"
                    ]
                  }),
                  /* @__PURE__ */ a3("div", {
                    class: "chip-row",
                    children: ON_OFF_MODES.map((mode) => /* @__PURE__ */ a3("button", {
                      type: "button",
                      class: "btn btn-sm",
                      disabled: busy,
                      onClick: () => void runAction(`Wi-Fi → ${mode}`, () => deviceApi.setConnectivity("wifi", mode)),
                      children: mode
                    }, mode))
                  })
                ]
              }),
              /* @__PURE__ */ a3("div", {
                children: [
                  /* @__PURE__ */ a3("div", {
                    style: { fontWeight: 600, marginBottom: "0.35rem" },
                    children: "Mobile Data"
                  }),
                  /* @__PURE__ */ a3("div", {
                    class: "chip-row",
                    children: ON_OFF_MODES.map((mode) => /* @__PURE__ */ a3("button", {
                      type: "button",
                      class: "btn btn-sm",
                      disabled: busy,
                      onClick: () => void runAction(`Mobile data → ${mode}`, () => deviceApi.setConnectivity("data", mode)),
                      children: mode
                    }, mode))
                  })
                ]
              }),
              /* @__PURE__ */ a3("div", {
                children: [
                  /* @__PURE__ */ a3("div", {
                    style: { display: "flex", alignItems: "center", gap: "0.35rem", marginBottom: "0.35rem", fontWeight: 600 },
                    children: [
                      /* @__PURE__ */ a3(MdAirplanemodeActive, {
                        size: 18
                      }),
                      " Airplane Mode"
                    ]
                  }),
                  /* @__PURE__ */ a3("div", {
                    class: "chip-row",
                    children: ON_OFF_MODES.map((mode) => /* @__PURE__ */ a3("button", {
                      type: "button",
                      class: "btn btn-sm",
                      disabled: busy,
                      onClick: () => void runAction(`Airplane mode → ${mode}`, () => deviceApi.setConnectivity("airplane", mode)),
                      children: mode
                    }, mode))
                  })
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ a3("div", {
        class: "split-two",
        children: [
          /* @__PURE__ */ a3("section", {
            class: "card",
            "aria-labelledby": `${baseId}-dpad-h`,
            children: [
              /* @__PURE__ */ a3("h3", {
                id: `${baseId}-dpad-h`,
                class: "card-title",
                children: "D-Pad & KeyCode Dispatcher (POST /press/:key)"
              }),
              /* @__PURE__ */ a3("div", {
                class: "dpad-grid",
                role: "group",
                "aria-label": "Directional pad",
                children: [
                  /* @__PURE__ */ a3("span", {}),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    "aria-label": "D-Pad Up",
                    onClick: () => void runAction("D-Pad Up", () => deviceApi.pressKey(KeyCodesMap.KEYCODE_DPAD_UP)),
                    children: "▲"
                  }),
                  /* @__PURE__ */ a3("span", {}),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    "aria-label": "D-Pad Left",
                    onClick: () => void runAction("D-Pad Left", () => deviceApi.pressKey(KeyCodesMap.KEYCODE_DPAD_LEFT)),
                    children: "◀"
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-primary btn-sm",
                    "aria-label": "D-Pad Center OK",
                    onClick: () => void runAction("D-Pad Center", () => deviceApi.pressKey(KeyCodesMap.KEYCODE_DPAD_CENTER)),
                    children: "OK"
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    "aria-label": "D-Pad Right",
                    onClick: () => void runAction("D-Pad Right", () => deviceApi.pressKey(KeyCodesMap.KEYCODE_DPAD_RIGHT)),
                    children: "▶"
                  }),
                  /* @__PURE__ */ a3("span", {}),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    "aria-label": "D-Pad Down",
                    onClick: () => void runAction("D-Pad Down", () => deviceApi.pressKey(KeyCodesMap.KEYCODE_DPAD_DOWN)),
                    children: "▼"
                  }),
                  /* @__PURE__ */ a3("span", {})
                ]
              }),
              /* @__PURE__ */ a3("form", {
                class: "form-row",
                onSubmit: (e) => {
                  e.preventDefault();
                  const code = KeyCodesMap[selectedKeyName];
                  if (code) {
                    runAction(`Pressed ${selectedKeyName} (${code})`, () => deviceApi.pressKey(code));
                  }
                },
                children: [
                  /* @__PURE__ */ a3("div", {
                    class: "field",
                    children: [
                      /* @__PURE__ */ a3("label", {
                        for: `${baseId}-keycode`,
                        children: "All Android KeyCodes (1–337)"
                      }),
                      /* @__PURE__ */ a3("select", {
                        id: `${baseId}-keycode`,
                        class: "select mono",
                        value: selectedKeyName,
                        onChange: (e) => setSelectedKeyName(e.currentTarget.value),
                        children: allKeyEntries.map(([name, code]) => /* @__PURE__ */ a3("option", {
                          value: name,
                          children: [
                            name,
                            " (",
                            code,
                            ")"
                          ]
                        }, name))
                      })
                    ]
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "submit",
                    class: "btn btn-primary btn-sm",
                    disabled: busy,
                    children: "Send Key"
                  })
                ]
              }),
              /* @__PURE__ */ a3("div", {
                class: "keypad-grid",
                children: QUICK_KEYS.map((k) => /* @__PURE__ */ a3("button", {
                  type: "button",
                  class: "btn btn-sm",
                  disabled: busy,
                  onClick: () => void runAction(`Key ${k.label}`, () => deviceApi.pressKey(k.code)),
                  children: k.label
                }, k.code))
              })
            ]
          }),
          /* @__PURE__ */ a3("section", {
            class: "card",
            "aria-labelledby": `${baseId}-touch-h`,
            children: [
              /* @__PURE__ */ a3("h3", {
                id: `${baseId}-touch-h`,
                class: "card-title",
                children: "Precision Touch & Swipe (/tap, /swipe)"
              }),
              /* @__PURE__ */ a3("form", {
                onSubmit: (e) => {
                  e.preventDefault();
                  runAction(`Tapped (${tapPx}%, ${tapPy}%)`, () => deviceApi.tap({ px: tapPx, py: tapPy, durartion: tapDuration }));
                },
                style: { display: "flex", flexDirection: "column", gap: "0.5rem" },
                children: /* @__PURE__ */ a3("div", {
                  class: "form-row",
                  children: [
                    /* @__PURE__ */ a3("div", {
                      class: "field",
                      style: { minInlineSize: "5rem" },
                      children: [
                        /* @__PURE__ */ a3("label", {
                          for: `${baseId}-tap-px`,
                          children: "X (%)"
                        }),
                        /* @__PURE__ */ a3("input", {
                          id: `${baseId}-tap-px`,
                          type: "number",
                          min: 0,
                          max: 100,
                          class: "input",
                          value: String(tapPx),
                          onInput: (e) => setTapPx(Number(e.currentTarget.value))
                        })
                      ]
                    }),
                    /* @__PURE__ */ a3("div", {
                      class: "field",
                      style: { minInlineSize: "5rem" },
                      children: [
                        /* @__PURE__ */ a3("label", {
                          for: `${baseId}-tap-py`,
                          children: "Y (%)"
                        }),
                        /* @__PURE__ */ a3("input", {
                          id: `${baseId}-tap-py`,
                          type: "number",
                          min: 0,
                          max: 100,
                          class: "input",
                          value: String(tapPy),
                          onInput: (e) => setTapPy(Number(e.currentTarget.value))
                        })
                      ]
                    }),
                    /* @__PURE__ */ a3("div", {
                      class: "field",
                      style: { minInlineSize: "6rem" },
                      children: [
                        /* @__PURE__ */ a3("label", {
                          for: `${baseId}-tap-dur`,
                          children: "Hold (ms)"
                        }),
                        /* @__PURE__ */ a3("input", {
                          id: `${baseId}-tap-dur`,
                          type: "number",
                          min: 0,
                          max: 5000,
                          class: "input",
                          value: String(tapDuration),
                          onInput: (e) => setTapDuration(Number(e.currentTarget.value))
                        })
                      ]
                    }),
                    /* @__PURE__ */ a3("button", {
                      type: "submit",
                      class: "btn btn-primary btn-sm",
                      disabled: busy,
                      children: "Tap"
                    })
                  ]
                })
              }),
              /* @__PURE__ */ a3("div", {
                class: "chip-row",
                children: [
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    onClick: () => void runAction("Swiped Up", () => deviceApi.swipe({ px1: 50, py1: 78, px2: 50, py2: 22, durartion: 300 })),
                    children: "Swipe Up"
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    onClick: () => void runAction("Swiped Down", () => deviceApi.swipe({ px1: 50, py1: 22, px2: 50, py2: 78, durartion: 300 })),
                    children: "Swipe Down"
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    onClick: () => void runAction("Swiped Left", () => deviceApi.swipe({ px1: 82, py1: 50, px2: 18, py2: 50, durartion: 300 })),
                    children: "Swipe Left"
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    onClick: () => void runAction("Swiped Right", () => deviceApi.swipe({ px1: 18, py1: 50, px2: 82, py2: 50, durartion: 300 })),
                    children: "Swipe Right"
                  })
                ]
              }),
              /* @__PURE__ */ a3("form", {
                onSubmit: (e) => {
                  e.preventDefault();
                  runAction(`Swiped (${swipePx1}%,${swipePy1}%) → (${swipePx2}%,${swipePy2}%)`, () => deviceApi.swipe({
                    px1: swipePx1,
                    py1: swipePy1,
                    px2: swipePx2,
                    py2: swipePy2,
                    durartion: swipeDuration
                  }));
                },
                class: "form-row",
                children: [
                  /* @__PURE__ */ a3("div", {
                    class: "field",
                    style: { minInlineSize: "4.2rem" },
                    children: [
                      /* @__PURE__ */ a3("label", {
                        for: `${baseId}-sx1`,
                        children: "X1%"
                      }),
                      /* @__PURE__ */ a3("input", {
                        id: `${baseId}-sx1`,
                        type: "number",
                        min: 0,
                        max: 100,
                        class: "input",
                        value: String(swipePx1),
                        onInput: (e) => setSwipePx1(Number(e.currentTarget.value))
                      })
                    ]
                  }),
                  /* @__PURE__ */ a3("div", {
                    class: "field",
                    style: { minInlineSize: "4.2rem" },
                    children: [
                      /* @__PURE__ */ a3("label", {
                        for: `${baseId}-sy1`,
                        children: "Y1%"
                      }),
                      /* @__PURE__ */ a3("input", {
                        id: `${baseId}-sy1`,
                        type: "number",
                        min: 0,
                        max: 100,
                        class: "input",
                        value: String(swipePy1),
                        onInput: (e) => setSwipePy1(Number(e.currentTarget.value))
                      })
                    ]
                  }),
                  /* @__PURE__ */ a3("div", {
                    class: "field",
                    style: { minInlineSize: "4.2rem" },
                    children: [
                      /* @__PURE__ */ a3("label", {
                        for: `${baseId}-sx2`,
                        children: "X2%"
                      }),
                      /* @__PURE__ */ a3("input", {
                        id: `${baseId}-sx2`,
                        type: "number",
                        min: 0,
                        max: 100,
                        class: "input",
                        value: String(swipePx2),
                        onInput: (e) => setSwipePx2(Number(e.currentTarget.value))
                      })
                    ]
                  }),
                  /* @__PURE__ */ a3("div", {
                    class: "field",
                    style: { minInlineSize: "4.2rem" },
                    children: [
                      /* @__PURE__ */ a3("label", {
                        for: `${baseId}-sy2`,
                        children: "Y2%"
                      }),
                      /* @__PURE__ */ a3("input", {
                        id: `${baseId}-sy2`,
                        type: "number",
                        min: 0,
                        max: 100,
                        class: "input",
                        value: String(swipePy2),
                        onInput: (e) => setSwipePy2(Number(e.currentTarget.value))
                      })
                    ]
                  }),
                  /* @__PURE__ */ a3("div", {
                    class: "field",
                    style: { minInlineSize: "5rem" },
                    children: [
                      /* @__PURE__ */ a3("label", {
                        for: `${baseId}-sdur`,
                        children: "ms"
                      }),
                      /* @__PURE__ */ a3("input", {
                        id: `${baseId}-sdur`,
                        type: "number",
                        min: 10,
                        max: 5000,
                        class: "input",
                        value: String(swipeDuration),
                        onInput: (e) => setSwipeDuration(Number(e.currentTarget.value))
                      })
                    ]
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "submit",
                    class: "btn btn-primary btn-sm",
                    disabled: busy,
                    children: "Swipe"
                  })
                ]
              }),
              /* @__PURE__ */ a3("div", {
                style: { borderBlockStart: "1px solid var(--border-color)", paddingBlockStart: "0.75rem", marginTop: "0.25rem" },
                children: [
                  /* @__PURE__ */ a3("h4", {
                    style: { fontSize: "0.875rem", fontWeight: 600, marginBottom: "0.45rem" },
                    children: "Reboot Device (POST /reboot)"
                  }),
                  /* @__PURE__ */ a3("div", {
                    class: "form-row",
                    children: [
                      /* @__PURE__ */ a3("div", {
                        class: "field",
                        children: [
                          /* @__PURE__ */ a3("label", {
                            for: `${baseId}-reboot`,
                            children: "Reboot target mode"
                          }),
                          /* @__PURE__ */ a3("select", {
                            id: `${baseId}-reboot`,
                            class: "select",
                            value: rebootMode,
                            onChange: (e) => setRebootMode(e.currentTarget.value),
                            children: REBOOT_MODES.map((m) => /* @__PURE__ */ a3("option", {
                              value: m,
                              children: m
                            }, m))
                          })
                        ]
                      }),
                      /* @__PURE__ */ a3("button", {
                        type: "button",
                        class: "btn btn-danger btn-sm",
                        disabled: busy,
                        onClick: () => onConfirm({
                          title: `Reboot device ${deviceApi.serial}?`,
                          description: `This will immediately reboot ${deviceApi.serial} into "${rebootMode}" mode. Active streams will disconnect until the device finishes booting.`,
                          confirmLabel: `Reboot to ${rebootMode}`,
                          danger: true,
                          onConfirm: () => runAction(`Rebooting ${deviceApi.serial} (${rebootMode})`, () => deviceApi.reboot(rebootMode))
                        }),
                        children: "Reboot…"
                      })
                    ]
                  })
                ]
              })
            ]
          })
        ]
      })
    ]
  });
}

// public/components/tabs/DumpsysTab.tsx
var QUICK_DUMPSYS = ["battery", "wifi", "display", "activity", "window", "meminfo", "cpuinfo", "connectivity", "power", "package"];
function DumpsysTab({ deviceApi, active, onNotify }) {
  const baseId = P2();
  const [sections, setSections] = d2([]);
  const [loadedList, setLoadedList] = d2(false);
  const [selectedType, setSelectedType] = d2("battery");
  const [extraArg, setExtraArg] = d2("");
  const [grepPattern, setGrepPattern] = d2("");
  const [loading, setLoading] = d2(false);
  const [dumpText, setDumpText] = d2("");
  A2(() => {
    setLoadedList(false);
    setSections([]);
    setDumpText("");
  }, [deviceApi]);
  const loadSections = async () => {
    try {
      const list = await deviceApi.listDumpsysSections();
      setSections(list);
      setLoadedList(true);
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : String(err));
    }
  };
  const fetchDump = async (typeToRun = selectedType, extra = extraArg, grep = grepPattern) => {
    if (!typeToRun.trim())
      return;
    setLoading(true);
    try {
      const out = await deviceApi.getDumpsys(typeToRun.trim(), extra, grep);
      setDumpText(out || "(Empty dumpsys output)");
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };
  A2(() => {
    if (active && !loadedList) {
      loadSections();
      fetchDump("battery", "", "");
    }
  }, [active, loadedList, deviceApi]);
  const lineCount = dumpText ? dumpText.split(`
`).length : 0;
  return /* @__PURE__ */ a3("section", {
    class: "card",
    "aria-labelledby": `${baseId}-h`,
    children: [
      /* @__PURE__ */ a3("div", {
        class: "card-header",
        children: [
          /* @__PURE__ */ a3("h3", {
            id: `${baseId}-h`,
            class: "card-title",
            children: "Android Dumpsys Inspector (/dumpsys)"
          }),
          /* @__PURE__ */ a3("div", {
            class: "chip-row",
            children: dumpText && /* @__PURE__ */ a3($, {
              children: [
                /* @__PURE__ */ a3("span", {
                  class: "badge",
                  children: [
                    lineCount,
                    " lines"
                  ]
                }),
                /* @__PURE__ */ a3("button", {
                  type: "button",
                  class: "btn btn-sm",
                  onClick: () => {
                    navigator.clipboard?.writeText(dumpText);
                    onNotify("info", "Copied dumpsys output");
                  },
                  children: "Copy"
                }),
                /* @__PURE__ */ a3("button", {
                  type: "button",
                  class: "btn btn-sm",
                  onClick: () => {
                    const blob = new Blob([dumpText], { type: "text/plain;charset=utf-8" });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = `dumpsys-${deviceApi.serial}-${selectedType}.txt`;
                    a.click();
                    setTimeout(() => URL.revokeObjectURL(url), 1000);
                  },
                  children: "Download .txt"
                })
              ]
            })
          })
        ]
      }),
      /* @__PURE__ */ a3("div", {
        class: "chip-row",
        children: QUICK_DUMPSYS.map((sec) => /* @__PURE__ */ a3("button", {
          type: "button",
          class: selectedType === sec ? "btn btn-primary btn-sm mono" : "btn btn-sm mono",
          disabled: loading,
          onClick: () => {
            setSelectedType(sec);
            fetchDump(sec, extraArg, grepPattern);
          },
          children: sec
        }, sec))
      }),
      /* @__PURE__ */ a3("form", {
        onSubmit: (e) => {
          e.preventDefault();
          fetchDump();
        },
        class: "form-row",
        children: [
          /* @__PURE__ */ a3("div", {
            class: "field",
            children: [
              /* @__PURE__ */ a3("label", {
                for: `${baseId}-type`,
                children: [
                  "Service (",
                  sections.length,
                  " available)"
                ]
              }),
              /* @__PURE__ */ a3("input", {
                id: `${baseId}-type`,
                type: "text",
                list: `${baseId}-sec-list`,
                required: true,
                class: "input mono",
                value: selectedType,
                onInput: (e) => setSelectedType(e.currentTarget.value)
              }),
              /* @__PURE__ */ a3("datalist", {
                id: `${baseId}-sec-list`,
                children: sections.map((s) => /* @__PURE__ */ a3("option", {
                  value: s
                }, s))
              })
            ]
          }),
          /* @__PURE__ */ a3("div", {
            class: "field",
            children: [
              /* @__PURE__ */ a3("label", {
                for: `${baseId}-extra`,
                children: "Extra arg (optional, e.g. package)"
              }),
              /* @__PURE__ */ a3("input", {
                id: `${baseId}-extra`,
                type: "text",
                class: "input mono",
                placeholder: "com.android.chrome",
                value: extraArg,
                onInput: (e) => setExtraArg(e.currentTarget.value)
              })
            ]
          }),
          /* @__PURE__ */ a3("div", {
            class: "field",
            children: [
              /* @__PURE__ */ a3("label", {
                for: `${baseId}-grep`,
                children: "Regex grep (with extra arg)"
              }),
              /* @__PURE__ */ a3("input", {
                id: `${baseId}-grep`,
                type: "text",
                class: "input mono",
                placeholder: "versionName|versionCode",
                value: grepPattern,
                onInput: (e) => setGrepPattern(e.currentTarget.value)
              })
            ]
          }),
          /* @__PURE__ */ a3("button", {
            type: "submit",
            class: "btn btn-primary btn-sm",
            disabled: loading || !selectedType.trim(),
            children: loading ? "Dumping…" : "Run Dumpsys"
          })
        ]
      }),
      /* @__PURE__ */ a3("pre", {
        role: "region",
        "aria-label": "Dumpsys output",
        tabIndex: 0,
        class: "terminal-block",
        style: { maxBlockSize: "32rem" },
        children: /* @__PURE__ */ a3("code", {
          children: dumpText || "# Select a dumpsys service above to inspect system state."
        })
      })
    ]
  });
}

// public/components/tabs/FilesTab.tsx
var QUICK_PATHS = ["/sdcard", "/sdcard/Download", "/sdcard/DCIM/Camera", "/sdcard/Pictures", "/data/local/tmp"];
function formatBytes(bytes) {
  if (bytes < 1024)
    return `${bytes} B`;
  if (bytes < 1024 * 1024)
    return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024)
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}
function parentDir(path) {
  const cleaned = path.replace(/\/+$/, "");
  const idx = cleaned.lastIndexOf("/");
  if (idx <= 0)
    return "/";
  return cleaned.slice(0, idx);
}
function FilesTab({ deviceApi, active, onNotify, onConfirm }) {
  const baseId = P2();
  const [currentPath, setCurrentPath] = d2("/sdcard");
  const [pathInput, setPathInput] = d2("/sdcard");
  const [files, setFiles] = d2([]);
  const [loading, setLoading] = d2(false);
  const [loadedOnce, setLoadedOnce] = d2(false);
  const [uploadTarget, setUploadTarget] = d2(null);
  const [uploading, setUploading] = d2(false);
  A2(() => {
    setLoadedOnce(false);
    setFiles([]);
    setCurrentPath("/sdcard");
    setPathInput("/sdcard");
  }, [deviceApi]);
  const browseTo = async (dirPath) => {
    const normalized = dirPath.trim() || "/sdcard";
    setLoading(true);
    try {
      const list = await deviceApi.listFiles(normalized);
      setCurrentPath(normalized);
      setPathInput(normalized);
      setFiles(list);
      setLoadedOnce(true);
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };
  A2(() => {
    if (active && !loadedOnce && !loading) {
      browseTo("/sdcard");
    }
  }, [active, loadedOnce, deviceApi]);
  const handleDownload = async (item) => {
    try {
      const blob = await deviceApi.downloadFileBlob(item.path);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = item.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      onNotify("success", `Downloaded ${item.name}`);
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : String(err));
    }
  };
  const handleUpload = async (e) => {
    e.preventDefault();
    if (!uploadTarget)
      return;
    setUploading(true);
    const dest = `${currentPath.replace(/\/+$/, "")}/${uploadTarget.name}`;
    try {
      await deviceApi.uploadFile(dest, uploadTarget);
      onNotify("success", `Uploaded ${uploadTarget.name} to ${currentPath}`);
      setUploadTarget(null);
      browseTo(currentPath);
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : String(err));
    } finally {
      setUploading(false);
    }
  };
  return /* @__PURE__ */ a3("section", {
    class: "card",
    "aria-labelledby": `${baseId}-h`,
    children: [
      /* @__PURE__ */ a3("div", {
        class: "card-header",
        children: [
          /* @__PURE__ */ a3("h3", {
            id: `${baseId}-h`,
            class: "card-title",
            children: "ADB File Explorer (/files)"
          }),
          /* @__PURE__ */ a3("div", {
            class: "chip-row",
            children: [
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm",
                disabled: loading || currentPath === "/",
                onClick: () => void browseTo(parentDir(currentPath)),
                children: "↑ Up Directory"
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm",
                disabled: loading,
                onClick: () => void browseTo(currentPath),
                children: loading ? "Loading…" : "Refresh"
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ a3("div", {
        class: "chip-row",
        children: QUICK_PATHS.map((p) => /* @__PURE__ */ a3("button", {
          type: "button",
          class: currentPath === p ? "btn btn-primary btn-sm mono" : "btn btn-sm mono",
          onClick: () => void browseTo(p),
          children: p
        }, p))
      }),
      /* @__PURE__ */ a3("div", {
        class: "split-two",
        children: [
          /* @__PURE__ */ a3("form", {
            onSubmit: (e) => {
              e.preventDefault();
              browseTo(pathInput);
            },
            class: "form-row",
            children: [
              /* @__PURE__ */ a3("div", {
                class: "field",
                children: [
                  /* @__PURE__ */ a3("label", {
                    for: `${baseId}-path`,
                    children: "Directory Path"
                  }),
                  /* @__PURE__ */ a3("input", {
                    id: `${baseId}-path`,
                    type: "text",
                    class: "input mono",
                    value: pathInput,
                    onInput: (e) => setPathInput(e.currentTarget.value)
                  })
                ]
              }),
              /* @__PURE__ */ a3("button", {
                type: "submit",
                class: "btn btn-primary btn-sm",
                disabled: loading,
                children: "Go"
              })
            ]
          }),
          /* @__PURE__ */ a3("form", {
            onSubmit: handleUpload,
            class: "form-row",
            children: [
              /* @__PURE__ */ a3("div", {
                class: "field",
                children: [
                  /* @__PURE__ */ a3("label", {
                    for: `${baseId}-upload`,
                    children: [
                      "Push file into ",
                      currentPath
                    ]
                  }),
                  /* @__PURE__ */ a3("input", {
                    id: `${baseId}-upload`,
                    type: "file",
                    class: "input",
                    onChange: (e) => setUploadTarget(e.currentTarget.files?.[0] ?? null)
                  })
                ]
              }),
              /* @__PURE__ */ a3("button", {
                type: "submit",
                class: "btn btn-primary btn-sm",
                disabled: uploading || !uploadTarget,
                children: uploading ? "Pushing…" : "Upload"
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ a3("div", {
        tabIndex: 0,
        role: "region",
        "aria-labelledby": `${baseId}-cap`,
        class: "table-wrapper",
        children: /* @__PURE__ */ a3("table", {
          class: "data-table",
          style: {
            "--label-2": '"Size"',
            "--label-3": '"Modified"',
            "--label-4": '"Actions"'
          },
          children: [
            /* @__PURE__ */ a3("caption", {
              id: `${baseId}-cap`,
              children: [
                "Contents of ",
                currentPath,
                " (",
                files.length,
                " items)"
              ]
            }),
            /* @__PURE__ */ a3("thead", {
              children: /* @__PURE__ */ a3("tr", {
                children: [
                  /* @__PURE__ */ a3("th", {
                    scope: "col",
                    children: "Name"
                  }),
                  /* @__PURE__ */ a3("th", {
                    scope: "col",
                    children: "Size"
                  }),
                  /* @__PURE__ */ a3("th", {
                    scope: "col",
                    children: "Modified"
                  }),
                  /* @__PURE__ */ a3("th", {
                    scope: "col",
                    children: "Actions"
                  })
                ]
              })
            }),
            /* @__PURE__ */ a3("tbody", {
              children: files.map((item) => /* @__PURE__ */ a3("tr", {
                children: [
                  /* @__PURE__ */ a3("th", {
                    scope: "row",
                    children: item.isDirectory ? /* @__PURE__ */ a3("button", {
                      type: "button",
                      class: "btn btn-sm mono",
                      onClick: () => void browseTo(item.path),
                      children: [
                        /* @__PURE__ */ a3(MdFolder, {
                          size: 16
                        }),
                        item.name,
                        "/"
                      ]
                    }) : /* @__PURE__ */ a3("span", {
                      style: { display: "inline-flex", alignItems: "center", gap: "0.35rem" },
                      children: [
                        /* @__PURE__ */ a3(MdInsertDriveFile, {
                          size: 16
                        }),
                        item.name
                      ]
                    })
                  }),
                  /* @__PURE__ */ a3("td", {
                    class: "mono",
                    children: item.isDirectory ? "DIR" : formatBytes(item.size)
                  }),
                  /* @__PURE__ */ a3("td", {
                    class: "mono",
                    children: item.mtime.slice(0, 19).replace("T", " ")
                  }),
                  /* @__PURE__ */ a3("td", {
                    children: /* @__PURE__ */ a3("div", {
                      class: "chip-row",
                      children: [
                        !item.isDirectory && /* @__PURE__ */ a3("button", {
                          type: "button",
                          class: "btn btn-sm",
                          "aria-label": `Download ${item.name}`,
                          onClick: () => void handleDownload(item),
                          children: "Pull"
                        }),
                        /* @__PURE__ */ a3("button", {
                          type: "button",
                          class: "btn btn-danger btn-sm",
                          "aria-label": `Delete ${item.name}`,
                          onClick: () => onConfirm({
                            title: `Delete ${item.name}?`,
                            description: `Permanently delete ${item.path} from ${deviceApi.serial}?`,
                            confirmLabel: "Delete",
                            danger: true,
                            onConfirm: async () => {
                              await deviceApi.deleteFile(item.path);
                              onNotify("success", `Deleted ${item.name}`);
                              browseTo(currentPath);
                            }
                          }),
                          children: "Delete"
                        })
                      ]
                    })
                  })
                ]
              }, item.path))
            })
          ]
        })
      })
    ]
  });
}

// public/ChromeTabView.tsx
function ChromeTabView({ tab, redmoteApi, socketName = "localabstract:chrome_devtools_remote", onNotify }) {
  const baseId = P2();
  const [dump, setDump] = d2("");
  const [busy, setBusy] = d2(false);
  const [navUrl, setNavUrl] = d2(tab.url || "https://");
  const [jsExpr, setJsExpr] = d2("document.title");
  const [evalResult, setEvalResult] = d2("");
  const wsUrl = tab.webSocketDebuggerUrl;
  const tunneledWsUrl = wsUrl ? redmoteApi.patchWebSocketDebuggerUrl(wsUrl, socketName) : "";
  const handleDumpDom = async () => {
    if (!wsUrl)
      return;
    setBusy(true);
    try {
      const htmlText = await redmoteApi.getCdpTest(wsUrl);
      setDump(htmlText.length > 20000 ? `${htmlText.slice(0, 20000)}
… [truncated ${htmlText.length - 20000} chars]` : htmlText);
    } catch (err) {
      onNotify?.("error", err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };
  const handleNavigate = async (e) => {
    e.preventDefault();
    if (!wsUrl || !navUrl.trim())
      return;
    setBusy(true);
    try {
      await redmoteApi.sendCdpCommand(wsUrl, "Page.navigate", { url: navUrl.trim() }, socketName);
      onNotify?.("success", `Navigated tab to ${navUrl.trim()}`);
    } catch (err) {
      onNotify?.("error", err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };
  const handleEvaluate = async (e) => {
    e.preventDefault();
    if (!wsUrl || !jsExpr.trim())
      return;
    setBusy(true);
    try {
      const res = await redmoteApi.sendCdpCommand(wsUrl, "Runtime.evaluate", { expression: jsExpr, returnByValue: true }, socketName);
      setEvalResult(JSON.stringify(res?.result?.value ?? res?.result?.description ?? res, null, 2));
    } catch (err) {
      onNotify?.("error", err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ a3("article", {
    class: "card",
    children: [
      /* @__PURE__ */ a3("div", {
        class: "card-header",
        children: [
          /* @__PURE__ */ a3("div", {
            children: [
              /* @__PURE__ */ a3("h3", {
                class: "card-title",
                children: tab.title || "(Untitled tab)"
              }),
              /* @__PURE__ */ a3("p", {
                class: "muted mono",
                style: { wordBreak: "break-all" },
                children: tab.url
              })
            ]
          }),
          /* @__PURE__ */ a3("span", {
            class: "badge",
            children: tab.type
          })
        ]
      }),
      /* @__PURE__ */ a3("div", {
        class: "chip-row",
        children: [
          tab.url && /* @__PURE__ */ a3("a", {
            href: tab.url,
            target: "_blank",
            rel: "noopener noreferrer",
            class: "btn btn-sm",
            children: "Open Target URL"
          }),
          tunneledWsUrl && /* @__PURE__ */ a3("button", {
            type: "button",
            class: "btn btn-sm",
            onClick: () => {
              navigator.clipboard?.writeText(tunneledWsUrl);
              onNotify?.("info", "Copied tunneled CDP WebSocket URL");
            },
            children: "Copy Tunneled WS"
          }),
          wsUrl && /* @__PURE__ */ a3("button", {
            type: "button",
            class: "btn btn-sm",
            disabled: busy,
            onClick: () => void handleDumpDom(),
            children: busy ? "Working…" : dump ? "Refresh HTML Dump" : "Dump DOM HTML"
          }),
          dump && /* @__PURE__ */ a3("button", {
            type: "button",
            class: "btn btn-sm",
            onClick: () => setDump(""),
            children: "Hide Dump"
          })
        ]
      }),
      wsUrl && /* @__PURE__ */ a3("div", {
        class: "split-two",
        children: [
          /* @__PURE__ */ a3("form", {
            onSubmit: handleNavigate,
            class: "form-row",
            children: [
              /* @__PURE__ */ a3("div", {
                class: "field",
                children: [
                  /* @__PURE__ */ a3("label", {
                    for: `${baseId}-nav`,
                    children: "Navigate Tab (CDP Page.navigate)"
                  }),
                  /* @__PURE__ */ a3("input", {
                    id: `${baseId}-nav`,
                    type: "url",
                    class: "input mono",
                    value: navUrl,
                    onInput: (e) => setNavUrl(e.currentTarget.value)
                  })
                ]
              }),
              /* @__PURE__ */ a3("button", {
                type: "submit",
                class: "btn btn-sm btn-primary",
                disabled: busy,
                children: "Go"
              })
            ]
          }),
          /* @__PURE__ */ a3("form", {
            onSubmit: handleEvaluate,
            class: "form-row",
            children: [
              /* @__PURE__ */ a3("div", {
                class: "field",
                children: [
                  /* @__PURE__ */ a3("label", {
                    for: `${baseId}-eval`,
                    children: "Evaluate JS (CDP Runtime.evaluate)"
                  }),
                  /* @__PURE__ */ a3("input", {
                    id: `${baseId}-eval`,
                    type: "text",
                    class: "input mono",
                    value: jsExpr,
                    onInput: (e) => setJsExpr(e.currentTarget.value)
                  })
                ]
              }),
              /* @__PURE__ */ a3("button", {
                type: "submit",
                class: "btn btn-sm btn-primary",
                disabled: busy,
                children: "Run"
              })
            ]
          })
        ]
      }),
      evalResult && /* @__PURE__ */ a3("pre", {
        role: "region",
        "aria-label": "JavaScript evaluation result",
        tabIndex: 0,
        class: "terminal-block",
        children: /* @__PURE__ */ a3("code", {
          children: evalResult
        })
      }),
      dump && /* @__PURE__ */ a3("pre", {
        role: "region",
        "aria-label": "DOM outerHTML dump",
        tabIndex: 0,
        class: "terminal-block",
        children: /* @__PURE__ */ a3("code", {
          children: dump
        })
      })
    ]
  });
}

// public/components/tabs/NetworkTab.tsx
function NetworkTab({ deviceApi, active, onNotify }) {
  const baseId = P2();
  const [chromeVersion, setChromeVersion] = d2("");
  const [cdpSocket, setCdpSocket] = d2("localabstract:chrome_devtools_remote");
  const [tabs, setTabs] = d2([]);
  const [loadingCdp, setLoadingCdp] = d2(false);
  const [loadedOnce, setLoadedOnce] = d2(false);
  const [fwRemote, setFwRemote] = d2("localabstract:chrome_devtools_remote");
  const [fwPath, setFwPath] = d2("json/version");
  const [fwLoading, setFwLoading] = d2(false);
  const [fwResult, setFwResult] = d2(null);
  A2(() => {
    setLoadedOnce(false);
    setTabs([]);
    setChromeVersion("");
    setFwResult(null);
  }, [deviceApi]);
  const loadCdpTabs = async () => {
    setLoadingCdp(true);
    try {
      const [ver, list] = await Promise.all([
        deviceApi.getChromeVersion(),
        deviceApi.getCdpJson(cdpSocket).catch(() => [])
      ]);
      setChromeVersion(ver);
      setTabs(list);
      setLoadedOnce(true);
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : String(err));
    } finally {
      setLoadingCdp(false);
    }
  };
  A2(() => {
    if (active && !loadedOnce && !loadingCdp) {
      loadCdpTabs();
    }
  }, [active, loadedOnce, deviceApi]);
  const handleForwardRequest = async (e) => {
    e.preventDefault();
    if (!fwRemote.trim() || !fwPath.trim())
      return;
    setFwLoading(true);
    try {
      const res = await deviceApi.forwardGet(fwRemote, fwPath);
      setFwResult(res);
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : String(err));
    } finally {
      setFwLoading(false);
    }
  };
  return /* @__PURE__ */ a3("div", {
    style: { display: "flex", flexDirection: "column", gap: "1rem" },
    children: [
      /* @__PURE__ */ a3("section", {
        class: "card",
        "aria-labelledby": `${baseId}-cdp-h`,
        children: [
          /* @__PURE__ */ a3("div", {
            class: "card-header",
            children: [
              /* @__PURE__ */ a3("div", {
                children: [
                  /* @__PURE__ */ a3("h3", {
                    id: `${baseId}-cdp-h`,
                    class: "card-title",
                    children: "Chrome / WebView DevTools Protocol Tunnel"
                  }),
                  /* @__PURE__ */ a3("p", {
                    class: "muted",
                    children: [
                      "Installed Chrome: ",
                      /* @__PURE__ */ a3("code", {
                        children: chromeVersion || "Unknown / not detected"
                      })
                    ]
                  })
                ]
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-primary btn-sm",
                disabled: loadingCdp,
                onClick: () => void loadCdpTabs(),
                children: loadingCdp ? "Scanning…" : "Scan Open CDP Targets"
              })
            ]
          }),
          /* @__PURE__ */ a3("div", {
            class: "form-row",
            children: [
              /* @__PURE__ */ a3("div", {
                class: "field",
                children: [
                  /* @__PURE__ */ a3("label", {
                    for: `${baseId}-socket`,
                    children: "DevTools Remote Socket"
                  }),
                  /* @__PURE__ */ a3("input", {
                    id: `${baseId}-socket`,
                    type: "text",
                    class: "input mono",
                    value: cdpSocket,
                    onInput: (e) => setCdpSocket(e.currentTarget.value)
                  })
                ]
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm",
                onClick: () => void deviceApi.startActivity({
                  action: "android.intent.action.VIEW",
                  data: "https://example.com",
                  component: "com.android.chrome/com.google.android.apps.chrome.Main"
                }).then(() => {
                  onNotify("success", "Launched Chrome on device");
                  setTimeout(() => void loadCdpTabs(), 1200);
                }).catch((err) => onNotify("error", err instanceof Error ? err.message : String(err))),
                children: "Launch Chrome on Device"
              })
            ]
          }),
          tabs.length === 0 ? /* @__PURE__ */ a3("p", {
            class: "muted",
            children: [
              "No open CDP targets found on ",
              /* @__PURE__ */ a3("code", {
                children: cdpSocket
              }),
              '. Launch Chrome on the device and click "Scan Open CDP Targets".'
            ]
          }) : /* @__PURE__ */ a3("div", {
            style: { display: "flex", flexDirection: "column", gap: "0.75rem" },
            children: tabs.map((tab) => /* @__PURE__ */ a3(ChromeTabView, {
              tab,
              redmoteApi: deviceApi,
              socketName: cdpSocket,
              onNotify
            }, tab.id))
          })
        ]
      }),
      /* @__PURE__ */ a3("section", {
        class: "card",
        "aria-labelledby": `${baseId}-fw-h`,
        children: [
          /* @__PURE__ */ a3("h3", {
            id: `${baseId}-fw-h`,
            class: "card-title",
            children: "HTTP Port & Socket Forwarder (GET /fw/:remote/*path)"
          }),
          /* @__PURE__ */ a3("p", {
            class: "muted",
            children: [
              "Tunnels an HTTP GET request to any local TCP port (e.g. ",
              /* @__PURE__ */ a3("code", {
                children: "tcp:8080"
              }),
              ") or Unix abstract socket on the Android device."
            ]
          }),
          /* @__PURE__ */ a3("form", {
            onSubmit: handleForwardRequest,
            class: "form-row",
            children: [
              /* @__PURE__ */ a3("div", {
                class: "field",
                children: [
                  /* @__PURE__ */ a3("label", {
                    for: `${baseId}-fw-rem`,
                    children: "Remote Target"
                  }),
                  /* @__PURE__ */ a3("input", {
                    id: `${baseId}-fw-rem`,
                    type: "text",
                    required: true,
                    class: "input mono",
                    placeholder: "tcp:8080 or localabstract:chrome_devtools_remote",
                    value: fwRemote,
                    onInput: (e) => setFwRemote(e.currentTarget.value)
                  })
                ]
              }),
              /* @__PURE__ */ a3("div", {
                class: "field",
                children: [
                  /* @__PURE__ */ a3("label", {
                    for: `${baseId}-fw-path`,
                    children: "Request Path"
                  }),
                  /* @__PURE__ */ a3("input", {
                    id: `${baseId}-fw-path`,
                    type: "text",
                    required: true,
                    class: "input mono",
                    placeholder: "json/version",
                    value: fwPath,
                    onInput: (e) => setFwPath(e.currentTarget.value)
                  })
                ]
              }),
              /* @__PURE__ */ a3("button", {
                type: "submit",
                class: "btn btn-primary btn-sm",
                disabled: fwLoading,
                children: fwLoading ? "Forwarding…" : "Send GET"
              })
            ]
          }),
          fwResult && /* @__PURE__ */ a3("div", {
            style: { display: "flex", flexDirection: "column", gap: "0.45rem" },
            children: [
              /* @__PURE__ */ a3("div", {
                class: "chip-row",
                children: [
                  /* @__PURE__ */ a3("span", {
                    class: `badge ${fwResult.status >= 200 && fwResult.status < 300 ? "badge-online" : "badge-offline"}`,
                    children: [
                      "HTTP ",
                      fwResult.status
                    ]
                  }),
                  /* @__PURE__ */ a3("span", {
                    class: "badge mono",
                    children: fwResult.contentType
                  })
                ]
              }),
              /* @__PURE__ */ a3("pre", {
                role: "region",
                "aria-label": "Forwarded HTTP response body",
                tabIndex: 0,
                class: "terminal-block",
                children: /* @__PURE__ */ a3("code", {
                  children: fwResult.body
                })
              })
            ]
          })
        ]
      })
    ]
  });
}

// public/components/tabs/ShellTab.tsx
var SHELL_PRESETS = [
  { label: "id / whoami", cmd: "id" },
  { label: "Battery", cmd: "dumpsys battery" },
  { label: "Disk Space", cmd: "df -h" },
  { label: "IP Addresses", cmd: "ip addr show" },
  { label: "Display Size & Density", cmd: "wm size && wm density" },
  { label: "Android Release", cmd: "getprop ro.build.version.release && getprop ro.product.model" },
  { label: "Top CPU", cmd: "top -b -n 1 | head -n 25" },
  { label: "Users", cmd: "pm list users" }
];
function ShellTab({ deviceApi, active, onNotify }) {
  const baseId = P2();
  const [command, setCommand] = d2("id && uname -a");
  const [sudo, setSudo] = d2(false);
  const [runningCmd, setRunningCmd] = d2(false);
  const [output, setOutput] = d2("");
  const [history, setHistory] = d2([]);
  const [processes, setProcesses] = d2([]);
  const [psFilter, setPsFilter] = d2("");
  const [loadingPs, setLoadingPs] = d2(false);
  const [psLoadedOnce, setPsLoadedOnce] = d2(false);
  const [cmdServices, setCmdServices] = d2([]);
  const [svcFilter, setSvcFilter] = d2("");
  const [loadingSvc, setLoadingSvc] = d2(false);
  A2(() => {
    setPsLoadedOnce(false);
    setProcesses([]);
    setCmdServices([]);
    setOutput("");
  }, [deviceApi]);
  const loadPs = async () => {
    setLoadingPs(true);
    try {
      const list = await deviceApi.getProcesses();
      setProcesses(list);
      setPsLoadedOnce(true);
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : String(err));
    } finally {
      setLoadingPs(false);
    }
  };
  const loadCmdServices = async () => {
    setLoadingSvc(true);
    try {
      const svcs = await deviceApi.getCmdServices();
      setCmdServices(svcs);
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : String(err));
    } finally {
      setLoadingSvc(false);
    }
  };
  A2(() => {
    if (active && !psLoadedOnce && !loadingPs) {
      loadPs();
    }
  }, [active, psLoadedOnce, deviceApi]);
  const executeShell = async (cmdToRun) => {
    const trimmed = cmdToRun.trim();
    if (!trimmed)
      return;
    setRunningCmd(true);
    try {
      const res = await deviceApi.execOut(trimmed, sudo);
      setOutput(`$ ${sudo ? "su -c " : ""}${trimmed}
${res || "(empty stdout)"}`);
      setHistory((prev) => [trimmed, ...prev.filter((c) => c !== trimmed)].slice(0, 8));
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : String(err));
    } finally {
      setRunningCmd(false);
    }
  };
  const filteredPs = processes.filter((p) => {
    if (!psFilter.trim())
      return true;
    const q = psFilter.toLowerCase();
    return (p.NAME || "").toLowerCase().includes(q) || (p.USER || "").toLowerCase().includes(q) || String(p.PID || "").includes(q);
  });
  const filteredSvcs = cmdServices.filter((s) => !svcFilter.trim() || s.toLowerCase().includes(svcFilter.toLowerCase()));
  return /* @__PURE__ */ a3("div", {
    style: { display: "flex", flexDirection: "column", gap: "1rem" },
    children: [
      /* @__PURE__ */ a3("section", {
        class: "card",
        "aria-labelledby": `${baseId}-shell-h`,
        children: [
          /* @__PURE__ */ a3("div", {
            class: "card-header",
            children: [
              /* @__PURE__ */ a3("h3", {
                id: `${baseId}-shell-h`,
                class: "card-title",
                children: "ADB Shell Console (POST /exec-out)"
              }),
              output && /* @__PURE__ */ a3("div", {
                class: "chip-row",
                children: [
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    onClick: () => {
                      navigator.clipboard?.writeText(output);
                      onNotify("info", "Copied shell output");
                    },
                    children: "Copy Output"
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    onClick: () => setOutput(""),
                    children: "Clear"
                  })
                ]
              })
            ]
          }),
          /* @__PURE__ */ a3("div", {
            class: "chip-row",
            children: SHELL_PRESETS.map((preset) => /* @__PURE__ */ a3("button", {
              type: "button",
              class: "btn btn-sm",
              disabled: runningCmd,
              onClick: () => {
                setCommand(preset.cmd);
                executeShell(preset.cmd);
              },
              children: preset.label
            }, preset.label))
          }),
          /* @__PURE__ */ a3("form", {
            onSubmit: (e) => {
              e.preventDefault();
              executeShell(command);
            },
            class: "form-row",
            children: [
              /* @__PURE__ */ a3("div", {
                class: "field",
                style: { flex: 1 },
                children: [
                  /* @__PURE__ */ a3("label", {
                    for: `${baseId}-cmd`,
                    children: "Shell command"
                  }),
                  /* @__PURE__ */ a3("input", {
                    id: `${baseId}-cmd`,
                    type: "text",
                    class: "input mono",
                    value: command,
                    onInput: (e) => setCommand(e.currentTarget.value)
                  })
                ]
              }),
              /* @__PURE__ */ a3("label", {
                class: "checkbox-label",
                children: [
                  /* @__PURE__ */ a3("input", {
                    type: "checkbox",
                    checked: sudo,
                    onChange: (e) => setSudo(e.currentTarget.checked)
                  }),
                  /* @__PURE__ */ a3("span", {
                    children: "sudo (root)"
                  })
                ]
              }),
              /* @__PURE__ */ a3("button", {
                type: "submit",
                class: "btn btn-primary btn-sm",
                disabled: runningCmd || !command.trim(),
                children: runningCmd ? "Running…" : "Execute"
              })
            ]
          }),
          history.length > 0 && /* @__PURE__ */ a3("div", {
            class: "chip-row",
            style: { alignItems: "center" },
            children: [
              /* @__PURE__ */ a3("span", {
                class: "muted",
                children: "Recent:"
              }),
              history.map((hCmd) => /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm mono",
                onClick: () => {
                  setCommand(hCmd);
                  executeShell(hCmd);
                },
                children: hCmd.length > 28 ? `${hCmd.slice(0, 28)}…` : hCmd
              }, hCmd))
            ]
          }),
          /* @__PURE__ */ a3("pre", {
            role: "region",
            "aria-label": "Shell stdout output",
            tabIndex: 0,
            class: "terminal-block",
            children: /* @__PURE__ */ a3("code", {
              children: output || "# Run any shell command above to view stdout."
            })
          })
        ]
      }),
      /* @__PURE__ */ a3("section", {
        class: "card",
        "aria-labelledby": `${baseId}-ps-h`,
        children: [
          /* @__PURE__ */ a3("div", {
            class: "card-header",
            children: [
              /* @__PURE__ */ a3("h3", {
                id: `${baseId}-ps-h`,
                class: "card-title",
                children: [
                  "Running Processes — GET /ps (",
                  filteredPs.length,
                  "/",
                  processes.length,
                  ")"
                ]
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm",
                disabled: loadingPs,
                onClick: () => void loadPs(),
                children: loadingPs ? "Refreshing…" : "Refresh ps"
              })
            ]
          }),
          /* @__PURE__ */ a3("search", {
            children: /* @__PURE__ */ a3("div", {
              class: "field",
              children: [
                /* @__PURE__ */ a3("label", {
                  for: `${baseId}-ps-filter`,
                  children: "Filter by PID, user, or process name"
                }),
                /* @__PURE__ */ a3("input", {
                  id: `${baseId}-ps-filter`,
                  type: "search",
                  class: "input mono",
                  placeholder: "com.android, system, surfaceflinger…",
                  value: psFilter,
                  onInput: (e) => setPsFilter(e.currentTarget.value)
                })
              ]
            })
          }),
          /* @__PURE__ */ a3("div", {
            tabIndex: 0,
            role: "region",
            "aria-labelledby": `${baseId}-ps-cap`,
            class: "table-wrapper",
            children: /* @__PURE__ */ a3("table", {
              class: "data-table",
              style: {
                "--label-2": '"User"',
                "--label-3": '"RSS"',
                "--label-4": '"Name"'
              },
              children: [
                /* @__PURE__ */ a3("caption", {
                  id: `${baseId}-ps-cap`,
                  children: "Active Android processes (ps -A)"
                }),
                /* @__PURE__ */ a3("thead", {
                  children: /* @__PURE__ */ a3("tr", {
                    children: [
                      /* @__PURE__ */ a3("th", {
                        scope: "col",
                        children: "PID"
                      }),
                      /* @__PURE__ */ a3("th", {
                        scope: "col",
                        children: "User"
                      }),
                      /* @__PURE__ */ a3("th", {
                        scope: "col",
                        children: "RSS"
                      }),
                      /* @__PURE__ */ a3("th", {
                        scope: "col",
                        children: "Process Name"
                      })
                    ]
                  })
                }),
                /* @__PURE__ */ a3("tbody", {
                  children: filteredPs.slice(0, 250).map((proc, idx) => /* @__PURE__ */ a3("tr", {
                    children: [
                      /* @__PURE__ */ a3("th", {
                        scope: "row",
                        children: proc.PID ?? "-"
                      }),
                      /* @__PURE__ */ a3("td", {
                        class: "mono",
                        children: proc.USER || "-"
                      }),
                      /* @__PURE__ */ a3("td", {
                        class: "mono",
                        children: proc.RSS ?? "-"
                      }),
                      /* @__PURE__ */ a3("td", {
                        class: "mono",
                        children: proc.NAME || "-"
                      })
                    ]
                  }, proc.PID ?? idx))
                })
              ]
            })
          })
        ]
      }),
      /* @__PURE__ */ a3("section", {
        class: "card",
        "aria-labelledby": `${baseId}-svc-h`,
        children: [
          /* @__PURE__ */ a3("div", {
            class: "card-header",
            children: [
              /* @__PURE__ */ a3("h3", {
                id: `${baseId}-svc-h`,
                class: "card-title",
                children: [
                  "Android cmd Services — GET /cmd (",
                  cmdServices.length,
                  ")"
                ]
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm",
                disabled: loadingSvc,
                onClick: () => void loadCmdServices(),
                children: loadingSvc ? "Loading…" : cmdServices.length ? "Refresh Services" : "Load cmd -l"
              })
            ]
          }),
          cmdServices.length > 0 && /* @__PURE__ */ a3("div", {
            style: { display: "flex", flexDirection: "column", gap: "0.6rem" },
            children: [
              /* @__PURE__ */ a3("search", {
                children: /* @__PURE__ */ a3("div", {
                  class: "field",
                  children: [
                    /* @__PURE__ */ a3("label", {
                      for: `${baseId}-svc-filter`,
                      children: "Filter cmd services"
                    }),
                    /* @__PURE__ */ a3("input", {
                      id: `${baseId}-svc-filter`,
                      type: "search",
                      class: "input mono",
                      value: svcFilter,
                      onInput: (e) => setSvcFilter(e.currentTarget.value)
                    })
                  ]
                })
              }),
              /* @__PURE__ */ a3("div", {
                class: "chip-row",
                style: { maxBlockSize: "12rem", overflowY: "auto" },
                children: filteredSvcs.slice(0, 120).map((svc) => /* @__PURE__ */ a3("button", {
                  type: "button",
                  class: "btn btn-sm mono",
                  onClick: () => {
                    const helpCmd = `cmd ${svc} -h`;
                    setCommand(helpCmd);
                    executeShell(helpCmd);
                  },
                  children: svc
                }, svc))
              })
            ]
          })
        ]
      })
    ]
  });
}

// public/components/tabs/SystemTab.tsx
var NAMESPACES = ["global", "system", "secure"];
function SystemTab({ deviceApi, active, onNotify }) {
  const baseId = P2();
  const [propsData, setPropsData] = d2({});
  const [propsPrefix, setPropsPrefix] = d2("");
  const [propsSearch, setPropsSearch] = d2("");
  const [loadingProps, setLoadingProps] = d2(false);
  const [loadedOnce, setLoadedOnce] = d2(false);
  const [namespace, setNamespace] = d2("global");
  const [settingsData, setSettingsData] = d2({});
  const [settingsSearch, setSettingsSearch] = d2("");
  const [loadingSettings, setLoadingSettings] = d2(false);
  const [editKey, setEditKey] = d2("");
  const [editVal, setEditVal] = d2("");
  const [savingSetting, setSavingSetting] = d2(false);
  A2(() => {
    setLoadedOnce(false);
    setPropsData({});
    setSettingsData({});
  }, [deviceApi]);
  const loadProps = async (forceFresh = false) => {
    setLoadingProps(true);
    try {
      const data = await deviceApi.getProps(propsPrefix.trim() || undefined, forceFresh ? 100 : 60000);
      setPropsData(data);
      setLoadedOnce(true);
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : String(err));
    } finally {
      setLoadingProps(false);
    }
  };
  const loadSettings = async (ns = namespace) => {
    setLoadingSettings(true);
    try {
      const data = await deviceApi.getSettings(ns);
      setSettingsData(data);
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : String(err));
    } finally {
      setLoadingSettings(false);
    }
  };
  A2(() => {
    if (active && !loadedOnce && !loadingProps) {
      loadProps(false);
      loadSettings(namespace);
    }
  }, [active, loadedOnce, deviceApi]);
  const applyQuickSetting = async (ns, key, value, label) => {
    setSavingSetting(true);
    try {
      await deviceApi.setSetting(ns, key, value);
      onNotify("success", label);
      if (ns === namespace) {
        setSettingsData((prev) => ({ ...prev, [key]: value }));
      }
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : String(err));
    } finally {
      setSavingSetting(false);
    }
  };
  const handleSaveSetting = async (e) => {
    e.preventDefault();
    if (!editKey.trim())
      return;
    await applyQuickSetting(namespace, editKey.trim(), editVal, `Set ${namespace}/${editKey.trim()} = ${editVal}`);
  };
  const propEntries = Object.entries(propsData).filter(([k, v]) => {
    if (!propsSearch.trim())
      return true;
    const q = propsSearch.toLowerCase();
    return k.toLowerCase().includes(q) || v.toLowerCase().includes(q);
  }).sort((a, b) => a[0].localeCompare(b[0]));
  const settingEntries = Object.entries(settingsData).filter(([k, v]) => {
    if (!settingsSearch.trim())
      return true;
    const q = settingsSearch.toLowerCase();
    return k.toLowerCase().includes(q) || v.toLowerCase().includes(q);
  }).sort((a, b) => a[0].localeCompare(b[0]));
  return /* @__PURE__ */ a3("div", {
    style: { display: "flex", flexDirection: "column", gap: "1rem" },
    children: [
      /* @__PURE__ */ a3("section", {
        class: "card",
        "aria-labelledby": `${baseId}-props-h`,
        children: [
          /* @__PURE__ */ a3("div", {
            class: "card-header",
            children: [
              /* @__PURE__ */ a3("h3", {
                id: `${baseId}-props-h`,
                class: "card-title",
                children: [
                  "System Properties — GET /props (",
                  propEntries.length,
                  ")"
                ]
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm",
                disabled: loadingProps,
                onClick: () => void loadProps(true),
                children: loadingProps ? "Loading…" : "Refresh Props"
              })
            ]
          }),
          /* @__PURE__ */ a3("div", {
            class: "form-row",
            children: [
              /* @__PURE__ */ a3("div", {
                class: "field",
                children: [
                  /* @__PURE__ */ a3("label", {
                    for: `${baseId}-prefix`,
                    children: "Server Prefix Filter (comma-separated)"
                  }),
                  /* @__PURE__ */ a3("input", {
                    id: `${baseId}-prefix`,
                    type: "text",
                    class: "input mono",
                    placeholder: "ro.product,ro.build,gsm",
                    value: propsPrefix,
                    onInput: (e) => setPropsPrefix(e.currentTarget.value)
                  })
                ]
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-primary btn-sm",
                disabled: loadingProps,
                onClick: () => void loadProps(false),
                children: "Query Prefix"
              }),
              /* @__PURE__ */ a3("search", {
                style: { flex: 1, minInlineSize: "11rem" },
                children: /* @__PURE__ */ a3("div", {
                  class: "field",
                  children: [
                    /* @__PURE__ */ a3("label", {
                      for: `${baseId}-prop-search`,
                      children: "Search loaded properties"
                    }),
                    /* @__PURE__ */ a3("input", {
                      id: `${baseId}-prop-search`,
                      type: "search",
                      class: "input mono",
                      placeholder: "sdk, model, abi, serial…",
                      value: propsSearch,
                      onInput: (e) => setPropsSearch(e.currentTarget.value)
                    })
                  ]
                })
              })
            ]
          }),
          /* @__PURE__ */ a3("div", {
            tabIndex: 0,
            role: "region",
            "aria-labelledby": `${baseId}-props-cap`,
            class: "table-wrapper",
            children: /* @__PURE__ */ a3("table", {
              class: "data-table",
              style: { "--label-2": '"Value"', "--label-3": '"Copy"' },
              children: [
                /* @__PURE__ */ a3("caption", {
                  id: `${baseId}-props-cap`,
                  children: "Android getprop system properties"
                }),
                /* @__PURE__ */ a3("thead", {
                  children: /* @__PURE__ */ a3("tr", {
                    children: [
                      /* @__PURE__ */ a3("th", {
                        scope: "col",
                        children: "Property Key"
                      }),
                      /* @__PURE__ */ a3("th", {
                        scope: "col",
                        children: "Value"
                      }),
                      /* @__PURE__ */ a3("th", {
                        scope: "col",
                        children: "Action"
                      })
                    ]
                  })
                }),
                /* @__PURE__ */ a3("tbody", {
                  children: propEntries.slice(0, 300).map(([key, val]) => /* @__PURE__ */ a3("tr", {
                    children: [
                      /* @__PURE__ */ a3("th", {
                        scope: "row",
                        children: key
                      }),
                      /* @__PURE__ */ a3("td", {
                        class: "mono",
                        style: { wordBreak: "break-all" },
                        children: val
                      }),
                      /* @__PURE__ */ a3("td", {
                        children: /* @__PURE__ */ a3("button", {
                          type: "button",
                          class: "btn btn-sm",
                          "aria-label": `Copy value of ${key}`,
                          onClick: () => {
                            navigator.clipboard?.writeText(val);
                            onNotify("info", `Copied ${key}`);
                          },
                          children: "Copy"
                        })
                      })
                    ]
                  }, key))
                })
              ]
            })
          })
        ]
      }),
      /* @__PURE__ */ a3("section", {
        class: "card",
        "aria-labelledby": `${baseId}-settings-h`,
        children: [
          /* @__PURE__ */ a3("div", {
            class: "card-header",
            children: [
              /* @__PURE__ */ a3("h3", {
                id: `${baseId}-settings-h`,
                class: "card-title",
                children: "Android Settings (/settings/:namespace)"
              }),
              /* @__PURE__ */ a3("div", {
                class: "chip-row",
                children: [
                  NAMESPACES.map((ns) => /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: namespace === ns ? "btn btn-primary btn-sm" : "btn btn-sm",
                    onClick: () => {
                      setNamespace(ns);
                      loadSettings(ns);
                    },
                    children: ns
                  }, ns)),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    disabled: loadingSettings,
                    onClick: () => void loadSettings(namespace),
                    children: loadingSettings ? "Loading…" : "Reload"
                  })
                ]
              })
            ]
          }),
          /* @__PURE__ */ a3("div", {
            class: "chip-row",
            children: [
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm",
                disabled: savingSetting,
                onClick: () => void applyQuickSetting("system", "show_touches", "1", "Enabled Show Touches"),
                children: "Show Touches: ON"
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm",
                disabled: savingSetting,
                onClick: () => void applyQuickSetting("system", "show_touches", "0", "Disabled Show Touches"),
                children: "Show Touches: OFF"
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm",
                disabled: savingSetting,
                onClick: () => void applyQuickSetting("global", "stay_on_while_plugged_in", "7", "Enabled Stay Awake While Plugged"),
                children: "Stay Awake: ON"
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm",
                disabled: savingSetting,
                onClick: () => void applyQuickSetting("global", "stay_on_while_plugged_in", "0", "Disabled Stay Awake"),
                children: "Stay Awake: OFF"
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm",
                disabled: savingSetting,
                onClick: async () => {
                  await applyQuickSetting("global", "animator_duration_scale", "0", "Animations 0x");
                  await applyQuickSetting("global", "transition_animation_scale", "0", "Transitions 0x");
                  await applyQuickSetting("global", "window_animation_scale", "0", "Window animations 0x");
                },
                children: "Animations: 0x (Fast)"
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm",
                disabled: savingSetting,
                onClick: async () => {
                  await applyQuickSetting("global", "animator_duration_scale", "1", "Animations 1x");
                  await applyQuickSetting("global", "transition_animation_scale", "1", "Transitions 1x");
                  await applyQuickSetting("global", "window_animation_scale", "1", "Window animations 1x");
                },
                children: "Animations: 1x"
              })
            ]
          }),
          /* @__PURE__ */ a3("form", {
            onSubmit: handleSaveSetting,
            class: "form-row",
            children: [
              /* @__PURE__ */ a3("div", {
                class: "field",
                children: [
                  /* @__PURE__ */ a3("label", {
                    for: `${baseId}-set-key`,
                    children: [
                      "Key (",
                      namespace,
                      ")"
                    ]
                  }),
                  /* @__PURE__ */ a3("input", {
                    id: `${baseId}-set-key`,
                    type: "text",
                    required: true,
                    class: "input mono",
                    placeholder: "screen_brightness",
                    value: editKey,
                    onInput: (e) => setEditKey(e.currentTarget.value)
                  })
                ]
              }),
              /* @__PURE__ */ a3("div", {
                class: "field",
                children: [
                  /* @__PURE__ */ a3("label", {
                    for: `${baseId}-set-val`,
                    children: "Value"
                  }),
                  /* @__PURE__ */ a3("input", {
                    id: `${baseId}-set-val`,
                    type: "text",
                    required: true,
                    class: "input mono",
                    placeholder: "128",
                    value: editVal,
                    onInput: (e) => setEditVal(e.currentTarget.value)
                  })
                ]
              }),
              /* @__PURE__ */ a3("button", {
                type: "submit",
                class: "btn btn-primary btn-sm",
                disabled: savingSetting || !editKey.trim(),
                children: "Put Setting"
              })
            ]
          }),
          /* @__PURE__ */ a3("search", {
            children: /* @__PURE__ */ a3("div", {
              class: "field",
              children: [
                /* @__PURE__ */ a3("label", {
                  for: `${baseId}-set-search`,
                  children: [
                    "Filter ",
                    namespace,
                    " settings (",
                    settingEntries.length,
                    ")"
                  ]
                }),
                /* @__PURE__ */ a3("input", {
                  id: `${baseId}-set-search`,
                  type: "search",
                  class: "input mono",
                  placeholder: "brightness, timeout, scale, adb…",
                  value: settingsSearch,
                  onInput: (e) => setSettingsSearch(e.currentTarget.value)
                })
              ]
            })
          }),
          /* @__PURE__ */ a3("div", {
            tabIndex: 0,
            role: "region",
            "aria-labelledby": `${baseId}-set-cap`,
            class: "table-wrapper",
            children: /* @__PURE__ */ a3("table", {
              class: "data-table",
              style: { "--label-2": '"Value"', "--label-3": '"Edit"' },
              children: [
                /* @__PURE__ */ a3("caption", {
                  id: `${baseId}-set-cap`,
                  children: [
                    "Android ",
                    namespace,
                    " settings"
                  ]
                }),
                /* @__PURE__ */ a3("thead", {
                  children: /* @__PURE__ */ a3("tr", {
                    children: [
                      /* @__PURE__ */ a3("th", {
                        scope: "col",
                        children: "Setting Key"
                      }),
                      /* @__PURE__ */ a3("th", {
                        scope: "col",
                        children: "Current Value"
                      }),
                      /* @__PURE__ */ a3("th", {
                        scope: "col",
                        children: "Edit"
                      })
                    ]
                  })
                }),
                /* @__PURE__ */ a3("tbody", {
                  children: settingEntries.slice(0, 250).map(([k, v]) => /* @__PURE__ */ a3("tr", {
                    children: [
                      /* @__PURE__ */ a3("th", {
                        scope: "row",
                        children: k
                      }),
                      /* @__PURE__ */ a3("td", {
                        class: "mono",
                        style: { wordBreak: "break-all" },
                        children: v
                      }),
                      /* @__PURE__ */ a3("td", {
                        children: /* @__PURE__ */ a3("button", {
                          type: "button",
                          class: "btn btn-sm",
                          "aria-label": `Edit setting ${k}`,
                          onClick: () => {
                            setEditKey(k);
                            setEditVal(v);
                          },
                          children: "Load"
                        })
                      })
                    ]
                  }, k))
                })
              ]
            })
          })
        ]
      })
    ]
  });
}

// public/components/tabs/TelephonyLogsTab.tsx
function TelephonyLogsTab({ deviceApi, active, onNotify, onConfirm }) {
  const baseId = P2();
  const [smsList, setSmsList] = d2([]);
  const [smsFrom, setSmsFrom] = d2("");
  const [smsLoading, setSmsLoading] = d2(false);
  const [smsError, setSmsError] = d2(null);
  const [subInfoId, setSubInfoId] = d2(1);
  const [subInfoResult, setSubInfoResult] = d2("");
  const [subInfoLoading, setSubInfoLoading] = d2(false);
  const [logSize, setLogSize] = d2(50000);
  const [logs, setLogs] = d2("");
  const [logsLoading, setLogsLoading] = d2(false);
  const [autoRefreshLogs, setAutoRefreshLogs] = d2(false);
  const [loadedOnce, setLoadedOnce] = d2(false);
  A2(() => {
    setLoadedOnce(false);
    setSmsList([]);
    setSmsError(null);
    setSubInfoResult("");
    setLogs("");
  }, [deviceApi]);
  const loadLogs = async (size = logSize) => {
    setLogsLoading(true);
    try {
      const text = await deviceApi.getLogs(size);
      setLogs(text);
      setLoadedOnce(true);
    } catch (err) {
      setLogs(`(No server log file yet or error: ${err instanceof Error ? err.message : String(err)})`);
      setLoadedOnce(true);
    } finally {
      setLogsLoading(false);
    }
  };
  A2(() => {
    if (active && !loadedOnce) {
      loadLogs(logSize);
    }
  }, [active, loadedOnce, deviceApi]);
  A2(() => {
    if (!active || !autoRefreshLogs)
      return;
    const timer = setInterval(() => {
      loadLogs(logSize);
    }, 3000);
    return () => clearInterval(timer);
  }, [active, autoRefreshLogs, logSize, deviceApi]);
  const loadSms = async () => {
    setSmsLoading(true);
    setSmsError(null);
    try {
      const items = await deviceApi.getSms(smsFrom);
      setSmsList(items);
    } catch (err) {
      setSmsError(err instanceof Error ? err.message : String(err));
    } finally {
      setSmsLoading(false);
    }
  };
  const querySubInfo = async (e) => {
    e.preventDefault();
    setSubInfoLoading(true);
    try {
      const val = await deviceApi.getPhoneSubInfo(subInfoId);
      setSubInfoResult(`iphonesubinfo[${subInfoId}] = ${val || "(empty)"}`);
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : String(err));
    } finally {
      setSubInfoLoading(false);
    }
  };
  return /* @__PURE__ */ a3("div", {
    style: { display: "flex", flexDirection: "column", gap: "1rem" },
    children: [
      /* @__PURE__ */ a3("section", {
        class: "card",
        "aria-labelledby": `${baseId}-log-h`,
        children: [
          /* @__PURE__ */ a3("div", {
            class: "card-header",
            children: [
              /* @__PURE__ */ a3("h3", {
                id: `${baseId}-log-h`,
                class: "card-title",
                children: "Device Action Logs (GET /log)"
              }),
              /* @__PURE__ */ a3("div", {
                class: "chip-row",
                style: { alignItems: "center" },
                children: [
                  /* @__PURE__ */ a3("label", {
                    class: "checkbox-label",
                    children: [
                      /* @__PURE__ */ a3("input", {
                        type: "checkbox",
                        checked: autoRefreshLogs,
                        onChange: (e) => setAutoRefreshLogs(e.currentTarget.checked)
                      }),
                      /* @__PURE__ */ a3("span", {
                        children: "Auto-refresh (3s)"
                      })
                    ]
                  }),
                  /* @__PURE__ */ a3("label", {
                    for: `${baseId}-log-size`,
                    class: "visually-hidden",
                    children: "Max log bytes"
                  }),
                  /* @__PURE__ */ a3("select", {
                    id: `${baseId}-log-size`,
                    class: "select",
                    style: { inlineSize: "auto", minBlockSize: "1.75rem", padding: "0.15rem 0.45rem", fontSize: "0.8125rem" },
                    value: String(logSize),
                    onChange: (e) => {
                      const next = Number(e.currentTarget.value);
                      setLogSize(next);
                      loadLogs(next);
                    },
                    children: [
                      /* @__PURE__ */ a3("option", {
                        value: "10000",
                        children: "10 KB"
                      }),
                      /* @__PURE__ */ a3("option", {
                        value: "50000",
                        children: "50 KB"
                      }),
                      /* @__PURE__ */ a3("option", {
                        value: "200000",
                        children: "200 KB"
                      }),
                      /* @__PURE__ */ a3("option", {
                        value: "512000",
                        children: "512 KB"
                      })
                    ]
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-sm",
                    disabled: logsLoading,
                    onClick: () => void loadLogs(logSize),
                    children: logsLoading ? "Loading…" : "Refresh"
                  })
                ]
              })
            ]
          }),
          /* @__PURE__ */ a3("pre", {
            role: "region",
            "aria-label": "Device server log output",
            tabIndex: 0,
            class: "terminal-block",
            children: /* @__PURE__ */ a3("code", {
              children: logs || "(No logs available yet)"
            })
          })
        ]
      }),
      /* @__PURE__ */ a3("div", {
        class: "split-two",
        children: [
          /* @__PURE__ */ a3("section", {
            class: "card",
            "aria-labelledby": `${baseId}-sub-h`,
            children: [
              /* @__PURE__ */ a3("h3", {
                id: `${baseId}-sub-h`,
                class: "card-title",
                children: "PhoneSubInfo Service (GET /phonesubinfo/:id)"
              }),
              /* @__PURE__ */ a3("p", {
                class: "muted",
                children: "Queries raw Android iphonesubinfo binder transaction IDs (1–31, e.g. IMEI / ICCID / IMSI)."
              }),
              /* @__PURE__ */ a3("form", {
                onSubmit: querySubInfo,
                class: "form-row",
                children: [
                  /* @__PURE__ */ a3("div", {
                    class: "field",
                    style: { maxInlineSize: "8rem" },
                    children: [
                      /* @__PURE__ */ a3("label", {
                        for: `${baseId}-sub-id`,
                        children: "Service ID (1–31)"
                      }),
                      /* @__PURE__ */ a3("input", {
                        id: `${baseId}-sub-id`,
                        type: "number",
                        min: 1,
                        max: 31,
                        required: true,
                        class: "input mono",
                        value: String(subInfoId),
                        onInput: (e) => setSubInfoId(Number(e.currentTarget.value))
                      })
                    ]
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "submit",
                    class: "btn btn-primary btn-sm",
                    disabled: subInfoLoading,
                    children: subInfoLoading ? "Calling…" : "Call Service"
                  })
                ]
              }),
              subInfoResult && /* @__PURE__ */ a3("pre", {
                role: "region",
                "aria-label": "PhoneSubInfo response",
                tabIndex: 0,
                class: "terminal-block",
                children: /* @__PURE__ */ a3("code", {
                  children: subInfoResult
                })
              })
            ]
          }),
          /* @__PURE__ */ a3("section", {
            class: "card",
            "aria-labelledby": `${baseId}-sms-h`,
            children: [
              /* @__PURE__ */ a3("div", {
                class: "card-header",
                children: [
                  /* @__PURE__ */ a3("h3", {
                    id: `${baseId}-sms-h`,
                    class: "card-title",
                    children: "SMS Database (GET & DELETE /SMS)"
                  }),
                  /* @__PURE__ */ a3("button", {
                    type: "button",
                    class: "btn btn-primary btn-sm",
                    disabled: smsLoading,
                    onClick: () => void loadSms(),
                    children: smsLoading ? "Querying…" : "Load SMS"
                  })
                ]
              }),
              /* @__PURE__ */ a3("p", {
                class: "muted",
                children: "Requires a rooted Android device with the sqlite3 binary installed."
              }),
              /* @__PURE__ */ a3("div", {
                class: "form-row",
                children: /* @__PURE__ */ a3("div", {
                  class: "field",
                  children: [
                    /* @__PURE__ */ a3("label", {
                      for: `${baseId}-sms-from`,
                      children: "Filter by sender address (optional)"
                    }),
                    /* @__PURE__ */ a3("input", {
                      id: `${baseId}-sms-from`,
                      type: "text",
                      class: "input mono",
                      placeholder: "+15551234567",
                      value: smsFrom,
                      onInput: (e) => setSmsFrom(e.currentTarget.value)
                    })
                  ]
                })
              }),
              smsError && /* @__PURE__ */ a3("div", {
                role: "alert",
                class: "badge badge-offline",
                style: { padding: "0.45rem 0.65rem", borderRadius: "6px" },
                children: smsError
              }),
              smsList.length > 0 && /* @__PURE__ */ a3("div", {
                tabIndex: 0,
                role: "region",
                "aria-labelledby": `${baseId}-sms-cap`,
                class: "table-wrapper",
                children: /* @__PURE__ */ a3("table", {
                  class: "data-table",
                  style: {
                    "--label-2": '"From"',
                    "--label-3": '"Message"',
                    "--label-4": '"Delete"'
                  },
                  children: [
                    /* @__PURE__ */ a3("caption", {
                      id: `${baseId}-sms-cap`,
                      children: [
                        "SMS Messages (",
                        smsList.length,
                        ")"
                      ]
                    }),
                    /* @__PURE__ */ a3("thead", {
                      children: /* @__PURE__ */ a3("tr", {
                        children: [
                          /* @__PURE__ */ a3("th", {
                            scope: "col",
                            children: "ID"
                          }),
                          /* @__PURE__ */ a3("th", {
                            scope: "col",
                            children: "Address"
                          }),
                          /* @__PURE__ */ a3("th", {
                            scope: "col",
                            children: "Message"
                          }),
                          /* @__PURE__ */ a3("th", {
                            scope: "col",
                            children: "Action"
                          })
                        ]
                      })
                    }),
                    /* @__PURE__ */ a3("tbody", {
                      children: smsList.map((sms) => /* @__PURE__ */ a3("tr", {
                        children: [
                          /* @__PURE__ */ a3("th", {
                            scope: "row",
                            children: sms._id
                          }),
                          /* @__PURE__ */ a3("td", {
                            class: "mono",
                            children: [
                              /* @__PURE__ */ a3("div", {
                                children: sms.address
                              }),
                              sms.date ? /* @__PURE__ */ a3("div", {
                                class: "muted",
                                children: new Date(Number(sms.date)).toLocaleString()
                              }) : null
                            ]
                          }),
                          /* @__PURE__ */ a3("td", {
                            children: sms.body
                          }),
                          /* @__PURE__ */ a3("td", {
                            children: /* @__PURE__ */ a3("button", {
                              type: "button",
                              class: "btn btn-danger btn-sm",
                              "aria-label": `Delete SMS ${sms._id}`,
                              onClick: () => onConfirm({
                                title: `Delete SMS #${sms._id}?`,
                                description: `Delete message from ${sms.address} permanently from mmssms.db?`,
                                confirmLabel: "Delete SMS",
                                danger: true,
                                onConfirm: async () => {
                                  await deviceApi.deleteSms(sms._id);
                                  onNotify("success", `Deleted SMS #${sms._id}`);
                                  loadSms();
                                }
                              }),
                              children: "Delete"
                            })
                          })
                        ]
                      }, sms._id))
                    })
                  ]
                })
              })
            ]
          })
        ]
      })
    ]
  });
}

// public/components/DeviceWorkspace.tsx
var WORKBENCH_TABS = [
  { id: "controls", label: "Controls & Input" },
  { id: "apps", label: "Apps & APKs" },
  { id: "shell", label: "Shell & Processes" },
  { id: "system", label: "Props & Settings" },
  { id: "dumpsys", label: "Dumpsys" },
  { id: "files", label: "Files" },
  { id: "network", label: "CDP & Forward" },
  { id: "telephony", label: "SMS & Logs" }
];
function DeviceWorkspace({ apiBaseUrl, serial, token, onNotify, onConfirm }) {
  const baseId = P2();
  const tablistRef = T2(null);
  const [activeTab, setActiveTab] = d2("controls");
  const deviceApi = w2(() => new RemoteDroidDeviceApi(apiBaseUrl, serial, token), [apiBaseUrl, serial, token]);
  const selectTab = (tabId, focusBtn = false) => {
    setActiveTab(tabId);
    requestAnimationFrame(() => {
      const btn = tablistRef.current?.querySelector(`[data-tab-id="${tabId}"]`);
      if (btn) {
        btn.scrollIntoView({ block: "nearest", inline: "nearest" });
        if (focusBtn)
          btn.focus();
      }
    });
  };
  const handleTabKeyDown = (e, currentIndex) => {
    let nextIndex = null;
    if (e.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % WORKBENCH_TABS.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + WORKBENCH_TABS.length) % WORKBENCH_TABS.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = WORKBENCH_TABS.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      selectTab(WORKBENCH_TABS[nextIndex].id, true);
    }
  };
  return /* @__PURE__ */ a3("div", {
    class: "studio-layout",
    children: [
      /* @__PURE__ */ a3(PhoneScreen, {
        baseUrl: apiBaseUrl,
        serial,
        token,
        onNotify
      }),
      /* @__PURE__ */ a3("div", {
        class: "tabs-container",
        children: [
          /* @__PURE__ */ a3("div", {
            ref: tablistRef,
            class: "tablist-scroller",
            role: "tablist",
            "aria-label": `Control panels for device ${serial}`,
            children: WORKBENCH_TABS.map((t, idx) => {
              const selected = activeTab === t.id;
              return /* @__PURE__ */ a3("button", {
                type: "button",
                role: "tab",
                id: `${baseId}-tab-${t.id}`,
                "data-tab-id": t.id,
                tabIndex: selected ? 0 : -1,
                "aria-selected": selected ? "true" : "false",
                onClick: () => selectTab(t.id, false),
                onKeyDown: (e) => handleTabKeyDown(e, idx),
                children: t.label
              }, t.id);
            })
          }),
          /* @__PURE__ */ a3("div", {
            role: "tabpanel",
            "aria-labelledby": `${baseId}-tab-controls`,
            hidden: activeTab !== "controls",
            children: /* @__PURE__ */ a3("div", {
              class: "tabpanel-inner",
              children: /* @__PURE__ */ a3(ControlsTab, {
                deviceApi,
                onNotify,
                onConfirm
              })
            })
          }),
          /* @__PURE__ */ a3("div", {
            role: "tabpanel",
            "aria-labelledby": `${baseId}-tab-apps`,
            hidden: activeTab !== "apps",
            children: /* @__PURE__ */ a3("div", {
              class: "tabpanel-inner",
              children: /* @__PURE__ */ a3(AppsTab, {
                deviceApi,
                active: activeTab === "apps",
                onNotify,
                onConfirm
              })
            })
          }),
          /* @__PURE__ */ a3("div", {
            role: "tabpanel",
            "aria-labelledby": `${baseId}-tab-shell`,
            hidden: activeTab !== "shell",
            children: /* @__PURE__ */ a3("div", {
              class: "tabpanel-inner",
              children: /* @__PURE__ */ a3(ShellTab, {
                deviceApi,
                active: activeTab === "shell",
                onNotify
              })
            })
          }),
          /* @__PURE__ */ a3("div", {
            role: "tabpanel",
            "aria-labelledby": `${baseId}-tab-system`,
            hidden: activeTab !== "system",
            children: /* @__PURE__ */ a3("div", {
              class: "tabpanel-inner",
              children: /* @__PURE__ */ a3(SystemTab, {
                deviceApi,
                active: activeTab === "system",
                onNotify
              })
            })
          }),
          /* @__PURE__ */ a3("div", {
            role: "tabpanel",
            "aria-labelledby": `${baseId}-tab-dumpsys`,
            hidden: activeTab !== "dumpsys",
            children: /* @__PURE__ */ a3("div", {
              class: "tabpanel-inner",
              children: /* @__PURE__ */ a3(DumpsysTab, {
                deviceApi,
                active: activeTab === "dumpsys",
                onNotify
              })
            })
          }),
          /* @__PURE__ */ a3("div", {
            role: "tabpanel",
            "aria-labelledby": `${baseId}-tab-files`,
            hidden: activeTab !== "files",
            children: /* @__PURE__ */ a3("div", {
              class: "tabpanel-inner",
              children: /* @__PURE__ */ a3(FilesTab, {
                deviceApi,
                active: activeTab === "files",
                onNotify,
                onConfirm
              })
            })
          }),
          /* @__PURE__ */ a3("div", {
            role: "tabpanel",
            "aria-labelledby": `${baseId}-tab-network`,
            hidden: activeTab !== "network",
            children: /* @__PURE__ */ a3("div", {
              class: "tabpanel-inner",
              children: /* @__PURE__ */ a3(NetworkTab, {
                deviceApi,
                active: activeTab === "network",
                onNotify
              })
            })
          }),
          /* @__PURE__ */ a3("div", {
            role: "tabpanel",
            "aria-labelledby": `${baseId}-tab-telephony`,
            hidden: activeTab !== "telephony",
            children: /* @__PURE__ */ a3("div", {
              class: "tabpanel-inner",
              children: /* @__PURE__ */ a3(TelephonyLogsTab, {
                deviceApi,
                active: activeTab === "telephony",
                onNotify,
                onConfirm
              })
            })
          })
        ]
      })
    ]
  });
}

// public/components/ToastCenter.tsx
function ToastCenter({ toasts, modalOpen, onDismiss }) {
  const regionRef = T2(null);
  const [liveAnnouncement, setLiveAnnouncement] = d2("");
  const pausedIdsRef = T2(new Set);
  const lastAnnouncedIdRef = T2(0);
  const visibleToasts = modalOpen ? [] : toasts;
  A2(() => {
    const el = regionRef.current;
    if (!el || typeof el.showPopover !== "function" || typeof el.hidePopover !== "function")
      return;
    try {
      if (visibleToasts.length > 0) {
        if (!el.matches(":popover-open")) {
          el.showPopover();
        }
      } else if (el.matches(":popover-open")) {
        el.hidePopover();
      }
    } catch {}
  }, [visibleToasts.length]);
  A2(() => {
    if (visibleToasts.length === 0)
      return;
    const latest = visibleToasts[visibleToasts.length - 1];
    if (latest.id === lastAnnouncedIdRef.current)
      return;
    lastAnnouncedIdRef.current = latest.id;
    const docWithAriaNotify = typeof document !== "undefined" ? document : null;
    if (docWithAriaNotify && typeof docWithAriaNotify.ariaNotify === "function") {
      docWithAriaNotify.ariaNotify(latest.text);
    } else {
      setLiveAnnouncement(latest.text);
    }
  }, [visibleToasts]);
  A2(() => {
    if (visibleToasts.length === 0)
      return;
    const timer = setInterval(() => {
      for (const t of visibleToasts) {
        if (!pausedIdsRef.current.has(t.id) && t.kind !== "error") {
          onDismiss(t.id);
          break;
        }
      }
    }, 5500);
    return () => clearInterval(timer);
  }, [visibleToasts, onDismiss]);
  const handleManualClose = (id, idx) => {
    onDismiss(id);
    requestAnimationFrame(() => {
      const region = regionRef.current;
      if (!region)
        return;
      const buttons = region.querySelectorAll("button[data-toast-close]");
      const nextBtn = buttons[Math.min(idx, buttons.length - 1)];
      nextBtn?.focus();
    });
  };
  return /* @__PURE__ */ a3("div", {
    children: [
      liveAnnouncement && /* @__PURE__ */ a3("p", {
        class: "visually-hidden",
        children: "Screen reader announcements"
      }),
      /* @__PURE__ */ a3("div", {
        "aria-live": "polite",
        class: "visually-hidden",
        children: liveAnnouncement
      }),
      /* @__PURE__ */ a3("div", {
        ref: regionRef,
        role: "region",
        "aria-label": "Notifications",
        class: "toast-region",
        hidden: visibleToasts.length === 0,
        ...{ popover: "manual" },
        children: visibleToasts.map((t, idx) => /* @__PURE__ */ a3("div", {
          class: `toast-item toast-${t.kind}`,
          onFocusIn: () => pausedIdsRef.current.add(t.id),
          onFocusOut: () => pausedIdsRef.current.delete(t.id),
          onMouseEnter: () => pausedIdsRef.current.add(t.id),
          onMouseLeave: () => pausedIdsRef.current.delete(t.id),
          children: [
            /* @__PURE__ */ a3("span", {
              children: t.text
            }),
            /* @__PURE__ */ a3("button", {
              type: "button",
              "data-toast-close": "true",
              class: "btn btn-sm",
              "aria-label": `Dismiss notification: ${t.text}`,
              onClick: () => handleManualClose(t.id, idx),
              children: "Close"
            })
          ]
        }, t.id))
      })
    ]
  });
}

// public/App.tsx
var STORAGE_DEVICE_TOKEN = "rdroid_device_token";
var STORAGE_JWT_TOKEN = "rdroid_jwt_token";
var DEFAULT_PROPS_QUERY = "ro.product.model,ro.product.system.model,ro.product.manufacturer,ro.build.version.release,gsm.sim.operator.alpha";
function App() {
  const [hydrated, setHydrated] = d2(false);
  const [deviceToken, setDeviceTokenState] = d2("");
  const [jwtToken, setJwtTokenState] = d2("");
  const [userProfile, setUserProfile] = d2(null);
  const [apiBaseUrl, setApiBaseUrl] = d2("");
  const [serverStatus, setServerStatus] = d2(null);
  const [healthOk, setHealthOk] = d2(null);
  const [pingMs, setPingMs] = d2(null);
  const [devices, setDevices] = d2([]);
  const [selectedSerial, setSelectedSerial] = d2(null);
  const [viewMode, setViewMode] = d2("studio");
  const [searchQuery, setSearchQuery] = d2("");
  const [includeThumbnails, setIncludeThumbnails] = d2(false);
  const [loadingDevices, setLoadingDevices] = d2(true);
  const [trackerConnected, setTrackerConnected] = d2(false);
  const [errorBanner, setErrorBanner] = d2(null);
  const [authOpen, setAuthOpen] = d2(false);
  const [confirmReq, setConfirmReq] = d2(null);
  const [toasts, setToasts] = d2([]);
  const toastCounterRef = T2(1);
  const api = w2(() => {
    const client = new RemoteDroidApi(undefined, { deviceToken, jwtToken });
    return client;
  }, [deviceToken, jwtToken]);
  const defaultSwaggerUrl = w2(() => {
    const prefix = readDocumentPrefix() ?? "";
    return `${prefix}/api`;
  }, []);
  const notify = b((kind, text) => {
    const id = toastCounterRef.current++;
    setToasts((prev) => [...prev.slice(-4), { id, kind, text }]);
  }, []);
  const dismissToast = b((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);
  const setDeviceToken = b((next) => {
    setDeviceTokenState(next);
    if (typeof window !== "undefined") {
      if (next)
        window.localStorage.setItem(STORAGE_DEVICE_TOKEN, next);
      else
        window.localStorage.removeItem(STORAGE_DEVICE_TOKEN);
    }
  }, []);
  const setJwtToken = b((next) => {
    setJwtTokenState(next);
    if (typeof window !== "undefined") {
      if (next)
        window.localStorage.setItem(STORAGE_JWT_TOKEN, next);
      else
        window.localStorage.removeItem(STORAGE_JWT_TOKEN);
    }
  }, []);
  A2(() => {
    if (typeof window === "undefined")
      return;
    const savedBearer = window.localStorage.getItem(STORAGE_DEVICE_TOKEN) || "";
    const savedJwt = window.localStorage.getItem(STORAGE_JWT_TOKEN) || "";
    if (savedBearer)
      setDeviceTokenState(savedBearer);
    if (savedJwt)
      setJwtTokenState(savedJwt);
    setHydrated(true);
    if (typeof HTMLDialogElement !== "undefined" && !("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedDialog = null;
      const onPointerDown = (e) => {
        const target = e.target;
        if (target instanceof HTMLDialogElement && target.getAttribute("closedby") === "any" && outside(e, target)) {
          pressedDialog = target;
        } else {
          pressedDialog = null;
        }
      };
      const onPointerUp = (e) => {
        if (pressedDialog && outside(e, pressedDialog)) {
          pressedDialog.close();
        }
        pressedDialog = null;
      };
      document.addEventListener("pointerdown", onPointerDown);
      document.addEventListener("pointerup", onPointerUp);
      return () => {
        document.removeEventListener("pointerdown", onPointerDown);
        document.removeEventListener("pointerup", onPointerUp);
      };
    }
  }, []);
  const refreshServerInfo = b(async () => {
    try {
      const [base, status, health, pingRes] = await Promise.all([
        api.getApiBaseUrl(),
        api.getServerStatus().catch(async () => {
          const { nodename } = await api.getNodename();
          const prefix = await api.getPrefix();
          return {
            nodename,
            version: "",
            prefix: prefix || "/",
            swaggerUrl: `${prefix}/api`,
            authRequired: false,
            dbEnabled: false,
            adminTokenConfigured: false,
            hasUsers: false
          };
        }),
        api.getHealth().catch(() => null),
        api.ping().catch(() => null)
      ]);
      setApiBaseUrl(base);
      setServerStatus(status);
      setHealthOk(health ? health.status === "ok" : null);
      if (pingRes)
        setPingMs(pingRes.latencyMs);
    } catch (err) {
      setErrorBanner({ message: err instanceof Error ? err.message : String(err) });
    }
  }, [api]);
  const refreshDevices = b(async (withThumbs = includeThumbnails) => {
    setLoadingDevices(true);
    try {
      const base = await api.getApiBaseUrl();
      setApiBaseUrl(base);
      const list = await api.listDevices({
        prefix: DEFAULT_PROPS_QUERY,
        ...withThumbs ? { thumbnails: "webp", width: 120 } : {}
      });
      setDevices(list);
      setErrorBanner(null);
      setSelectedSerial((prev) => {
        if (prev && list.some((d) => d.id === prev))
          return prev;
        return list[0]?.id ?? null;
      });
    } catch (err) {
      if (err instanceof ApiHttpError && (err.status === 401 || err.status === 403)) {
        setDevices([]);
        setErrorBanner({
          status: err.status,
          message: "Authentication required: configure a valid Device BearerToken or sign in to issue one."
        });
      } else {
        setErrorBanner({
          message: err instanceof Error ? err.message : String(err)
        });
      }
    } finally {
      setLoadingDevices(false);
    }
  }, [api, includeThumbnails]);
  A2(() => {
    if (!hydrated)
      return;
    refreshServerInfo();
    refreshDevices(includeThumbnails);
  }, [hydrated, refreshServerInfo, refreshDevices]);
  A2(() => {
    if (!hydrated || !jwtToken)
      return;
    api.getMe().then((me) => setUserProfile(me)).catch(() => setUserProfile(null));
  }, [hydrated, jwtToken, api]);
  A2(() => {
    if (!hydrated)
      return;
    let debounceTimer = null;
    const disconnect = api.connectDeviceTracker(() => {
      if (debounceTimer)
        clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        refreshDevices(includeThumbnails);
      }, 350);
    }, (connected) => {
      setTrackerConnected(connected);
    });
    return () => {
      if (debounceTimer)
        clearTimeout(debounceTimer);
      disconnect();
    };
  }, [hydrated, api, refreshDevices, includeThumbnails]);
  A2(() => {
    if (typeof document === "undefined")
      return;
    document.title = selectedSerial ? `${selectedSerial} | Remote Droid` : `Remote Droid — Android Device Control`;
  }, [selectedSerial]);
  const handlePingClick = async () => {
    try {
      const res = await api.ping();
      setPingMs(res.latencyMs);
      notify("info", `Server replied "${res.reply}" in ${res.latencyMs}ms`);
    } catch (err) {
      notify("error", err instanceof Error ? err.message : String(err));
    }
  };
  const handleRequestShutdown = () => {
    setConfirmReq({
      title: "Shut down Remote-Droid server pod?",
      description: "Calling GET /apoptose will terminate the server process in 100ms. You will lose connection unless a supervisor/cluster restarts the pod.",
      confirmLabel: "Shutdown Server Pod",
      danger: true,
      onConfirm: async () => {
        try {
          const msg = await api.apoptose();
          notify("info", msg);
        } catch (err) {
          notify("error", err instanceof Error ? err.message : String(err));
        }
      }
    });
  };
  const activeDevice = devices.find((d) => d.id === selectedSerial) || null;
  return /* @__PURE__ */ a3($, {
    children: [
      /* @__PURE__ */ a3("a", {
        href: "#main-workspace",
        class: "skip-link visually-hidden",
        children: "Skip to device workspace"
      }),
      /* @__PURE__ */ a3("header", {
        class: "app-header",
        children: [
          /* @__PURE__ */ a3("div", {
            class: "brand-cluster",
            children: [
              /* @__PURE__ */ a3("h1", {
                class: "brand-title",
                children: [
                  /* @__PURE__ */ a3(MdSmartphone, {
                    size: 22
                  }),
                  /* @__PURE__ */ a3("span", {
                    children: "Remote Droid"
                  })
                ]
              }),
              serverStatus?.version && /* @__PURE__ */ a3("span", {
                class: "badge mono",
                children: [
                  "v",
                  serverStatus.version
                ]
              }),
              serverStatus?.nodename && /* @__PURE__ */ a3("span", {
                class: "badge mono",
                children: [
                  "Node: ",
                  serverStatus.nodename
                ]
              }),
              healthOk !== null && /* @__PURE__ */ a3("span", {
                class: `badge ${healthOk ? "badge-online" : "badge-offline"}`,
                children: [
                  /* @__PURE__ */ a3("span", {
                    class: "status-dot"
                  }),
                  healthOk ? "Healthy" : "Degraded"
                ]
              })
            ]
          }),
          /* @__PURE__ */ a3("nav", {
            class: "header-actions",
            "aria-label": "Server and session controls",
            children: [
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: "btn btn-sm",
                onClick: () => void handlePingClick(),
                children: [
                  "Ping",
                  pingMs !== null ? ` (${pingMs}ms)` : ""
                ]
              }),
              devices.length > 1 && /* @__PURE__ */ a3("button", {
                type: "button",
                class: viewMode === "grid" ? "btn btn-primary btn-sm" : "btn btn-sm",
                "aria-pressed": viewMode === "grid" ? "true" : "false",
                onClick: () => setViewMode(viewMode === "grid" ? "studio" : "grid"),
                children: [
                  /* @__PURE__ */ a3(MdGridView, {
                    size: 16
                  }),
                  viewMode === "grid" ? "Grid Active" : "All Screens"
                ]
              }),
              /* @__PURE__ */ a3("a", {
                href: serverStatus?.swaggerUrl || defaultSwaggerUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                class: "btn btn-sm",
                children: [
                  "Swagger API ",
                  /* @__PURE__ */ a3("span", {
                    "aria-hidden": "true",
                    children: "↗"
                  })
                ]
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                class: deviceToken || userProfile ? "btn btn-primary btn-sm" : "btn btn-sm",
                onClick: () => setAuthOpen(true),
                children: [
                  /* @__PURE__ */ a3(MdShieldKey, {
                    size: 16
                  }),
                  userProfile ? userProfile.email : deviceToken ? "Token Active" : "Auth / Token"
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ a3("div", {
        class: "app-body",
        children: [
          /* @__PURE__ */ a3(DeviceSidebar, {
            devices,
            selectedSerial,
            viewMode,
            trackerConnected,
            loading: loadingDevices,
            searchQuery,
            includeThumbnails,
            onSearchChange: setSearchQuery,
            onToggleThumbnails: (enabled) => {
              setIncludeThumbnails(enabled);
              refreshDevices(enabled);
            },
            onSelectDevice: (serial) => setSelectedSerial(serial),
            onChangeViewMode: setViewMode,
            onRefresh: () => void refreshDevices(includeThumbnails)
          }),
          /* @__PURE__ */ a3("main", {
            id: "main-workspace",
            tabIndex: -1,
            class: "main-workspace",
            children: [
              errorBanner && /* @__PURE__ */ a3("div", {
                role: "alert",
                class: "card",
                style: { borderColor: "var(--color-danger)", flexDirection: "row", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" },
                children: [
                  /* @__PURE__ */ a3("div", {
                    children: [
                      /* @__PURE__ */ a3("strong", {
                        children: "Connection / Access Notice: "
                      }),
                      /* @__PURE__ */ a3("span", {
                        children: errorBanner.message
                      })
                    ]
                  }),
                  /* @__PURE__ */ a3("div", {
                    class: "chip-row",
                    children: [
                      (errorBanner.status === 401 || errorBanner.status === 403) && /* @__PURE__ */ a3("button", {
                        type: "button",
                        class: "btn btn-primary btn-sm",
                        onClick: () => setAuthOpen(true),
                        children: "Configure Token / Sign In"
                      }),
                      /* @__PURE__ */ a3("button", {
                        type: "button",
                        class: "btn btn-sm",
                        onClick: () => void refreshDevices(includeThumbnails),
                        children: "Retry"
                      })
                    ]
                  })
                ]
              }),
              loadingDevices && devices.length === 0 ? /* @__PURE__ */ a3("div", {
                class: "card",
                style: { padding: "2rem", textAlign: "center" },
                children: /* @__PURE__ */ a3("p", {
                  children: "Connecting to Remote-Droid server and scanning ADB devices…"
                })
              }) : devices.length === 0 ? /* @__PURE__ */ a3("section", {
                class: "card",
                style: { padding: "2rem", alignItems: "center", textAlign: "center", gap: "0.85rem" },
                children: [
                  /* @__PURE__ */ a3(MdSmartphone, {
                    size: 40
                  }),
                  /* @__PURE__ */ a3("h2", {
                    class: "card-title",
                    style: { fontSize: "1.15rem" },
                    children: "No Connected Android Devices"
                  }),
                  /* @__PURE__ */ a3("p", {
                    class: "muted",
                    style: { maxInlineSize: "34rem" },
                    children: [
                      "Plug in an Android phone with ",
                      /* @__PURE__ */ a3("strong", {
                        children: "USB Debugging"
                      }),
                      " enabled (or connect an emulator / wireless ADB target). The live WebSocket tracker will detect new devices automatically."
                    ]
                  }),
                  /* @__PURE__ */ a3("div", {
                    class: "chip-row",
                    children: [
                      /* @__PURE__ */ a3("button", {
                        type: "button",
                        class: "btn btn-primary",
                        onClick: () => void refreshDevices(includeThumbnails),
                        children: [
                          /* @__PURE__ */ a3(MdRefresh, {
                            size: 18
                          }),
                          "Scan Devices Now"
                        ]
                      }),
                      /* @__PURE__ */ a3("button", {
                        type: "button",
                        class: "btn",
                        onClick: () => setAuthOpen(true),
                        children: [
                          /* @__PURE__ */ a3(MdShieldKey, {
                            size: 18
                          }),
                          "Authentication & Tokens"
                        ]
                      })
                    ]
                  })
                ]
              }) : viewMode === "grid" ? /* @__PURE__ */ a3("section", {
                "aria-label": "Multi-device live screen overview",
                children: /* @__PURE__ */ a3("div", {
                  class: "device-grid-overview",
                  children: devices.map((d) => /* @__PURE__ */ a3(PhoneScreen, {
                    baseUrl: apiBaseUrl,
                    serial: d.id,
                    token: deviceToken || undefined,
                    compact: true,
                    onSelectSerial: (serial) => {
                      setSelectedSerial(serial);
                      setViewMode("studio");
                    },
                    onNotify: notify
                  }, d.id))
                })
              }) : activeDevice && apiBaseUrl ? /* @__PURE__ */ a3(DeviceWorkspace, {
                apiBaseUrl,
                serial: activeDevice.id,
                token: deviceToken || undefined,
                onNotify: notify,
                onConfirm: (req) => setConfirmReq(req)
              }, activeDevice.id) : null
            ]
          })
        ]
      }),
      /* @__PURE__ */ a3(AuthModal, {
        open: authOpen,
        onClose: () => setAuthOpen(false),
        api,
        serverStatus,
        deviceToken,
        onDeviceTokenChange: (tok) => {
          setDeviceToken(tok);
          notify("info", tok ? "Applied Device BearerToken" : "Cleared Device BearerToken");
        },
        jwtToken,
        onJwtTokenChange: setJwtToken,
        userProfile,
        onUserProfileChange: setUserProfile,
        connectedDevices: devices,
        onNotify: notify,
        onRequestShutdown: handleRequestShutdown
      }),
      /* @__PURE__ */ a3(ConfirmDialog, {
        request: confirmReq,
        onDismiss: () => setConfirmReq(null)
      }),
      /* @__PURE__ */ a3(ToastCenter, {
        toasts,
        modalOpen: authOpen || confirmReq !== null,
        onDismiss: dismissToast
      })
    ]
  });
}

// public/client.tsx
R(/* @__PURE__ */ a3(App, {}), document.getElementById("app") ?? document.body);
