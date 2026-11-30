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
var KEY_MAPPING = {
  Enter: KeyCodesMap.KEYCODE_ENTER,
  Backspace: KeyCodesMap.KEYCODE_DEL,
  ArrowLeft: KeyCodesMap.KEYCODE_DPAD_LEFT,
  ArrowRight: KeyCodesMap.KEYCODE_DPAD_RIGHT,
  ArrowUp: KeyCodesMap.KEYCODE_DPAD_UP,
  ArrowDown: KeyCodesMap.KEYCODE_DPAD_DOWN,
  Tab: KeyCodesMap.KEYCODE_TAB,
  Escape: KeyCodesMap.KEYCODE_ESCAPE,
  ShiftLeft: KeyCodesMap.KEYCODE_SHIFT_LEFT,
  ShiftRight: KeyCodesMap.KEYCODE_SHIFT_RIGHT,
  ControlLeft: KeyCodesMap.KEYCODE_CTRL_LEFT,
  ControlRight: KeyCodesMap.KEYCODE_CTRL_RIGHT,
  CapsLock: KeyCodesMap.KEYCODE_CAPS_LOCK,
  AltLeft: KeyCodesMap.KEYCODE_ALT_LEFT,
  AltRight: KeyCodesMap.KEYCODE_ALT_RIGHT,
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
  F12: KeyCodesMap.KEYCODE_F12,
  PageUp: KeyCodesMap.KEYCODE_PAGE_UP,
  PageDown: KeyCodesMap.KEYCODE_PAGE_DOWN,
  Home: KeyCodesMap.KEYCODE_MOVE_HOME,
  End: KeyCodesMap.KEYCODE_MOVE_END,
  Insert: KeyCodesMap.KEYCODE_INSERT,
  Delete: KeyCodesMap.KEYCODE_DEL
};

class RemoteDeviceWs {
  phoneWs;
  constructor(baseUrl, token) {
    const phoneUrl = baseUrl.replace(/^http/, "ws");
    this.phoneWs = new WebSocket(phoneUrl);
    this.phoneWs.binaryType = "blob";
    this.phoneWs.onopen = () => {
      const displayMode = "MJPEG";
      const action = "on";
      if (token) {
        this.phoneWs.send(`auth ${token}`);
      }
      this.phoneWs.send(`${displayMode} ${action}`);
    };
    this.phoneWs.onmessage = (message) => {
      if (message.data instanceof Blob) {
        this.onMJPEG(message.data);
      }
    };
    this.phoneWs.onclose = (_e) => {
      console.log("closed");
    };
    this.phoneWs.onerror = (_e) => {
      console.log("error");
    };
  }
  onMJPEG = (_blob) => {};
  screenMouseUp(px, py) {
    this.phoneWs.send(`u ${px.toFixed(4)} ${py.toFixed(4)}`);
  }
  screenMouseDown(px, py) {
    this.phoneWs.send(`d ${px.toFixed(4)} ${py.toFixed(4)}`);
  }
  screenMouseDrag(px, py) {
    this.phoneWs.send(`m ${px.toFixed(4)} ${py.toFixed(4)}`);
  }
  screenMouseOut() {
    this.phoneWs.send(`u`);
  }
  keyPress(keyCode) {
    this.phoneWs.send(`key PRESS ${keyCode}`);
  }
  keyDown(keyCode) {
    this.phoneWs.send(`key DOWN ${keyCode}`);
  }
  keyUp(keyCode) {
    this.phoneWs.send(`key UP ${keyCode}`);
  }
  screenKeypress(event) {
    const { key, code } = event;
    if (key.length > 1) {
      const keycode = KEY_MAPPING[code] || 0;
      if (keycode) {
        this.phoneWs.send(`key press ${keycode}`);
      } else {
        console.log(`need to map ${code}`);
      }
      return;
    } else {
      this.phoneWs.send(`text ${key}`);
    }
  }
  close() {
    this.phoneWs.close();
  }
}

// public/services/RemoteDroidDeviceApi.ts
class RemoteDroidDeviceApi {
  headers;
  baseUrl;
  token;
  constructor(baseUrl, prefix, token) {
    this.baseUrl = `${baseUrl}/device/${prefix}/`;
    const headers = {};
    if (token) {
      const Authorization = `Bearer ${token}`;
      headers.Authorization = Authorization;
    }
    this.headers = headers;
  }
  async getProps(prefixs) {
    const url = new URL(`./props`, this.baseUrl);
    if (prefixs)
      url.searchParams.append("prefix", prefixs);
    const req = await fetch(url, { method: "GET", headers: this.headers });
    return req.json();
  }
  get remoteDeviceWs() {
    return new RemoteDeviceWs(this.baseUrl, this.token);
  }
  async getChromeVersion() {
    const url = new URL("dumpsys/package/com.android.chrome?", this.baseUrl);
    url.searchParams.append("grep", "versionName");
    const req = await fetch(url, { method: "GET", headers: this.headers });
    let text = await req.text();
    text = text.replace(/versionName=/g, "");
    const versions = text.split(/[\r\n]/g).map((a) => a.trim()).filter((a) => a);
    versions.sort((a, b) => Number(b.split(".")[0]) - Number(a.split(".")[0]));
    return versions[0];
  }
  async getCdpJson() {
    const url = new URL(`fw/localabstract:chrome_devtools_remote/json/list`, this.baseUrl);
    const req = await fetch(url, { method: "GET", headers: this.headers });
    const list = await req.json();
    return list;
  }
  patchWebSocketDebuggerUrl(wsUrl) {
    const wsUrlObj = new URL(wsUrl);
    const pathname = wsUrlObj.pathname;
    const url = new URL(`fw/localabstract:chrome_devtools_remote${pathname}`, this.baseUrl);
    return url.toString();
  }
  async getCdpTest(wsUrl) {
    const url = this.patchWebSocketDebuggerUrl(wsUrl);
    const ws = new WebSocket(url);
    return new Promise((resolve, reject) => {
      ws.onopen = () => {
        ws.send(JSON.stringify({ id: 1, method: "DOM.getDocument" }));
      };
      ws.onmessage = (event) => {
        const message = JSON.parse(event.data);
        if (message.id === 1) {
          const nodeId = message.result.root.nodeId;
          ws.send(JSON.stringify({ id: 2, method: "DOM.getOuterHTML", params: { nodeId } }));
        }
        if (message.id === 2) {
          ws.close();
          resolve(message.result.outerHTML);
        }
      };
      ws.onerror = (err) => {
        ws.close();
        reject(err);
      };
    });
  }
}

// public/ChromeTabView.tsx
function ChromeTabView({ tab, redmoteApi }) {
  const [dump, setDump] = d2("");
  async function cleanDump() {
    const text = await redmoteApi.getCdpTest(tab.webSocketDebuggerUrl);
    const parser = new DOMParser;
    const doc = parser.parseFromString(text, "text/html");
    const nodes = doc.querySelectorAll('a[role="presentation"]');
    const elements = [...nodes];
    const cleanedTagsA = elements.map((e) => {
      e.querySelectorAll("div").forEach((tag) => tag.remove());
      return e.outerHTML;
    });
    setDump(cleanedTagsA.join(`


`));
  }
  return /* @__PURE__ */ a3("div", {
    style: { marginBottom: "12px" },
    children: [
      /* @__PURE__ */ a3("div", {
        style: { fontWeight: "bold" },
        children: "Title:"
      }),
      /* @__PURE__ */ a3("div", {
        children: tab.title
      }),
      /* @__PURE__ */ a3("div", {
        style: { fontWeight: "bold" },
        children: "Description:"
      }),
      /* @__PURE__ */ a3("div", {
        children: tab.description
      }),
      /* @__PURE__ */ a3("div", {
        children: [
          /* @__PURE__ */ a3("span", {
            style: { fontWeight: "bold" },
            children: "Type:"
          }),
          " ",
          /* @__PURE__ */ a3("span", {
            children: tab.type
          })
        ]
      }),
      /* @__PURE__ */ a3("div", {
        style: { fontWeight: "bold" },
        children: "URL:"
      }),
      /* @__PURE__ */ a3("div", {
        children: /* @__PURE__ */ a3("a", {
          href: tab.url,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [
            tab.url.substring(0, 40),
            "..."
          ]
        })
      }),
      /* @__PURE__ */ a3("div", {
        style: { fontWeight: "bold" },
        children: "DevTools Frontend URL:"
      }),
      /* @__PURE__ */ a3("a", {
        href: tab.devtoolsFrontendUrl,
        target: "_blank",
        rel: "noopener noreferrer",
        children: "tab.devtoolsFrontendUrl"
      }),
      /* @__PURE__ */ a3("div", {
        style: { fontWeight: "bold" },
        children: "DevTools Frontend URL:"
      }),
      /* @__PURE__ */ a3("a", {
        href: redmoteApi.patchWebSocketDebuggerUrl(tab.devtoolsFrontendUrl),
        target: "_blank",
        rel: "noopener noreferrer",
        children: "tab.devtoolsFrontendUrl"
      }),
      /* @__PURE__ */ a3("div", {
        style: { fontWeight: "bold" },
        children: "WebSocket Debugger URL:"
      }),
      /* @__PURE__ */ a3("a", {
        href: redmoteApi.patchWebSocketDebuggerUrl(tab.webSocketDebuggerUrl),
        target: "_blank",
        rel: "noopener noreferrer",
        children: "webSocketDebuggerUrl"
      }),
      /* @__PURE__ */ a3("div", {
        children: /* @__PURE__ */ a3("button", {
          type: "button",
          style: { padding: "4px 8px", width: "100%" },
          onClick: cleanDump,
          children: "Dump"
        })
      }),
      dump && /* @__PURE__ */ a3("pre", {
        children: dump
      })
    ]
  }, tab.id);
}

// public/PhoneScreen.tsx
function PhoneScreen({ baseUrl, serial }) {
  const canvasRef = T2(null);
  const [deviceWs, setDeviceWs] = d2(null);
  const redmoteApi = new RemoteDroidDeviceApi(baseUrl, serial);
  const [deviceProps, setDeviceProps] = d2({});
  const [tabs, setTabs] = d2([]);
  A2(() => {
    async function getData() {
      const props = await redmoteApi.getProps("gsm.sim.operator.alpha,ro.product.system.model");
      const chromeVersion = await redmoteApi.getChromeVersion();
      props["chrome.version"] = chromeVersion;
      setDeviceProps(props);
      console.log(props);
    }
    getData();
  }, []);
  A2(() => {
    const canvas = canvasRef.current;
    if (!canvas)
      return;
    let isDragging = false;
    const toPent = (event) => {
      const rect = canvas.getBoundingClientRect();
      let x = 0;
      let y = 0;
      if (event instanceof MouseEvent || event instanceof Touch) {
        x = event.clientX;
        y = event.clientY;
      } else if (event instanceof TouchEvent) {
        x = event.touches[0].clientX;
        y = event.touches[0].clientY;
      } else {
        throw Error("event is not MouseEvent or TouchEvent");
      }
      let px = x - rect.left;
      let py = y - rect.top;
      px /= rect.width;
      py /= rect.height;
      return [px, py];
    };
    let dragStart = [0, 0];
    const onMouseDown = (e) => {
      isDragging = true;
      dragStart = toPent(e);
      deviceWs?.screenMouseDown(...dragStart);
    };
    const onMouseMove = (e) => {
      if (!isDragging)
        return;
      deviceWs?.screenMouseDrag(...toPent(e));
    };
    const onMouseUp = (e) => {
      if (!isDragging)
        return;
      isDragging = false;
      deviceWs?.screenMouseUp(...toPent(e));
    };
    const onTouchStart = (e) => {
      if (e.touches.length !== 1)
        return;
      dragStart = toPent(e);
      isDragging = true;
      deviceWs?.screenMouseDown(...dragStart);
    };
    const onTouchEnd = (e) => {
      if (!isDragging)
        return;
      isDragging = false;
      const touch = e.changedTouches && e.changedTouches[0] || null;
      if (!touch)
        return;
      deviceWs?.screenMouseUp(...toPent(touch));
    };
    const onKeyPress = (e) => {
      deviceWs?.screenKeypress(e);
    };
    canvas.addEventListener("mousedown", onMouseDown);
    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseup", onMouseUp);
    canvas.addEventListener("touchstart", onTouchStart);
    canvas.addEventListener("touchend", onTouchEnd);
    canvas.addEventListener("keypress", onKeyPress);
    return () => {
      canvas.removeEventListener("mousedown", onMouseDown);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseup", onMouseUp);
      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchend", onTouchEnd);
      canvas.removeEventListener("keypress", onKeyPress);
    };
  }, [canvasRef, deviceWs]);
  A2(() => {
    if (!serial)
      return;
    console.log("serial", serial);
    const ws = redmoteApi.remoteDeviceWs;
    setDeviceWs(ws);
    console.log("Set setDeviceWs");
    ws.onMJPEG = (blob) => {
      const img = new window.Image;
      img.src = URL.createObjectURL(blob);
      img.onload = () => {
        const canvas = canvasRef.current;
        if (canvas) {
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.drawImage(img, 0, 0);
          }
        }
        URL.revokeObjectURL(img.src);
      };
    };
    return () => {
      console.log("Close setDeviceWs");
      ws.close();
    };
  }, [serial]);
  return /* @__PURE__ */ a3("div", {
    style: { width: "50%", display: "flex", flexDirection: "column", alignItems: "center" },
    children: [
      /* @__PURE__ */ a3("div", {
        style: { width: "100%", textAlign: "center", fontWeight: "bold", margin: "12px 0" },
        children: [
          "serial:",
          serial
        ]
      }),
      /* @__PURE__ */ a3("div", {
        style: { display: "flex", flexDirection: "row", alignItems: "flex-start", justifyContent: "center", width: "100%" },
        children: [
          /* @__PURE__ */ a3("div", {
            style: { display: "flex", justifyContent: "center", alignItems: "center" },
            children: /* @__PURE__ */ a3("canvas", {
              ref: canvasRef,
              tabIndex: 0,
              style: {
                touchAction: "none",
                userSelect: "none",
                width: "20vw"
              }
            })
          }),
          /* @__PURE__ */ a3("div", {
            style: { display: "flex", flexDirection: "column", marginLeft: "12px", gap: "6px" },
            children: [
              /* @__PURE__ */ a3("button", {
                type: "button",
                style: { padding: "4px 8px" },
                onClick: () => deviceWs?.keyPress(KeyCodesMap.KEYCODE_BACK),
                children: /* @__PURE__ */ a3(MdOutlineKeyboardReturn, {
                  size: 24
                })
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                style: { padding: "4px 8px" },
                onClick: () => deviceWs?.keyPress(KeyCodesMap.KEYCODE_HOME),
                children: /* @__PURE__ */ a3(IoMdHome, {
                  size: 24
                })
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                style: { padding: "4px 8px" },
                onClick: () => deviceWs?.keyPress(KeyCodesMap.KEYCODE_POWER),
                children: /* @__PURE__ */ a3(FaPowerOff, {
                  size: 24
                })
              }),
              /* @__PURE__ */ a3("button", {
                type: "button",
                style: { padding: "4px 8px" },
                onClick: async () => {
                  const tabs = await redmoteApi.getCdpJson();
                  setTabs(tabs);
                },
                children: "CDP JSON"
              })
            ]
          }),
          /* @__PURE__ */ a3("div", {
            style: { display: "flex", flexDirection: "column", marginLeft: "12px", gap: "6px" },
            children: [
              /* @__PURE__ */ a3("div", {
                style: { display: "flex", flexDirection: "row", alignItems: "center", gap: "6px" },
                children: [
                  /* @__PURE__ */ a3("div", {
                    style: { fontWeight: "bold" },
                    children: "Model:"
                  }),
                  /* @__PURE__ */ a3("div", {
                    children: deviceProps["ro.product.system.model"]
                  })
                ]
              }),
              /* @__PURE__ */ a3("div", {
                style: { display: "flex", flexDirection: "row", alignItems: "center", gap: "6px" },
                children: [
                  /* @__PURE__ */ a3("div", {
                    style: { fontWeight: "bold" },
                    children: "Operator:"
                  }),
                  /* @__PURE__ */ a3("div", {
                    children: deviceProps["gsm.sim.operator.alpha"]
                  })
                ]
              }),
              /* @__PURE__ */ a3("div", {
                style: { display: "flex", flexDirection: "row", alignItems: "center", gap: "6px" },
                children: [
                  /* @__PURE__ */ a3("div", {
                    style: { fontWeight: "bold" },
                    children: "Chrome:"
                  }),
                  /* @__PURE__ */ a3("div", {
                    children: deviceProps["chrome.version"]
                  })
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ a3("div", {
        style: { width: "100%", display: "flex", flexDirection: "column", marginLeft: "12px", gap: "6px" },
        children: tabs.map((tab) => /* @__PURE__ */ a3(ChromeTabView, {
          tab,
          redmoteApi
        }, tab.id))
      })
    ]
  });
}

// public/services/RemoteDroidApi.ts
class RemoteDroidApi {
  baseUrl;
  #prefix;
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
    if (!baseUrl) {
      const { protocol, host } = window.location;
      this.baseUrl = `${protocol}//${host}`;
    }
  }
  async getPrefix() {
    if (this.#prefix)
      return this.#prefix;
    const url = new URL("/prefix", this.baseUrl);
    const response = await fetch(url);
    const data = await response.json();
    this.#prefix = data.prefix;
    return this.#prefix;
  }
  async listDevices() {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/device`, this.baseUrl);
    const deviceResponse = await fetch(url);
    const deviceData = await deviceResponse.json();
    return deviceData;
  }
}

// public/App.tsx
function App() {
  const [prefix, setPrefix] = d2("");
  const [device, setDevice] = d2(null);
  const [error, setError] = d2(null);
  A2(() => {
    const fetchData = async () => {
      try {
        const remoteDroisApi = new RemoteDroidApi;
        const deviceData = await remoteDroisApi.listDevices();
        const baseUrl = remoteDroisApi.baseUrl;
        const prefix = await remoteDroisApi.getPrefix();
        setPrefix(baseUrl + prefix);
        setDevice(deviceData);
      } catch (e) {
        if (e instanceof Error) {
          setError(e.message);
        } else {
          setError(`${e}`);
        }
      }
    };
    fetchData();
  }, []);
  if (error)
    return /* @__PURE__ */ a3("div", {
      children: [
        "Error: ",
        error
      ]
    }, "error");
  if (!device) {
    return /* @__PURE__ */ a3("div", {
      children: [
        "Loading devices... ",
        device
      ]
    }, "loading");
  }
  return /* @__PURE__ */ a3("div", {
    children: device.map((d) => /* @__PURE__ */ a3(PhoneScreen, {
      baseUrl: prefix,
      serial: d.id
    }, d.id))
  }, "devices");
}

// public/client.tsx
R(/* @__PURE__ */ a3(App, {}), document.body.querySelector("main > div") ?? document.body);
