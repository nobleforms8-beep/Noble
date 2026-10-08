(function () {
  const r = document.createElement("link").relList;
  if (r && r.supports && r.supports("modulepreload")) return;
  for (const h of document.querySelectorAll('link[rel="modulepreload"]')) o(h);
  new MutationObserver((h) => {
    for (const m of h)
      if (m.type === "childList")
        for (const g of m.addedNodes)
          g.tagName === "LINK" && g.rel === "modulepreload" && o(g);
  }).observe(document, { childList: !0, subtree: !0 });
  function f(h) {
    const m = {};
    return (
      h.integrity && (m.integrity = h.integrity),
      h.referrerPolicy && (m.referrerPolicy = h.referrerPolicy),
      h.crossOrigin === "use-credentials"
        ? (m.credentials = "include")
        : h.crossOrigin === "anonymous"
          ? (m.credentials = "omit")
          : (m.credentials = "same-origin"),
      m
    );
  }
  function o(h) {
    if (h.ep) return;
    h.ep = !0;
    const m = f(h);
    fetch(h.href, m);
  }
})();
function Dh(u) {
  return u && u.__esModule && Object.prototype.hasOwnProperty.call(u, "default")
    ? u.default
    : u;
}
var Gc = { exports: {} },
  Gn = {};
var hh;
function Mp() {
  if (hh) return Gn;
  hh = 1;
  var u = Symbol.for("react.transitional.element"),
    r = Symbol.for("react.fragment");
  function f(o, h, m) {
    var g = null;
    if (
      (m !== void 0 && (g = "" + m),
      h.key !== void 0 && (g = "" + h.key),
      "key" in h)
    ) {
      m = {};
      for (var N in h) N !== "key" && (m[N] = h[N]);
    } else m = h;
    return (
      (h = m.ref),
      { $$typeof: u, type: o, key: g, ref: h !== void 0 ? h : null, props: m }
    );
  }
  return ((Gn.Fragment = r), (Gn.jsx = f), (Gn.jsxs = f), Gn);
}
var mh;
function _p() {
  return (mh || ((mh = 1), (Gc.exports = Mp())), Gc.exports);
}
var s = _p(),
  Xc = { exports: {} },
  I = {};
var ph;
function Op() {
  if (ph) return I;
  ph = 1;
  var u = Symbol.for("react.transitional.element"),
    r = Symbol.for("react.portal"),
    f = Symbol.for("react.fragment"),
    o = Symbol.for("react.strict_mode"),
    h = Symbol.for("react.profiler"),
    m = Symbol.for("react.consumer"),
    g = Symbol.for("react.context"),
    N = Symbol.for("react.forward_ref"),
    v = Symbol.for("react.suspense"),
    p = Symbol.for("react.memo"),
    C = Symbol.for("react.lazy"),
    j = Symbol.for("react.activity"),
    O = Symbol.iterator;
  function B(b) {
    return b === null || typeof b != "object"
      ? null
      : ((b = (O && b[O]) || b["@@iterator"]),
        typeof b == "function" ? b : null);
  }
  var H = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    Y = Object.assign,
    L = {};
  function V(b, U, X) {
    ((this.props = b),
      (this.context = U),
      (this.refs = L),
      (this.updater = X || H));
  }
  ((V.prototype.isReactComponent = {}),
    (V.prototype.setState = function (b, U) {
      if (typeof b != "object" && typeof b != "function" && b != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, b, U, "setState");
    }),
    (V.prototype.forceUpdate = function (b) {
      this.updater.enqueueForceUpdate(this, b, "forceUpdate");
    }));
  function q() {}
  q.prototype = V.prototype;
  function Z(b, U, X) {
    ((this.props = b),
      (this.context = U),
      (this.refs = L),
      (this.updater = X || H));
  }
  var le = (Z.prototype = new q());
  ((le.constructor = Z), Y(le, V.prototype), (le.isPureReactComponent = !0));
  var oe = Array.isArray;
  function me() {}
  var F = { H: null, A: null, T: null, S: null },
    Te = Object.prototype.hasOwnProperty;
  function Ye(b, U, X) {
    var k = X.ref;
    return {
      $$typeof: u,
      type: b,
      key: U,
      ref: k !== void 0 ? k : null,
      props: X,
    };
  }
  function gt(b, U) {
    return Ye(b.type, U, b.props);
  }
  function Ut(b) {
    return typeof b == "object" && b !== null && b.$$typeof === u;
  }
  function Pe(b) {
    var U = { "=": "=0", ":": "=2" };
    return (
      "$" +
      b.replace(/[=:]/g, function (X) {
        return U[X];
      })
    );
  }
  var Ul = /\/+/g;
  function Gt(b, U) {
    return typeof b == "object" && b !== null && b.key != null
      ? Pe("" + b.key)
      : U.toString(36);
  }
  function Rt(b) {
    switch (b.status) {
      case "fulfilled":
        return b.value;
      case "rejected":
        throw b.reason;
      default:
        switch (
          (typeof b.status == "string"
            ? b.then(me, me)
            : ((b.status = "pending"),
              b.then(
                function (U) {
                  b.status === "pending" &&
                    ((b.status = "fulfilled"), (b.value = U));
                },
                function (U) {
                  b.status === "pending" &&
                    ((b.status = "rejected"), (b.reason = U));
                },
              )),
          b.status)
        ) {
          case "fulfilled":
            return b.value;
          case "rejected":
            throw b.reason;
        }
    }
    throw b;
  }
  function M(b, U, X, k, P) {
    var ae = typeof b;
    (ae === "undefined" || ae === "boolean") && (b = null);
    var pe = !1;
    if (b === null) pe = !0;
    else
      switch (ae) {
        case "bigint":
        case "string":
        case "number":
          pe = !0;
          break;
        case "object":
          switch (b.$$typeof) {
            case u:
            case r:
              pe = !0;
              break;
            case C:
              return ((pe = b._init), M(pe(b._payload), U, X, k, P));
          }
      }
    if (pe)
      return (
        (P = P(b)),
        (pe = k === "" ? "." + Gt(b, 0) : k),
        oe(P)
          ? ((X = ""),
            pe != null && (X = pe.replace(Ul, "$&/") + "/"),
            M(P, U, X, "", function (Ka) {
              return Ka;
            }))
          : P != null &&
            (Ut(P) &&
              (P = gt(
                P,
                X +
                  (P.key == null || (b && b.key === P.key)
                    ? ""
                    : ("" + P.key).replace(Ul, "$&/") + "/") +
                  pe,
              )),
            U.push(P)),
        1
      );
    pe = 0;
    var We = k === "" ? "." : k + ":";
    if (oe(b))
      for (var _e = 0; _e < b.length; _e++)
        ((k = b[_e]), (ae = We + Gt(k, _e)), (pe += M(k, U, X, ae, P)));
    else if (((_e = B(b)), typeof _e == "function"))
      for (b = _e.call(b), _e = 0; !(k = b.next()).done;)
        ((k = k.value), (ae = We + Gt(k, _e++)), (pe += M(k, U, X, ae, P)));
    else if (ae === "object") {
      if (typeof b.then == "function") return M(Rt(b), U, X, k, P);
      throw (
        (U = String(b)),
        Error(
          "Objects are not valid as a React child (found: " +
            (U === "[object Object]"
              ? "object with keys {" + Object.keys(b).join(", ") + "}"
              : U) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return pe;
  }
  function G(b, U, X) {
    if (b == null) return b;
    var k = [],
      P = 0;
    return (
      M(b, k, "", "", function (ae) {
        return U.call(X, ae, P++);
      }),
      k
    );
  }
  function W(b) {
    if (b._status === -1) {
      var U = b._result;
      ((U = U()),
        U.then(
          function (X) {
            (b._status === 0 || b._status === -1) &&
              ((b._status = 1), (b._result = X));
          },
          function (X) {
            (b._status === 0 || b._status === -1) &&
              ((b._status = 2), (b._result = X));
          },
        ),
        b._status === -1 && ((b._status = 0), (b._result = U)));
    }
    if (b._status === 1) return b._result.default;
    throw b._result;
  }
  var ge =
      typeof reportError == "function"
        ? reportError
        : function (b) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var U = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof b == "object" &&
                  b !== null &&
                  typeof b.message == "string"
                    ? String(b.message)
                    : String(b),
                error: b,
              });
              if (!window.dispatchEvent(U)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", b);
              return;
            }
            console.error(b);
          },
    Ne = {
      map: G,
      forEach: function (b, U, X) {
        G(
          b,
          function () {
            U.apply(this, arguments);
          },
          X,
        );
      },
      count: function (b) {
        var U = 0;
        return (
          G(b, function () {
            U++;
          }),
          U
        );
      },
      toArray: function (b) {
        return (
          G(b, function (U) {
            return U;
          }) || []
        );
      },
      only: function (b) {
        if (!Ut(b))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return b;
      },
    };
  return (
    (I.Activity = j),
    (I.Children = Ne),
    (I.Component = V),
    (I.Fragment = f),
    (I.Profiler = h),
    (I.PureComponent = Z),
    (I.StrictMode = o),
    (I.Suspense = v),
    (I.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = F),
    (I.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (b) {
        return F.H.useMemoCache(b);
      },
    }),
    (I.cache = function (b) {
      return function () {
        return b.apply(null, arguments);
      };
    }),
    (I.cacheSignal = function () {
      return null;
    }),
    (I.cloneElement = function (b, U, X) {
      if (b == null)
        throw Error(
          "The argument must be a React element, but you passed " + b + ".",
        );
      var k = Y({}, b.props),
        P = b.key;
      if (U != null)
        for (ae in (U.key !== void 0 && (P = "" + U.key), U))
          !Te.call(U, ae) ||
            ae === "key" ||
            ae === "__self" ||
            ae === "__source" ||
            (ae === "ref" && U.ref === void 0) ||
            (k[ae] = U[ae]);
      var ae = arguments.length - 2;
      if (ae === 1) k.children = X;
      else if (1 < ae) {
        for (var pe = Array(ae), We = 0; We < ae; We++)
          pe[We] = arguments[We + 2];
        k.children = pe;
      }
      return Ye(b.type, P, k);
    }),
    (I.createContext = function (b) {
      return (
        (b = {
          $$typeof: g,
          _currentValue: b,
          _currentValue2: b,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (b.Provider = b),
        (b.Consumer = { $$typeof: m, _context: b }),
        b
      );
    }),
    (I.createElement = function (b, U, X) {
      var k,
        P = {},
        ae = null;
      if (U != null)
        for (k in (U.key !== void 0 && (ae = "" + U.key), U))
          Te.call(U, k) &&
            k !== "key" &&
            k !== "__self" &&
            k !== "__source" &&
            (P[k] = U[k]);
      var pe = arguments.length - 2;
      if (pe === 1) P.children = X;
      else if (1 < pe) {
        for (var We = Array(pe), _e = 0; _e < pe; _e++)
          We[_e] = arguments[_e + 2];
        P.children = We;
      }
      if (b && b.defaultProps)
        for (k in ((pe = b.defaultProps), pe))
          P[k] === void 0 && (P[k] = pe[k]);
      return Ye(b, ae, P);
    }),
    (I.createRef = function () {
      return { current: null };
    }),
    (I.forwardRef = function (b) {
      return { $$typeof: N, render: b };
    }),
    (I.isValidElement = Ut),
    (I.lazy = function (b) {
      return { $$typeof: C, _payload: { _status: -1, _result: b }, _init: W };
    }),
    (I.memo = function (b, U) {
      return { $$typeof: p, type: b, compare: U === void 0 ? null : U };
    }),
    (I.startTransition = function (b) {
      var U = F.T,
        X = {};
      F.T = X;
      try {
        var k = b(),
          P = F.S;
        (P !== null && P(X, k),
          typeof k == "object" &&
            k !== null &&
            typeof k.then == "function" &&
            k.then(me, ge));
      } catch (ae) {
        ge(ae);
      } finally {
        (U !== null && X.types !== null && (U.types = X.types), (F.T = U));
      }
    }),
    (I.unstable_useCacheRefresh = function () {
      return F.H.useCacheRefresh();
    }),
    (I.use = function (b) {
      return F.H.use(b);
    }),
    (I.useActionState = function (b, U, X) {
      return F.H.useActionState(b, U, X);
    }),
    (I.useCallback = function (b, U) {
      return F.H.useCallback(b, U);
    }),
    (I.useContext = function (b) {
      return F.H.useContext(b);
    }),
    (I.useDebugValue = function () {}),
    (I.useDeferredValue = function (b, U) {
      return F.H.useDeferredValue(b, U);
    }),
    (I.useEffect = function (b, U) {
      return F.H.useEffect(b, U);
    }),
    (I.useEffectEvent = function (b) {
      return F.H.useEffectEvent(b);
    }),
    (I.useId = function () {
      return F.H.useId();
    }),
    (I.useImperativeHandle = function (b, U, X) {
      return F.H.useImperativeHandle(b, U, X);
    }),
    (I.useInsertionEffect = function (b, U) {
      return F.H.useInsertionEffect(b, U);
    }),
    (I.useLayoutEffect = function (b, U) {
      return F.H.useLayoutEffect(b, U);
    }),
    (I.useMemo = function (b, U) {
      return F.H.useMemo(b, U);
    }),
    (I.useOptimistic = function (b, U) {
      return F.H.useOptimistic(b, U);
    }),
    (I.useReducer = function (b, U, X) {
      return F.H.useReducer(b, U, X);
    }),
    (I.useRef = function (b) {
      return F.H.useRef(b);
    }),
    (I.useState = function (b) {
      return F.H.useState(b);
    }),
    (I.useSyncExternalStore = function (b, U, X) {
      return F.H.useSyncExternalStore(b, U, X);
    }),
    (I.useTransition = function () {
      return F.H.useTransition();
    }),
    (I.version = "19.2.4"),
    I
  );
}
var xh;
function tr() {
  return (xh || ((xh = 1), (Xc.exports = Op())), Xc.exports);
}
var A = tr();
const ta = Dh(A);
var Vc = { exports: {} },
  Xn = {},
  Qc = { exports: {} },
  Zc = {};
var vh;
function Dp() {
  return (
    vh ||
      ((vh = 1),
      (function (u) {
        function r(M, G) {
          var W = M.length;
          M.push(G);
          e: for (; 0 < W;) {
            var ge = (W - 1) >>> 1,
              Ne = M[ge];
            if (0 < h(Ne, G)) ((M[ge] = G), (M[W] = Ne), (W = ge));
            else break e;
          }
        }
        function f(M) {
          return M.length === 0 ? null : M[0];
        }
        function o(M) {
          if (M.length === 0) return null;
          var G = M[0],
            W = M.pop();
          if (W !== G) {
            M[0] = W;
            e: for (var ge = 0, Ne = M.length, b = Ne >>> 1; ge < b;) {
              var U = 2 * (ge + 1) - 1,
                X = M[U],
                k = U + 1,
                P = M[k];
              if (0 > h(X, W))
                k < Ne && 0 > h(P, X)
                  ? ((M[ge] = P), (M[k] = W), (ge = k))
                  : ((M[ge] = X), (M[U] = W), (ge = U));
              else if (k < Ne && 0 > h(P, W))
                ((M[ge] = P), (M[k] = W), (ge = k));
              else break e;
            }
          }
          return G;
        }
        function h(M, G) {
          var W = M.sortIndex - G.sortIndex;
          return W !== 0 ? W : M.id - G.id;
        }
        if (
          ((u.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var m = performance;
          u.unstable_now = function () {
            return m.now();
          };
        } else {
          var g = Date,
            N = g.now();
          u.unstable_now = function () {
            return g.now() - N;
          };
        }
        var v = [],
          p = [],
          C = 1,
          j = null,
          O = 3,
          B = !1,
          H = !1,
          Y = !1,
          L = !1,
          V = typeof setTimeout == "function" ? setTimeout : null,
          q = typeof clearTimeout == "function" ? clearTimeout : null,
          Z = typeof setImmediate < "u" ? setImmediate : null;
        function le(M) {
          for (var G = f(p); G !== null;) {
            if (G.callback === null) o(p);
            else if (G.startTime <= M)
              (o(p), (G.sortIndex = G.expirationTime), r(v, G));
            else break;
            G = f(p);
          }
        }
        function oe(M) {
          if (((Y = !1), le(M), !H))
            if (f(v) !== null) ((H = !0), me || ((me = !0), Pe()));
            else {
              var G = f(p);
              G !== null && Rt(oe, G.startTime - M);
            }
        }
        var me = !1,
          F = -1,
          Te = 5,
          Ye = -1;
        function gt() {
          return L ? !0 : !(u.unstable_now() - Ye < Te);
        }
        function Ut() {
          if (((L = !1), me)) {
            var M = u.unstable_now();
            Ye = M;
            var G = !0;
            try {
              e: {
                ((H = !1), Y && ((Y = !1), q(F), (F = -1)), (B = !0));
                var W = O;
                try {
                  t: {
                    for (
                      le(M), j = f(v);
                      j !== null && !(j.expirationTime > M && gt());
                    ) {
                      var ge = j.callback;
                      if (typeof ge == "function") {
                        ((j.callback = null), (O = j.priorityLevel));
                        var Ne = ge(j.expirationTime <= M);
                        if (((M = u.unstable_now()), typeof Ne == "function")) {
                          ((j.callback = Ne), le(M), (G = !0));
                          break t;
                        }
                        (j === f(v) && o(v), le(M));
                      } else o(v);
                      j = f(v);
                    }
                    if (j !== null) G = !0;
                    else {
                      var b = f(p);
                      (b !== null && Rt(oe, b.startTime - M), (G = !1));
                    }
                  }
                  break e;
                } finally {
                  ((j = null), (O = W), (B = !1));
                }
                G = void 0;
              }
            } finally {
              G ? Pe() : (me = !1);
            }
          }
        }
        var Pe;
        if (typeof Z == "function")
          Pe = function () {
            Z(Ut);
          };
        else if (typeof MessageChannel < "u") {
          var Ul = new MessageChannel(),
            Gt = Ul.port2;
          ((Ul.port1.onmessage = Ut),
            (Pe = function () {
              Gt.postMessage(null);
            }));
        } else
          Pe = function () {
            V(Ut, 0);
          };
        function Rt(M, G) {
          F = V(function () {
            M(u.unstable_now());
          }, G);
        }
        ((u.unstable_IdlePriority = 5),
          (u.unstable_ImmediatePriority = 1),
          (u.unstable_LowPriority = 4),
          (u.unstable_NormalPriority = 3),
          (u.unstable_Profiling = null),
          (u.unstable_UserBlockingPriority = 2),
          (u.unstable_cancelCallback = function (M) {
            M.callback = null;
          }),
          (u.unstable_forceFrameRate = function (M) {
            0 > M || 125 < M
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (Te = 0 < M ? Math.floor(1e3 / M) : 5);
          }),
          (u.unstable_getCurrentPriorityLevel = function () {
            return O;
          }),
          (u.unstable_next = function (M) {
            switch (O) {
              case 1:
              case 2:
              case 3:
                var G = 3;
                break;
              default:
                G = O;
            }
            var W = O;
            O = G;
            try {
              return M();
            } finally {
              O = W;
            }
          }),
          (u.unstable_requestPaint = function () {
            L = !0;
          }),
          (u.unstable_runWithPriority = function (M, G) {
            switch (M) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                M = 3;
            }
            var W = O;
            O = M;
            try {
              return G();
            } finally {
              O = W;
            }
          }),
          (u.unstable_scheduleCallback = function (M, G, W) {
            var ge = u.unstable_now();
            switch (
              (typeof W == "object" && W !== null
                ? ((W = W.delay),
                  (W = typeof W == "number" && 0 < W ? ge + W : ge))
                : (W = ge),
              M)
            ) {
              case 1:
                var Ne = -1;
                break;
              case 2:
                Ne = 250;
                break;
              case 5:
                Ne = 1073741823;
                break;
              case 4:
                Ne = 1e4;
                break;
              default:
                Ne = 5e3;
            }
            return (
              (Ne = W + Ne),
              (M = {
                id: C++,
                callback: G,
                priorityLevel: M,
                startTime: W,
                expirationTime: Ne,
                sortIndex: -1,
              }),
              W > ge
                ? ((M.sortIndex = W),
                  r(p, M),
                  f(v) === null &&
                    M === f(p) &&
                    (Y ? (q(F), (F = -1)) : (Y = !0), Rt(oe, W - ge)))
                : ((M.sortIndex = Ne),
                  r(v, M),
                  H || B || ((H = !0), me || ((me = !0), Pe()))),
              M
            );
          }),
          (u.unstable_shouldYield = gt),
          (u.unstable_wrapCallback = function (M) {
            var G = O;
            return function () {
              var W = O;
              O = G;
              try {
                return M.apply(this, arguments);
              } finally {
                O = W;
              }
            };
          }));
      })(Zc)),
    Zc
  );
}
var gh;
function Up() {
  return (gh || ((gh = 1), (Qc.exports = Dp())), Qc.exports);
}
var kc = { exports: {} },
  $e = {};
var yh;
function Hp() {
  if (yh) return $e;
  yh = 1;
  var u = tr();
  function r(v) {
    var p = "https://react.dev/errors/" + v;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var C = 2; C < arguments.length; C++)
        p += "&args[]=" + encodeURIComponent(arguments[C]);
    }
    return (
      "Minified React error #" +
      v +
      "; visit " +
      p +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function f() {}
  var o = {
      d: {
        f,
        r: function () {
          throw Error(r(522));
        },
        D: f,
        C: f,
        L: f,
        m: f,
        X: f,
        S: f,
        M: f,
      },
      p: 0,
      findDOMNode: null,
    },
    h = Symbol.for("react.portal");
  function m(v, p, C) {
    var j =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: h,
      key: j == null ? null : "" + j,
      children: v,
      containerInfo: p,
      implementation: C,
    };
  }
  var g = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function N(v, p) {
    if (v === "font") return "";
    if (typeof p == "string") return p === "use-credentials" ? p : "";
  }
  return (
    ($e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o),
    ($e.createPortal = function (v, p) {
      var C =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!p || (p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11))
        throw Error(r(299));
      return m(v, p, null, C);
    }),
    ($e.flushSync = function (v) {
      var p = g.T,
        C = o.p;
      try {
        if (((g.T = null), (o.p = 2), v)) return v();
      } finally {
        ((g.T = p), (o.p = C), o.d.f());
      }
    }),
    ($e.preconnect = function (v, p) {
      typeof v == "string" &&
        (p
          ? ((p = p.crossOrigin),
            (p =
              typeof p == "string"
                ? p === "use-credentials"
                  ? p
                  : ""
                : void 0))
          : (p = null),
        o.d.C(v, p));
    }),
    ($e.prefetchDNS = function (v) {
      typeof v == "string" && o.d.D(v);
    }),
    ($e.preinit = function (v, p) {
      if (typeof v == "string" && p && typeof p.as == "string") {
        var C = p.as,
          j = N(C, p.crossOrigin),
          O = typeof p.integrity == "string" ? p.integrity : void 0,
          B = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
        C === "style"
          ? o.d.S(v, typeof p.precedence == "string" ? p.precedence : void 0, {
              crossOrigin: j,
              integrity: O,
              fetchPriority: B,
            })
          : C === "script" &&
            o.d.X(v, {
              crossOrigin: j,
              integrity: O,
              fetchPriority: B,
              nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            });
      }
    }),
    ($e.preinitModule = function (v, p) {
      if (typeof v == "string")
        if (typeof p == "object" && p !== null) {
          if (p.as == null || p.as === "script") {
            var C = N(p.as, p.crossOrigin);
            o.d.M(v, {
              crossOrigin: C,
              integrity: typeof p.integrity == "string" ? p.integrity : void 0,
              nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            });
          }
        } else p == null && o.d.M(v);
    }),
    ($e.preload = function (v, p) {
      if (
        typeof v == "string" &&
        typeof p == "object" &&
        p !== null &&
        typeof p.as == "string"
      ) {
        var C = p.as,
          j = N(C, p.crossOrigin);
        o.d.L(v, C, {
          crossOrigin: j,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          type: typeof p.type == "string" ? p.type : void 0,
          fetchPriority:
            typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
          referrerPolicy:
            typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
          imageSrcSet:
            typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
          imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
          media: typeof p.media == "string" ? p.media : void 0,
        });
      }
    }),
    ($e.preloadModule = function (v, p) {
      if (typeof v == "string")
        if (p) {
          var C = N(p.as, p.crossOrigin);
          o.d.m(v, {
            as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
            crossOrigin: C,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          });
        } else o.d.m(v);
    }),
    ($e.requestFormReset = function (v) {
      o.d.r(v);
    }),
    ($e.unstable_batchedUpdates = function (v, p) {
      return v(p);
    }),
    ($e.useFormState = function (v, p, C) {
      return g.H.useFormState(v, p, C);
    }),
    ($e.useFormStatus = function () {
      return g.H.useHostTransitionStatus();
    }),
    ($e.version = "19.2.4"),
    $e
  );
}
var bh;
function Lp() {
  if (bh) return kc.exports;
  bh = 1;
  function u() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (r) {
        console.error(r);
      }
  }
  return (u(), (kc.exports = Hp()), kc.exports);
}
var Sh;
function Bp() {
  if (Sh) return Xn;
  Sh = 1;
  var u = Up(),
    r = tr(),
    f = Lp();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function h(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function m(e) {
    var t = e,
      l = e;
    if (e.alternate) for (; t.return;) t = t.return;
    else {
      e = t;
      do ((t = e), (t.flags & 4098) !== 0 && (l = t.return), (e = t.return));
      while (e);
    }
    return t.tag === 3 ? l : null;
  }
  function g(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function N(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function v(e) {
    if (m(e) !== e) throw Error(o(188));
  }
  function p(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = m(e)), t === null)) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var l = e, a = t; ;) {
      var n = l.return;
      if (n === null) break;
      var i = n.alternate;
      if (i === null) {
        if (((a = n.return), a !== null)) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === i.child) {
        for (i = n.child; i;) {
          if (i === l) return (v(n), e);
          if (i === a) return (v(n), t);
          i = i.sibling;
        }
        throw Error(o(188));
      }
      if (l.return !== a.return) ((l = n), (a = i));
      else {
        for (var c = !1, d = n.child; d;) {
          if (d === l) {
            ((c = !0), (l = n), (a = i));
            break;
          }
          if (d === a) {
            ((c = !0), (a = n), (l = i));
            break;
          }
          d = d.sibling;
        }
        if (!c) {
          for (d = i.child; d;) {
            if (d === l) {
              ((c = !0), (l = i), (a = n));
              break;
            }
            if (d === a) {
              ((c = !0), (a = i), (l = n));
              break;
            }
            d = d.sibling;
          }
          if (!c) throw Error(o(189));
        }
      }
      if (l.alternate !== a) throw Error(o(190));
    }
    if (l.tag !== 3) throw Error(o(188));
    return l.stateNode.current === l ? e : t;
  }
  function C(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null;) {
      if (((t = C(e)), t !== null)) return t;
      e = e.sibling;
    }
    return null;
  }
  var j = Object.assign,
    O = Symbol.for("react.element"),
    B = Symbol.for("react.transitional.element"),
    H = Symbol.for("react.portal"),
    Y = Symbol.for("react.fragment"),
    L = Symbol.for("react.strict_mode"),
    V = Symbol.for("react.profiler"),
    q = Symbol.for("react.consumer"),
    Z = Symbol.for("react.context"),
    le = Symbol.for("react.forward_ref"),
    oe = Symbol.for("react.suspense"),
    me = Symbol.for("react.suspense_list"),
    F = Symbol.for("react.memo"),
    Te = Symbol.for("react.lazy"),
    Ye = Symbol.for("react.activity"),
    gt = Symbol.for("react.memo_cache_sentinel"),
    Ut = Symbol.iterator;
  function Pe(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (Ut && e[Ut]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var Ul = Symbol.for("react.client.reference");
  function Gt(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Ul ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Y:
        return "Fragment";
      case V:
        return "Profiler";
      case L:
        return "StrictMode";
      case oe:
        return "Suspense";
      case me:
        return "SuspenseList";
      case Ye:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case H:
          return "Portal";
        case Z:
          return e.displayName || "Context";
        case q:
          return (e._context.displayName || "Context") + ".Consumer";
        case le:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case F:
          return (
            (t = e.displayName || null),
            t !== null ? t : Gt(e.type) || "Memo"
          );
        case Te:
          ((t = e._payload), (e = e._init));
          try {
            return Gt(e(t));
          } catch {}
      }
    return null;
  }
  var Rt = Array.isArray,
    M = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    G = f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    W = { pending: !1, data: null, method: null, action: null },
    ge = [],
    Ne = -1;
  function b(e) {
    return { current: e };
  }
  function U(e) {
    0 > Ne || ((e.current = ge[Ne]), (ge[Ne] = null), Ne--);
  }
  function X(e, t) {
    (Ne++, (ge[Ne] = e.current), (e.current = t));
  }
  var k = b(null),
    P = b(null),
    ae = b(null),
    pe = b(null);
  function We(e, t) {
    switch ((X(ae, t), X(P, e), X(k, null), t.nodeType)) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Hd(e) : 0;
        break;
      default:
        if (((e = t.tagName), (t = t.namespaceURI)))
          ((t = Hd(t)), (e = Ld(t, e)));
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    (U(k), X(k, e));
  }
  function _e() {
    (U(k), U(P), U(ae));
  }
  function Ka(e) {
    e.memoizedState !== null && X(pe, e);
    var t = k.current,
      l = Ld(t, e.type);
    t !== l && (X(P, e), X(k, l));
  }
  function Jn(e) {
    (P.current === e && (U(k), U(P)),
      pe.current === e && (U(pe), (Ln._currentValue = W)));
  }
  var js, or;
  function Hl(e) {
    if (js === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        ((js = (t && t[1]) || ""),
          (or =
            -1 <
            l.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < l.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      js +
      e +
      or
    );
  }
  var ws = !1;
  function Es(e, t) {
    if (!e || ws) return "";
    ws = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var D = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(D.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(D, []);
                } catch (T) {
                  var z = T;
                }
                Reflect.construct(e, [], D);
              } else {
                try {
                  D.call();
                } catch (T) {
                  z = T;
                }
                e.call(D.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (T) {
                z = T;
              }
              (D = e()) &&
                typeof D.catch == "function" &&
                D.catch(function () {});
            }
          } catch (T) {
            if (T && z && typeof T.stack == "string") return [T.stack, z.stack];
          }
          return [null, null];
        },
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name",
      );
      n &&
        n.configurable &&
        Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var i = a.DetermineComponentFrameRoot(),
        c = i[0],
        d = i[1];
      if (c && d) {
        var x = c.split(`
`),
          E = d.split(`
`);
        for (
          n = a = 0;
          a < x.length && !x[a].includes("DetermineComponentFrameRoot");
        )
          a++;
        for (; n < E.length && !E[n].includes("DetermineComponentFrameRoot");)
          n++;
        if (a === x.length || n === E.length)
          for (
            a = x.length - 1, n = E.length - 1;
            1 <= a && 0 <= n && x[a] !== E[n];
          )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (x[a] !== E[n]) {
            if (a !== 1 || n !== 1)
              do
                if ((a--, n--, 0 > n || x[a] !== E[n])) {
                  var R =
                    `
` + x[a].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      R.includes("<anonymous>") &&
                      (R = R.replace("<anonymous>", e.displayName)),
                    R
                  );
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      ((ws = !1), (Error.prepareStackTrace = l));
    }
    return (l = e ? e.displayName || e.name : "") ? Hl(l) : "";
  }
  function cm(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Hl(e.type);
      case 16:
        return Hl("Lazy");
      case 13:
        return e.child !== t && t !== null
          ? Hl("Suspense Fallback")
          : Hl("Suspense");
      case 19:
        return Hl("SuspenseList");
      case 0:
      case 15:
        return Es(e.type, !1);
      case 11:
        return Es(e.type.render, !1);
      case 1:
        return Es(e.type, !0);
      case 31:
        return Hl("Activity");
      default:
        return "";
    }
  }
  function fr(e) {
    try {
      var t = "",
        l = null;
      do ((t += cm(e, l)), (l = e), (e = e.return));
      while (e);
      return t;
    } catch (a) {
      return (
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack
      );
    }
  }
  var zs = Object.prototype.hasOwnProperty,
    As = u.unstable_scheduleCallback,
    Ts = u.unstable_cancelCallback,
    rm = u.unstable_shouldYield,
    om = u.unstable_requestPaint,
    ut = u.unstable_now,
    fm = u.unstable_getCurrentPriorityLevel,
    dr = u.unstable_ImmediatePriority,
    hr = u.unstable_UserBlockingPriority,
    $n = u.unstable_NormalPriority,
    dm = u.unstable_LowPriority,
    mr = u.unstable_IdlePriority,
    hm = u.log,
    mm = u.unstable_setDisableYieldValue,
    Ja = null,
    ct = null;
  function rl(e) {
    if (
      (typeof hm == "function" && mm(e),
      ct && typeof ct.setStrictMode == "function")
    )
      try {
        ct.setStrictMode(Ja, e);
      } catch {}
  }
  var rt = Math.clz32 ? Math.clz32 : vm,
    pm = Math.log,
    xm = Math.LN2;
  function vm(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((pm(e) / xm) | 0)) | 0);
  }
  var Wn = 256,
    Fn = 262144,
    In = 4194304;
  function Ll(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function Pn(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0,
      i = e.suspendedLanes,
      c = e.pingedLanes;
    e = e.warmLanes;
    var d = a & 134217727;
    return (
      d !== 0
        ? ((a = d & ~i),
          a !== 0
            ? (n = Ll(a))
            : ((c &= d),
              c !== 0
                ? (n = Ll(c))
                : l || ((l = d & ~e), l !== 0 && (n = Ll(l)))))
        : ((d = a & ~i),
          d !== 0
            ? (n = Ll(d))
            : c !== 0
              ? (n = Ll(c))
              : l || ((l = a & ~e), l !== 0 && (n = Ll(l)))),
      n === 0
        ? 0
        : t !== 0 &&
            t !== n &&
            (t & i) === 0 &&
            ((i = n & -n),
            (l = t & -t),
            i >= l || (i === 32 && (l & 4194048) !== 0))
          ? t
          : n
    );
  }
  function $a(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function gm(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function pr() {
    var e = In;
    return ((In <<= 1), (In & 62914560) === 0 && (In = 4194304), e);
  }
  function Cs(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Wa(e, t) {
    ((e.pendingLanes |= t),
      t !== 268435456 &&
        ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
  }
  function ym(e, t, l, a, n, i) {
    var c = e.pendingLanes;
    ((e.pendingLanes = l),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= l),
      (e.entangledLanes &= l),
      (e.errorRecoveryDisabledLanes &= l),
      (e.shellSuspendCounter = 0));
    var d = e.entanglements,
      x = e.expirationTimes,
      E = e.hiddenUpdates;
    for (l = c & ~l; 0 < l;) {
      var R = 31 - rt(l),
        D = 1 << R;
      ((d[R] = 0), (x[R] = -1));
      var z = E[R];
      if (z !== null)
        for (E[R] = null, R = 0; R < z.length; R++) {
          var T = z[R];
          T !== null && (T.lane &= -536870913);
        }
      l &= ~D;
    }
    (a !== 0 && xr(e, a, 0),
      i !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(c & ~t)));
  }
  function xr(e, t, l) {
    ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
    var a = 31 - rt(t);
    ((e.entangledLanes |= t),
      (e.entanglements[a] = e.entanglements[a] | 1073741824 | (l & 261930)));
  }
  function vr(e, t) {
    var l = (e.entangledLanes |= t);
    for (e = e.entanglements; l;) {
      var a = 31 - rt(l),
        n = 1 << a;
      ((n & t) | (e[a] & t) && (e[a] |= t), (l &= ~n));
    }
  }
  function gr(e, t) {
    var l = t & -t;
    return (
      (l = (l & 42) !== 0 ? 1 : Rs(l)),
      (l & (e.suspendedLanes | t)) !== 0 ? 0 : l
    );
  }
  function Rs(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Ms(e) {
    return (
      (e &= -e),
      2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function yr() {
    var e = G.p;
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : sh(e.type));
  }
  function br(e, t) {
    var l = G.p;
    try {
      return ((G.p = e), t());
    } finally {
      G.p = l;
    }
  }
  var ol = Math.random().toString(36).slice(2),
    Qe = "__reactFiber$" + ol,
    et = "__reactProps$" + ol,
    na = "__reactContainer$" + ol,
    _s = "__reactEvents$" + ol,
    bm = "__reactListeners$" + ol,
    Sm = "__reactHandles$" + ol,
    Sr = "__reactResources$" + ol,
    Fa = "__reactMarker$" + ol;
  function Os(e) {
    (delete e[Qe], delete e[et], delete e[_s], delete e[bm], delete e[Sm]);
  }
  function ia(e) {
    var t = e[Qe];
    if (t) return t;
    for (var l = e.parentNode; l;) {
      if ((t = l[na] || l[Qe])) {
        if (
          ((l = t.alternate),
          t.child !== null || (l !== null && l.child !== null))
        )
          for (e = Qd(e); e !== null;) {
            if ((l = e[Qe])) return l;
            e = Qd(e);
          }
        return t;
      }
      ((e = l), (l = e.parentNode));
    }
    return null;
  }
  function sa(e) {
    if ((e = e[Qe] || e[na])) {
      var t = e.tag;
      if (
        t === 5 ||
        t === 6 ||
        t === 13 ||
        t === 31 ||
        t === 26 ||
        t === 27 ||
        t === 3
      )
        return e;
    }
    return null;
  }
  function Ia(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function ua(e) {
    var t = e[Sr];
    return (
      t ||
        (t = e[Sr] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      t
    );
  }
  function Xe(e) {
    e[Fa] = !0;
  }
  var Nr = new Set(),
    jr = {};
  function Bl(e, t) {
    (ca(e, t), ca(e + "Capture", t));
  }
  function ca(e, t) {
    for (jr[e] = t, e = 0; e < t.length; e++) Nr.add(t[e]);
  }
  var Nm = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    wr = {},
    Er = {};
  function jm(e) {
    return zs.call(Er, e)
      ? !0
      : zs.call(wr, e)
        ? !1
        : Nm.test(e)
          ? (Er[e] = !0)
          : ((wr[e] = !0), !1);
  }
  function ei(e, t, l) {
    if (jm(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + l);
      }
  }
  function ti(e, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + l);
    }
  }
  function Xt(e, t, l, a) {
    if (a === null) e.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, "" + a);
    }
  }
  function yt(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function zr(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function wm(e, t, l) {
    var a = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
    if (
      !e.hasOwnProperty(t) &&
      typeof a < "u" &&
      typeof a.get == "function" &&
      typeof a.set == "function"
    ) {
      var n = a.get,
        i = a.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return n.call(this);
          },
          set: function (c) {
            ((l = "" + c), i.call(this, c));
          },
        }),
        Object.defineProperty(e, t, { enumerable: a.enumerable }),
        {
          getValue: function () {
            return l;
          },
          setValue: function (c) {
            l = "" + c;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          },
        }
      );
    }
  }
  function Ds(e) {
    if (!e._valueTracker) {
      var t = zr(e) ? "checked" : "value";
      e._valueTracker = wm(e, t, "" + e[t]);
    }
  }
  function Ar(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(),
      a = "";
    return (
      e && (a = zr(e) ? (e.checked ? "true" : "false") : e.value),
      (e = a),
      e !== l ? (t.setValue(e), !0) : !1
    );
  }
  function li(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Em = /[\n"\\]/g;
  function bt(e) {
    return e.replace(Em, function (t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function Us(e, t, l, a, n, i, c, d) {
    ((e.name = ""),
      c != null &&
      typeof c != "function" &&
      typeof c != "symbol" &&
      typeof c != "boolean"
        ? (e.type = c)
        : e.removeAttribute("type"),
      t != null
        ? c === "number"
          ? ((t === 0 && e.value === "") || e.value != t) &&
            (e.value = "" + yt(t))
          : e.value !== "" + yt(t) && (e.value = "" + yt(t))
        : (c !== "submit" && c !== "reset") || e.removeAttribute("value"),
      t != null
        ? Hs(e, c, yt(t))
        : l != null
          ? Hs(e, c, yt(l))
          : a != null && e.removeAttribute("value"),
      n == null && i != null && (e.defaultChecked = !!i),
      n != null &&
        (e.checked = n && typeof n != "function" && typeof n != "symbol"),
      d != null &&
      typeof d != "function" &&
      typeof d != "symbol" &&
      typeof d != "boolean"
        ? (e.name = "" + yt(d))
        : e.removeAttribute("name"));
  }
  function Tr(e, t, l, a, n, i, c, d) {
    if (
      (i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean" &&
        (e.type = i),
      t != null || l != null)
    ) {
      if (!((i !== "submit" && i !== "reset") || t != null)) {
        Ds(e);
        return;
      }
      ((l = l != null ? "" + yt(l) : ""),
        (t = t != null ? "" + yt(t) : l),
        d || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((a = a ?? n),
      (a = typeof a != "function" && typeof a != "symbol" && !!a),
      (e.checked = d ? e.checked : !!a),
      (e.defaultChecked = !!a),
      c != null &&
        typeof c != "function" &&
        typeof c != "symbol" &&
        typeof c != "boolean" &&
        (e.name = c),
      Ds(e));
  }
  function Hs(e, t, l) {
    (t === "number" && li(e.ownerDocument) === e) ||
      e.defaultValue === "" + l ||
      (e.defaultValue = "" + l);
  }
  function ra(e, t, l, a) {
    if (((e = e.options), t)) {
      t = {};
      for (var n = 0; n < l.length; n++) t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        ((n = t.hasOwnProperty("$" + e[l].value)),
          e[l].selected !== n && (e[l].selected = n),
          n && a && (e[l].defaultSelected = !0));
    } else {
      for (l = "" + yt(l), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === l) {
          ((e[n].selected = !0), a && (e[n].defaultSelected = !0));
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Cr(e, t, l) {
    if (
      t != null &&
      ((t = "" + yt(t)), t !== e.value && (e.value = t), l == null)
    ) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + yt(l) : "";
  }
  function Rr(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(o(92));
        if (Rt(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        l = a;
      }
      (l == null && (l = ""), (t = l));
    }
    ((l = yt(t)),
      (e.defaultValue = l),
      (a = e.textContent),
      a === l && a !== "" && a !== null && (e.value = a),
      Ds(e));
  }
  function oa(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var zm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function Mr(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === ""
      ? a
        ? e.setProperty(t, "")
        : t === "float"
          ? (e.cssFloat = "")
          : (e[t] = "")
      : a
        ? e.setProperty(t, l)
        : typeof l != "number" || l === 0 || zm.has(t)
          ? t === "float"
            ? (e.cssFloat = l)
            : (e[t] = ("" + l).trim())
          : (e[t] = l + "px");
  }
  function _r(e, t, l) {
    if (t != null && typeof t != "object") throw Error(o(62));
    if (((e = e.style), l != null)) {
      for (var a in l)
        !l.hasOwnProperty(a) ||
          (t != null && t.hasOwnProperty(a)) ||
          (a.indexOf("--") === 0
            ? e.setProperty(a, "")
            : a === "float"
              ? (e.cssFloat = "")
              : (e[a] = ""));
      for (var n in t)
        ((a = t[n]), t.hasOwnProperty(n) && l[n] !== a && Mr(e, n, a));
    } else for (var i in t) t.hasOwnProperty(i) && Mr(e, i, t[i]);
  }
  function Ls(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Am = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    Tm =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ai(e) {
    return Tm.test("" + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e;
  }
  function Vt() {}
  var Bs = null;
  function qs(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var fa = null,
    da = null;
  function Or(e) {
    var t = sa(e);
    if (t && (e = t.stateNode)) {
      var l = e[et] || null;
      e: switch (((e = t.stateNode), t.type)) {
        case "input":
          if (
            (Us(
              e,
              l.value,
              l.defaultValue,
              l.defaultValue,
              l.checked,
              l.defaultChecked,
              l.type,
              l.name,
            ),
            (t = l.name),
            l.type === "radio" && t != null)
          ) {
            for (l = e; l.parentNode;) l = l.parentNode;
            for (
              l = l.querySelectorAll(
                'input[name="' + bt("" + t) + '"][type="radio"]',
              ),
                t = 0;
              t < l.length;
              t++
            ) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var n = a[et] || null;
                if (!n) throw Error(o(90));
                Us(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name,
                );
              }
            }
            for (t = 0; t < l.length; t++)
              ((a = l[t]), a.form === e.form && Ar(a));
          }
          break e;
        case "textarea":
          Cr(e, l.value, l.defaultValue);
          break e;
        case "select":
          ((t = l.value), t != null && ra(e, !!l.multiple, t, !1));
      }
    }
  }
  var Ys = !1;
  function Dr(e, t, l) {
    if (Ys) return e(t, l);
    Ys = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (
        ((Ys = !1),
        (fa !== null || da !== null) &&
          (Qi(), fa && ((t = fa), (e = da), (da = fa = null), Or(t), e)))
      )
        for (t = 0; t < e.length; t++) Or(e[t]);
    }
  }
  function Pa(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[et] || null;
    if (a === null) return null;
    l = a[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        ((a = !a.disabled) ||
          ((e = e.type),
          (a = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !a));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (l && typeof l != "function") throw Error(o(231, t, typeof l));
    return l;
  }
  var Qt = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Gs = !1;
  if (Qt)
    try {
      var en = {};
      (Object.defineProperty(en, "passive", {
        get: function () {
          Gs = !0;
        },
      }),
        window.addEventListener("test", en, en),
        window.removeEventListener("test", en, en));
    } catch {
      Gs = !1;
    }
  var fl = null,
    Xs = null,
    ni = null;
  function Ur() {
    if (ni) return ni;
    var e,
      t = Xs,
      l = t.length,
      a,
      n = "value" in fl ? fl.value : fl.textContent,
      i = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++);
    var c = l - e;
    for (a = 1; a <= c && t[l - a] === n[i - a]; a++);
    return (ni = n.slice(e, 1 < a ? 1 - a : void 0));
  }
  function ii(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function si() {
    return !0;
  }
  function Hr() {
    return !1;
  }
  function tt(e) {
    function t(l, a, n, i, c) {
      ((this._reactName = l),
        (this._targetInst = n),
        (this.type = a),
        (this.nativeEvent = i),
        (this.target = c),
        (this.currentTarget = null));
      for (var d in e)
        e.hasOwnProperty(d) && ((l = e[d]), (this[d] = l ? l(i) : i[d]));
      return (
        (this.isDefaultPrevented = (
          i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
        )
          ? si
          : Hr),
        (this.isPropagationStopped = Hr),
        this
      );
    }
    return (
      j(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var l = this.nativeEvent;
          l &&
            (l.preventDefault
              ? l.preventDefault()
              : typeof l.returnValue != "unknown" && (l.returnValue = !1),
            (this.isDefaultPrevented = si));
        },
        stopPropagation: function () {
          var l = this.nativeEvent;
          l &&
            (l.stopPropagation
              ? l.stopPropagation()
              : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
            (this.isPropagationStopped = si));
        },
        persist: function () {},
        isPersistent: si,
      }),
      t
    );
  }
  var ql = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    ui = tt(ql),
    tn = j({}, ql, { view: 0, detail: 0 }),
    Cm = tt(tn),
    Vs,
    Qs,
    ln,
    ci = j({}, tn, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: ks,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== ln &&
              (ln && e.type === "mousemove"
                ? ((Vs = e.screenX - ln.screenX), (Qs = e.screenY - ln.screenY))
                : (Qs = Vs = 0),
              (ln = e)),
            Vs);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : Qs;
      },
    }),
    Lr = tt(ci),
    Rm = j({}, ci, { dataTransfer: 0 }),
    Mm = tt(Rm),
    _m = j({}, tn, { relatedTarget: 0 }),
    Zs = tt(_m),
    Om = j({}, ql, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Dm = tt(Om),
    Um = j({}, ql, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    Hm = tt(Um),
    Lm = j({}, ql, { data: 0 }),
    Br = tt(Lm),
    Bm = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    qm = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    Ym = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function Gm(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = Ym[e])
        ? !!t[e]
        : !1;
  }
  function ks() {
    return Gm;
  }
  var Xm = j({}, tn, {
      key: function (e) {
        if (e.key) {
          var t = Bm[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = ii(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? qm[e.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: ks,
      charCode: function (e) {
        return e.type === "keypress" ? ii(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? ii(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    Vm = tt(Xm),
    Qm = j({}, ci, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    qr = tt(Qm),
    Zm = j({}, tn, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: ks,
    }),
    km = tt(Zm),
    Km = j({}, ql, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Jm = tt(Km),
    $m = j({}, ci, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Wm = tt($m),
    Fm = j({}, ql, { newState: 0, oldState: 0 }),
    Im = tt(Fm),
    Pm = [9, 13, 27, 32],
    Ks = Qt && "CompositionEvent" in window,
    an = null;
  Qt && "documentMode" in document && (an = document.documentMode);
  var e0 = Qt && "TextEvent" in window && !an,
    Yr = Qt && (!Ks || (an && 8 < an && 11 >= an)),
    Gr = " ",
    Xr = !1;
  function Vr(e, t) {
    switch (e) {
      case "keyup":
        return Pm.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Qr(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var ha = !1;
  function t0(e, t) {
    switch (e) {
      case "compositionend":
        return Qr(t);
      case "keypress":
        return t.which !== 32 ? null : ((Xr = !0), Gr);
      case "textInput":
        return ((e = t.data), e === Gr && Xr ? null : e);
      default:
        return null;
    }
  }
  function l0(e, t) {
    if (ha)
      return e === "compositionend" || (!Ks && Vr(e, t))
        ? ((e = Ur()), (ni = Xs = fl = null), (ha = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Yr && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var a0 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function Zr(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!a0[e.type] : t === "textarea";
  }
  function kr(e, t, l, a) {
    (fa ? (da ? da.push(a) : (da = [a])) : (fa = a),
      (t = Fi(t, "onChange")),
      0 < t.length &&
        ((l = new ui("onChange", "change", null, l, a)),
        e.push({ event: l, listeners: t })));
  }
  var nn = null,
    sn = null;
  function n0(e) {
    Rd(e, 0);
  }
  function ri(e) {
    var t = Ia(e);
    if (Ar(t)) return e;
  }
  function Kr(e, t) {
    if (e === "change") return t;
  }
  var Jr = !1;
  if (Qt) {
    var Js;
    if (Qt) {
      var $s = "oninput" in document;
      if (!$s) {
        var $r = document.createElement("div");
        ($r.setAttribute("oninput", "return;"),
          ($s = typeof $r.oninput == "function"));
      }
      Js = $s;
    } else Js = !1;
    Jr = Js && (!document.documentMode || 9 < document.documentMode);
  }
  function Wr() {
    nn && (nn.detachEvent("onpropertychange", Fr), (sn = nn = null));
  }
  function Fr(e) {
    if (e.propertyName === "value" && ri(sn)) {
      var t = [];
      (kr(t, sn, e, qs(e)), Dr(n0, t));
    }
  }
  function i0(e, t, l) {
    e === "focusin"
      ? (Wr(), (nn = t), (sn = l), nn.attachEvent("onpropertychange", Fr))
      : e === "focusout" && Wr();
  }
  function s0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ri(sn);
  }
  function u0(e, t) {
    if (e === "click") return ri(t);
  }
  function c0(e, t) {
    if (e === "input" || e === "change") return ri(t);
  }
  function r0(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var ot = typeof Object.is == "function" ? Object.is : r0;
  function un(e, t) {
    if (ot(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var l = Object.keys(e),
      a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!zs.call(t, n) || !ot(e[n], t[n])) return !1;
    }
    return !0;
  }
  function Ir(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e;
  }
  function Pr(e, t) {
    var l = Ir(e);
    e = 0;
    for (var a; l;) {
      if (l.nodeType === 3) {
        if (((a = e + l.textContent.length), e <= t && a >= t))
          return { node: l, offset: t - e };
        e = a;
      }
      e: {
        for (; l;) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Ir(l);
    }
  }
  function eo(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? eo(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function to(e) {
    e =
      e != null &&
      e.ownerDocument != null &&
      e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var t = li(e.document); t instanceof e.HTMLIFrameElement;) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = li(e.document);
    }
    return t;
  }
  function Ws(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  var o0 = Qt && "documentMode" in document && 11 >= document.documentMode,
    ma = null,
    Fs = null,
    cn = null,
    Is = !1;
  function lo(e, t, l) {
    var a =
      l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Is ||
      ma == null ||
      ma !== li(a) ||
      ((a = ma),
      "selectionStart" in a && Ws(a)
        ? (a = { start: a.selectionStart, end: a.selectionEnd })
        : ((a = (
            (a.ownerDocument && a.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset,
          })),
      (cn && un(cn, a)) ||
        ((cn = a),
        (a = Fi(Fs, "onSelect")),
        0 < a.length &&
          ((t = new ui("onSelect", "select", null, t, l)),
          e.push({ event: t, listeners: a }),
          (t.target = ma))));
  }
  function Yl(e, t) {
    var l = {};
    return (
      (l[e.toLowerCase()] = t.toLowerCase()),
      (l["Webkit" + e] = "webkit" + t),
      (l["Moz" + e] = "moz" + t),
      l
    );
  }
  var pa = {
      animationend: Yl("Animation", "AnimationEnd"),
      animationiteration: Yl("Animation", "AnimationIteration"),
      animationstart: Yl("Animation", "AnimationStart"),
      transitionrun: Yl("Transition", "TransitionRun"),
      transitionstart: Yl("Transition", "TransitionStart"),
      transitioncancel: Yl("Transition", "TransitionCancel"),
      transitionend: Yl("Transition", "TransitionEnd"),
    },
    Ps = {},
    ao = {};
  Qt &&
    ((ao = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete pa.animationend.animation,
      delete pa.animationiteration.animation,
      delete pa.animationstart.animation),
    "TransitionEvent" in window || delete pa.transitionend.transition);
  function Gl(e) {
    if (Ps[e]) return Ps[e];
    if (!pa[e]) return e;
    var t = pa[e],
      l;
    for (l in t) if (t.hasOwnProperty(l) && l in ao) return (Ps[e] = t[l]);
    return e;
  }
  var no = Gl("animationend"),
    io = Gl("animationiteration"),
    so = Gl("animationstart"),
    f0 = Gl("transitionrun"),
    d0 = Gl("transitionstart"),
    h0 = Gl("transitioncancel"),
    uo = Gl("transitionend"),
    co = new Map(),
    eu =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  eu.push("scrollEnd");
  function Mt(e, t) {
    (co.set(e, t), Bl(t, [e]));
  }
  var oi =
      typeof reportError == "function"
        ? reportError
        : function (e) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var t = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof e == "object" &&
                  e !== null &&
                  typeof e.message == "string"
                    ? String(e.message)
                    : String(e),
                error: e,
              });
              if (!window.dispatchEvent(t)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", e);
              return;
            }
            console.error(e);
          },
    St = [],
    xa = 0,
    tu = 0;
  function fi() {
    for (var e = xa, t = (tu = xa = 0); t < e;) {
      var l = St[t];
      St[t++] = null;
      var a = St[t];
      St[t++] = null;
      var n = St[t];
      St[t++] = null;
      var i = St[t];
      if (((St[t++] = null), a !== null && n !== null)) {
        var c = a.pending;
        (c === null ? (n.next = n) : ((n.next = c.next), (c.next = n)),
          (a.pending = n));
      }
      i !== 0 && ro(l, n, i);
    }
  }
  function di(e, t, l, a) {
    ((St[xa++] = e),
      (St[xa++] = t),
      (St[xa++] = l),
      (St[xa++] = a),
      (tu |= a),
      (e.lanes |= a),
      (e = e.alternate),
      e !== null && (e.lanes |= a));
  }
  function lu(e, t, l, a) {
    return (di(e, t, l, a), hi(e));
  }
  function Xl(e, t) {
    return (di(e, null, null, t), hi(e));
  }
  function ro(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = e.return; i !== null;)
      ((i.childLanes |= l),
        (a = i.alternate),
        a !== null && (a.childLanes |= l),
        i.tag === 22 &&
          ((e = i.stateNode), e === null || e._visibility & 1 || (n = !0)),
        (e = i),
        (i = i.return));
    return e.tag === 3
      ? ((i = e.stateNode),
        n &&
          t !== null &&
          ((n = 31 - rt(l)),
          (e = i.hiddenUpdates),
          (a = e[n]),
          a === null ? (e[n] = [t]) : a.push(t),
          (t.lane = l | 536870912)),
        i)
      : null;
  }
  function hi(e) {
    if (50 < Rn) throw ((Rn = 0), (fc = null), Error(o(185)));
    for (var t = e.return; t !== null;) ((e = t), (t = e.return));
    return e.tag === 3 ? e.stateNode : null;
  }
  var va = {};
  function m0(e, t, l, a) {
    ((this.tag = e),
      (this.key = l),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = a),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function ft(e, t, l, a) {
    return new m0(e, t, l, a);
  }
  function au(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function Zt(e, t) {
    var l = e.alternate;
    return (
      l === null
        ? ((l = ft(e.tag, t, e.key, e.mode)),
          (l.elementType = e.elementType),
          (l.type = e.type),
          (l.stateNode = e.stateNode),
          (l.alternate = e),
          (e.alternate = l))
        : ((l.pendingProps = t),
          (l.type = e.type),
          (l.flags = 0),
          (l.subtreeFlags = 0),
          (l.deletions = null)),
      (l.flags = e.flags & 65011712),
      (l.childLanes = e.childLanes),
      (l.lanes = e.lanes),
      (l.child = e.child),
      (l.memoizedProps = e.memoizedProps),
      (l.memoizedState = e.memoizedState),
      (l.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (l.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (l.sibling = e.sibling),
      (l.index = e.index),
      (l.ref = e.ref),
      (l.refCleanup = e.refCleanup),
      l
    );
  }
  function oo(e, t) {
    e.flags &= 65011714;
    var l = e.alternate;
    return (
      l === null
        ? ((e.childLanes = 0),
          (e.lanes = t),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = l.childLanes),
          (e.lanes = l.lanes),
          (e.child = l.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = l.memoizedProps),
          (e.memoizedState = l.memoizedState),
          (e.updateQueue = l.updateQueue),
          (e.type = l.type),
          (t = l.dependencies),
          (e.dependencies =
            t === null
              ? null
              : { lanes: t.lanes, firstContext: t.firstContext })),
      e
    );
  }
  function mi(e, t, l, a, n, i) {
    var c = 0;
    if (((a = e), typeof e == "function")) au(e) && (c = 1);
    else if (typeof e == "string")
      c = yp(e, l, k.current)
        ? 26
        : e === "html" || e === "head" || e === "body"
          ? 27
          : 5;
    else
      e: switch (e) {
        case Ye:
          return (
            (e = ft(31, l, t, n)),
            (e.elementType = Ye),
            (e.lanes = i),
            e
          );
        case Y:
          return Vl(l.children, n, i, t);
        case L:
          ((c = 8), (n |= 24));
          break;
        case V:
          return (
            (e = ft(12, l, t, n | 2)),
            (e.elementType = V),
            (e.lanes = i),
            e
          );
        case oe:
          return (
            (e = ft(13, l, t, n)),
            (e.elementType = oe),
            (e.lanes = i),
            e
          );
        case me:
          return (
            (e = ft(19, l, t, n)),
            (e.elementType = me),
            (e.lanes = i),
            e
          );
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case Z:
                c = 10;
                break e;
              case q:
                c = 9;
                break e;
              case le:
                c = 11;
                break e;
              case F:
                c = 14;
                break e;
              case Te:
                ((c = 16), (a = null));
                break e;
            }
          ((c = 29),
            (l = Error(o(130, e === null ? "null" : typeof e, ""))),
            (a = null));
      }
    return (
      (t = ft(c, l, t, n)),
      (t.elementType = e),
      (t.type = a),
      (t.lanes = i),
      t
    );
  }
  function Vl(e, t, l, a) {
    return ((e = ft(7, e, a, t)), (e.lanes = l), e);
  }
  function nu(e, t, l) {
    return ((e = ft(6, e, null, t)), (e.lanes = l), e);
  }
  function fo(e) {
    var t = ft(18, null, null, 0);
    return ((t.stateNode = e), t);
  }
  function iu(e, t, l) {
    return (
      (t = ft(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = l),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  var ho = new WeakMap();
  function Nt(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = ho.get(e);
      return l !== void 0
        ? l
        : ((t = { value: e, source: t, stack: fr(t) }), ho.set(e, t), t);
    }
    return { value: e, source: t, stack: fr(t) };
  }
  var ga = [],
    ya = 0,
    pi = null,
    rn = 0,
    jt = [],
    wt = 0,
    dl = null,
    Ht = 1,
    Lt = "";
  function kt(e, t) {
    ((ga[ya++] = rn), (ga[ya++] = pi), (pi = e), (rn = t));
  }
  function mo(e, t, l) {
    ((jt[wt++] = Ht), (jt[wt++] = Lt), (jt[wt++] = dl), (dl = e));
    var a = Ht;
    e = Lt;
    var n = 32 - rt(a) - 1;
    ((a &= ~(1 << n)), (l += 1));
    var i = 32 - rt(t) + n;
    if (30 < i) {
      var c = n - (n % 5);
      ((i = (a & ((1 << c) - 1)).toString(32)),
        (a >>= c),
        (n -= c),
        (Ht = (1 << (32 - rt(t) + n)) | (l << n) | a),
        (Lt = i + e));
    } else ((Ht = (1 << i) | (l << n) | a), (Lt = e));
  }
  function su(e) {
    e.return !== null && (kt(e, 1), mo(e, 1, 0));
  }
  function uu(e) {
    for (; e === pi;)
      ((pi = ga[--ya]), (ga[ya] = null), (rn = ga[--ya]), (ga[ya] = null));
    for (; e === dl;)
      ((dl = jt[--wt]),
        (jt[wt] = null),
        (Lt = jt[--wt]),
        (jt[wt] = null),
        (Ht = jt[--wt]),
        (jt[wt] = null));
  }
  function po(e, t) {
    ((jt[wt++] = Ht),
      (jt[wt++] = Lt),
      (jt[wt++] = dl),
      (Ht = t.id),
      (Lt = t.overflow),
      (dl = e));
  }
  var Ze = null,
    we = null,
    re = !1,
    hl = null,
    Et = !1,
    cu = Error(o(519));
  function ml(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (on(Nt(t, e)), cu);
  }
  function xo(e) {
    var t = e.stateNode,
      l = e.type,
      a = e.memoizedProps;
    switch (((t[Qe] = e), (t[et] = a), l)) {
      case "dialog":
        (ie("cancel", t), ie("close", t));
        break;
      case "iframe":
      case "object":
      case "embed":
        ie("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < _n.length; l++) ie(_n[l], t);
        break;
      case "source":
        ie("error", t);
        break;
      case "img":
      case "image":
      case "link":
        (ie("error", t), ie("load", t));
        break;
      case "details":
        ie("toggle", t);
        break;
      case "input":
        (ie("invalid", t),
          Tr(
            t,
            a.value,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name,
            !0,
          ));
        break;
      case "select":
        ie("invalid", t);
        break;
      case "textarea":
        (ie("invalid", t), Rr(t, a.value, a.defaultValue, a.children));
    }
    ((l = a.children),
      (typeof l != "string" && typeof l != "number" && typeof l != "bigint") ||
      t.textContent === "" + l ||
      a.suppressHydrationWarning === !0 ||
      Dd(t.textContent, l)
        ? (a.popover != null && (ie("beforetoggle", t), ie("toggle", t)),
          a.onScroll != null && ie("scroll", t),
          a.onScrollEnd != null && ie("scrollend", t),
          a.onClick != null && (t.onclick = Vt),
          (t = !0))
        : (t = !1),
      t || ml(e, !0));
  }
  function vo(e) {
    for (Ze = e.return; Ze;)
      switch (Ze.tag) {
        case 5:
        case 31:
        case 13:
          Et = !1;
          return;
        case 27:
        case 3:
          Et = !0;
          return;
        default:
          Ze = Ze.return;
      }
  }
  function ba(e) {
    if (e !== Ze) return !1;
    if (!re) return (vo(e), (re = !0), !1);
    var t = e.tag,
      l;
    if (
      ((l = t !== 3 && t !== 27) &&
        ((l = t === 5) &&
          ((l = e.type),
          (l =
            !(l !== "form" && l !== "button") || zc(e.type, e.memoizedProps))),
        (l = !l)),
      l && we && ml(e),
      vo(e),
      t === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(o(317));
      we = Vd(e);
    } else if (t === 31) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(o(317));
      we = Vd(e);
    } else
      t === 27
        ? ((t = we), Tl(e.type) ? ((e = Mc), (Mc = null), (we = e)) : (we = t))
        : (we = Ze ? At(e.stateNode.nextSibling) : null);
    return !0;
  }
  function Ql() {
    ((we = Ze = null), (re = !1));
  }
  function ru() {
    var e = hl;
    return (
      e !== null &&
        (it === null ? (it = e) : it.push.apply(it, e), (hl = null)),
      e
    );
  }
  function on(e) {
    hl === null ? (hl = [e]) : hl.push(e);
  }
  var ou = b(null),
    Zl = null,
    Kt = null;
  function pl(e, t, l) {
    (X(ou, t._currentValue), (t._currentValue = l));
  }
  function Jt(e) {
    ((e._currentValue = ou.current), U(ou));
  }
  function fu(e, t, l) {
    for (; e !== null;) {
      var a = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), a !== null && (a.childLanes |= t))
          : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t),
        e === l)
      )
        break;
      e = e.return;
    }
  }
  function du(e, t, l, a) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null;) {
      var i = n.dependencies;
      if (i !== null) {
        var c = n.child;
        i = i.firstContext;
        e: for (; i !== null;) {
          var d = i;
          i = n;
          for (var x = 0; x < t.length; x++)
            if (d.context === t[x]) {
              ((i.lanes |= l),
                (d = i.alternate),
                d !== null && (d.lanes |= l),
                fu(i.return, l, e),
                a || (c = null));
              break e;
            }
          i = d.next;
        }
      } else if (n.tag === 18) {
        if (((c = n.return), c === null)) throw Error(o(341));
        ((c.lanes |= l),
          (i = c.alternate),
          i !== null && (i.lanes |= l),
          fu(c, l, e),
          (c = null));
      } else c = n.child;
      if (c !== null) c.return = n;
      else
        for (c = n; c !== null;) {
          if (c === e) {
            c = null;
            break;
          }
          if (((n = c.sibling), n !== null)) {
            ((n.return = c.return), (c = n));
            break;
          }
          c = c.return;
        }
      n = c;
    }
  }
  function Sa(e, t, l, a) {
    e = null;
    for (var n = t, i = !1; n !== null;) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var c = n.alternate;
        if (c === null) throw Error(o(387));
        if (((c = c.memoizedProps), c !== null)) {
          var d = n.type;
          ot(n.pendingProps.value, c.value) ||
            (e !== null ? e.push(d) : (e = [d]));
        }
      } else if (n === pe.current) {
        if (((c = n.alternate), c === null)) throw Error(o(387));
        c.memoizedState.memoizedState !== n.memoizedState.memoizedState &&
          (e !== null ? e.push(Ln) : (e = [Ln]));
      }
      n = n.return;
    }
    (e !== null && du(t, e, l, a), (t.flags |= 262144));
  }
  function xi(e) {
    for (e = e.firstContext; e !== null;) {
      if (!ot(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function kl(e) {
    ((Zl = e),
      (Kt = null),
      (e = e.dependencies),
      e !== null && (e.firstContext = null));
  }
  function ke(e) {
    return go(Zl, e);
  }
  function vi(e, t) {
    return (Zl === null && kl(e), go(e, t));
  }
  function go(e, t) {
    var l = t._currentValue;
    if (((t = { context: t, memoizedValue: l, next: null }), Kt === null)) {
      if (e === null) throw Error(o(308));
      ((Kt = t),
        (e.dependencies = { lanes: 0, firstContext: t }),
        (e.flags |= 524288));
    } else Kt = Kt.next = t;
    return l;
  }
  var p0 =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var e = [],
              t = (this.signal = {
                aborted: !1,
                addEventListener: function (l, a) {
                  e.push(a);
                },
              });
            this.abort = function () {
              ((t.aborted = !0),
                e.forEach(function (l) {
                  return l();
                }));
            };
          },
    x0 = u.unstable_scheduleCallback,
    v0 = u.unstable_NormalPriority,
    He = {
      $$typeof: Z,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function hu() {
    return { controller: new p0(), data: new Map(), refCount: 0 };
  }
  function fn(e) {
    (e.refCount--,
      e.refCount === 0 &&
        x0(v0, function () {
          e.controller.abort();
        }));
  }
  var dn = null,
    mu = 0,
    Na = 0,
    ja = null;
  function g0(e, t) {
    if (dn === null) {
      var l = (dn = []);
      ((mu = 0),
        (Na = vc()),
        (ja = {
          status: "pending",
          value: void 0,
          then: function (a) {
            l.push(a);
          },
        }));
    }
    return (mu++, t.then(yo, yo), t);
  }
  function yo() {
    if (--mu === 0 && dn !== null) {
      ja !== null && (ja.status = "fulfilled");
      var e = dn;
      ((dn = null), (Na = 0), (ja = null));
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function y0(e, t) {
    var l = [],
      a = {
        status: "pending",
        value: null,
        reason: null,
        then: function (n) {
          l.push(n);
        },
      };
    return (
      e.then(
        function () {
          ((a.status = "fulfilled"), (a.value = t));
          for (var n = 0; n < l.length; n++) (0, l[n])(t);
        },
        function (n) {
          for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
            (0, l[n])(void 0);
        },
      ),
      a
    );
  }
  var bo = M.S;
  M.S = function (e, t) {
    ((nd = ut()),
      typeof t == "object" &&
        t !== null &&
        typeof t.then == "function" &&
        g0(e, t),
      bo !== null && bo(e, t));
  };
  var Kl = b(null);
  function pu() {
    var e = Kl.current;
    return e !== null ? e : je.pooledCache;
  }
  function gi(e, t) {
    t === null ? X(Kl, Kl.current) : X(Kl, t.pool);
  }
  function So() {
    var e = pu();
    return e === null ? null : { parent: He._currentValue, pool: e };
  }
  var wa = Error(o(460)),
    xu = Error(o(474)),
    yi = Error(o(542)),
    bi = { then: function () {} };
  function No(e) {
    return ((e = e.status), e === "fulfilled" || e === "rejected");
  }
  function jo(e, t, l) {
    switch (
      ((l = e[l]),
      l === void 0 ? e.push(t) : l !== t && (t.then(Vt, Vt), (t = l)),
      t.status)
    ) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw ((e = t.reason), Eo(e), e);
      default:
        if (typeof t.status == "string") t.then(Vt, Vt);
        else {
          if (((e = je), e !== null && 100 < e.shellSuspendCounter))
            throw Error(o(482));
          ((e = t),
            (e.status = "pending"),
            e.then(
              function (a) {
                if (t.status === "pending") {
                  var n = t;
                  ((n.status = "fulfilled"), (n.value = a));
                }
              },
              function (a) {
                if (t.status === "pending") {
                  var n = t;
                  ((n.status = "rejected"), (n.reason = a));
                }
              },
            ));
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw ((e = t.reason), Eo(e), e);
        }
        throw (($l = t), wa);
    }
  }
  function Jl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function"
        ? (($l = l), wa)
        : l;
    }
  }
  var $l = null;
  function wo() {
    if ($l === null) throw Error(o(459));
    var e = $l;
    return (($l = null), e);
  }
  function Eo(e) {
    if (e === wa || e === yi) throw Error(o(483));
  }
  var Ea = null,
    hn = 0;
  function Si(e) {
    var t = hn;
    return ((hn += 1), Ea === null && (Ea = []), jo(Ea, e, t));
  }
  function mn(e, t) {
    ((t = t.props.ref), (e.ref = t !== void 0 ? t : null));
  }
  function Ni(e, t) {
    throw t.$$typeof === O
      ? Error(o(525))
      : ((e = Object.prototype.toString.call(t)),
        Error(
          o(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e,
          ),
        ));
  }
  function zo(e) {
    function t(S, y) {
      if (e) {
        var w = S.deletions;
        w === null ? ((S.deletions = [y]), (S.flags |= 16)) : w.push(y);
      }
    }
    function l(S, y) {
      if (!e) return null;
      for (; y !== null;) (t(S, y), (y = y.sibling));
      return null;
    }
    function a(S) {
      for (var y = new Map(); S !== null;)
        (S.key !== null ? y.set(S.key, S) : y.set(S.index, S), (S = S.sibling));
      return y;
    }
    function n(S, y) {
      return ((S = Zt(S, y)), (S.index = 0), (S.sibling = null), S);
    }
    function i(S, y, w) {
      return (
        (S.index = w),
        e
          ? ((w = S.alternate),
            w !== null
              ? ((w = w.index), w < y ? ((S.flags |= 67108866), y) : w)
              : ((S.flags |= 67108866), y))
          : ((S.flags |= 1048576), y)
      );
    }
    function c(S) {
      return (e && S.alternate === null && (S.flags |= 67108866), S);
    }
    function d(S, y, w, _) {
      return y === null || y.tag !== 6
        ? ((y = nu(w, S.mode, _)), (y.return = S), y)
        : ((y = n(y, w)), (y.return = S), y);
    }
    function x(S, y, w, _) {
      var J = w.type;
      return J === Y
        ? R(S, y, w.props.children, _, w.key)
        : y !== null &&
            (y.elementType === J ||
              (typeof J == "object" &&
                J !== null &&
                J.$$typeof === Te &&
                Jl(J) === y.type))
          ? ((y = n(y, w.props)), mn(y, w), (y.return = S), y)
          : ((y = mi(w.type, w.key, w.props, null, S.mode, _)),
            mn(y, w),
            (y.return = S),
            y);
    }
    function E(S, y, w, _) {
      return y === null ||
        y.tag !== 4 ||
        y.stateNode.containerInfo !== w.containerInfo ||
        y.stateNode.implementation !== w.implementation
        ? ((y = iu(w, S.mode, _)), (y.return = S), y)
        : ((y = n(y, w.children || [])), (y.return = S), y);
    }
    function R(S, y, w, _, J) {
      return y === null || y.tag !== 7
        ? ((y = Vl(w, S.mode, _, J)), (y.return = S), y)
        : ((y = n(y, w)), (y.return = S), y);
    }
    function D(S, y, w) {
      if (
        (typeof y == "string" && y !== "") ||
        typeof y == "number" ||
        typeof y == "bigint"
      )
        return ((y = nu("" + y, S.mode, w)), (y.return = S), y);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case B:
            return (
              (w = mi(y.type, y.key, y.props, null, S.mode, w)),
              mn(w, y),
              (w.return = S),
              w
            );
          case H:
            return ((y = iu(y, S.mode, w)), (y.return = S), y);
          case Te:
            return ((y = Jl(y)), D(S, y, w));
        }
        if (Rt(y) || Pe(y))
          return ((y = Vl(y, S.mode, w, null)), (y.return = S), y);
        if (typeof y.then == "function") return D(S, Si(y), w);
        if (y.$$typeof === Z) return D(S, vi(S, y), w);
        Ni(S, y);
      }
      return null;
    }
    function z(S, y, w, _) {
      var J = y !== null ? y.key : null;
      if (
        (typeof w == "string" && w !== "") ||
        typeof w == "number" ||
        typeof w == "bigint"
      )
        return J !== null ? null : d(S, y, "" + w, _);
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case B:
            return w.key === J ? x(S, y, w, _) : null;
          case H:
            return w.key === J ? E(S, y, w, _) : null;
          case Te:
            return ((w = Jl(w)), z(S, y, w, _));
        }
        if (Rt(w) || Pe(w)) return J !== null ? null : R(S, y, w, _, null);
        if (typeof w.then == "function") return z(S, y, Si(w), _);
        if (w.$$typeof === Z) return z(S, y, vi(S, w), _);
        Ni(S, w);
      }
      return null;
    }
    function T(S, y, w, _, J) {
      if (
        (typeof _ == "string" && _ !== "") ||
        typeof _ == "number" ||
        typeof _ == "bigint"
      )
        return ((S = S.get(w) || null), d(y, S, "" + _, J));
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case B:
            return (
              (S = S.get(_.key === null ? w : _.key) || null),
              x(y, S, _, J)
            );
          case H:
            return (
              (S = S.get(_.key === null ? w : _.key) || null),
              E(y, S, _, J)
            );
          case Te:
            return ((_ = Jl(_)), T(S, y, w, _, J));
        }
        if (Rt(_) || Pe(_))
          return ((S = S.get(w) || null), R(y, S, _, J, null));
        if (typeof _.then == "function") return T(S, y, w, Si(_), J);
        if (_.$$typeof === Z) return T(S, y, w, vi(y, _), J);
        Ni(y, _);
      }
      return null;
    }
    function Q(S, y, w, _) {
      for (
        var J = null, fe = null, K = y, te = (y = 0), ce = null;
        K !== null && te < w.length;
        te++
      ) {
        K.index > te ? ((ce = K), (K = null)) : (ce = K.sibling);
        var de = z(S, K, w[te], _);
        if (de === null) {
          K === null && (K = ce);
          break;
        }
        (e && K && de.alternate === null && t(S, K),
          (y = i(de, y, te)),
          fe === null ? (J = de) : (fe.sibling = de),
          (fe = de),
          (K = ce));
      }
      if (te === w.length) return (l(S, K), re && kt(S, te), J);
      if (K === null) {
        for (; te < w.length; te++)
          ((K = D(S, w[te], _)),
            K !== null &&
              ((y = i(K, y, te)),
              fe === null ? (J = K) : (fe.sibling = K),
              (fe = K)));
        return (re && kt(S, te), J);
      }
      for (K = a(K); te < w.length; te++)
        ((ce = T(K, S, te, w[te], _)),
          ce !== null &&
            (e &&
              ce.alternate !== null &&
              K.delete(ce.key === null ? te : ce.key),
            (y = i(ce, y, te)),
            fe === null ? (J = ce) : (fe.sibling = ce),
            (fe = ce)));
      return (
        e &&
          K.forEach(function (Ol) {
            return t(S, Ol);
          }),
        re && kt(S, te),
        J
      );
    }
    function $(S, y, w, _) {
      if (w == null) throw Error(o(151));
      for (
        var J = null, fe = null, K = y, te = (y = 0), ce = null, de = w.next();
        K !== null && !de.done;
        te++, de = w.next()
      ) {
        K.index > te ? ((ce = K), (K = null)) : (ce = K.sibling);
        var Ol = z(S, K, de.value, _);
        if (Ol === null) {
          K === null && (K = ce);
          break;
        }
        (e && K && Ol.alternate === null && t(S, K),
          (y = i(Ol, y, te)),
          fe === null ? (J = Ol) : (fe.sibling = Ol),
          (fe = Ol),
          (K = ce));
      }
      if (de.done) return (l(S, K), re && kt(S, te), J);
      if (K === null) {
        for (; !de.done; te++, de = w.next())
          ((de = D(S, de.value, _)),
            de !== null &&
              ((y = i(de, y, te)),
              fe === null ? (J = de) : (fe.sibling = de),
              (fe = de)));
        return (re && kt(S, te), J);
      }
      for (K = a(K); !de.done; te++, de = w.next())
        ((de = T(K, S, te, de.value, _)),
          de !== null &&
            (e &&
              de.alternate !== null &&
              K.delete(de.key === null ? te : de.key),
            (y = i(de, y, te)),
            fe === null ? (J = de) : (fe.sibling = de),
            (fe = de)));
      return (
        e &&
          K.forEach(function (Rp) {
            return t(S, Rp);
          }),
        re && kt(S, te),
        J
      );
    }
    function Se(S, y, w, _) {
      if (
        (typeof w == "object" &&
          w !== null &&
          w.type === Y &&
          w.key === null &&
          (w = w.props.children),
        typeof w == "object" && w !== null)
      ) {
        switch (w.$$typeof) {
          case B:
            e: {
              for (var J = w.key; y !== null;) {
                if (y.key === J) {
                  if (((J = w.type), J === Y)) {
                    if (y.tag === 7) {
                      (l(S, y.sibling),
                        (_ = n(y, w.props.children)),
                        (_.return = S),
                        (S = _));
                      break e;
                    }
                  } else if (
                    y.elementType === J ||
                    (typeof J == "object" &&
                      J !== null &&
                      J.$$typeof === Te &&
                      Jl(J) === y.type)
                  ) {
                    (l(S, y.sibling),
                      (_ = n(y, w.props)),
                      mn(_, w),
                      (_.return = S),
                      (S = _));
                    break e;
                  }
                  l(S, y);
                  break;
                } else t(S, y);
                y = y.sibling;
              }
              w.type === Y
                ? ((_ = Vl(w.props.children, S.mode, _, w.key)),
                  (_.return = S),
                  (S = _))
                : ((_ = mi(w.type, w.key, w.props, null, S.mode, _)),
                  mn(_, w),
                  (_.return = S),
                  (S = _));
            }
            return c(S);
          case H:
            e: {
              for (J = w.key; y !== null;) {
                if (y.key === J)
                  if (
                    y.tag === 4 &&
                    y.stateNode.containerInfo === w.containerInfo &&
                    y.stateNode.implementation === w.implementation
                  ) {
                    (l(S, y.sibling),
                      (_ = n(y, w.children || [])),
                      (_.return = S),
                      (S = _));
                    break e;
                  } else {
                    l(S, y);
                    break;
                  }
                else t(S, y);
                y = y.sibling;
              }
              ((_ = iu(w, S.mode, _)), (_.return = S), (S = _));
            }
            return c(S);
          case Te:
            return ((w = Jl(w)), Se(S, y, w, _));
        }
        if (Rt(w)) return Q(S, y, w, _);
        if (Pe(w)) {
          if (((J = Pe(w)), typeof J != "function")) throw Error(o(150));
          return ((w = J.call(w)), $(S, y, w, _));
        }
        if (typeof w.then == "function") return Se(S, y, Si(w), _);
        if (w.$$typeof === Z) return Se(S, y, vi(S, w), _);
        Ni(S, w);
      }
      return (typeof w == "string" && w !== "") ||
        typeof w == "number" ||
        typeof w == "bigint"
        ? ((w = "" + w),
          y !== null && y.tag === 6
            ? (l(S, y.sibling), (_ = n(y, w)), (_.return = S), (S = _))
            : (l(S, y), (_ = nu(w, S.mode, _)), (_.return = S), (S = _)),
          c(S))
        : l(S, y);
    }
    return function (S, y, w, _) {
      try {
        hn = 0;
        var J = Se(S, y, w, _);
        return ((Ea = null), J);
      } catch (K) {
        if (K === wa || K === yi) throw K;
        var fe = ft(29, K, null, S.mode);
        return ((fe.lanes = _), (fe.return = S), fe);
      }
    };
  }
  var Wl = zo(!0),
    Ao = zo(!1),
    xl = !1;
  function vu(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function gu(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          callbacks: null,
        }));
  }
  function vl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function gl(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (((a = a.shared), (he & 2) !== 0)) {
      var n = a.pending;
      return (
        n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
        (a.pending = t),
        (t = hi(e)),
        ro(e, null, l),
        t
      );
    }
    return (di(e, a, t, l), hi(e));
  }
  function pn(e, t, l) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (l & 4194048) !== 0))
    ) {
      var a = t.lanes;
      ((a &= e.pendingLanes), (l |= a), (t.lanes = l), vr(e, l));
    }
  }
  function yu(e, t) {
    var l = e.updateQueue,
      a = e.alternate;
    if (a !== null && ((a = a.updateQueue), l === a)) {
      var n = null,
        i = null;
      if (((l = l.firstBaseUpdate), l !== null)) {
        do {
          var c = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null,
          };
          (i === null ? (n = i = c) : (i = i.next = c), (l = l.next));
        } while (l !== null);
        i === null ? (n = i = t) : (i = i.next = t);
      } else n = i = t;
      ((l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: i,
        shared: a.shared,
        callbacks: a.callbacks,
      }),
        (e.updateQueue = l));
      return;
    }
    ((e = l.lastBaseUpdate),
      e === null ? (l.firstBaseUpdate = t) : (e.next = t),
      (l.lastBaseUpdate = t));
  }
  var bu = !1;
  function xn() {
    if (bu) {
      var e = ja;
      if (e !== null) throw e;
    }
  }
  function vn(e, t, l, a) {
    bu = !1;
    var n = e.updateQueue;
    xl = !1;
    var i = n.firstBaseUpdate,
      c = n.lastBaseUpdate,
      d = n.shared.pending;
    if (d !== null) {
      n.shared.pending = null;
      var x = d,
        E = x.next;
      ((x.next = null), c === null ? (i = E) : (c.next = E), (c = x));
      var R = e.alternate;
      R !== null &&
        ((R = R.updateQueue),
        (d = R.lastBaseUpdate),
        d !== c &&
          (d === null ? (R.firstBaseUpdate = E) : (d.next = E),
          (R.lastBaseUpdate = x)));
    }
    if (i !== null) {
      var D = n.baseState;
      ((c = 0), (R = E = x = null), (d = i));
      do {
        var z = d.lane & -536870913,
          T = z !== d.lane;
        if (T ? (ue & z) === z : (a & z) === z) {
          (z !== 0 && z === Na && (bu = !0),
            R !== null &&
              (R = R.next =
                {
                  lane: 0,
                  tag: d.tag,
                  payload: d.payload,
                  callback: null,
                  next: null,
                }));
          e: {
            var Q = e,
              $ = d;
            z = t;
            var Se = l;
            switch ($.tag) {
              case 1:
                if (((Q = $.payload), typeof Q == "function")) {
                  D = Q.call(Se, D, z);
                  break e;
                }
                D = Q;
                break e;
              case 3:
                Q.flags = (Q.flags & -65537) | 128;
              case 0:
                if (
                  ((Q = $.payload),
                  (z = typeof Q == "function" ? Q.call(Se, D, z) : Q),
                  z == null)
                )
                  break e;
                D = j({}, D, z);
                break e;
              case 2:
                xl = !0;
            }
          }
          ((z = d.callback),
            z !== null &&
              ((e.flags |= 64),
              T && (e.flags |= 8192),
              (T = n.callbacks),
              T === null ? (n.callbacks = [z]) : T.push(z)));
        } else
          ((T = {
            lane: z,
            tag: d.tag,
            payload: d.payload,
            callback: d.callback,
            next: null,
          }),
            R === null ? ((E = R = T), (x = D)) : (R = R.next = T),
            (c |= z));
        if (((d = d.next), d === null)) {
          if (((d = n.shared.pending), d === null)) break;
          ((T = d),
            (d = T.next),
            (T.next = null),
            (n.lastBaseUpdate = T),
            (n.shared.pending = null));
        }
      } while (!0);
      (R === null && (x = D),
        (n.baseState = x),
        (n.firstBaseUpdate = E),
        (n.lastBaseUpdate = R),
        i === null && (n.shared.lanes = 0),
        (jl |= c),
        (e.lanes = c),
        (e.memoizedState = D));
    }
  }
  function To(e, t) {
    if (typeof e != "function") throw Error(o(191, e));
    e.call(t);
  }
  function Co(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++) To(l[e], t);
  }
  var za = b(null),
    ji = b(0);
  function Ro(e, t) {
    ((e = al), X(ji, e), X(za, t), (al = e | t.baseLanes));
  }
  function Su() {
    (X(ji, al), X(za, za.current));
  }
  function Nu() {
    ((al = ji.current), U(za), U(ji));
  }
  var dt = b(null),
    zt = null;
  function yl(e) {
    var t = e.alternate;
    (X(Oe, Oe.current & 1),
      X(dt, e),
      zt === null &&
        (t === null || za.current !== null || t.memoizedState !== null) &&
        (zt = e));
  }
  function ju(e) {
    (X(Oe, Oe.current), X(dt, e), zt === null && (zt = e));
  }
  function Mo(e) {
    e.tag === 22
      ? (X(Oe, Oe.current), X(dt, e), zt === null && (zt = e))
      : bl();
  }
  function bl() {
    (X(Oe, Oe.current), X(dt, dt.current));
  }
  function ht(e) {
    (U(dt), zt === e && (zt = null), U(Oe));
  }
  var Oe = b(0);
  function wi(e) {
    for (var t = e; t !== null;) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && ((l = l.dehydrated), l === null || Cc(l) || Rc(l)))
          return t;
      } else if (
        t.tag === 19 &&
        (t.memoizedProps.revealOrder === "forwards" ||
          t.memoizedProps.revealOrder === "backwards" ||
          t.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
          t.memoizedProps.revealOrder === "together")
      ) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null;) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var $t = 0,
    ee = null,
    ye = null,
    Le = null,
    Ei = !1,
    Aa = !1,
    Fl = !1,
    zi = 0,
    gn = 0,
    Ta = null,
    b0 = 0;
  function Re() {
    throw Error(o(321));
  }
  function wu(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!ot(e[l], t[l])) return !1;
    return !0;
  }
  function Eu(e, t, l, a, n, i) {
    return (
      ($t = i),
      (ee = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (M.H = e === null || e.memoizedState === null ? pf : Yu),
      (Fl = !1),
      (i = l(a, n)),
      (Fl = !1),
      Aa && (i = Oo(t, l, a, n)),
      _o(e),
      i
    );
  }
  function _o(e) {
    M.H = Sn;
    var t = ye !== null && ye.next !== null;
    if ((($t = 0), (Le = ye = ee = null), (Ei = !1), (gn = 0), (Ta = null), t))
      throw Error(o(300));
    e === null ||
      Be ||
      ((e = e.dependencies), e !== null && xi(e) && (Be = !0));
  }
  function Oo(e, t, l, a) {
    ee = e;
    var n = 0;
    do {
      if ((Aa && (Ta = null), (gn = 0), (Aa = !1), 25 <= n))
        throw Error(o(301));
      if (((n += 1), (Le = ye = null), e.updateQueue != null)) {
        var i = e.updateQueue;
        ((i.lastEffect = null),
          (i.events = null),
          (i.stores = null),
          i.memoCache != null && (i.memoCache.index = 0));
      }
      ((M.H = xf), (i = t(l, a)));
    } while (Aa);
    return i;
  }
  function S0() {
    var e = M.H,
      t = e.useState()[0];
    return (
      (t = typeof t.then == "function" ? yn(t) : t),
      (e = e.useState()[0]),
      (ye !== null ? ye.memoizedState : null) !== e && (ee.flags |= 1024),
      t
    );
  }
  function zu() {
    var e = zi !== 0;
    return ((zi = 0), e);
  }
  function Au(e, t, l) {
    ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~l));
  }
  function Tu(e) {
    if (Ei) {
      for (e = e.memoizedState; e !== null;) {
        var t = e.queue;
        (t !== null && (t.pending = null), (e = e.next));
      }
      Ei = !1;
    }
    (($t = 0), (Le = ye = ee = null), (Aa = !1), (gn = zi = 0), (Ta = null));
  }
  function Fe() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Le === null ? (ee.memoizedState = Le = e) : (Le = Le.next = e), Le);
  }
  function De() {
    if (ye === null) {
      var e = ee.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = ye.next;
    var t = Le === null ? ee.memoizedState : Le.next;
    if (t !== null) ((Le = t), (ye = e));
    else {
      if (e === null)
        throw ee.alternate === null ? Error(o(467)) : Error(o(310));
      ((ye = e),
        (e = {
          memoizedState: ye.memoizedState,
          baseState: ye.baseState,
          baseQueue: ye.baseQueue,
          queue: ye.queue,
          next: null,
        }),
        Le === null ? (ee.memoizedState = Le = e) : (Le = Le.next = e));
    }
    return Le;
  }
  function Ai() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function yn(e) {
    var t = gn;
    return (
      (gn += 1),
      Ta === null && (Ta = []),
      (e = jo(Ta, e, t)),
      (t = ee),
      (Le === null ? t.memoizedState : Le.next) === null &&
        ((t = t.alternate),
        (M.H = t === null || t.memoizedState === null ? pf : Yu)),
      e
    );
  }
  function Ti(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return yn(e);
      if (e.$$typeof === Z) return ke(e);
    }
    throw Error(o(438, String(e)));
  }
  function Cu(e) {
    var t = null,
      l = ee.updateQueue;
    if ((l !== null && (t = l.memoCache), t == null)) {
      var a = ee.alternate;
      a !== null &&
        ((a = a.updateQueue),
        a !== null &&
          ((a = a.memoCache),
          a != null &&
            (t = {
              data: a.data.map(function (n) {
                return n.slice();
              }),
              index: 0,
            })));
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
      l === null && ((l = Ai()), (ee.updateQueue = l)),
      (l.memoCache = t),
      (l = t.data[t.index]),
      l === void 0)
    )
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++) l[a] = gt;
    return (t.index++, l);
  }
  function Wt(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ci(e) {
    var t = De();
    return Ru(t, ye, e);
  }
  function Ru(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = l;
    var n = e.baseQueue,
      i = a.pending;
    if (i !== null) {
      if (n !== null) {
        var c = n.next;
        ((n.next = i.next), (i.next = c));
      }
      ((t.baseQueue = n = i), (a.pending = null));
    }
    if (((i = e.baseState), n === null)) e.memoizedState = i;
    else {
      t = n.next;
      var d = (c = null),
        x = null,
        E = t,
        R = !1;
      do {
        var D = E.lane & -536870913;
        if (D !== E.lane ? (ue & D) === D : ($t & D) === D) {
          var z = E.revertLane;
          if (z === 0)
            (x !== null &&
              (x = x.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: E.action,
                  hasEagerState: E.hasEagerState,
                  eagerState: E.eagerState,
                  next: null,
                }),
              D === Na && (R = !0));
          else if (($t & z) === z) {
            ((E = E.next), z === Na && (R = !0));
            continue;
          } else
            ((D = {
              lane: 0,
              revertLane: E.revertLane,
              gesture: null,
              action: E.action,
              hasEagerState: E.hasEagerState,
              eagerState: E.eagerState,
              next: null,
            }),
              x === null ? ((d = x = D), (c = i)) : (x = x.next = D),
              (ee.lanes |= z),
              (jl |= z));
          ((D = E.action),
            Fl && l(i, D),
            (i = E.hasEagerState ? E.eagerState : l(i, D)));
        } else
          ((z = {
            lane: D,
            revertLane: E.revertLane,
            gesture: E.gesture,
            action: E.action,
            hasEagerState: E.hasEagerState,
            eagerState: E.eagerState,
            next: null,
          }),
            x === null ? ((d = x = z), (c = i)) : (x = x.next = z),
            (ee.lanes |= D),
            (jl |= D));
        E = E.next;
      } while (E !== null && E !== t);
      if (
        (x === null ? (c = i) : (x.next = d),
        !ot(i, e.memoizedState) && ((Be = !0), R && ((l = ja), l !== null)))
      )
        throw l;
      ((e.memoizedState = i),
        (e.baseState = c),
        (e.baseQueue = x),
        (a.lastRenderedState = i));
    }
    return (n === null && (a.lanes = 0), [e.memoizedState, a.dispatch]);
  }
  function Mu(e) {
    var t = De(),
      l = t.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch,
      n = l.pending,
      i = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var c = (n = n.next);
      do ((i = e(i, c.action)), (c = c.next));
      while (c !== n);
      (ot(i, t.memoizedState) || (Be = !0),
        (t.memoizedState = i),
        t.baseQueue === null && (t.baseState = i),
        (l.lastRenderedState = i));
    }
    return [i, a];
  }
  function Do(e, t, l) {
    var a = ee,
      n = De(),
      i = re;
    if (i) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = t();
    var c = !ot((ye || n).memoizedState, l);
    if (
      (c && ((n.memoizedState = l), (Be = !0)),
      (n = n.queue),
      Du(Lo.bind(null, a, n, e), [e]),
      n.getSnapshot !== t || c || (Le !== null && Le.memoizedState.tag & 1))
    ) {
      if (
        ((a.flags |= 2048),
        Ca(9, { destroy: void 0 }, Ho.bind(null, a, n, l, t), null),
        je === null)
      )
        throw Error(o(349));
      i || ($t & 127) !== 0 || Uo(a, t, l);
    }
    return l;
  }
  function Uo(e, t, l) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: l }),
      (t = ee.updateQueue),
      t === null
        ? ((t = Ai()), (ee.updateQueue = t), (t.stores = [e]))
        : ((l = t.stores), l === null ? (t.stores = [e]) : l.push(e)));
  }
  function Ho(e, t, l, a) {
    ((t.value = l), (t.getSnapshot = a), Bo(t) && qo(e));
  }
  function Lo(e, t, l) {
    return l(function () {
      Bo(t) && qo(e);
    });
  }
  function Bo(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !ot(e, l);
    } catch {
      return !0;
    }
  }
  function qo(e) {
    var t = Xl(e, 2);
    t !== null && st(t, e, 2);
  }
  function _u(e) {
    var t = Fe();
    if (typeof e == "function") {
      var l = e;
      if (((e = l()), Fl)) {
        rl(!0);
        try {
          l();
        } finally {
          rl(!1);
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = e),
      (t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Wt,
        lastRenderedState: e,
      }),
      t
    );
  }
  function Yo(e, t, l, a) {
    return ((e.baseState = l), Ru(e, ye, typeof a == "function" ? a : Wt));
  }
  function N0(e, t, l, a, n) {
    if (_i(e)) throw Error(o(485));
    if (((e = t.action), e !== null)) {
      var i = {
        payload: n,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (c) {
          i.listeners.push(c);
        },
      };
      (M.T !== null ? l(!0) : (i.isTransition = !1),
        a(i),
        (l = t.pending),
        l === null
          ? ((i.next = t.pending = i), Go(t, i))
          : ((i.next = l.next), (t.pending = l.next = i)));
    }
  }
  function Go(e, t) {
    var l = t.action,
      a = t.payload,
      n = e.state;
    if (t.isTransition) {
      var i = M.T,
        c = {};
      M.T = c;
      try {
        var d = l(n, a),
          x = M.S;
        (x !== null && x(c, d), Xo(e, t, d));
      } catch (E) {
        Ou(e, t, E);
      } finally {
        (i !== null && c.types !== null && (i.types = c.types), (M.T = i));
      }
    } else
      try {
        ((i = l(n, a)), Xo(e, t, i));
      } catch (E) {
        Ou(e, t, E);
      }
  }
  function Xo(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function"
      ? l.then(
          function (a) {
            Vo(e, t, a);
          },
          function (a) {
            return Ou(e, t, a);
          },
        )
      : Vo(e, t, l);
  }
  function Vo(e, t, l) {
    ((t.status = "fulfilled"),
      (t.value = l),
      Qo(t),
      (e.state = l),
      (t = e.pending),
      t !== null &&
        ((l = t.next),
        l === t ? (e.pending = null) : ((l = l.next), (t.next = l), Go(e, l))));
  }
  function Ou(e, t, l) {
    var a = e.pending;
    if (((e.pending = null), a !== null)) {
      a = a.next;
      do ((t.status = "rejected"), (t.reason = l), Qo(t), (t = t.next));
      while (t !== a);
    }
    e.action = null;
  }
  function Qo(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Zo(e, t) {
    return t;
  }
  function ko(e, t) {
    if (re) {
      var l = je.formState;
      if (l !== null) {
        e: {
          var a = ee;
          if (re) {
            if (we) {
              t: {
                for (var n = we, i = Et; n.nodeType !== 8;) {
                  if (!i) {
                    n = null;
                    break t;
                  }
                  if (((n = At(n.nextSibling)), n === null)) {
                    n = null;
                    break t;
                  }
                }
                ((i = n.data), (n = i === "F!" || i === "F" ? n : null));
              }
              if (n) {
                ((we = At(n.nextSibling)), (a = n.data === "F!"));
                break e;
              }
            }
            ml(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return (
      (l = Fe()),
      (l.memoizedState = l.baseState = t),
      (a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Zo,
        lastRenderedState: t,
      }),
      (l.queue = a),
      (l = df.bind(null, ee, a)),
      (a.dispatch = l),
      (a = _u(!1)),
      (i = qu.bind(null, ee, !1, a.queue)),
      (a = Fe()),
      (n = { state: t, dispatch: null, action: e, pending: null }),
      (a.queue = n),
      (l = N0.bind(null, ee, n, i, l)),
      (n.dispatch = l),
      (a.memoizedState = e),
      [t, l, !1]
    );
  }
  function Ko(e) {
    var t = De();
    return Jo(t, ye, e);
  }
  function Jo(e, t, l) {
    if (
      ((t = Ru(e, t, Zo)[0]),
      (e = Ci(Wt)[0]),
      typeof t == "object" && t !== null && typeof t.then == "function")
    )
      try {
        var a = yn(t);
      } catch (c) {
        throw c === wa ? yi : c;
      }
    else a = t;
    t = De();
    var n = t.queue,
      i = n.dispatch;
    return (
      l !== t.memoizedState &&
        ((ee.flags |= 2048),
        Ca(9, { destroy: void 0 }, j0.bind(null, n, l), null)),
      [a, i, e]
    );
  }
  function j0(e, t) {
    e.action = t;
  }
  function $o(e) {
    var t = De(),
      l = ye;
    if (l !== null) return Jo(t, l, e);
    (De(), (t = t.memoizedState), (l = De()));
    var a = l.queue.dispatch;
    return ((l.memoizedState = e), [t, a, !1]);
  }
  function Ca(e, t, l, a) {
    return (
      (e = { tag: e, create: l, deps: a, inst: t, next: null }),
      (t = ee.updateQueue),
      t === null && ((t = Ai()), (ee.updateQueue = t)),
      (l = t.lastEffect),
      l === null
        ? (t.lastEffect = e.next = e)
        : ((a = l.next), (l.next = e), (e.next = a), (t.lastEffect = e)),
      e
    );
  }
  function Wo() {
    return De().memoizedState;
  }
  function Ri(e, t, l, a) {
    var n = Fe();
    ((ee.flags |= e),
      (n.memoizedState = Ca(
        1 | t,
        { destroy: void 0 },
        l,
        a === void 0 ? null : a,
      )));
  }
  function Mi(e, t, l, a) {
    var n = De();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    ye !== null && a !== null && wu(a, ye.memoizedState.deps)
      ? (n.memoizedState = Ca(t, i, l, a))
      : ((ee.flags |= e), (n.memoizedState = Ca(1 | t, i, l, a)));
  }
  function Fo(e, t) {
    Ri(8390656, 8, e, t);
  }
  function Du(e, t) {
    Mi(2048, 8, e, t);
  }
  function w0(e) {
    ee.flags |= 4;
    var t = ee.updateQueue;
    if (t === null) ((t = Ai()), (ee.updateQueue = t), (t.events = [e]));
    else {
      var l = t.events;
      l === null ? (t.events = [e]) : l.push(e);
    }
  }
  function Io(e) {
    var t = De().memoizedState;
    return (
      w0({ ref: t, nextImpl: e }),
      function () {
        if ((he & 2) !== 0) throw Error(o(440));
        return t.impl.apply(void 0, arguments);
      }
    );
  }
  function Po(e, t) {
    return Mi(4, 2, e, t);
  }
  function ef(e, t) {
    return Mi(4, 4, e, t);
  }
  function tf(e, t) {
    if (typeof t == "function") {
      e = e();
      var l = t(e);
      return function () {
        typeof l == "function" ? l() : t(null);
      };
    }
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function lf(e, t, l) {
    ((l = l != null ? l.concat([e]) : null), Mi(4, 4, tf.bind(null, t, e), l));
  }
  function Uu() {}
  function af(e, t) {
    var l = De();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && wu(t, a[1]) ? a[0] : ((l.memoizedState = [e, t]), e);
  }
  function nf(e, t) {
    var l = De();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && wu(t, a[1])) return a[0];
    if (((a = e()), Fl)) {
      rl(!0);
      try {
        e();
      } finally {
        rl(!1);
      }
    }
    return ((l.memoizedState = [a, t]), a);
  }
  function Hu(e, t, l) {
    return l === void 0 || (($t & 1073741824) !== 0 && (ue & 261930) === 0)
      ? (e.memoizedState = t)
      : ((e.memoizedState = l), (e = sd()), (ee.lanes |= e), (jl |= e), l);
  }
  function sf(e, t, l, a) {
    return ot(l, t)
      ? l
      : za.current !== null
        ? ((e = Hu(e, l, a)), ot(e, t) || (Be = !0), e)
        : ($t & 42) === 0 || (($t & 1073741824) !== 0 && (ue & 261930) === 0)
          ? ((Be = !0), (e.memoizedState = l))
          : ((e = sd()), (ee.lanes |= e), (jl |= e), t);
  }
  function uf(e, t, l, a, n) {
    var i = G.p;
    G.p = i !== 0 && 8 > i ? i : 8;
    var c = M.T,
      d = {};
    ((M.T = d), qu(e, !1, t, l));
    try {
      var x = n(),
        E = M.S;
      if (
        (E !== null && E(d, x),
        x !== null && typeof x == "object" && typeof x.then == "function")
      ) {
        var R = y0(x, a);
        bn(e, t, R, xt(e));
      } else bn(e, t, a, xt(e));
    } catch (D) {
      bn(e, t, { then: function () {}, status: "rejected", reason: D }, xt());
    } finally {
      ((G.p = i),
        c !== null && d.types !== null && (c.types = d.types),
        (M.T = c));
    }
  }
  function E0() {}
  function Lu(e, t, l, a) {
    if (e.tag !== 5) throw Error(o(476));
    var n = cf(e).queue;
    uf(
      e,
      n,
      t,
      W,
      l === null
        ? E0
        : function () {
            return (rf(e), l(a));
          },
    );
  }
  function cf(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: W,
      baseState: W,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Wt,
        lastRenderedState: W,
      },
      next: null,
    };
    var l = {};
    return (
      (t.next = {
        memoizedState: l,
        baseState: l,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Wt,
          lastRenderedState: l,
        },
        next: null,
      }),
      (e.memoizedState = t),
      (e = e.alternate),
      e !== null && (e.memoizedState = t),
      t
    );
  }
  function rf(e) {
    var t = cf(e);
    (t.next === null && (t = e.alternate.memoizedState),
      bn(e, t.next.queue, {}, xt()));
  }
  function Bu() {
    return ke(Ln);
  }
  function of() {
    return De().memoizedState;
  }
  function ff() {
    return De().memoizedState;
  }
  function z0(e) {
    for (var t = e.return; t !== null;) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = xt();
          e = vl(l);
          var a = gl(t, e, l);
          (a !== null && (st(a, t, l), pn(a, t, l)),
            (t = { cache: hu() }),
            (e.payload = t));
          return;
      }
      t = t.return;
    }
  }
  function A0(e, t, l) {
    var a = xt();
    ((l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      _i(e)
        ? hf(t, l)
        : ((l = lu(e, t, l, a)), l !== null && (st(l, e, a), mf(l, t, a))));
  }
  function df(e, t, l) {
    var a = xt();
    bn(e, t, l, a);
  }
  function bn(e, t, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (_i(e)) hf(t, n);
    else {
      var i = e.alternate;
      if (
        e.lanes === 0 &&
        (i === null || i.lanes === 0) &&
        ((i = t.lastRenderedReducer), i !== null)
      )
        try {
          var c = t.lastRenderedState,
            d = i(c, l);
          if (((n.hasEagerState = !0), (n.eagerState = d), ot(d, c)))
            return (di(e, t, n, 0), je === null && fi(), !1);
        } catch {}
      if (((l = lu(e, t, n, a)), l !== null))
        return (st(l, e, a), mf(l, t, a), !0);
    }
    return !1;
  }
  function qu(e, t, l, a) {
    if (
      ((a = {
        lane: 2,
        revertLane: vc(),
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      _i(e))
    ) {
      if (t) throw Error(o(479));
    } else ((t = lu(e, l, a, 2)), t !== null && st(t, e, 2));
  }
  function _i(e) {
    var t = e.alternate;
    return e === ee || (t !== null && t === ee);
  }
  function hf(e, t) {
    Aa = Ei = !0;
    var l = e.pending;
    (l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
      (e.pending = t));
  }
  function mf(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      ((a &= e.pendingLanes), (l |= a), (t.lanes = l), vr(e, l));
    }
  }
  var Sn = {
    readContext: ke,
    use: Ti,
    useCallback: Re,
    useContext: Re,
    useEffect: Re,
    useImperativeHandle: Re,
    useLayoutEffect: Re,
    useInsertionEffect: Re,
    useMemo: Re,
    useReducer: Re,
    useRef: Re,
    useState: Re,
    useDebugValue: Re,
    useDeferredValue: Re,
    useTransition: Re,
    useSyncExternalStore: Re,
    useId: Re,
    useHostTransitionStatus: Re,
    useFormState: Re,
    useActionState: Re,
    useOptimistic: Re,
    useMemoCache: Re,
    useCacheRefresh: Re,
  };
  Sn.useEffectEvent = Re;
  var pf = {
      readContext: ke,
      use: Ti,
      useCallback: function (e, t) {
        return ((Fe().memoizedState = [e, t === void 0 ? null : t]), e);
      },
      useContext: ke,
      useEffect: Fo,
      useImperativeHandle: function (e, t, l) {
        ((l = l != null ? l.concat([e]) : null),
          Ri(4194308, 4, tf.bind(null, t, e), l));
      },
      useLayoutEffect: function (e, t) {
        return Ri(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        Ri(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var l = Fe();
        t = t === void 0 ? null : t;
        var a = e();
        if (Fl) {
          rl(!0);
          try {
            e();
          } finally {
            rl(!1);
          }
        }
        return ((l.memoizedState = [a, t]), a);
      },
      useReducer: function (e, t, l) {
        var a = Fe();
        if (l !== void 0) {
          var n = l(t);
          if (Fl) {
            rl(!0);
            try {
              l(t);
            } finally {
              rl(!1);
            }
          }
        } else n = t;
        return (
          (a.memoizedState = a.baseState = n),
          (e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: n,
          }),
          (a.queue = e),
          (e = e.dispatch = A0.bind(null, ee, e)),
          [a.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = Fe();
        return ((e = { current: e }), (t.memoizedState = e));
      },
      useState: function (e) {
        e = _u(e);
        var t = e.queue,
          l = df.bind(null, ee, t);
        return ((t.dispatch = l), [e.memoizedState, l]);
      },
      useDebugValue: Uu,
      useDeferredValue: function (e, t) {
        var l = Fe();
        return Hu(l, e, t);
      },
      useTransition: function () {
        var e = _u(!1);
        return (
          (e = uf.bind(null, ee, e.queue, !0, !1)),
          (Fe().memoizedState = e),
          [!1, e]
        );
      },
      useSyncExternalStore: function (e, t, l) {
        var a = ee,
          n = Fe();
        if (re) {
          if (l === void 0) throw Error(o(407));
          l = l();
        } else {
          if (((l = t()), je === null)) throw Error(o(349));
          (ue & 127) !== 0 || Uo(a, t, l);
        }
        n.memoizedState = l;
        var i = { value: l, getSnapshot: t };
        return (
          (n.queue = i),
          Fo(Lo.bind(null, a, i, e), [e]),
          (a.flags |= 2048),
          Ca(9, { destroy: void 0 }, Ho.bind(null, a, i, l, t), null),
          l
        );
      },
      useId: function () {
        var e = Fe(),
          t = je.identifierPrefix;
        if (re) {
          var l = Lt,
            a = Ht;
          ((l = (a & ~(1 << (32 - rt(a) - 1))).toString(32) + l),
            (t = "_" + t + "R_" + l),
            (l = zi++),
            0 < l && (t += "H" + l.toString(32)),
            (t += "_"));
        } else ((l = b0++), (t = "_" + t + "r_" + l.toString(32) + "_"));
        return (e.memoizedState = t);
      },
      useHostTransitionStatus: Bu,
      useFormState: ko,
      useActionState: ko,
      useOptimistic: function (e) {
        var t = Fe();
        t.memoizedState = t.baseState = e;
        var l = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (t.queue = l),
          (t = qu.bind(null, ee, !0, l)),
          (l.dispatch = t),
          [e, t]
        );
      },
      useMemoCache: Cu,
      useCacheRefresh: function () {
        return (Fe().memoizedState = z0.bind(null, ee));
      },
      useEffectEvent: function (e) {
        var t = Fe(),
          l = { impl: e };
        return (
          (t.memoizedState = l),
          function () {
            if ((he & 2) !== 0) throw Error(o(440));
            return l.impl.apply(void 0, arguments);
          }
        );
      },
    },
    Yu = {
      readContext: ke,
      use: Ti,
      useCallback: af,
      useContext: ke,
      useEffect: Du,
      useImperativeHandle: lf,
      useInsertionEffect: Po,
      useLayoutEffect: ef,
      useMemo: nf,
      useReducer: Ci,
      useRef: Wo,
      useState: function () {
        return Ci(Wt);
      },
      useDebugValue: Uu,
      useDeferredValue: function (e, t) {
        var l = De();
        return sf(l, ye.memoizedState, e, t);
      },
      useTransition: function () {
        var e = Ci(Wt)[0],
          t = De().memoizedState;
        return [typeof e == "boolean" ? e : yn(e), t];
      },
      useSyncExternalStore: Do,
      useId: of,
      useHostTransitionStatus: Bu,
      useFormState: Ko,
      useActionState: Ko,
      useOptimistic: function (e, t) {
        var l = De();
        return Yo(l, ye, e, t);
      },
      useMemoCache: Cu,
      useCacheRefresh: ff,
    };
  Yu.useEffectEvent = Io;
  var xf = {
    readContext: ke,
    use: Ti,
    useCallback: af,
    useContext: ke,
    useEffect: Du,
    useImperativeHandle: lf,
    useInsertionEffect: Po,
    useLayoutEffect: ef,
    useMemo: nf,
    useReducer: Mu,
    useRef: Wo,
    useState: function () {
      return Mu(Wt);
    },
    useDebugValue: Uu,
    useDeferredValue: function (e, t) {
      var l = De();
      return ye === null ? Hu(l, e, t) : sf(l, ye.memoizedState, e, t);
    },
    useTransition: function () {
      var e = Mu(Wt)[0],
        t = De().memoizedState;
      return [typeof e == "boolean" ? e : yn(e), t];
    },
    useSyncExternalStore: Do,
    useId: of,
    useHostTransitionStatus: Bu,
    useFormState: $o,
    useActionState: $o,
    useOptimistic: function (e, t) {
      var l = De();
      return ye !== null
        ? Yo(l, ye, e, t)
        : ((l.baseState = e), [e, l.queue.dispatch]);
    },
    useMemoCache: Cu,
    useCacheRefresh: ff,
  };
  xf.useEffectEvent = Io;
  function Gu(e, t, l, a) {
    ((t = e.memoizedState),
      (l = l(a, t)),
      (l = l == null ? t : j({}, t, l)),
      (e.memoizedState = l),
      e.lanes === 0 && (e.updateQueue.baseState = l));
  }
  var Xu = {
    enqueueSetState: function (e, t, l) {
      e = e._reactInternals;
      var a = xt(),
        n = vl(a);
      ((n.payload = t),
        l != null && (n.callback = l),
        (t = gl(e, n, a)),
        t !== null && (st(t, e, a), pn(t, e, a)));
    },
    enqueueReplaceState: function (e, t, l) {
      e = e._reactInternals;
      var a = xt(),
        n = vl(a);
      ((n.tag = 1),
        (n.payload = t),
        l != null && (n.callback = l),
        (t = gl(e, n, a)),
        t !== null && (st(t, e, a), pn(t, e, a)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var l = xt(),
        a = vl(l);
      ((a.tag = 2),
        t != null && (a.callback = t),
        (t = gl(e, a, l)),
        t !== null && (st(t, e, l), pn(t, e, l)));
    },
  };
  function vf(e, t, l, a, n, i, c) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(a, i, c)
        : t.prototype && t.prototype.isPureReactComponent
          ? !un(l, a) || !un(n, i)
          : !0
    );
  }
  function gf(e, t, l, a) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(l, a),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(l, a),
      t.state !== e && Xu.enqueueReplaceState(t, t.state, null));
  }
  function Il(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t) a !== "ref" && (l[a] = t[a]);
    }
    if ((e = e.defaultProps)) {
      l === t && (l = j({}, l));
      for (var n in e) l[n] === void 0 && (l[n] = e[n]);
    }
    return l;
  }
  function yf(e) {
    oi(e);
  }
  function bf(e) {
    console.error(e);
  }
  function Sf(e) {
    oi(e);
  }
  function Oi(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  function Nf(e, t, l) {
    try {
      var a = e.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null,
      });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function Vu(e, t, l) {
    return (
      (l = vl(l)),
      (l.tag = 3),
      (l.payload = { element: null }),
      (l.callback = function () {
        Oi(e, t);
      }),
      l
    );
  }
  function jf(e) {
    return ((e = vl(e)), (e.tag = 3), e);
  }
  function wf(e, t, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      ((e.payload = function () {
        return n(i);
      }),
        (e.callback = function () {
          Nf(t, l, a);
        }));
    }
    var c = l.stateNode;
    c !== null &&
      typeof c.componentDidCatch == "function" &&
      (e.callback = function () {
        (Nf(t, l, a),
          typeof n != "function" &&
            (wl === null ? (wl = new Set([this])) : wl.add(this)));
        var d = a.stack;
        this.componentDidCatch(a.value, {
          componentStack: d !== null ? d : "",
        });
      });
  }
  function T0(e, t, l, a, n) {
    if (
      ((l.flags |= 32768),
      a !== null && typeof a == "object" && typeof a.then == "function")
    ) {
      if (
        ((t = l.alternate),
        t !== null && Sa(t, l, n, !0),
        (l = dt.current),
        l !== null)
      ) {
        switch (l.tag) {
          case 31:
          case 13:
            return (
              zt === null ? Zi() : l.alternate === null && Me === 0 && (Me = 3),
              (l.flags &= -257),
              (l.flags |= 65536),
              (l.lanes = n),
              a === bi
                ? (l.flags |= 16384)
                : ((t = l.updateQueue),
                  t === null ? (l.updateQueue = new Set([a])) : t.add(a),
                  mc(e, a, n)),
              !1
            );
          case 22:
            return (
              (l.flags |= 65536),
              a === bi
                ? (l.flags |= 16384)
                : ((t = l.updateQueue),
                  t === null
                    ? ((t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([a]),
                      }),
                      (l.updateQueue = t))
                    : ((l = t.retryQueue),
                      l === null ? (t.retryQueue = new Set([a])) : l.add(a)),
                  mc(e, a, n)),
              !1
            );
        }
        throw Error(o(435, l.tag));
      }
      return (mc(e, a, n), Zi(), !1);
    }
    if (re)
      return (
        (t = dt.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = n),
            a !== cu && ((e = Error(o(422), { cause: a })), on(Nt(e, l))))
          : (a !== cu && ((t = Error(o(423), { cause: a })), on(Nt(t, l))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (n &= -n),
            (e.lanes |= n),
            (a = Nt(a, l)),
            (n = Vu(e.stateNode, a, n)),
            yu(e, n),
            Me !== 4 && (Me = 2)),
        !1
      );
    var i = Error(o(520), { cause: a });
    if (
      ((i = Nt(i, l)),
      Cn === null ? (Cn = [i]) : Cn.push(i),
      Me !== 4 && (Me = 2),
      t === null)
    )
      return !0;
    ((a = Nt(a, l)), (l = t));
    do {
      switch (l.tag) {
        case 3:
          return (
            (l.flags |= 65536),
            (e = n & -n),
            (l.lanes |= e),
            (e = Vu(l.stateNode, a, e)),
            yu(l, e),
            !1
          );
        case 1:
          if (
            ((t = l.type),
            (i = l.stateNode),
            (l.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == "function" ||
                (i !== null &&
                  typeof i.componentDidCatch == "function" &&
                  (wl === null || !wl.has(i)))))
          )
            return (
              (l.flags |= 65536),
              (n &= -n),
              (l.lanes |= n),
              (n = jf(n)),
              wf(n, e, l, a),
              yu(l, n),
              !1
            );
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Qu = Error(o(461)),
    Be = !1;
  function Ke(e, t, l, a) {
    t.child = e === null ? Ao(t, null, l, a) : Wl(t, e.child, l, a);
  }
  function Ef(e, t, l, a, n) {
    l = l.render;
    var i = t.ref;
    if ("ref" in a) {
      var c = {};
      for (var d in a) d !== "ref" && (c[d] = a[d]);
    } else c = a;
    return (
      kl(t),
      (a = Eu(e, t, l, c, i, n)),
      (d = zu()),
      e !== null && !Be
        ? (Au(e, t, n), Ft(e, t, n))
        : (re && d && su(t), (t.flags |= 1), Ke(e, t, a, n), t.child)
    );
  }
  function zf(e, t, l, a, n) {
    if (e === null) {
      var i = l.type;
      return typeof i == "function" &&
        !au(i) &&
        i.defaultProps === void 0 &&
        l.compare === null
        ? ((t.tag = 15), (t.type = i), Af(e, t, i, a, n))
        : ((e = mi(l.type, null, a, t, t.mode, n)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((i = e.child), !Iu(e, n))) {
      var c = i.memoizedProps;
      if (
        ((l = l.compare), (l = l !== null ? l : un), l(c, a) && e.ref === t.ref)
      )
        return Ft(e, t, n);
    }
    return (
      (t.flags |= 1),
      (e = Zt(i, a)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function Af(e, t, l, a, n) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (un(i, a) && e.ref === t.ref)
        if (((Be = !1), (t.pendingProps = a = i), Iu(e, n)))
          (e.flags & 131072) !== 0 && (Be = !0);
        else return ((t.lanes = e.lanes), Ft(e, t, n));
    }
    return Zu(e, t, l, a, n);
  }
  function Tf(e, t, l, a) {
    var n = a.children,
      i = e !== null ? e.memoizedState : null;
    if (
      (e === null &&
        t.stateNode === null &&
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      a.mode === "hidden")
    ) {
      if ((t.flags & 128) !== 0) {
        if (((i = i !== null ? i.baseLanes | l : l), e !== null)) {
          for (a = t.child = e.child, n = 0; a !== null;)
            ((n = n | a.lanes | a.childLanes), (a = a.sibling));
          a = n & ~i;
        } else ((a = 0), (t.child = null));
        return Cf(e, t, i, l, a);
      }
      if ((l & 536870912) !== 0)
        ((t.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && gi(t, i !== null ? i.cachePool : null),
          i !== null ? Ro(t, i) : Su(),
          Mo(t));
      else
        return (
          (a = t.lanes = 536870912),
          Cf(e, t, i !== null ? i.baseLanes | l : l, l, a)
        );
    } else
      i !== null
        ? (gi(t, i.cachePool), Ro(t, i), bl(), (t.memoizedState = null))
        : (e !== null && gi(t, null), Su(), bl());
    return (Ke(e, t, n, l), t.child);
  }
  function Nn(e, t) {
    return (
      (e !== null && e.tag === 22) ||
        t.stateNode !== null ||
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      t.sibling
    );
  }
  function Cf(e, t, l, a, n) {
    var i = pu();
    return (
      (i = i === null ? null : { parent: He._currentValue, pool: i }),
      (t.memoizedState = { baseLanes: l, cachePool: i }),
      e !== null && gi(t, null),
      Su(),
      Mo(t),
      e !== null && Sa(e, t, a, !0),
      (t.childLanes = n),
      null
    );
  }
  function Di(e, t) {
    return (
      (t = Hi({ mode: t.mode, children: t.children }, e.mode)),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function Rf(e, t, l) {
    return (
      Wl(t, e.child, null, l),
      (e = Di(t, t.pendingProps)),
      (e.flags |= 2),
      ht(t),
      (t.memoizedState = null),
      e
    );
  }
  function C0(e, t, l) {
    var a = t.pendingProps,
      n = (t.flags & 128) !== 0;
    if (((t.flags &= -129), e === null)) {
      if (re) {
        if (a.mode === "hidden")
          return ((e = Di(t, a)), (t.lanes = 536870912), Nn(null, e));
        if (
          (ju(t),
          (e = we)
            ? ((e = Xd(e, Et)),
              (e = e !== null && e.data === "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: dl !== null ? { id: Ht, overflow: Lt } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = fo(e)),
                (l.return = t),
                (t.child = l),
                (Ze = t),
                (we = null)))
            : (e = null),
          e === null)
        )
          throw ml(t);
        return ((t.lanes = 536870912), null);
      }
      return Di(t, a);
    }
    var i = e.memoizedState;
    if (i !== null) {
      var c = i.dehydrated;
      if ((ju(t), n))
        if (t.flags & 256) ((t.flags &= -257), (t = Rf(e, t, l)));
        else if (t.memoizedState !== null)
          ((t.child = e.child), (t.flags |= 128), (t = null));
        else throw Error(o(558));
      else if (
        (Be || Sa(e, t, l, !1), (n = (l & e.childLanes) !== 0), Be || n)
      ) {
        if (
          ((a = je),
          a !== null && ((c = gr(a, l)), c !== 0 && c !== i.retryLane))
        )
          throw ((i.retryLane = c), Xl(e, c), st(a, e, c), Qu);
        (Zi(), (t = Rf(e, t, l)));
      } else
        ((e = i.treeContext),
          (we = At(c.nextSibling)),
          (Ze = t),
          (re = !0),
          (hl = null),
          (Et = !1),
          e !== null && po(t, e),
          (t = Di(t, a)),
          (t.flags |= 4096));
      return t;
    }
    return (
      (e = Zt(e.child, { mode: a.mode, children: a.children })),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function Ui(e, t) {
    var l = t.ref;
    if (l === null) e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object") throw Error(o(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Zu(e, t, l, a, n) {
    return (
      kl(t),
      (l = Eu(e, t, l, a, void 0, n)),
      (a = zu()),
      e !== null && !Be
        ? (Au(e, t, n), Ft(e, t, n))
        : (re && a && su(t), (t.flags |= 1), Ke(e, t, l, n), t.child)
    );
  }
  function Mf(e, t, l, a, n, i) {
    return (
      kl(t),
      (t.updateQueue = null),
      (l = Oo(t, a, l, n)),
      _o(e),
      (a = zu()),
      e !== null && !Be
        ? (Au(e, t, i), Ft(e, t, i))
        : (re && a && su(t), (t.flags |= 1), Ke(e, t, l, i), t.child)
    );
  }
  function _f(e, t, l, a, n) {
    if ((kl(t), t.stateNode === null)) {
      var i = va,
        c = l.contextType;
      (typeof c == "object" && c !== null && (i = ke(c)),
        (i = new l(a, i)),
        (t.memoizedState =
          i.state !== null && i.state !== void 0 ? i.state : null),
        (i.updater = Xu),
        (t.stateNode = i),
        (i._reactInternals = t),
        (i = t.stateNode),
        (i.props = a),
        (i.state = t.memoizedState),
        (i.refs = {}),
        vu(t),
        (c = l.contextType),
        (i.context = typeof c == "object" && c !== null ? ke(c) : va),
        (i.state = t.memoizedState),
        (c = l.getDerivedStateFromProps),
        typeof c == "function" && (Gu(t, l, c, a), (i.state = t.memoizedState)),
        typeof l.getDerivedStateFromProps == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function" ||
          (typeof i.UNSAFE_componentWillMount != "function" &&
            typeof i.componentWillMount != "function") ||
          ((c = i.state),
          typeof i.componentWillMount == "function" && i.componentWillMount(),
          typeof i.UNSAFE_componentWillMount == "function" &&
            i.UNSAFE_componentWillMount(),
          c !== i.state && Xu.enqueueReplaceState(i, i.state, null),
          vn(t, a, i, n),
          xn(),
          (i.state = t.memoizedState)),
        typeof i.componentDidMount == "function" && (t.flags |= 4194308),
        (a = !0));
    } else if (e === null) {
      i = t.stateNode;
      var d = t.memoizedProps,
        x = Il(l, d);
      i.props = x;
      var E = i.context,
        R = l.contextType;
      ((c = va), typeof R == "object" && R !== null && (c = ke(R)));
      var D = l.getDerivedStateFromProps;
      ((R =
        typeof D == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function"),
        (d = t.pendingProps !== d),
        R ||
          (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
            typeof i.componentWillReceiveProps != "function") ||
          ((d || E !== c) && gf(t, i, a, c)),
        (xl = !1));
      var z = t.memoizedState;
      ((i.state = z),
        vn(t, a, i, n),
        xn(),
        (E = t.memoizedState),
        d || z !== E || xl
          ? (typeof D == "function" && (Gu(t, l, D, a), (E = t.memoizedState)),
            (x = xl || vf(t, l, x, a, z, E, c))
              ? (R ||
                  (typeof i.UNSAFE_componentWillMount != "function" &&
                    typeof i.componentWillMount != "function") ||
                  (typeof i.componentWillMount == "function" &&
                    i.componentWillMount(),
                  typeof i.UNSAFE_componentWillMount == "function" &&
                    i.UNSAFE_componentWillMount()),
                typeof i.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof i.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = a),
                (t.memoizedState = E)),
            (i.props = a),
            (i.state = E),
            (i.context = c),
            (a = x))
          : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
            (a = !1)));
    } else {
      ((i = t.stateNode),
        gu(e, t),
        (c = t.memoizedProps),
        (R = Il(l, c)),
        (i.props = R),
        (D = t.pendingProps),
        (z = i.context),
        (E = l.contextType),
        (x = va),
        typeof E == "object" && E !== null && (x = ke(E)),
        (d = l.getDerivedStateFromProps),
        (E =
          typeof d == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function") ||
          (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
            typeof i.componentWillReceiveProps != "function") ||
          ((c !== D || z !== x) && gf(t, i, a, x)),
        (xl = !1),
        (z = t.memoizedState),
        (i.state = z),
        vn(t, a, i, n),
        xn());
      var T = t.memoizedState;
      c !== D ||
      z !== T ||
      xl ||
      (e !== null && e.dependencies !== null && xi(e.dependencies))
        ? (typeof d == "function" && (Gu(t, l, d, a), (T = t.memoizedState)),
          (R =
            xl ||
            vf(t, l, R, a, z, T, x) ||
            (e !== null && e.dependencies !== null && xi(e.dependencies)))
            ? (E ||
                (typeof i.UNSAFE_componentWillUpdate != "function" &&
                  typeof i.componentWillUpdate != "function") ||
                (typeof i.componentWillUpdate == "function" &&
                  i.componentWillUpdate(a, T, x),
                typeof i.UNSAFE_componentWillUpdate == "function" &&
                  i.UNSAFE_componentWillUpdate(a, T, x)),
              typeof i.componentDidUpdate == "function" && (t.flags |= 4),
              typeof i.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof i.componentDidUpdate != "function" ||
                (c === e.memoizedProps && z === e.memoizedState) ||
                (t.flags |= 4),
              typeof i.getSnapshotBeforeUpdate != "function" ||
                (c === e.memoizedProps && z === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = a),
              (t.memoizedState = T)),
          (i.props = a),
          (i.state = T),
          (i.context = x),
          (a = R))
        : (typeof i.componentDidUpdate != "function" ||
            (c === e.memoizedProps && z === e.memoizedState) ||
            (t.flags |= 4),
          typeof i.getSnapshotBeforeUpdate != "function" ||
            (c === e.memoizedProps && z === e.memoizedState) ||
            (t.flags |= 1024),
          (a = !1));
    }
    return (
      (i = a),
      Ui(e, t),
      (a = (t.flags & 128) !== 0),
      i || a
        ? ((i = t.stateNode),
          (l =
            a && typeof l.getDerivedStateFromError != "function"
              ? null
              : i.render()),
          (t.flags |= 1),
          e !== null && a
            ? ((t.child = Wl(t, e.child, null, n)),
              (t.child = Wl(t, null, l, n)))
            : Ke(e, t, l, n),
          (t.memoizedState = i.state),
          (e = t.child))
        : (e = Ft(e, t, n)),
      e
    );
  }
  function Of(e, t, l, a) {
    return (Ql(), (t.flags |= 256), Ke(e, t, l, a), t.child);
  }
  var ku = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Ku(e) {
    return { baseLanes: e, cachePool: So() };
  }
  function Ju(e, t, l) {
    return ((e = e !== null ? e.childLanes & ~l : 0), t && (e |= pt), e);
  }
  function Df(e, t, l) {
    var a = t.pendingProps,
      n = !1,
      i = (t.flags & 128) !== 0,
      c;
    if (
      ((c = i) ||
        (c =
          e !== null && e.memoizedState === null ? !1 : (Oe.current & 2) !== 0),
      c && ((n = !0), (t.flags &= -129)),
      (c = (t.flags & 32) !== 0),
      (t.flags &= -33),
      e === null)
    ) {
      if (re) {
        if (
          (n ? yl(t) : bl(),
          (e = we)
            ? ((e = Xd(e, Et)),
              (e = e !== null && e.data !== "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: dl !== null ? { id: Ht, overflow: Lt } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = fo(e)),
                (l.return = t),
                (t.child = l),
                (Ze = t),
                (we = null)))
            : (e = null),
          e === null)
        )
          throw ml(t);
        return (Rc(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
      }
      var d = a.children;
      return (
        (a = a.fallback),
        n
          ? (bl(),
            (n = t.mode),
            (d = Hi({ mode: "hidden", children: d }, n)),
            (a = Vl(a, n, l, null)),
            (d.return = t),
            (a.return = t),
            (d.sibling = a),
            (t.child = d),
            (a = t.child),
            (a.memoizedState = Ku(l)),
            (a.childLanes = Ju(e, c, l)),
            (t.memoizedState = ku),
            Nn(null, a))
          : (yl(t), $u(t, d))
      );
    }
    var x = e.memoizedState;
    if (x !== null && ((d = x.dehydrated), d !== null)) {
      if (i)
        t.flags & 256
          ? (yl(t), (t.flags &= -257), (t = Wu(e, t, l)))
          : t.memoizedState !== null
            ? (bl(), (t.child = e.child), (t.flags |= 128), (t = null))
            : (bl(),
              (d = a.fallback),
              (n = t.mode),
              (a = Hi({ mode: "visible", children: a.children }, n)),
              (d = Vl(d, n, l, null)),
              (d.flags |= 2),
              (a.return = t),
              (d.return = t),
              (a.sibling = d),
              (t.child = a),
              Wl(t, e.child, null, l),
              (a = t.child),
              (a.memoizedState = Ku(l)),
              (a.childLanes = Ju(e, c, l)),
              (t.memoizedState = ku),
              (t = Nn(null, a)));
      else if ((yl(t), Rc(d))) {
        if (((c = d.nextSibling && d.nextSibling.dataset), c)) var E = c.dgst;
        ((c = E),
          (a = Error(o(419))),
          (a.stack = ""),
          (a.digest = c),
          on({ value: a, source: null, stack: null }),
          (t = Wu(e, t, l)));
      } else if (
        (Be || Sa(e, t, l, !1), (c = (l & e.childLanes) !== 0), Be || c)
      ) {
        if (
          ((c = je),
          c !== null && ((a = gr(c, l)), a !== 0 && a !== x.retryLane))
        )
          throw ((x.retryLane = a), Xl(e, a), st(c, e, a), Qu);
        (Cc(d) || Zi(), (t = Wu(e, t, l)));
      } else
        Cc(d)
          ? ((t.flags |= 192), (t.child = e.child), (t = null))
          : ((e = x.treeContext),
            (we = At(d.nextSibling)),
            (Ze = t),
            (re = !0),
            (hl = null),
            (Et = !1),
            e !== null && po(t, e),
            (t = $u(t, a.children)),
            (t.flags |= 4096));
      return t;
    }
    return n
      ? (bl(),
        (d = a.fallback),
        (n = t.mode),
        (x = e.child),
        (E = x.sibling),
        (a = Zt(x, { mode: "hidden", children: a.children })),
        (a.subtreeFlags = x.subtreeFlags & 65011712),
        E !== null ? (d = Zt(E, d)) : ((d = Vl(d, n, l, null)), (d.flags |= 2)),
        (d.return = t),
        (a.return = t),
        (a.sibling = d),
        (t.child = a),
        Nn(null, a),
        (a = t.child),
        (d = e.child.memoizedState),
        d === null
          ? (d = Ku(l))
          : ((n = d.cachePool),
            n !== null
              ? ((x = He._currentValue),
                (n = n.parent !== x ? { parent: x, pool: x } : n))
              : (n = So()),
            (d = { baseLanes: d.baseLanes | l, cachePool: n })),
        (a.memoizedState = d),
        (a.childLanes = Ju(e, c, l)),
        (t.memoizedState = ku),
        Nn(e.child, a))
      : (yl(t),
        (l = e.child),
        (e = l.sibling),
        (l = Zt(l, { mode: "visible", children: a.children })),
        (l.return = t),
        (l.sibling = null),
        e !== null &&
          ((c = t.deletions),
          c === null ? ((t.deletions = [e]), (t.flags |= 16)) : c.push(e)),
        (t.child = l),
        (t.memoizedState = null),
        l);
  }
  function $u(e, t) {
    return (
      (t = Hi({ mode: "visible", children: t }, e.mode)),
      (t.return = e),
      (e.child = t)
    );
  }
  function Hi(e, t) {
    return ((e = ft(22, e, null, t)), (e.lanes = 0), e);
  }
  function Wu(e, t, l) {
    return (
      Wl(t, e.child, null, l),
      (e = $u(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function Uf(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    (a !== null && (a.lanes |= t), fu(e.return, t, l));
  }
  function Fu(e, t, l, a, n, i) {
    var c = e.memoizedState;
    c === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: a,
          tail: l,
          tailMode: n,
          treeForkCount: i,
        })
      : ((c.isBackwards = t),
        (c.rendering = null),
        (c.renderingStartTime = 0),
        (c.last = a),
        (c.tail = l),
        (c.tailMode = n),
        (c.treeForkCount = i));
  }
  function Hf(e, t, l) {
    var a = t.pendingProps,
      n = a.revealOrder,
      i = a.tail;
    a = a.children;
    var c = Oe.current,
      d = (c & 2) !== 0;
    if (
      (d ? ((c = (c & 1) | 2), (t.flags |= 128)) : (c &= 1),
      X(Oe, c),
      Ke(e, t, a, l),
      (a = re ? rn : 0),
      !d && e !== null && (e.flags & 128) !== 0)
    )
      e: for (e = t.child; e !== null;) {
        if (e.tag === 13) e.memoizedState !== null && Uf(e, l, t);
        else if (e.tag === 19) Uf(e, l, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    switch (n) {
      case "forwards":
        for (l = t.child, n = null; l !== null;)
          ((e = l.alternate),
            e !== null && wi(e) === null && (n = l),
            (l = l.sibling));
        ((l = n),
          l === null
            ? ((n = t.child), (t.child = null))
            : ((n = l.sibling), (l.sibling = null)),
          Fu(t, !1, n, l, i, a));
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (l = null, n = t.child, t.child = null; n !== null;) {
          if (((e = n.alternate), e !== null && wi(e) === null)) {
            t.child = n;
            break;
          }
          ((e = n.sibling), (n.sibling = l), (l = n), (n = e));
        }
        Fu(t, !0, l, null, i, a);
        break;
      case "together":
        Fu(t, !1, null, null, void 0, a);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Ft(e, t, l) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (jl |= t.lanes),
      (l & t.childLanes) === 0)
    )
      if (e !== null) {
        if ((Sa(e, t, l, !1), (l & t.childLanes) === 0)) return null;
      } else return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (
        e = t.child, l = Zt(e, e.pendingProps), t.child = l, l.return = t;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (l = l.sibling = Zt(e, e.pendingProps)),
          (l.return = t));
      l.sibling = null;
    }
    return t.child;
  }
  function Iu(e, t) {
    return (e.lanes & t) !== 0
      ? !0
      : ((e = e.dependencies), !!(e !== null && xi(e)));
  }
  function R0(e, t, l) {
    switch (t.tag) {
      case 3:
        (We(t, t.stateNode.containerInfo),
          pl(t, He, e.memoizedState.cache),
          Ql());
        break;
      case 27:
      case 5:
        Ka(t);
        break;
      case 4:
        We(t, t.stateNode.containerInfo);
        break;
      case 10:
        pl(t, t.type, t.memoizedProps.value);
        break;
      case 31:
        if (t.memoizedState !== null) return ((t.flags |= 128), ju(t), null);
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null)
          return a.dehydrated !== null
            ? (yl(t), (t.flags |= 128), null)
            : (l & t.child.childLanes) !== 0
              ? Df(e, t, l)
              : (yl(t), (e = Ft(e, t, l)), e !== null ? e.sibling : null);
        yl(t);
        break;
      case 19:
        var n = (e.flags & 128) !== 0;
        if (
          ((a = (l & t.childLanes) !== 0),
          a || (Sa(e, t, l, !1), (a = (l & t.childLanes) !== 0)),
          n)
        ) {
          if (a) return Hf(e, t, l);
          t.flags |= 128;
        }
        if (
          ((n = t.memoizedState),
          n !== null &&
            ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
          X(Oe, Oe.current),
          a)
        )
          break;
        return null;
      case 22:
        return ((t.lanes = 0), Tf(e, t, l, t.pendingProps));
      case 24:
        pl(t, He, e.memoizedState.cache);
    }
    return Ft(e, t, l);
  }
  function Lf(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps) Be = !0;
      else {
        if (!Iu(e, l) && (t.flags & 128) === 0) return ((Be = !1), R0(e, t, l));
        Be = (e.flags & 131072) !== 0;
      }
    else ((Be = !1), re && (t.flags & 1048576) !== 0 && mo(t, rn, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (((e = Jl(t.elementType)), (t.type = e), typeof e == "function"))
            au(e)
              ? ((a = Il(e, a)), (t.tag = 1), (t = _f(null, t, e, a, l)))
              : ((t.tag = 0), (t = Zu(null, t, e, a, l)));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === le) {
                ((t.tag = 11), (t = Ef(null, t, e, a, l)));
                break e;
              } else if (n === F) {
                ((t.tag = 14), (t = zf(null, t, e, a, l)));
                break e;
              }
            }
            throw ((t = Gt(e) || e), Error(o(306, t, "")));
          }
        }
        return t;
      case 0:
        return Zu(e, t, t.type, t.pendingProps, l);
      case 1:
        return ((a = t.type), (n = Il(a, t.pendingProps)), _f(e, t, a, n, l));
      case 3:
        e: {
          if ((We(t, t.stateNode.containerInfo), e === null))
            throw Error(o(387));
          a = t.pendingProps;
          var i = t.memoizedState;
          ((n = i.element), gu(e, t), vn(t, a, null, l));
          var c = t.memoizedState;
          if (
            ((a = c.cache),
            pl(t, He, a),
            a !== i.cache && du(t, [He], l, !0),
            xn(),
            (a = c.element),
            i.isDehydrated)
          )
            if (
              ((i = { element: a, isDehydrated: !1, cache: c.cache }),
              (t.updateQueue.baseState = i),
              (t.memoizedState = i),
              t.flags & 256)
            ) {
              t = Of(e, t, a, l);
              break e;
            } else if (a !== n) {
              ((n = Nt(Error(o(424)), t)), on(n), (t = Of(e, t, a, l)));
              break e;
            } else
              for (
                e = t.stateNode.containerInfo,
                  e.nodeType === 9
                    ? (e = e.body)
                    : (e = e.nodeName === "HTML" ? e.ownerDocument.body : e),
                  we = At(e.firstChild),
                  Ze = t,
                  re = !0,
                  hl = null,
                  Et = !0,
                  l = Ao(t, null, a, l),
                  t.child = l;
                l;
              )
                ((l.flags = (l.flags & -3) | 4096), (l = l.sibling));
          else {
            if ((Ql(), a === n)) {
              t = Ft(e, t, l);
              break e;
            }
            Ke(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return (
          Ui(e, t),
          e === null
            ? (l = Jd(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = l)
              : re ||
                ((l = t.type),
                (e = t.pendingProps),
                (a = Ii(ae.current).createElement(l)),
                (a[Qe] = t),
                (a[et] = e),
                Je(a, l, e),
                Xe(a),
                (t.stateNode = a))
            : (t.memoizedState = Jd(
                t.type,
                e.memoizedProps,
                t.pendingProps,
                e.memoizedState,
              )),
          null
        );
      case 27:
        return (
          Ka(t),
          e === null &&
            re &&
            ((a = t.stateNode = Zd(t.type, t.pendingProps, ae.current)),
            (Ze = t),
            (Et = !0),
            (n = we),
            Tl(t.type) ? ((Mc = n), (we = At(a.firstChild))) : (we = n)),
          Ke(e, t, t.pendingProps.children, l),
          Ui(e, t),
          e === null && (t.flags |= 4194304),
          t.child
        );
      case 5:
        return (
          e === null &&
            re &&
            ((n = a = we) &&
              ((a = sp(a, t.type, t.pendingProps, Et)),
              a !== null
                ? ((t.stateNode = a),
                  (Ze = t),
                  (we = At(a.firstChild)),
                  (Et = !1),
                  (n = !0))
                : (n = !1)),
            n || ml(t)),
          Ka(t),
          (n = t.type),
          (i = t.pendingProps),
          (c = e !== null ? e.memoizedProps : null),
          (a = i.children),
          zc(n, i) ? (a = null) : c !== null && zc(n, c) && (t.flags |= 32),
          t.memoizedState !== null &&
            ((n = Eu(e, t, S0, null, null, l)), (Ln._currentValue = n)),
          Ui(e, t),
          Ke(e, t, a, l),
          t.child
        );
      case 6:
        return (
          e === null &&
            re &&
            ((e = l = we) &&
              ((l = up(l, t.pendingProps, Et)),
              l !== null
                ? ((t.stateNode = l), (Ze = t), (we = null), (e = !0))
                : (e = !1)),
            e || ml(t)),
          null
        );
      case 13:
        return Df(e, t, l);
      case 4:
        return (
          We(t, t.stateNode.containerInfo),
          (a = t.pendingProps),
          e === null ? (t.child = Wl(t, null, a, l)) : Ke(e, t, a, l),
          t.child
        );
      case 11:
        return Ef(e, t, t.type, t.pendingProps, l);
      case 7:
        return (Ke(e, t, t.pendingProps, l), t.child);
      case 8:
        return (Ke(e, t, t.pendingProps.children, l), t.child);
      case 12:
        return (Ke(e, t, t.pendingProps.children, l), t.child);
      case 10:
        return (
          (a = t.pendingProps),
          pl(t, t.type, a.value),
          Ke(e, t, a.children, l),
          t.child
        );
      case 9:
        return (
          (n = t.type._context),
          (a = t.pendingProps.children),
          kl(t),
          (n = ke(n)),
          (a = a(n)),
          (t.flags |= 1),
          Ke(e, t, a, l),
          t.child
        );
      case 14:
        return zf(e, t, t.type, t.pendingProps, l);
      case 15:
        return Af(e, t, t.type, t.pendingProps, l);
      case 19:
        return Hf(e, t, l);
      case 31:
        return C0(e, t, l);
      case 22:
        return Tf(e, t, l, t.pendingProps);
      case 24:
        return (
          kl(t),
          (a = ke(He)),
          e === null
            ? ((n = pu()),
              n === null &&
                ((n = je),
                (i = hu()),
                (n.pooledCache = i),
                i.refCount++,
                i !== null && (n.pooledCacheLanes |= l),
                (n = i)),
              (t.memoizedState = { parent: a, cache: n }),
              vu(t),
              pl(t, He, n))
            : ((e.lanes & l) !== 0 && (gu(e, t), vn(t, null, null, l), xn()),
              (n = e.memoizedState),
              (i = t.memoizedState),
              n.parent !== a
                ? ((n = { parent: a, cache: a }),
                  (t.memoizedState = n),
                  t.lanes === 0 &&
                    (t.memoizedState = t.updateQueue.baseState = n),
                  pl(t, He, a))
                : ((a = i.cache),
                  pl(t, He, a),
                  a !== n.cache && du(t, [He], l, !0))),
          Ke(e, t, t.pendingProps.children, l),
          t.child
        );
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function It(e) {
    e.flags |= 4;
  }
  function Pu(e, t, l, a, n) {
    if (((t = (e.mode & 32) !== 0) && (t = !1), t)) {
      if (((e.flags |= 16777216), (n & 335544128) === n))
        if (e.stateNode.complete) e.flags |= 8192;
        else if (od()) e.flags |= 8192;
        else throw (($l = bi), xu);
    } else e.flags &= -16777217;
  }
  function Bf(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (((e.flags |= 16777216), !Pd(t)))
      if (od()) e.flags |= 8192;
      else throw (($l = bi), xu);
  }
  function Li(e, t) {
    (t !== null && (e.flags |= 4),
      e.flags & 16384 &&
        ((t = e.tag !== 22 ? pr() : 536870912), (e.lanes |= t), (Oa |= t)));
  }
  function jn(e, t) {
    if (!re)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var l = null; t !== null;)
            (t.alternate !== null && (l = t), (t = t.sibling));
          l === null ? (e.tail = null) : (l.sibling = null);
          break;
        case "collapsed":
          l = e.tail;
          for (var a = null; l !== null;)
            (l.alternate !== null && (a = l), (l = l.sibling));
          a === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (a.sibling = null);
      }
  }
  function Ee(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      l = 0,
      a = 0;
    if (t)
      for (var n = e.child; n !== null;)
        ((l |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags & 65011712),
          (a |= n.flags & 65011712),
          (n.return = e),
          (n = n.sibling));
    else
      for (n = e.child; n !== null;)
        ((l |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags),
          (a |= n.flags),
          (n.return = e),
          (n = n.sibling));
    return ((e.subtreeFlags |= a), (e.childLanes = l), t);
  }
  function M0(e, t, l) {
    var a = t.pendingProps;
    switch ((uu(t), t.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (Ee(t), null);
      case 1:
        return (Ee(t), null);
      case 3:
        return (
          (l = t.stateNode),
          (a = null),
          e !== null && (a = e.memoizedState.cache),
          t.memoizedState.cache !== a && (t.flags |= 2048),
          Jt(He),
          _e(),
          l.pendingContext &&
            ((l.context = l.pendingContext), (l.pendingContext = null)),
          (e === null || e.child === null) &&
            (ba(t)
              ? It(t)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), ru())),
          Ee(t),
          null
        );
      case 26:
        var n = t.type,
          i = t.memoizedState;
        return (
          e === null
            ? (It(t),
              i !== null ? (Ee(t), Bf(t, i)) : (Ee(t), Pu(t, n, null, a, l)))
            : i
              ? i !== e.memoizedState
                ? (It(t), Ee(t), Bf(t, i))
                : (Ee(t), (t.flags &= -16777217))
              : ((e = e.memoizedProps),
                e !== a && It(t),
                Ee(t),
                Pu(t, n, e, a, l)),
          null
        );
      case 27:
        if (
          (Jn(t),
          (l = ae.current),
          (n = t.type),
          e !== null && t.stateNode != null)
        )
          e.memoizedProps !== a && It(t);
        else {
          if (!a) {
            if (t.stateNode === null) throw Error(o(166));
            return (Ee(t), null);
          }
          ((e = k.current),
            ba(t) ? xo(t) : ((e = Zd(n, a, l)), (t.stateNode = e), It(t)));
        }
        return (Ee(t), null);
      case 5:
        if ((Jn(t), (n = t.type), e !== null && t.stateNode != null))
          e.memoizedProps !== a && It(t);
        else {
          if (!a) {
            if (t.stateNode === null) throw Error(o(166));
            return (Ee(t), null);
          }
          if (((i = k.current), ba(t))) xo(t);
          else {
            var c = Ii(ae.current);
            switch (i) {
              case 1:
                i = c.createElementNS("http://www.w3.org/2000/svg", n);
                break;
              case 2:
                i = c.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                break;
              default:
                switch (n) {
                  case "svg":
                    i = c.createElementNS("http://www.w3.org/2000/svg", n);
                    break;
                  case "math":
                    i = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n,
                    );
                    break;
                  case "script":
                    ((i = c.createElement("div")),
                      (i.innerHTML = "<script><\/script>"),
                      (i = i.removeChild(i.firstChild)));
                    break;
                  case "select":
                    ((i =
                      typeof a.is == "string"
                        ? c.createElement("select", { is: a.is })
                        : c.createElement("select")),
                      a.multiple
                        ? (i.multiple = !0)
                        : a.size && (i.size = a.size));
                    break;
                  default:
                    i =
                      typeof a.is == "string"
                        ? c.createElement(n, { is: a.is })
                        : c.createElement(n);
                }
            }
            ((i[Qe] = t), (i[et] = a));
            e: for (c = t.child; c !== null;) {
              if (c.tag === 5 || c.tag === 6) i.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                ((c.child.return = c), (c = c.child));
                continue;
              }
              if (c === t) break e;
              for (; c.sibling === null;) {
                if (c.return === null || c.return === t) break e;
                c = c.return;
              }
              ((c.sibling.return = c.return), (c = c.sibling));
            }
            t.stateNode = i;
            e: switch ((Je(i, n, a), n)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && It(t);
          }
        }
        return (
          Ee(t),
          Pu(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, l),
          null
        );
      case 6:
        if (e && t.stateNode != null) e.memoizedProps !== a && It(t);
        else {
          if (typeof a != "string" && t.stateNode === null) throw Error(o(166));
          if (((e = ae.current), ba(t))) {
            if (
              ((e = t.stateNode),
              (l = t.memoizedProps),
              (a = null),
              (n = Ze),
              n !== null)
            )
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            ((e[Qe] = t),
              (e = !!(
                e.nodeValue === l ||
                (a !== null && a.suppressHydrationWarning === !0) ||
                Dd(e.nodeValue, l)
              )),
              e || ml(t, !0));
          } else
            ((e = Ii(e).createTextNode(a)), (e[Qe] = t), (t.stateNode = e));
        }
        return (Ee(t), null);
      case 31:
        if (((l = t.memoizedState), e === null || e.memoizedState !== null)) {
          if (((a = ba(t)), l !== null)) {
            if (e === null) {
              if (!a) throw Error(o(318));
              if (
                ((e = t.memoizedState),
                (e = e !== null ? e.dehydrated : null),
                !e)
              )
                throw Error(o(557));
              e[Qe] = t;
            } else
              (Ql(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (Ee(t), (e = !1));
          } else
            ((l = ru()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = l),
              (e = !0));
          if (!e) return t.flags & 256 ? (ht(t), t) : (ht(t), null);
          if ((t.flags & 128) !== 0) throw Error(o(558));
        }
        return (Ee(t), null);
      case 13:
        if (
          ((a = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (((n = ba(t)), a !== null && a.dehydrated !== null)) {
            if (e === null) {
              if (!n) throw Error(o(318));
              if (
                ((n = t.memoizedState),
                (n = n !== null ? n.dehydrated : null),
                !n)
              )
                throw Error(o(317));
              n[Qe] = t;
            } else
              (Ql(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (Ee(t), (n = !1));
          } else
            ((n = ru()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = n),
              (n = !0));
          if (!n) return t.flags & 256 ? (ht(t), t) : (ht(t), null);
        }
        return (
          ht(t),
          (t.flags & 128) !== 0
            ? ((t.lanes = l), t)
            : ((l = a !== null),
              (e = e !== null && e.memoizedState !== null),
              l &&
                ((a = t.child),
                (n = null),
                a.alternate !== null &&
                  a.alternate.memoizedState !== null &&
                  a.alternate.memoizedState.cachePool !== null &&
                  (n = a.alternate.memoizedState.cachePool.pool),
                (i = null),
                a.memoizedState !== null &&
                  a.memoizedState.cachePool !== null &&
                  (i = a.memoizedState.cachePool.pool),
                i !== n && (a.flags |= 2048)),
              l !== e && l && (t.child.flags |= 8192),
              Li(t, t.updateQueue),
              Ee(t),
              null)
        );
      case 4:
        return (_e(), e === null && Sc(t.stateNode.containerInfo), Ee(t), null);
      case 10:
        return (Jt(t.type), Ee(t), null);
      case 19:
        if ((U(Oe), (a = t.memoizedState), a === null)) return (Ee(t), null);
        if (((n = (t.flags & 128) !== 0), (i = a.rendering), i === null))
          if (n) jn(a, !1);
          else {
            if (Me !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null;) {
                if (((i = wi(e)), i !== null)) {
                  for (
                    t.flags |= 128,
                      jn(a, !1),
                      e = i.updateQueue,
                      t.updateQueue = e,
                      Li(t, e),
                      t.subtreeFlags = 0,
                      e = l,
                      l = t.child;
                    l !== null;
                  )
                    (oo(l, e), (l = l.sibling));
                  return (
                    X(Oe, (Oe.current & 1) | 2),
                    re && kt(t, a.treeForkCount),
                    t.child
                  );
                }
                e = e.sibling;
              }
            a.tail !== null &&
              ut() > Xi &&
              ((t.flags |= 128), (n = !0), jn(a, !1), (t.lanes = 4194304));
          }
        else {
          if (!n)
            if (((e = wi(i)), e !== null)) {
              if (
                ((t.flags |= 128),
                (n = !0),
                (e = e.updateQueue),
                (t.updateQueue = e),
                Li(t, e),
                jn(a, !0),
                a.tail === null &&
                  a.tailMode === "hidden" &&
                  !i.alternate &&
                  !re)
              )
                return (Ee(t), null);
            } else
              2 * ut() - a.renderingStartTime > Xi &&
                l !== 536870912 &&
                ((t.flags |= 128), (n = !0), jn(a, !1), (t.lanes = 4194304));
          a.isBackwards
            ? ((i.sibling = t.child), (t.child = i))
            : ((e = a.last),
              e !== null ? (e.sibling = i) : (t.child = i),
              (a.last = i));
        }
        return a.tail !== null
          ? ((e = a.tail),
            (a.rendering = e),
            (a.tail = e.sibling),
            (a.renderingStartTime = ut()),
            (e.sibling = null),
            (l = Oe.current),
            X(Oe, n ? (l & 1) | 2 : l & 1),
            re && kt(t, a.treeForkCount),
            e)
          : (Ee(t), null);
      case 22:
      case 23:
        return (
          ht(t),
          Nu(),
          (a = t.memoizedState !== null),
          e !== null
            ? (e.memoizedState !== null) !== a && (t.flags |= 8192)
            : a && (t.flags |= 8192),
          a
            ? (l & 536870912) !== 0 &&
              (t.flags & 128) === 0 &&
              (Ee(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : Ee(t),
          (l = t.updateQueue),
          l !== null && Li(t, l.retryQueue),
          (l = null),
          e !== null &&
            e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (l = e.memoizedState.cachePool.pool),
          (a = null),
          t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (a = t.memoizedState.cachePool.pool),
          a !== l && (t.flags |= 2048),
          e !== null && U(Kl),
          null
        );
      case 24:
        return (
          (l = null),
          e !== null && (l = e.memoizedState.cache),
          t.memoizedState.cache !== l && (t.flags |= 2048),
          Jt(He),
          Ee(t),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function _0(e, t) {
    switch ((uu(t), t.tag)) {
      case 1:
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          Jt(He),
          _e(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (Jn(t), null);
      case 31:
        if (t.memoizedState !== null) {
          if ((ht(t), t.alternate === null)) throw Error(o(340));
          Ql();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 13:
        if (
          (ht(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(o(340));
          Ql();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return (U(Oe), null);
      case 4:
        return (_e(), null);
      case 10:
        return (Jt(t.type), null);
      case 22:
      case 23:
        return (
          ht(t),
          Nu(),
          e !== null && U(Kl),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 24:
        return (Jt(He), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function qf(e, t) {
    switch ((uu(t), t.tag)) {
      case 3:
        (Jt(He), _e());
        break;
      case 26:
      case 27:
      case 5:
        Jn(t);
        break;
      case 4:
        _e();
        break;
      case 31:
        t.memoizedState !== null && ht(t);
        break;
      case 13:
        ht(t);
        break;
      case 19:
        U(Oe);
        break;
      case 10:
        Jt(t.type);
        break;
      case 22:
      case 23:
        (ht(t), Nu(), e !== null && U(Kl));
        break;
      case 24:
        Jt(He);
    }
  }
  function wn(e, t) {
    try {
      var l = t.updateQueue,
        a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & e) === e) {
            a = void 0;
            var i = l.create,
              c = l.inst;
            ((a = i()), (c.destroy = a));
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (d) {
      ve(t, t.return, d);
    }
  }
  function Sl(e, t, l) {
    try {
      var a = t.updateQueue,
        n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        a = i;
        do {
          if ((a.tag & e) === e) {
            var c = a.inst,
              d = c.destroy;
            if (d !== void 0) {
              ((c.destroy = void 0), (n = t));
              var x = l,
                E = d;
              try {
                E();
              } catch (R) {
                ve(n, x, R);
              }
            }
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (R) {
      ve(t, t.return, R);
    }
  }
  function Yf(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Co(t, l);
      } catch (a) {
        ve(e, e.return, a);
      }
    }
  }
  function Gf(e, t, l) {
    ((l.props = Il(e.type, e.memoizedProps)), (l.state = e.memoizedState));
    try {
      l.componentWillUnmount();
    } catch (a) {
      ve(e, t, a);
    }
  }
  function En(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof l == "function" ? (e.refCleanup = l(a)) : (l.current = a);
      }
    } catch (n) {
      ve(e, t, n);
    }
  }
  function Bt(e, t) {
    var l = e.ref,
      a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          ve(e, t, n);
        } finally {
          ((e.refCleanup = null),
            (e = e.alternate),
            e != null && (e.refCleanup = null));
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          ve(e, t, n);
        }
      else l.current = null;
  }
  function Xf(e) {
    var t = e.type,
      l = e.memoizedProps,
      a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break e;
        case "img":
          l.src ? (a.src = l.src) : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      ve(e, e.return, n);
    }
  }
  function ec(e, t, l) {
    try {
      var a = e.stateNode;
      (ep(a, e.type, l, t), (a[et] = t));
    } catch (n) {
      ve(e, e.return, n);
    }
  }
  function Vf(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && Tl(e.type)) ||
      e.tag === 4
    );
  }
  function tc(e) {
    e: for (;;) {
      for (; e.sibling === null;) {
        if (e.return === null || Vf(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (
          (e.tag === 27 && Tl(e.type)) ||
          e.flags & 2 ||
          e.child === null ||
          e.tag === 4
        )
          continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function lc(e, t, l) {
    var a = e.tag;
    if (a === 5 || a === 6)
      ((e = e.stateNode),
        t
          ? (l.nodeType === 9
              ? l.body
              : l.nodeName === "HTML"
                ? l.ownerDocument.body
                : l
            ).insertBefore(e, t)
          : ((t =
              l.nodeType === 9
                ? l.body
                : l.nodeName === "HTML"
                  ? l.ownerDocument.body
                  : l),
            t.appendChild(e),
            (l = l._reactRootContainer),
            l != null || t.onclick !== null || (t.onclick = Vt)));
    else if (
      a !== 4 &&
      (a === 27 && Tl(e.type) && ((l = e.stateNode), (t = null)),
      (e = e.child),
      e !== null)
    )
      for (lc(e, t, l), e = e.sibling; e !== null;)
        (lc(e, t, l), (e = e.sibling));
  }
  function Bi(e, t, l) {
    var a = e.tag;
    if (a === 5 || a === 6)
      ((e = e.stateNode), t ? l.insertBefore(e, t) : l.appendChild(e));
    else if (
      a !== 4 &&
      (a === 27 && Tl(e.type) && (l = e.stateNode), (e = e.child), e !== null)
    )
      for (Bi(e, t, l), e = e.sibling; e !== null;)
        (Bi(e, t, l), (e = e.sibling));
  }
  function Qf(e) {
    var t = e.stateNode,
      l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length;)
        t.removeAttributeNode(n[0]);
      (Je(t, a, l), (t[Qe] = e), (t[et] = l));
    } catch (i) {
      ve(e, e.return, i);
    }
  }
  var Pt = !1,
    qe = !1,
    ac = !1,
    Zf = typeof WeakSet == "function" ? WeakSet : Set,
    Ve = null;
  function O0(e, t) {
    if (((e = e.containerInfo), (wc = is), (e = to(e)), Ws(e))) {
      if ("selectionStart" in e)
        var l = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          l = ((l = e.ownerDocument) && l.defaultView) || window;
          var a = l.getSelection && l.getSelection();
          if (a && a.rangeCount !== 0) {
            l = a.anchorNode;
            var n = a.anchorOffset,
              i = a.focusNode;
            a = a.focusOffset;
            try {
              (l.nodeType, i.nodeType);
            } catch {
              l = null;
              break e;
            }
            var c = 0,
              d = -1,
              x = -1,
              E = 0,
              R = 0,
              D = e,
              z = null;
            t: for (;;) {
              for (
                var T;
                D !== l || (n !== 0 && D.nodeType !== 3) || (d = c + n),
                  D !== i || (a !== 0 && D.nodeType !== 3) || (x = c + a),
                  D.nodeType === 3 && (c += D.nodeValue.length),
                  (T = D.firstChild) !== null;
              )
                ((z = D), (D = T));
              for (;;) {
                if (D === e) break t;
                if (
                  (z === l && ++E === n && (d = c),
                  z === i && ++R === a && (x = c),
                  (T = D.nextSibling) !== null)
                )
                  break;
                ((D = z), (z = D.parentNode));
              }
              D = T;
            }
            l = d === -1 || x === -1 ? null : { start: d, end: x };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (
      Ec = { focusedElem: e, selectionRange: l }, is = !1, Ve = t;
      Ve !== null;
    )
      if (
        ((t = Ve), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null)
      )
        ((e.return = t), (Ve = e));
      else
        for (; Ve !== null;) {
          switch (((t = Ve), (i = t.alternate), (e = t.flags), t.tag)) {
            case 0:
              if (
                (e & 4) !== 0 &&
                ((e = t.updateQueue),
                (e = e !== null ? e.events : null),
                e !== null)
              )
                for (l = 0; l < e.length; l++)
                  ((n = e[l]), (n.ref.impl = n.nextImpl));
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && i !== null) {
                ((e = void 0),
                  (l = t),
                  (n = i.memoizedProps),
                  (i = i.memoizedState),
                  (a = l.stateNode));
                try {
                  var Q = Il(l.type, n);
                  ((e = a.getSnapshotBeforeUpdate(Q, i)),
                    (a.__reactInternalSnapshotBeforeUpdate = e));
                } catch ($) {
                  ve(l, l.return, $);
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (
                  ((e = t.stateNode.containerInfo), (l = e.nodeType), l === 9)
                )
                  Tc(e);
                else if (l === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Tc(e);
                      break;
                    default:
                      e.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((e & 1024) !== 0) throw Error(o(163));
          }
          if (((e = t.sibling), e !== null)) {
            ((e.return = t.return), (Ve = e));
            break;
          }
          Ve = t.return;
        }
  }
  function kf(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        (tl(e, l), a & 4 && wn(5, l));
        break;
      case 1:
        if ((tl(e, l), a & 4))
          if (((e = l.stateNode), t === null))
            try {
              e.componentDidMount();
            } catch (c) {
              ve(l, l.return, c);
            }
          else {
            var n = Il(l.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(n, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (c) {
              ve(l, l.return, c);
            }
          }
        (a & 64 && Yf(l), a & 512 && En(l, l.return));
        break;
      case 3:
        if ((tl(e, l), a & 64 && ((e = l.updateQueue), e !== null))) {
          if (((t = null), l.child !== null))
            switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
          try {
            Co(e, t);
          } catch (c) {
            ve(l, l.return, c);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Qf(l);
      case 26:
      case 5:
        (tl(e, l), t === null && a & 4 && Xf(l), a & 512 && En(l, l.return));
        break;
      case 12:
        tl(e, l);
        break;
      case 31:
        (tl(e, l), a & 4 && $f(e, l));
        break;
      case 13:
        (tl(e, l),
          a & 4 && Wf(e, l),
          a & 64 &&
            ((e = l.memoizedState),
            e !== null &&
              ((e = e.dehydrated),
              e !== null && ((l = X0.bind(null, l)), cp(e, l)))));
        break;
      case 22:
        if (((a = l.memoizedState !== null || Pt), !a)) {
          ((t = (t !== null && t.memoizedState !== null) || qe), (n = Pt));
          var i = qe;
          ((Pt = a),
            (qe = t) && !i ? ll(e, l, (l.subtreeFlags & 8772) !== 0) : tl(e, l),
            (Pt = n),
            (qe = i));
        }
        break;
      case 30:
        break;
      default:
        tl(e, l);
    }
  }
  function Kf(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), Kf(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((t = e.stateNode), t !== null && Os(t)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  var ze = null,
    lt = !1;
  function el(e, t, l) {
    for (l = l.child; l !== null;) (Jf(e, t, l), (l = l.sibling));
  }
  function Jf(e, t, l) {
    if (ct && typeof ct.onCommitFiberUnmount == "function")
      try {
        ct.onCommitFiberUnmount(Ja, l);
      } catch {}
    switch (l.tag) {
      case 26:
        (qe || Bt(l, t),
          el(e, t, l),
          l.memoizedState
            ? l.memoizedState.count--
            : l.stateNode && ((l = l.stateNode), l.parentNode.removeChild(l)));
        break;
      case 27:
        qe || Bt(l, t);
        var a = ze,
          n = lt;
        (Tl(l.type) && ((ze = l.stateNode), (lt = !1)),
          el(e, t, l),
          Dn(l.stateNode),
          (ze = a),
          (lt = n));
        break;
      case 5:
        qe || Bt(l, t);
      case 6:
        if (
          ((a = ze),
          (n = lt),
          (ze = null),
          el(e, t, l),
          (ze = a),
          (lt = n),
          ze !== null)
        )
          if (lt)
            try {
              (ze.nodeType === 9
                ? ze.body
                : ze.nodeName === "HTML"
                  ? ze.ownerDocument.body
                  : ze
              ).removeChild(l.stateNode);
            } catch (i) {
              ve(l, t, i);
            }
          else
            try {
              ze.removeChild(l.stateNode);
            } catch (i) {
              ve(l, t, i);
            }
        break;
      case 18:
        ze !== null &&
          (lt
            ? ((e = ze),
              Yd(
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e,
                l.stateNode,
              ),
              Ga(e))
            : Yd(ze, l.stateNode));
        break;
      case 4:
        ((a = ze),
          (n = lt),
          (ze = l.stateNode.containerInfo),
          (lt = !0),
          el(e, t, l),
          (ze = a),
          (lt = n));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (Sl(2, l, t), qe || Sl(4, l, t), el(e, t, l));
        break;
      case 1:
        (qe ||
          (Bt(l, t),
          (a = l.stateNode),
          typeof a.componentWillUnmount == "function" && Gf(l, t, a)),
          el(e, t, l));
        break;
      case 21:
        el(e, t, l);
        break;
      case 22:
        ((qe = (a = qe) || l.memoizedState !== null), el(e, t, l), (qe = a));
        break;
      default:
        el(e, t, l);
    }
  }
  function $f(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
    ) {
      e = e.dehydrated;
      try {
        Ga(e);
      } catch (l) {
        ve(t, t.return, l);
      }
    }
  }
  function Wf(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate),
      e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        Ga(e);
      } catch (l) {
        ve(t, t.return, l);
      }
  }
  function D0(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return (t === null && (t = e.stateNode = new Zf()), t);
      case 22:
        return (
          (e = e.stateNode),
          (t = e._retryCache),
          t === null && (t = e._retryCache = new Zf()),
          t
        );
      default:
        throw Error(o(435, e.tag));
    }
  }
  function qi(e, t) {
    var l = D0(e);
    t.forEach(function (a) {
      if (!l.has(a)) {
        l.add(a);
        var n = V0.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function at(e, t) {
    var l = t.deletions;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a],
          i = e,
          c = t,
          d = c;
        e: for (; d !== null;) {
          switch (d.tag) {
            case 27:
              if (Tl(d.type)) {
                ((ze = d.stateNode), (lt = !1));
                break e;
              }
              break;
            case 5:
              ((ze = d.stateNode), (lt = !1));
              break e;
            case 3:
            case 4:
              ((ze = d.stateNode.containerInfo), (lt = !0));
              break e;
          }
          d = d.return;
        }
        if (ze === null) throw Error(o(160));
        (Jf(i, c, n),
          (ze = null),
          (lt = !1),
          (i = n.alternate),
          i !== null && (i.return = null),
          (n.return = null));
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null;) (Ff(t, e), (t = t.sibling));
  }
  var _t = null;
  function Ff(e, t) {
    var l = e.alternate,
      a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (at(t, e),
          nt(e),
          a & 4 && (Sl(3, e, e.return), wn(3, e), Sl(5, e, e.return)));
        break;
      case 1:
        (at(t, e),
          nt(e),
          a & 512 && (qe || l === null || Bt(l, l.return)),
          a & 64 &&
            Pt &&
            ((e = e.updateQueue),
            e !== null &&
              ((a = e.callbacks),
              a !== null &&
                ((l = e.shared.hiddenCallbacks),
                (e.shared.hiddenCallbacks = l === null ? a : l.concat(a))))));
        break;
      case 26:
        var n = _t;
        if (
          (at(t, e),
          nt(e),
          a & 512 && (qe || l === null || Bt(l, l.return)),
          a & 4)
        ) {
          var i = l !== null ? l.memoizedState : null;
          if (((a = e.memoizedState), l === null))
            if (a === null)
              if (e.stateNode === null) {
                e: {
                  ((a = e.type),
                    (l = e.memoizedProps),
                    (n = n.ownerDocument || n));
                  t: switch (a) {
                    case "title":
                      ((i = n.getElementsByTagName("title")[0]),
                        (!i ||
                          i[Fa] ||
                          i[Qe] ||
                          i.namespaceURI === "http://www.w3.org/2000/svg" ||
                          i.hasAttribute("itemprop")) &&
                          ((i = n.createElement(a)),
                          n.head.insertBefore(
                            i,
                            n.querySelector("head > title"),
                          )),
                        Je(i, a, l),
                        (i[Qe] = e),
                        Xe(i),
                        (a = i));
                      break e;
                    case "link":
                      var c = Fd("link", "href", n).get(a + (l.href || ""));
                      if (c) {
                        for (var d = 0; d < c.length; d++)
                          if (
                            ((i = c[d]),
                            i.getAttribute("href") ===
                              (l.href == null || l.href === ""
                                ? null
                                : l.href) &&
                              i.getAttribute("rel") ===
                                (l.rel == null ? null : l.rel) &&
                              i.getAttribute("title") ===
                                (l.title == null ? null : l.title) &&
                              i.getAttribute("crossorigin") ===
                                (l.crossOrigin == null ? null : l.crossOrigin))
                          ) {
                            c.splice(d, 1);
                            break t;
                          }
                      }
                      ((i = n.createElement(a)),
                        Je(i, a, l),
                        n.head.appendChild(i));
                      break;
                    case "meta":
                      if (
                        (c = Fd("meta", "content", n).get(
                          a + (l.content || ""),
                        ))
                      ) {
                        for (d = 0; d < c.length; d++)
                          if (
                            ((i = c[d]),
                            i.getAttribute("content") ===
                              (l.content == null ? null : "" + l.content) &&
                              i.getAttribute("name") ===
                                (l.name == null ? null : l.name) &&
                              i.getAttribute("property") ===
                                (l.property == null ? null : l.property) &&
                              i.getAttribute("http-equiv") ===
                                (l.httpEquiv == null ? null : l.httpEquiv) &&
                              i.getAttribute("charset") ===
                                (l.charSet == null ? null : l.charSet))
                          ) {
                            c.splice(d, 1);
                            break t;
                          }
                      }
                      ((i = n.createElement(a)),
                        Je(i, a, l),
                        n.head.appendChild(i));
                      break;
                    default:
                      throw Error(o(468, a));
                  }
                  ((i[Qe] = e), Xe(i), (a = i));
                }
                e.stateNode = a;
              } else Id(n, e.type, e.stateNode);
            else e.stateNode = Wd(n, a, e.memoizedProps);
          else
            i !== a
              ? (i === null
                  ? l.stateNode !== null &&
                    ((l = l.stateNode), l.parentNode.removeChild(l))
                  : i.count--,
                a === null
                  ? Id(n, e.type, e.stateNode)
                  : Wd(n, a, e.memoizedProps))
              : a === null &&
                e.stateNode !== null &&
                ec(e, e.memoizedProps, l.memoizedProps);
        }
        break;
      case 27:
        (at(t, e),
          nt(e),
          a & 512 && (qe || l === null || Bt(l, l.return)),
          l !== null && a & 4 && ec(e, e.memoizedProps, l.memoizedProps));
        break;
      case 5:
        if (
          (at(t, e),
          nt(e),
          a & 512 && (qe || l === null || Bt(l, l.return)),
          e.flags & 32)
        ) {
          n = e.stateNode;
          try {
            oa(n, "");
          } catch (Q) {
            ve(e, e.return, Q);
          }
        }
        (a & 4 &&
          e.stateNode != null &&
          ((n = e.memoizedProps), ec(e, n, l !== null ? l.memoizedProps : n)),
          a & 1024 && (ac = !0));
        break;
      case 6:
        if ((at(t, e), nt(e), a & 4)) {
          if (e.stateNode === null) throw Error(o(162));
          ((a = e.memoizedProps), (l = e.stateNode));
          try {
            l.nodeValue = a;
          } catch (Q) {
            ve(e, e.return, Q);
          }
        }
        break;
      case 3:
        if (
          ((ts = null),
          (n = _t),
          (_t = Pi(t.containerInfo)),
          at(t, e),
          (_t = n),
          nt(e),
          a & 4 && l !== null && l.memoizedState.isDehydrated)
        )
          try {
            Ga(t.containerInfo);
          } catch (Q) {
            ve(e, e.return, Q);
          }
        ac && ((ac = !1), If(e));
        break;
      case 4:
        ((a = _t),
          (_t = Pi(e.stateNode.containerInfo)),
          at(t, e),
          nt(e),
          (_t = a));
        break;
      case 12:
        (at(t, e), nt(e));
        break;
      case 31:
        (at(t, e),
          nt(e),
          a & 4 &&
            ((a = e.updateQueue),
            a !== null && ((e.updateQueue = null), qi(e, a))));
        break;
      case 13:
        (at(t, e),
          nt(e),
          e.child.flags & 8192 &&
            (e.memoizedState !== null) !=
              (l !== null && l.memoizedState !== null) &&
            (Gi = ut()),
          a & 4 &&
            ((a = e.updateQueue),
            a !== null && ((e.updateQueue = null), qi(e, a))));
        break;
      case 22:
        n = e.memoizedState !== null;
        var x = l !== null && l.memoizedState !== null,
          E = Pt,
          R = qe;
        if (
          ((Pt = E || n),
          (qe = R || x),
          at(t, e),
          (qe = R),
          (Pt = E),
          nt(e),
          a & 8192)
        )
          e: for (
            t = e.stateNode,
              t._visibility = n ? t._visibility & -2 : t._visibility | 1,
              n && (l === null || x || Pt || qe || Pl(e)),
              l = null,
              t = e;
            ;
          ) {
            if (t.tag === 5 || t.tag === 26) {
              if (l === null) {
                x = l = t;
                try {
                  if (((i = x.stateNode), n))
                    ((c = i.style),
                      typeof c.setProperty == "function"
                        ? c.setProperty("display", "none", "important")
                        : (c.display = "none"));
                  else {
                    d = x.stateNode;
                    var D = x.memoizedProps.style,
                      z =
                        D != null && D.hasOwnProperty("display")
                          ? D.display
                          : null;
                    d.style.display =
                      z == null || typeof z == "boolean" ? "" : ("" + z).trim();
                  }
                } catch (Q) {
                  ve(x, x.return, Q);
                }
              }
            } else if (t.tag === 6) {
              if (l === null) {
                x = t;
                try {
                  x.stateNode.nodeValue = n ? "" : x.memoizedProps;
                } catch (Q) {
                  ve(x, x.return, Q);
                }
              }
            } else if (t.tag === 18) {
              if (l === null) {
                x = t;
                try {
                  var T = x.stateNode;
                  n ? Gd(T, !0) : Gd(x.stateNode, !1);
                } catch (Q) {
                  ve(x, x.return, Q);
                }
              }
            } else if (
              ((t.tag !== 22 && t.tag !== 23) ||
                t.memoizedState === null ||
                t === e) &&
              t.child !== null
            ) {
              ((t.child.return = t), (t = t.child));
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null;) {
              if (t.return === null || t.return === e) break e;
              (l === t && (l = null), (t = t.return));
            }
            (l === t && (l = null),
              (t.sibling.return = t.return),
              (t = t.sibling));
          }
        a & 4 &&
          ((a = e.updateQueue),
          a !== null &&
            ((l = a.retryQueue),
            l !== null && ((a.retryQueue = null), qi(e, l))));
        break;
      case 19:
        (at(t, e),
          nt(e),
          a & 4 &&
            ((a = e.updateQueue),
            a !== null && ((e.updateQueue = null), qi(e, a))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (at(t, e), nt(e));
    }
  }
  function nt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null;) {
          if (Vf(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var n = l.stateNode,
              i = tc(e);
            Bi(e, i, n);
            break;
          case 5:
            var c = l.stateNode;
            l.flags & 32 && (oa(c, ""), (l.flags &= -33));
            var d = tc(e);
            Bi(e, d, c);
            break;
          case 3:
          case 4:
            var x = l.stateNode.containerInfo,
              E = tc(e);
            lc(e, E, x);
            break;
          default:
            throw Error(o(161));
        }
      } catch (R) {
        ve(e, e.return, R);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function If(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null;) {
        var t = e;
        (If(t),
          t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
          (e = e.sibling));
      }
  }
  function tl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null;) (kf(e, t.alternate, t), (t = t.sibling));
  }
  function Pl(e) {
    for (e = e.child; e !== null;) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (Sl(4, t, t.return), Pl(t));
          break;
        case 1:
          Bt(t, t.return);
          var l = t.stateNode;
          (typeof l.componentWillUnmount == "function" && Gf(t, t.return, l),
            Pl(t));
          break;
        case 27:
          Dn(t.stateNode);
        case 26:
        case 5:
          (Bt(t, t.return), Pl(t));
          break;
        case 22:
          t.memoizedState === null && Pl(t);
          break;
        case 30:
          Pl(t);
          break;
        default:
          Pl(t);
      }
      e = e.sibling;
    }
  }
  function ll(e, t, l) {
    for (l = l && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null;) {
      var a = t.alternate,
        n = e,
        i = t,
        c = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          (ll(n, i, l), wn(4, i));
          break;
        case 1:
          if (
            (ll(n, i, l),
            (a = i),
            (n = a.stateNode),
            typeof n.componentDidMount == "function")
          )
            try {
              n.componentDidMount();
            } catch (E) {
              ve(a, a.return, E);
            }
          if (((a = i), (n = a.updateQueue), n !== null)) {
            var d = a.stateNode;
            try {
              var x = n.shared.hiddenCallbacks;
              if (x !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < x.length; n++)
                  To(x[n], d);
            } catch (E) {
              ve(a, a.return, E);
            }
          }
          (l && c & 64 && Yf(i), En(i, i.return));
          break;
        case 27:
          Qf(i);
        case 26:
        case 5:
          (ll(n, i, l), l && a === null && c & 4 && Xf(i), En(i, i.return));
          break;
        case 12:
          ll(n, i, l);
          break;
        case 31:
          (ll(n, i, l), l && c & 4 && $f(n, i));
          break;
        case 13:
          (ll(n, i, l), l && c & 4 && Wf(n, i));
          break;
        case 22:
          (i.memoizedState === null && ll(n, i, l), En(i, i.return));
          break;
        case 30:
          break;
        default:
          ll(n, i, l);
      }
      t = t.sibling;
    }
  }
  function nc(e, t) {
    var l = null;
    (e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (l = e.memoizedState.cachePool.pool),
      (e = null),
      t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (e = t.memoizedState.cachePool.pool),
      e !== l && (e != null && e.refCount++, l != null && fn(l)));
  }
  function ic(e, t) {
    ((e = null),
      t.alternate !== null && (e = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== e && (t.refCount++, e != null && fn(e)));
  }
  function Ot(e, t, l, a) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) (Pf(e, t, l, a), (t = t.sibling));
  }
  function Pf(e, t, l, a) {
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (Ot(e, t, l, a), n & 2048 && wn(9, t));
        break;
      case 1:
        Ot(e, t, l, a);
        break;
      case 3:
        (Ot(e, t, l, a),
          n & 2048 &&
            ((e = null),
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== e && (t.refCount++, e != null && fn(e))));
        break;
      case 12:
        if (n & 2048) {
          (Ot(e, t, l, a), (e = t.stateNode));
          try {
            var i = t.memoizedProps,
              c = i.id,
              d = i.onPostCommit;
            typeof d == "function" &&
              d(
                c,
                t.alternate === null ? "mount" : "update",
                e.passiveEffectDuration,
                -0,
              );
          } catch (x) {
            ve(t, t.return, x);
          }
        } else Ot(e, t, l, a);
        break;
      case 31:
        Ot(e, t, l, a);
        break;
      case 13:
        Ot(e, t, l, a);
        break;
      case 23:
        break;
      case 22:
        ((i = t.stateNode),
          (c = t.alternate),
          t.memoizedState !== null
            ? i._visibility & 2
              ? Ot(e, t, l, a)
              : zn(e, t)
            : i._visibility & 2
              ? Ot(e, t, l, a)
              : ((i._visibility |= 2),
                Ra(e, t, l, a, (t.subtreeFlags & 10256) !== 0 || !1)),
          n & 2048 && nc(c, t));
        break;
      case 24:
        (Ot(e, t, l, a), n & 2048 && ic(t.alternate, t));
        break;
      default:
        Ot(e, t, l, a);
    }
  }
  function Ra(e, t, l, a, n) {
    for (
      n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
      t !== null;
    ) {
      var i = e,
        c = t,
        d = l,
        x = a,
        E = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          (Ra(i, c, d, x, n), wn(8, c));
          break;
        case 23:
          break;
        case 22:
          var R = c.stateNode;
          (c.memoizedState !== null
            ? R._visibility & 2
              ? Ra(i, c, d, x, n)
              : zn(i, c)
            : ((R._visibility |= 2), Ra(i, c, d, x, n)),
            n && E & 2048 && nc(c.alternate, c));
          break;
        case 24:
          (Ra(i, c, d, x, n), n && E & 2048 && ic(c.alternate, c));
          break;
        default:
          Ra(i, c, d, x, n);
      }
      t = t.sibling;
    }
  }
  function zn(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) {
        var l = e,
          a = t,
          n = a.flags;
        switch (a.tag) {
          case 22:
            (zn(l, a), n & 2048 && nc(a.alternate, a));
            break;
          case 24:
            (zn(l, a), n & 2048 && ic(a.alternate, a));
            break;
          default:
            zn(l, a);
        }
        t = t.sibling;
      }
  }
  var An = 8192;
  function Ma(e, t, l) {
    if (e.subtreeFlags & An)
      for (e = e.child; e !== null;) (ed(e, t, l), (e = e.sibling));
  }
  function ed(e, t, l) {
    switch (e.tag) {
      case 26:
        (Ma(e, t, l),
          e.flags & An &&
            e.memoizedState !== null &&
            bp(l, _t, e.memoizedState, e.memoizedProps));
        break;
      case 5:
        Ma(e, t, l);
        break;
      case 3:
      case 4:
        var a = _t;
        ((_t = Pi(e.stateNode.containerInfo)), Ma(e, t, l), (_t = a));
        break;
      case 22:
        e.memoizedState === null &&
          ((a = e.alternate),
          a !== null && a.memoizedState !== null
            ? ((a = An), (An = 16777216), Ma(e, t, l), (An = a))
            : Ma(e, t, l));
        break;
      default:
        Ma(e, t, l);
    }
  }
  function td(e) {
    var t = e.alternate;
    if (t !== null && ((e = t.child), e !== null)) {
      t.child = null;
      do ((t = e.sibling), (e.sibling = null), (e = t));
      while (e !== null);
    }
  }
  function Tn(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          ((Ve = a), ad(a, e));
        }
      td(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) (ld(e), (e = e.sibling));
  }
  function ld(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (Tn(e), e.flags & 2048 && Sl(9, e, e.return));
        break;
      case 3:
        Tn(e);
        break;
      case 12:
        Tn(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null &&
        t._visibility & 2 &&
        (e.return === null || e.return.tag !== 13)
          ? ((t._visibility &= -3), Yi(e))
          : Tn(e);
        break;
      default:
        Tn(e);
    }
  }
  function Yi(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          ((Ve = a), ad(a, e));
        }
      td(e);
    }
    for (e = e.child; e !== null;) {
      switch (((t = e), t.tag)) {
        case 0:
        case 11:
        case 15:
          (Sl(8, t, t.return), Yi(t));
          break;
        case 22:
          ((l = t.stateNode),
            l._visibility & 2 && ((l._visibility &= -3), Yi(t)));
          break;
        default:
          Yi(t);
      }
      e = e.sibling;
    }
  }
  function ad(e, t) {
    for (; Ve !== null;) {
      var l = Ve;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Sl(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          fn(l.memoizedState.cache);
      }
      if (((a = l.child), a !== null)) ((a.return = l), (Ve = a));
      else
        e: for (l = e; Ve !== null;) {
          a = Ve;
          var n = a.sibling,
            i = a.return;
          if ((Kf(a), a === l)) {
            Ve = null;
            break e;
          }
          if (n !== null) {
            ((n.return = i), (Ve = n));
            break e;
          }
          Ve = i;
        }
    }
  }
  var U0 = {
      getCacheForType: function (e) {
        var t = ke(He),
          l = t.data.get(e);
        return (l === void 0 && ((l = e()), t.data.set(e, l)), l);
      },
      cacheSignal: function () {
        return ke(He).controller.signal;
      },
    },
    H0 = typeof WeakMap == "function" ? WeakMap : Map,
    he = 0,
    je = null,
    ne = null,
    ue = 0,
    xe = 0,
    mt = null,
    Nl = !1,
    _a = !1,
    sc = !1,
    al = 0,
    Me = 0,
    jl = 0,
    ea = 0,
    uc = 0,
    pt = 0,
    Oa = 0,
    Cn = null,
    it = null,
    cc = !1,
    Gi = 0,
    nd = 0,
    Xi = 1 / 0,
    Vi = null,
    wl = null,
    Ge = 0,
    El = null,
    Da = null,
    nl = 0,
    rc = 0,
    oc = null,
    id = null,
    Rn = 0,
    fc = null;
  function xt() {
    return (he & 2) !== 0 && ue !== 0 ? ue & -ue : M.T !== null ? vc() : yr();
  }
  function sd() {
    if (pt === 0)
      if ((ue & 536870912) === 0 || re) {
        var e = Fn;
        ((Fn <<= 1), (Fn & 3932160) === 0 && (Fn = 262144), (pt = e));
      } else pt = 536870912;
    return ((e = dt.current), e !== null && (e.flags |= 32), pt);
  }
  function st(e, t, l) {
    (((e === je && (xe === 2 || xe === 9)) || e.cancelPendingCommit !== null) &&
      (Ua(e, 0), zl(e, ue, pt, !1)),
      Wa(e, l),
      ((he & 2) === 0 || e !== je) &&
        (e === je &&
          ((he & 2) === 0 && (ea |= l), Me === 4 && zl(e, ue, pt, !1)),
        qt(e)));
  }
  function ud(e, t, l) {
    if ((he & 6) !== 0) throw Error(o(327));
    var a = (!l && (t & 127) === 0 && (t & e.expiredLanes) === 0) || $a(e, t),
      n = a ? q0(e, t) : hc(e, t, !0),
      i = a;
    do {
      if (n === 0) {
        _a && !a && zl(e, t, 0, !1);
        break;
      } else {
        if (((l = e.current.alternate), i && !L0(l))) {
          ((n = hc(e, t, !1)), (i = !1));
          continue;
        }
        if (n === 2) {
          if (((i = t), e.errorRecoveryDisabledLanes & i)) var c = 0;
          else
            ((c = e.pendingLanes & -536870913),
              (c = c !== 0 ? c : c & 536870912 ? 536870912 : 0));
          if (c !== 0) {
            t = c;
            e: {
              var d = e;
              n = Cn;
              var x = d.current.memoizedState.isDehydrated;
              if ((x && (Ua(d, c).flags |= 256), (c = hc(d, c, !1)), c !== 2)) {
                if (sc && !x) {
                  ((d.errorRecoveryDisabledLanes |= i), (ea |= i), (n = 4));
                  break e;
                }
                ((i = it),
                  (it = n),
                  i !== null &&
                    (it === null ? (it = i) : it.push.apply(it, i)));
              }
              n = c;
            }
            if (((i = !1), n !== 2)) continue;
          }
        }
        if (n === 1) {
          (Ua(e, 0), zl(e, t, 0, !0));
          break;
        }
        e: {
          switch (((a = e), (i = n), i)) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              zl(a, t, pt, !Nl);
              break e;
            case 2:
              it = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && ((n = Gi + 300 - ut()), 10 < n)) {
            if ((zl(a, t, pt, !Nl), Pn(a, 0, !0) !== 0)) break e;
            ((nl = t),
              (a.timeoutHandle = Bd(
                cd.bind(
                  null,
                  a,
                  l,
                  it,
                  Vi,
                  cc,
                  t,
                  pt,
                  ea,
                  Oa,
                  Nl,
                  i,
                  "Throttled",
                  -0,
                  0,
                ),
                n,
              )));
            break e;
          }
          cd(a, l, it, Vi, cc, t, pt, ea, Oa, Nl, i, null, -0, 0);
        }
      }
      break;
    } while (!0);
    qt(e);
  }
  function cd(e, t, l, a, n, i, c, d, x, E, R, D, z, T) {
    if (
      ((e.timeoutHandle = -1),
      (D = t.subtreeFlags),
      D & 8192 || (D & 16785408) === 16785408)
    ) {
      ((D = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Vt,
      }),
        ed(t, i, D));
      var Q =
        (i & 62914560) === i ? Gi - ut() : (i & 4194048) === i ? nd - ut() : 0;
      if (((Q = Sp(D, Q)), Q !== null)) {
        ((nl = i),
          (e.cancelPendingCommit = Q(
            xd.bind(null, e, t, i, l, a, n, c, d, x, R, D, null, z, T),
          )),
          zl(e, i, c, !E));
        return;
      }
    }
    xd(e, t, i, l, a, n, c, d, x);
  }
  function L0(e) {
    for (var t = e; ;) {
      var l = t.tag;
      if (
        (l === 0 || l === 11 || l === 15) &&
        t.flags & 16384 &&
        ((l = t.updateQueue), l !== null && ((l = l.stores), l !== null))
      )
        for (var a = 0; a < l.length; a++) {
          var n = l[a],
            i = n.getSnapshot;
          n = n.value;
          try {
            if (!ot(i(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (((l = t.child), t.subtreeFlags & 16384 && l !== null))
        ((l.return = t), (t = l));
      else {
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function zl(e, t, l, a) {
    ((t &= ~uc),
      (t &= ~ea),
      (e.suspendedLanes |= t),
      (e.pingedLanes &= ~t),
      a && (e.warmLanes |= t),
      (a = e.expirationTimes));
    for (var n = t; 0 < n;) {
      var i = 31 - rt(n),
        c = 1 << i;
      ((a[i] = -1), (n &= ~c));
    }
    l !== 0 && xr(e, l, t);
  }
  function Qi() {
    return (he & 6) === 0 ? (Mn(0), !1) : !0;
  }
  function dc() {
    if (ne !== null) {
      if (xe === 0) var e = ne.return;
      else ((e = ne), (Kt = Zl = null), Tu(e), (Ea = null), (hn = 0), (e = ne));
      for (; e !== null;) (qf(e.alternate, e), (e = e.return));
      ne = null;
    }
  }
  function Ua(e, t) {
    var l = e.timeoutHandle;
    (l !== -1 && ((e.timeoutHandle = -1), ap(l)),
      (l = e.cancelPendingCommit),
      l !== null && ((e.cancelPendingCommit = null), l()),
      (nl = 0),
      dc(),
      (je = e),
      (ne = l = Zt(e.current, null)),
      (ue = t),
      (xe = 0),
      (mt = null),
      (Nl = !1),
      (_a = $a(e, t)),
      (sc = !1),
      (Oa = pt = uc = ea = jl = Me = 0),
      (it = Cn = null),
      (cc = !1),
      (t & 8) !== 0 && (t |= t & 32));
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= t; 0 < a;) {
        var n = 31 - rt(a),
          i = 1 << n;
        ((t |= e[n]), (a &= ~i));
      }
    return ((al = t), fi(), l);
  }
  function rd(e, t) {
    ((ee = null),
      (M.H = Sn),
      t === wa || t === yi
        ? ((t = wo()), (xe = 3))
        : t === xu
          ? ((t = wo()), (xe = 4))
          : (xe =
              t === Qu
                ? 8
                : t !== null &&
                    typeof t == "object" &&
                    typeof t.then == "function"
                  ? 6
                  : 1),
      (mt = t),
      ne === null && ((Me = 1), Oi(e, Nt(t, e.current))));
  }
  function od() {
    var e = dt.current;
    return e === null
      ? !0
      : (ue & 4194048) === ue
        ? zt === null
        : (ue & 62914560) === ue || (ue & 536870912) !== 0
          ? e === zt
          : !1;
  }
  function fd() {
    var e = M.H;
    return ((M.H = Sn), e === null ? Sn : e);
  }
  function dd() {
    var e = M.A;
    return ((M.A = U0), e);
  }
  function Zi() {
    ((Me = 4),
      Nl || ((ue & 4194048) !== ue && dt.current !== null) || (_a = !0),
      ((jl & 134217727) === 0 && (ea & 134217727) === 0) ||
        je === null ||
        zl(je, ue, pt, !1));
  }
  function hc(e, t, l) {
    var a = he;
    he |= 2;
    var n = fd(),
      i = dd();
    ((je !== e || ue !== t) && ((Vi = null), Ua(e, t)), (t = !1));
    var c = Me;
    e: do
      try {
        if (xe !== 0 && ne !== null) {
          var d = ne,
            x = mt;
          switch (xe) {
            case 8:
              (dc(), (c = 6));
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              dt.current === null && (t = !0);
              var E = xe;
              if (((xe = 0), (mt = null), Ha(e, d, x, E), l && _a)) {
                c = 0;
                break e;
              }
              break;
            default:
              ((E = xe), (xe = 0), (mt = null), Ha(e, d, x, E));
          }
        }
        (B0(), (c = Me));
        break;
      } catch (R) {
        rd(e, R);
      }
    while (!0);
    return (
      t && e.shellSuspendCounter++,
      (Kt = Zl = null),
      (he = a),
      (M.H = n),
      (M.A = i),
      ne === null && ((je = null), (ue = 0), fi()),
      c
    );
  }
  function B0() {
    for (; ne !== null;) hd(ne);
  }
  function q0(e, t) {
    var l = he;
    he |= 2;
    var a = fd(),
      n = dd();
    je !== e || ue !== t
      ? ((Vi = null), (Xi = ut() + 500), Ua(e, t))
      : (_a = $a(e, t));
    e: do
      try {
        if (xe !== 0 && ne !== null) {
          t = ne;
          var i = mt;
          t: switch (xe) {
            case 1:
              ((xe = 0), (mt = null), Ha(e, t, i, 1));
              break;
            case 2:
            case 9:
              if (No(i)) {
                ((xe = 0), (mt = null), md(t));
                break;
              }
              ((t = function () {
                ((xe !== 2 && xe !== 9) || je !== e || (xe = 7), qt(e));
              }),
                i.then(t, t));
              break e;
            case 3:
              xe = 7;
              break e;
            case 4:
              xe = 5;
              break e;
            case 7:
              No(i)
                ? ((xe = 0), (mt = null), md(t))
                : ((xe = 0), (mt = null), Ha(e, t, i, 7));
              break;
            case 5:
              var c = null;
              switch (ne.tag) {
                case 26:
                  c = ne.memoizedState;
                case 5:
                case 27:
                  var d = ne;
                  if (c ? Pd(c) : d.stateNode.complete) {
                    ((xe = 0), (mt = null));
                    var x = d.sibling;
                    if (x !== null) ne = x;
                    else {
                      var E = d.return;
                      E !== null ? ((ne = E), ki(E)) : (ne = null);
                    }
                    break t;
                  }
              }
              ((xe = 0), (mt = null), Ha(e, t, i, 5));
              break;
            case 6:
              ((xe = 0), (mt = null), Ha(e, t, i, 6));
              break;
            case 8:
              (dc(), (Me = 6));
              break e;
            default:
              throw Error(o(462));
          }
        }
        Y0();
        break;
      } catch (R) {
        rd(e, R);
      }
    while (!0);
    return (
      (Kt = Zl = null),
      (M.H = a),
      (M.A = n),
      (he = l),
      ne !== null ? 0 : ((je = null), (ue = 0), fi(), Me)
    );
  }
  function Y0() {
    for (; ne !== null && !rm();) hd(ne);
  }
  function hd(e) {
    var t = Lf(e.alternate, e, al);
    ((e.memoizedProps = e.pendingProps), t === null ? ki(e) : (ne = t));
  }
  function md(e) {
    var t = e,
      l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Mf(l, t, t.pendingProps, t.type, void 0, ue);
        break;
      case 11:
        t = Mf(l, t, t.pendingProps, t.type.render, t.ref, ue);
        break;
      case 5:
        Tu(t);
      default:
        (qf(l, t), (t = ne = oo(t, al)), (t = Lf(l, t, al)));
    }
    ((e.memoizedProps = e.pendingProps), t === null ? ki(e) : (ne = t));
  }
  function Ha(e, t, l, a) {
    ((Kt = Zl = null), Tu(t), (Ea = null), (hn = 0));
    var n = t.return;
    try {
      if (T0(e, n, t, l, ue)) {
        ((Me = 1), Oi(e, Nt(l, e.current)), (ne = null));
        return;
      }
    } catch (i) {
      if (n !== null) throw ((ne = n), i);
      ((Me = 1), Oi(e, Nt(l, e.current)), (ne = null));
      return;
    }
    t.flags & 32768
      ? (re || a === 1
          ? (e = !0)
          : _a || (ue & 536870912) !== 0
            ? (e = !1)
            : ((Nl = e = !0),
              (a === 2 || a === 9 || a === 3 || a === 6) &&
                ((a = dt.current),
                a !== null && a.tag === 13 && (a.flags |= 16384))),
        pd(t, e))
      : ki(t);
  }
  function ki(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        pd(t, Nl);
        return;
      }
      e = t.return;
      var l = M0(t.alternate, t, al);
      if (l !== null) {
        ne = l;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        ne = t;
        return;
      }
      ne = t = e;
    } while (t !== null);
    Me === 0 && (Me = 5);
  }
  function pd(e, t) {
    do {
      var l = _0(e.alternate, e);
      if (l !== null) {
        ((l.flags &= 32767), (ne = l));
        return;
      }
      if (
        ((l = e.return),
        l !== null &&
          ((l.flags |= 32768), (l.subtreeFlags = 0), (l.deletions = null)),
        !t && ((e = e.sibling), e !== null))
      ) {
        ne = e;
        return;
      }
      ne = e = l;
    } while (e !== null);
    ((Me = 6), (ne = null));
  }
  function xd(e, t, l, a, n, i, c, d, x) {
    e.cancelPendingCommit = null;
    do Ki();
    while (Ge !== 0);
    if ((he & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (
        ((i = t.lanes | t.childLanes),
        (i |= tu),
        ym(e, l, i, c, d, x),
        e === je && ((ne = je = null), (ue = 0)),
        (Da = t),
        (El = e),
        (nl = l),
        (rc = i),
        (oc = n),
        (id = a),
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            Q0($n, function () {
              return (Sd(), null);
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (a = (t.flags & 13878) !== 0),
        (t.subtreeFlags & 13878) !== 0 || a)
      ) {
        ((a = M.T), (M.T = null), (n = G.p), (G.p = 2), (c = he), (he |= 4));
        try {
          O0(e, t, l);
        } finally {
          ((he = c), (G.p = n), (M.T = a));
        }
      }
      ((Ge = 1), vd(), gd(), yd());
    }
  }
  function vd() {
    if (Ge === 1) {
      Ge = 0;
      var e = El,
        t = Da,
        l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        ((l = M.T), (M.T = null));
        var a = G.p;
        G.p = 2;
        var n = he;
        he |= 4;
        try {
          Ff(t, e);
          var i = Ec,
            c = to(e.containerInfo),
            d = i.focusedElem,
            x = i.selectionRange;
          if (
            c !== d &&
            d &&
            d.ownerDocument &&
            eo(d.ownerDocument.documentElement, d)
          ) {
            if (x !== null && Ws(d)) {
              var E = x.start,
                R = x.end;
              if ((R === void 0 && (R = E), "selectionStart" in d))
                ((d.selectionStart = E),
                  (d.selectionEnd = Math.min(R, d.value.length)));
              else {
                var D = d.ownerDocument || document,
                  z = (D && D.defaultView) || window;
                if (z.getSelection) {
                  var T = z.getSelection(),
                    Q = d.textContent.length,
                    $ = Math.min(x.start, Q),
                    Se = x.end === void 0 ? $ : Math.min(x.end, Q);
                  !T.extend && $ > Se && ((c = Se), (Se = $), ($ = c));
                  var S = Pr(d, $),
                    y = Pr(d, Se);
                  if (
                    S &&
                    y &&
                    (T.rangeCount !== 1 ||
                      T.anchorNode !== S.node ||
                      T.anchorOffset !== S.offset ||
                      T.focusNode !== y.node ||
                      T.focusOffset !== y.offset)
                  ) {
                    var w = D.createRange();
                    (w.setStart(S.node, S.offset),
                      T.removeAllRanges(),
                      $ > Se
                        ? (T.addRange(w), T.extend(y.node, y.offset))
                        : (w.setEnd(y.node, y.offset), T.addRange(w)));
                  }
                }
              }
            }
            for (D = [], T = d; (T = T.parentNode);)
              T.nodeType === 1 &&
                D.push({ element: T, left: T.scrollLeft, top: T.scrollTop });
            for (
              typeof d.focus == "function" && d.focus(), d = 0;
              d < D.length;
              d++
            ) {
              var _ = D[d];
              ((_.element.scrollLeft = _.left), (_.element.scrollTop = _.top));
            }
          }
          ((is = !!wc), (Ec = wc = null));
        } finally {
          ((he = n), (G.p = a), (M.T = l));
        }
      }
      ((e.current = t), (Ge = 2));
    }
  }
  function gd() {
    if (Ge === 2) {
      Ge = 0;
      var e = El,
        t = Da,
        l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        ((l = M.T), (M.T = null));
        var a = G.p;
        G.p = 2;
        var n = he;
        he |= 4;
        try {
          kf(e, t.alternate, t);
        } finally {
          ((he = n), (G.p = a), (M.T = l));
        }
      }
      Ge = 3;
    }
  }
  function yd() {
    if (Ge === 4 || Ge === 3) {
      ((Ge = 0), om());
      var e = El,
        t = Da,
        l = nl,
        a = id;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
        ? (Ge = 5)
        : ((Ge = 0), (Da = El = null), bd(e, e.pendingLanes));
      var n = e.pendingLanes;
      if (
        (n === 0 && (wl = null),
        Ms(l),
        (t = t.stateNode),
        ct && typeof ct.onCommitFiberRoot == "function")
      )
        try {
          ct.onCommitFiberRoot(Ja, t, void 0, (t.current.flags & 128) === 128);
        } catch {}
      if (a !== null) {
        ((t = M.T), (n = G.p), (G.p = 2), (M.T = null));
        try {
          for (var i = e.onRecoverableError, c = 0; c < a.length; c++) {
            var d = a[c];
            i(d.value, { componentStack: d.stack });
          }
        } finally {
          ((M.T = t), (G.p = n));
        }
      }
      ((nl & 3) !== 0 && Ki(),
        qt(e),
        (n = e.pendingLanes),
        (l & 261930) !== 0 && (n & 42) !== 0
          ? e === fc
            ? Rn++
            : ((Rn = 0), (fc = e))
          : (Rn = 0),
        Mn(0));
    }
  }
  function bd(e, t) {
    (e.pooledCacheLanes &= t) === 0 &&
      ((t = e.pooledCache), t != null && ((e.pooledCache = null), fn(t)));
  }
  function Ki() {
    return (vd(), gd(), yd(), Sd());
  }
  function Sd() {
    if (Ge !== 5) return !1;
    var e = El,
      t = rc;
    rc = 0;
    var l = Ms(nl),
      a = M.T,
      n = G.p;
    try {
      ((G.p = 32 > l ? 32 : l), (M.T = null), (l = oc), (oc = null));
      var i = El,
        c = nl;
      if (((Ge = 0), (Da = El = null), (nl = 0), (he & 6) !== 0))
        throw Error(o(331));
      var d = he;
      if (
        ((he |= 4),
        ld(i.current),
        Pf(i, i.current, c, l),
        (he = d),
        Mn(0, !1),
        ct && typeof ct.onPostCommitFiberRoot == "function")
      )
        try {
          ct.onPostCommitFiberRoot(Ja, i);
        } catch {}
      return !0;
    } finally {
      ((G.p = n), (M.T = a), bd(e, t));
    }
  }
  function Nd(e, t, l) {
    ((t = Nt(l, t)),
      (t = Vu(e.stateNode, t, 2)),
      (e = gl(e, t, 2)),
      e !== null && (Wa(e, 2), qt(e)));
  }
  function ve(e, t, l) {
    if (e.tag === 3) Nd(e, e, l);
    else
      for (; t !== null;) {
        if (t.tag === 3) {
          Nd(t, e, l);
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof a.componentDidCatch == "function" &&
              (wl === null || !wl.has(a)))
          ) {
            ((e = Nt(l, e)),
              (l = jf(2)),
              (a = gl(t, l, 2)),
              a !== null && (wf(l, a, t, e), Wa(a, 2), qt(a)));
            break;
          }
        }
        t = t.return;
      }
  }
  function mc(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new H0();
      var n = new Set();
      a.set(t, n);
    } else ((n = a.get(t)), n === void 0 && ((n = new Set()), a.set(t, n)));
    n.has(l) ||
      ((sc = !0), n.add(l), (e = G0.bind(null, e, t, l)), t.then(e, e));
  }
  function G0(e, t, l) {
    var a = e.pingCache;
    (a !== null && a.delete(t),
      (e.pingedLanes |= e.suspendedLanes & l),
      (e.warmLanes &= ~l),
      je === e &&
        (ue & l) === l &&
        (Me === 4 || (Me === 3 && (ue & 62914560) === ue && 300 > ut() - Gi)
          ? (he & 2) === 0 && Ua(e, 0)
          : (uc |= l),
        Oa === ue && (Oa = 0)),
      qt(e));
  }
  function jd(e, t) {
    (t === 0 && (t = pr()), (e = Xl(e, t)), e !== null && (Wa(e, t), qt(e)));
  }
  function X0(e) {
    var t = e.memoizedState,
      l = 0;
    (t !== null && (l = t.retryLane), jd(e, l));
  }
  function V0(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode,
          n = e.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    (a !== null && a.delete(t), jd(e, l));
  }
  function Q0(e, t) {
    return As(e, t);
  }
  var Ji = null,
    La = null,
    pc = !1,
    $i = !1,
    xc = !1,
    Al = 0;
  function qt(e) {
    (e !== La &&
      e.next === null &&
      (La === null ? (Ji = La = e) : (La = La.next = e)),
      ($i = !0),
      pc || ((pc = !0), k0()));
  }
  function Mn(e, t) {
    if (!xc && $i) {
      xc = !0;
      do
        for (var l = !1, a = Ji; a !== null;) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var c = a.suspendedLanes,
                d = a.pingedLanes;
              ((i = (1 << (31 - rt(42 | e) + 1)) - 1),
                (i &= n & ~(c & ~d)),
                (i = i & 201326741 ? (i & 201326741) | 1 : i ? i | 2 : 0));
            }
            i !== 0 && ((l = !0), Ad(a, i));
          } else
            ((i = ue),
              (i = Pn(
                a,
                a === je ? i : 0,
                a.cancelPendingCommit !== null || a.timeoutHandle !== -1,
              )),
              (i & 3) === 0 || $a(a, i) || ((l = !0), Ad(a, i)));
          a = a.next;
        }
      while (l);
      xc = !1;
    }
  }
  function Z0() {
    wd();
  }
  function wd() {
    $i = pc = !1;
    var e = 0;
    Al !== 0 && lp() && (e = Al);
    for (var t = ut(), l = null, a = Ji; a !== null;) {
      var n = a.next,
        i = Ed(a, t);
      (i === 0
        ? ((a.next = null),
          l === null ? (Ji = n) : (l.next = n),
          n === null && (La = l))
        : ((l = a), (e !== 0 || (i & 3) !== 0) && ($i = !0)),
        (a = n));
    }
    ((Ge !== 0 && Ge !== 5) || Mn(e), Al !== 0 && (Al = 0));
  }
  function Ed(e, t) {
    for (
      var l = e.suspendedLanes,
        a = e.pingedLanes,
        n = e.expirationTimes,
        i = e.pendingLanes & -62914561;
      0 < i;
    ) {
      var c = 31 - rt(i),
        d = 1 << c,
        x = n[c];
      (x === -1
        ? ((d & l) === 0 || (d & a) !== 0) && (n[c] = gm(d, t))
        : x <= t && (e.expiredLanes |= d),
        (i &= ~d));
    }
    if (
      ((t = je),
      (l = ue),
      (l = Pn(
        e,
        e === t ? l : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      (a = e.callbackNode),
      l === 0 ||
        (e === t && (xe === 2 || xe === 9)) ||
        e.cancelPendingCommit !== null)
    )
      return (
        a !== null && a !== null && Ts(a),
        (e.callbackNode = null),
        (e.callbackPriority = 0)
      );
    if ((l & 3) === 0 || $a(e, l)) {
      if (((t = l & -l), t === e.callbackPriority)) return t;
      switch ((a !== null && Ts(a), Ms(l))) {
        case 2:
        case 8:
          l = hr;
          break;
        case 32:
          l = $n;
          break;
        case 268435456:
          l = mr;
          break;
        default:
          l = $n;
      }
      return (
        (a = zd.bind(null, e)),
        (l = As(l, a)),
        (e.callbackPriority = t),
        (e.callbackNode = l),
        t
      );
    }
    return (
      a !== null && a !== null && Ts(a),
      (e.callbackPriority = 2),
      (e.callbackNode = null),
      2
    );
  }
  function zd(e, t) {
    if (Ge !== 0 && Ge !== 5)
      return ((e.callbackNode = null), (e.callbackPriority = 0), null);
    var l = e.callbackNode;
    if (Ki() && e.callbackNode !== l) return null;
    var a = ue;
    return (
      (a = Pn(
        e,
        e === je ? a : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      a === 0
        ? null
        : (ud(e, a, t),
          Ed(e, ut()),
          e.callbackNode != null && e.callbackNode === l
            ? zd.bind(null, e)
            : null)
    );
  }
  function Ad(e, t) {
    if (Ki()) return null;
    ud(e, t, !0);
  }
  function k0() {
    np(function () {
      (he & 6) !== 0 ? As(dr, Z0) : wd();
    });
  }
  function vc() {
    if (Al === 0) {
      var e = Na;
      (e === 0 && ((e = Wn), (Wn <<= 1), (Wn & 261888) === 0 && (Wn = 256)),
        (Al = e));
    }
    return Al;
  }
  function Td(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean"
      ? null
      : typeof e == "function"
        ? e
        : ai("" + e);
  }
  function Cd(e, t) {
    var l = t.ownerDocument.createElement("input");
    return (
      (l.name = t.name),
      (l.value = t.value),
      e.id && l.setAttribute("form", e.id),
      t.parentNode.insertBefore(l, t),
      (e = new FormData(e)),
      l.parentNode.removeChild(l),
      e
    );
  }
  function K0(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var i = Td((n[et] || null).action),
        c = a.submitter;
      c &&
        ((t = (t = c[et] || null)
          ? Td(t.formAction)
          : c.getAttribute("formAction")),
        t !== null && ((i = t), (c = null)));
      var d = new ui("action", "action", null, a, n);
      e.push({
        event: d,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (a.defaultPrevented) {
                if (Al !== 0) {
                  var x = c ? Cd(n, c) : new FormData(n);
                  Lu(
                    l,
                    { pending: !0, data: x, method: n.method, action: i },
                    null,
                    x,
                  );
                }
              } else
                typeof i == "function" &&
                  (d.preventDefault(),
                  (x = c ? Cd(n, c) : new FormData(n)),
                  Lu(
                    l,
                    { pending: !0, data: x, method: n.method, action: i },
                    i,
                    x,
                  ));
            },
            currentTarget: n,
          },
        ],
      });
    }
  }
  for (var gc = 0; gc < eu.length; gc++) {
    var yc = eu[gc],
      J0 = yc.toLowerCase(),
      $0 = yc[0].toUpperCase() + yc.slice(1);
    Mt(J0, "on" + $0);
  }
  (Mt(no, "onAnimationEnd"),
    Mt(io, "onAnimationIteration"),
    Mt(so, "onAnimationStart"),
    Mt("dblclick", "onDoubleClick"),
    Mt("focusin", "onFocus"),
    Mt("focusout", "onBlur"),
    Mt(f0, "onTransitionRun"),
    Mt(d0, "onTransitionStart"),
    Mt(h0, "onTransitionCancel"),
    Mt(uo, "onTransitionEnd"),
    ca("onMouseEnter", ["mouseout", "mouseover"]),
    ca("onMouseLeave", ["mouseout", "mouseover"]),
    ca("onPointerEnter", ["pointerout", "pointerover"]),
    ca("onPointerLeave", ["pointerout", "pointerover"]),
    Bl(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    Bl(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    Bl("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Bl(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    Bl(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    Bl(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var _n =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    W0 = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(_n),
    );
  function Rd(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l],
        n = a.event;
      a = a.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var c = a.length - 1; 0 <= c; c--) {
            var d = a[c],
              x = d.instance,
              E = d.currentTarget;
            if (((d = d.listener), x !== i && n.isPropagationStopped()))
              break e;
            ((i = d), (n.currentTarget = E));
            try {
              i(n);
            } catch (R) {
              oi(R);
            }
            ((n.currentTarget = null), (i = x));
          }
        else
          for (c = 0; c < a.length; c++) {
            if (
              ((d = a[c]),
              (x = d.instance),
              (E = d.currentTarget),
              (d = d.listener),
              x !== i && n.isPropagationStopped())
            )
              break e;
            ((i = d), (n.currentTarget = E));
            try {
              i(n);
            } catch (R) {
              oi(R);
            }
            ((n.currentTarget = null), (i = x));
          }
      }
    }
  }
  function ie(e, t) {
    var l = t[_s];
    l === void 0 && (l = t[_s] = new Set());
    var a = e + "__bubble";
    l.has(a) || (Md(t, e, 2, !1), l.add(a));
  }
  function bc(e, t, l) {
    var a = 0;
    (t && (a |= 4), Md(l, e, a, t));
  }
  var Wi = "_reactListening" + Math.random().toString(36).slice(2);
  function Sc(e) {
    if (!e[Wi]) {
      ((e[Wi] = !0),
        Nr.forEach(function (l) {
          l !== "selectionchange" && (W0.has(l) || bc(l, !1, e), bc(l, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Wi] || ((t[Wi] = !0), bc("selectionchange", !1, t));
    }
  }
  function Md(e, t, l, a) {
    switch (sh(t)) {
      case 2:
        var n = wp;
        break;
      case 8:
        n = Ep;
        break;
      default:
        n = Hc;
    }
    ((l = n.bind(null, t, l, e)),
      (n = void 0),
      !Gs ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (n = !0),
      a
        ? n !== void 0
          ? e.addEventListener(t, l, { capture: !0, passive: n })
          : e.addEventListener(t, l, !0)
        : n !== void 0
          ? e.addEventListener(t, l, { passive: n })
          : e.addEventListener(t, l, !1));
  }
  function Nc(e, t, l, a, n) {
    var i = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (;;) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var d = a.stateNode.containerInfo;
          if (d === n) break;
          if (c === 4)
            for (c = a.return; c !== null;) {
              var x = c.tag;
              if ((x === 3 || x === 4) && c.stateNode.containerInfo === n)
                return;
              c = c.return;
            }
          for (; d !== null;) {
            if (((c = ia(d)), c === null)) return;
            if (((x = c.tag), x === 5 || x === 6 || x === 26 || x === 27)) {
              a = i = c;
              continue e;
            }
            d = d.parentNode;
          }
        }
        a = a.return;
      }
    Dr(function () {
      var E = i,
        R = qs(l),
        D = [];
      e: {
        var z = co.get(e);
        if (z !== void 0) {
          var T = ui,
            Q = e;
          switch (e) {
            case "keypress":
              if (ii(l) === 0) break e;
            case "keydown":
            case "keyup":
              T = Vm;
              break;
            case "focusin":
              ((Q = "focus"), (T = Zs));
              break;
            case "focusout":
              ((Q = "blur"), (T = Zs));
              break;
            case "beforeblur":
            case "afterblur":
              T = Zs;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              T = Lr;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              T = Mm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              T = km;
              break;
            case no:
            case io:
            case so:
              T = Dm;
              break;
            case uo:
              T = Jm;
              break;
            case "scroll":
            case "scrollend":
              T = Cm;
              break;
            case "wheel":
              T = Wm;
              break;
            case "copy":
            case "cut":
            case "paste":
              T = Hm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              T = qr;
              break;
            case "toggle":
            case "beforetoggle":
              T = Im;
          }
          var $ = (t & 4) !== 0,
            Se = !$ && (e === "scroll" || e === "scrollend"),
            S = $ ? (z !== null ? z + "Capture" : null) : z;
          $ = [];
          for (var y = E, w; y !== null;) {
            var _ = y;
            if (
              ((w = _.stateNode),
              (_ = _.tag),
              (_ !== 5 && _ !== 26 && _ !== 27) ||
                w === null ||
                S === null ||
                ((_ = Pa(y, S)), _ != null && $.push(On(y, _, w))),
              Se)
            )
              break;
            y = y.return;
          }
          0 < $.length &&
            ((z = new T(z, Q, null, l, R)), D.push({ event: z, listeners: $ }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((z = e === "mouseover" || e === "pointerover"),
            (T = e === "mouseout" || e === "pointerout"),
            z &&
              l !== Bs &&
              (Q = l.relatedTarget || l.fromElement) &&
              (ia(Q) || Q[na]))
          )
            break e;
          if (
            (T || z) &&
            ((z =
              R.window === R
                ? R
                : (z = R.ownerDocument)
                  ? z.defaultView || z.parentWindow
                  : window),
            T
              ? ((Q = l.relatedTarget || l.toElement),
                (T = E),
                (Q = Q ? ia(Q) : null),
                Q !== null &&
                  ((Se = m(Q)),
                  ($ = Q.tag),
                  Q !== Se || ($ !== 5 && $ !== 27 && $ !== 6)) &&
                  (Q = null))
              : ((T = null), (Q = E)),
            T !== Q)
          ) {
            if (
              (($ = Lr),
              (_ = "onMouseLeave"),
              (S = "onMouseEnter"),
              (y = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                (($ = qr),
                (_ = "onPointerLeave"),
                (S = "onPointerEnter"),
                (y = "pointer")),
              (Se = T == null ? z : Ia(T)),
              (w = Q == null ? z : Ia(Q)),
              (z = new $(_, y + "leave", T, l, R)),
              (z.target = Se),
              (z.relatedTarget = w),
              (_ = null),
              ia(R) === E &&
                (($ = new $(S, y + "enter", Q, l, R)),
                ($.target = w),
                ($.relatedTarget = Se),
                (_ = $)),
              (Se = _),
              T && Q)
            )
              t: {
                for ($ = F0, S = T, y = Q, w = 0, _ = S; _; _ = $(_)) w++;
                _ = 0;
                for (var J = y; J; J = $(J)) _++;
                for (; 0 < w - _;) ((S = $(S)), w--);
                for (; 0 < _ - w;) ((y = $(y)), _--);
                for (; w--;) {
                  if (S === y || (y !== null && S === y.alternate)) {
                    $ = S;
                    break t;
                  }
                  ((S = $(S)), (y = $(y)));
                }
                $ = null;
              }
            else $ = null;
            (T !== null && _d(D, z, T, $, !1),
              Q !== null && Se !== null && _d(D, Se, Q, $, !0));
          }
        }
        e: {
          if (
            ((z = E ? Ia(E) : window),
            (T = z.nodeName && z.nodeName.toLowerCase()),
            T === "select" || (T === "input" && z.type === "file"))
          )
            var fe = Kr;
          else if (Zr(z))
            if (Jr) fe = c0;
            else {
              fe = s0;
              var K = i0;
            }
          else
            ((T = z.nodeName),
              !T ||
              T.toLowerCase() !== "input" ||
              (z.type !== "checkbox" && z.type !== "radio")
                ? E && Ls(E.elementType) && (fe = Kr)
                : (fe = u0));
          if (fe && (fe = fe(e, E))) {
            kr(D, fe, l, R);
            break e;
          }
          (K && K(e, z, E),
            e === "focusout" &&
              E &&
              z.type === "number" &&
              E.memoizedProps.value != null &&
              Hs(z, "number", z.value));
        }
        switch (((K = E ? Ia(E) : window), e)) {
          case "focusin":
            (Zr(K) || K.contentEditable === "true") &&
              ((ma = K), (Fs = E), (cn = null));
            break;
          case "focusout":
            cn = Fs = ma = null;
            break;
          case "mousedown":
            Is = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((Is = !1), lo(D, l, R));
            break;
          case "selectionchange":
            if (o0) break;
          case "keydown":
          case "keyup":
            lo(D, l, R);
        }
        var te;
        if (Ks)
          e: {
            switch (e) {
              case "compositionstart":
                var ce = "onCompositionStart";
                break e;
              case "compositionend":
                ce = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ce = "onCompositionUpdate";
                break e;
            }
            ce = void 0;
          }
        else
          ha
            ? Vr(e, l) && (ce = "onCompositionEnd")
            : e === "keydown" &&
              l.keyCode === 229 &&
              (ce = "onCompositionStart");
        (ce &&
          (Yr &&
            l.locale !== "ko" &&
            (ha || ce !== "onCompositionStart"
              ? ce === "onCompositionEnd" && ha && (te = Ur())
              : ((fl = R),
                (Xs = "value" in fl ? fl.value : fl.textContent),
                (ha = !0))),
          (K = Fi(E, ce)),
          0 < K.length &&
            ((ce = new Br(ce, e, null, l, R)),
            D.push({ event: ce, listeners: K }),
            te
              ? (ce.data = te)
              : ((te = Qr(l)), te !== null && (ce.data = te)))),
          (te = e0 ? t0(e, l) : l0(e, l)) &&
            ((ce = Fi(E, "onBeforeInput")),
            0 < ce.length &&
              ((K = new Br("onBeforeInput", "beforeinput", null, l, R)),
              D.push({ event: K, listeners: ce }),
              (K.data = te))),
          K0(D, e, E, l, R));
      }
      Rd(D, t);
    });
  }
  function On(e, t, l) {
    return { instance: e, listener: t, currentTarget: l };
  }
  function Fi(e, t) {
    for (var l = t + "Capture", a = []; e !== null;) {
      var n = e,
        i = n.stateNode;
      if (
        ((n = n.tag),
        (n !== 5 && n !== 26 && n !== 27) ||
          i === null ||
          ((n = Pa(e, l)),
          n != null && a.unshift(On(e, n, i)),
          (n = Pa(e, t)),
          n != null && a.push(On(e, n, i))),
        e.tag === 3)
      )
        return a;
      e = e.return;
    }
    return [];
  }
  function F0(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function _d(e, t, l, a, n) {
    for (var i = t._reactName, c = []; l !== null && l !== a;) {
      var d = l,
        x = d.alternate,
        E = d.stateNode;
      if (((d = d.tag), x !== null && x === a)) break;
      ((d !== 5 && d !== 26 && d !== 27) ||
        E === null ||
        ((x = E),
        n
          ? ((E = Pa(l, i)), E != null && c.unshift(On(l, E, x)))
          : n || ((E = Pa(l, i)), E != null && c.push(On(l, E, x)))),
        (l = l.return));
    }
    c.length !== 0 && e.push({ event: t, listeners: c });
  }
  var I0 = /\r\n?/g,
    P0 = /\u0000|\uFFFD/g;
  function Od(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        I0,
        `
`,
      )
      .replace(P0, "");
  }
  function Dd(e, t) {
    return ((t = Od(t)), Od(e) === t);
  }
  function be(e, t, l, a, n, i) {
    switch (l) {
      case "children":
        typeof a == "string"
          ? t === "body" || (t === "textarea" && a === "") || oa(e, a)
          : (typeof a == "number" || typeof a == "bigint") &&
            t !== "body" &&
            oa(e, "" + a);
        break;
      case "className":
        ti(e, "class", a);
        break;
      case "tabIndex":
        ti(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ti(e, l, a);
        break;
      case "style":
        _r(e, a, i);
        break;
      case "data":
        if (t !== "object") {
          ti(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "symbol" ||
          typeof a == "boolean"
        ) {
          e.removeAttribute(l);
          break;
        }
        ((a = ai("" + a)), e.setAttribute(l, a));
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof i == "function" &&
            (l === "formAction"
              ? (t !== "input" && be(e, t, "name", n.name, n, null),
                be(e, t, "formEncType", n.formEncType, n, null),
                be(e, t, "formMethod", n.formMethod, n, null),
                be(e, t, "formTarget", n.formTarget, n, null))
              : (be(e, t, "encType", n.encType, n, null),
                be(e, t, "method", n.method, n, null),
                be(e, t, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        ((a = ai("" + a)), e.setAttribute(l, a));
        break;
      case "onClick":
        a != null && (e.onclick = Vt);
        break;
      case "onScroll":
        a != null && ie("scroll", e);
        break;
      case "onScrollEnd":
        a != null && ie("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(o(61));
          if (((l = a.__html), l != null)) {
            if (n.children != null) throw Error(o(60));
            e.innerHTML = l;
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "boolean" ||
          typeof a == "symbol"
        ) {
          e.removeAttribute("xlink:href");
          break;
        }
        ((l = ai("" + a)),
          e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol"
          ? e.setAttribute(l, "" + a)
          : e.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol"
          ? e.setAttribute(l, "")
          : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0
          ? e.setAttribute(l, "")
          : a !== !1 &&
              a != null &&
              typeof a != "function" &&
              typeof a != "symbol"
            ? e.setAttribute(l, a)
            : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null &&
        typeof a != "function" &&
        typeof a != "symbol" &&
        !isNaN(a) &&
        1 <= a
          ? e.setAttribute(l, a)
          : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a)
          ? e.removeAttribute(l)
          : e.setAttribute(l, a);
        break;
      case "popover":
        (ie("beforetoggle", e), ie("toggle", e), ei(e, "popover", a));
        break;
      case "xlinkActuate":
        Xt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
        break;
      case "xlinkArcrole":
        Xt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
        break;
      case "xlinkRole":
        Xt(e, "http://www.w3.org/1999/xlink", "xlink:role", a);
        break;
      case "xlinkShow":
        Xt(e, "http://www.w3.org/1999/xlink", "xlink:show", a);
        break;
      case "xlinkTitle":
        Xt(e, "http://www.w3.org/1999/xlink", "xlink:title", a);
        break;
      case "xlinkType":
        Xt(e, "http://www.w3.org/1999/xlink", "xlink:type", a);
        break;
      case "xmlBase":
        Xt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
        break;
      case "xmlLang":
        Xt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
        break;
      case "xmlSpace":
        Xt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
        break;
      case "is":
        ei(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) ||
          (l[0] !== "o" && l[0] !== "O") ||
          (l[1] !== "n" && l[1] !== "N")) &&
          ((l = Am.get(l) || l), ei(e, l, a));
    }
  }
  function jc(e, t, l, a, n, i) {
    switch (l) {
      case "style":
        _r(e, a, i);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(o(61));
          if (((l = a.__html), l != null)) {
            if (n.children != null) throw Error(o(60));
            e.innerHTML = l;
          }
        }
        break;
      case "children":
        typeof a == "string"
          ? oa(e, a)
          : (typeof a == "number" || typeof a == "bigint") && oa(e, "" + a);
        break;
      case "onScroll":
        a != null && ie("scroll", e);
        break;
      case "onScrollEnd":
        a != null && ie("scrollend", e);
        break;
      case "onClick":
        a != null && (e.onclick = Vt);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!jr.hasOwnProperty(l))
          e: {
            if (
              l[0] === "o" &&
              l[1] === "n" &&
              ((n = l.endsWith("Capture")),
              (t = l.slice(2, n ? l.length - 7 : void 0)),
              (i = e[et] || null),
              (i = i != null ? i[l] : null),
              typeof i == "function" && e.removeEventListener(t, i, n),
              typeof a == "function")
            ) {
              (typeof i != "function" &&
                i !== null &&
                (l in e
                  ? (e[l] = null)
                  : e.hasAttribute(l) && e.removeAttribute(l)),
                e.addEventListener(t, a, n));
              break e;
            }
            l in e
              ? (e[l] = a)
              : a === !0
                ? e.setAttribute(l, "")
                : ei(e, l, a);
          }
    }
  }
  function Je(e, t, l) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        (ie("error", e), ie("load", e));
        var a = !1,
          n = !1,
          i;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var c = l[i];
            if (c != null)
              switch (i) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  be(e, t, i, c, l, null);
              }
          }
        (n && be(e, t, "srcSet", l.srcSet, l, null),
          a && be(e, t, "src", l.src, l, null));
        return;
      case "input":
        ie("invalid", e);
        var d = (i = c = n = null),
          x = null,
          E = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var R = l[a];
            if (R != null)
              switch (a) {
                case "name":
                  n = R;
                  break;
                case "type":
                  c = R;
                  break;
                case "checked":
                  x = R;
                  break;
                case "defaultChecked":
                  E = R;
                  break;
                case "value":
                  i = R;
                  break;
                case "defaultValue":
                  d = R;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (R != null) throw Error(o(137, t));
                  break;
                default:
                  be(e, t, a, R, l, null);
              }
          }
        Tr(e, i, d, x, E, c, n, !1);
        return;
      case "select":
        (ie("invalid", e), (a = c = i = null));
        for (n in l)
          if (l.hasOwnProperty(n) && ((d = l[n]), d != null))
            switch (n) {
              case "value":
                i = d;
                break;
              case "defaultValue":
                c = d;
                break;
              case "multiple":
                a = d;
              default:
                be(e, t, n, d, l, null);
            }
        ((t = i),
          (l = c),
          (e.multiple = !!a),
          t != null ? ra(e, !!a, t, !1) : l != null && ra(e, !!a, l, !0));
        return;
      case "textarea":
        (ie("invalid", e), (i = n = a = null));
        for (c in l)
          if (l.hasOwnProperty(c) && ((d = l[c]), d != null))
            switch (c) {
              case "value":
                a = d;
                break;
              case "defaultValue":
                n = d;
                break;
              case "children":
                i = d;
                break;
              case "dangerouslySetInnerHTML":
                if (d != null) throw Error(o(91));
                break;
              default:
                be(e, t, c, d, l, null);
            }
        Rr(e, a, n, i);
        return;
      case "option":
        for (x in l)
          l.hasOwnProperty(x) &&
            ((a = l[x]), a != null) &&
            (x === "selected"
              ? (e.selected =
                  a && typeof a != "function" && typeof a != "symbol")
              : be(e, t, x, a, l, null));
        return;
      case "dialog":
        (ie("beforetoggle", e),
          ie("toggle", e),
          ie("cancel", e),
          ie("close", e));
        break;
      case "iframe":
      case "object":
        ie("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < _n.length; a++) ie(_n[a], e);
        break;
      case "image":
        (ie("error", e), ie("load", e));
        break;
      case "details":
        ie("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        (ie("error", e), ie("load", e));
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (E in l)
          if (l.hasOwnProperty(E) && ((a = l[E]), a != null))
            switch (E) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                be(e, t, E, a, l, null);
            }
        return;
      default:
        if (Ls(t)) {
          for (R in l)
            l.hasOwnProperty(R) &&
              ((a = l[R]), a !== void 0 && jc(e, t, R, a, l, void 0));
          return;
        }
    }
    for (d in l)
      l.hasOwnProperty(d) && ((a = l[d]), a != null && be(e, t, d, a, l, null));
  }
  function ep(e, t, l, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null,
          i = null,
          c = null,
          d = null,
          x = null,
          E = null,
          R = null;
        for (T in l) {
          var D = l[T];
          if (l.hasOwnProperty(T) && D != null)
            switch (T) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                x = D;
              default:
                a.hasOwnProperty(T) || be(e, t, T, null, a, D);
            }
        }
        for (var z in a) {
          var T = a[z];
          if (((D = l[z]), a.hasOwnProperty(z) && (T != null || D != null)))
            switch (z) {
              case "type":
                i = T;
                break;
              case "name":
                n = T;
                break;
              case "checked":
                E = T;
                break;
              case "defaultChecked":
                R = T;
                break;
              case "value":
                c = T;
                break;
              case "defaultValue":
                d = T;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (T != null) throw Error(o(137, t));
                break;
              default:
                T !== D && be(e, t, z, T, a, D);
            }
        }
        Us(e, c, d, x, E, R, i, n);
        return;
      case "select":
        T = c = d = z = null;
        for (i in l)
          if (((x = l[i]), l.hasOwnProperty(i) && x != null))
            switch (i) {
              case "value":
                break;
              case "multiple":
                T = x;
              default:
                a.hasOwnProperty(i) || be(e, t, i, null, a, x);
            }
        for (n in a)
          if (
            ((i = a[n]),
            (x = l[n]),
            a.hasOwnProperty(n) && (i != null || x != null))
          )
            switch (n) {
              case "value":
                z = i;
                break;
              case "defaultValue":
                d = i;
                break;
              case "multiple":
                c = i;
              default:
                i !== x && be(e, t, n, i, a, x);
            }
        ((t = d),
          (l = c),
          (a = T),
          z != null
            ? ra(e, !!l, z, !1)
            : !!a != !!l &&
              (t != null ? ra(e, !!l, t, !0) : ra(e, !!l, l ? [] : "", !1)));
        return;
      case "textarea":
        T = z = null;
        for (d in l)
          if (
            ((n = l[d]),
            l.hasOwnProperty(d) && n != null && !a.hasOwnProperty(d))
          )
            switch (d) {
              case "value":
                break;
              case "children":
                break;
              default:
                be(e, t, d, null, a, n);
            }
        for (c in a)
          if (
            ((n = a[c]),
            (i = l[c]),
            a.hasOwnProperty(c) && (n != null || i != null))
          )
            switch (c) {
              case "value":
                z = n;
                break;
              case "defaultValue":
                T = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== i && be(e, t, c, n, a, i);
            }
        Cr(e, z, T);
        return;
      case "option":
        for (var Q in l)
          ((z = l[Q]),
            l.hasOwnProperty(Q) &&
              z != null &&
              !a.hasOwnProperty(Q) &&
              (Q === "selected" ? (e.selected = !1) : be(e, t, Q, null, a, z)));
        for (x in a)
          ((z = a[x]),
            (T = l[x]),
            a.hasOwnProperty(x) &&
              z !== T &&
              (z != null || T != null) &&
              (x === "selected"
                ? (e.selected =
                    z && typeof z != "function" && typeof z != "symbol")
                : be(e, t, x, z, a, T)));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var $ in l)
          ((z = l[$]),
            l.hasOwnProperty($) &&
              z != null &&
              !a.hasOwnProperty($) &&
              be(e, t, $, null, a, z));
        for (E in a)
          if (
            ((z = a[E]),
            (T = l[E]),
            a.hasOwnProperty(E) && z !== T && (z != null || T != null))
          )
            switch (E) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null) throw Error(o(137, t));
                break;
              default:
                be(e, t, E, z, a, T);
            }
        return;
      default:
        if (Ls(t)) {
          for (var Se in l)
            ((z = l[Se]),
              l.hasOwnProperty(Se) &&
                z !== void 0 &&
                !a.hasOwnProperty(Se) &&
                jc(e, t, Se, void 0, a, z));
          for (R in a)
            ((z = a[R]),
              (T = l[R]),
              !a.hasOwnProperty(R) ||
                z === T ||
                (z === void 0 && T === void 0) ||
                jc(e, t, R, z, a, T));
          return;
        }
    }
    for (var S in l)
      ((z = l[S]),
        l.hasOwnProperty(S) &&
          z != null &&
          !a.hasOwnProperty(S) &&
          be(e, t, S, null, a, z));
    for (D in a)
      ((z = a[D]),
        (T = l[D]),
        !a.hasOwnProperty(D) ||
          z === T ||
          (z == null && T == null) ||
          be(e, t, D, z, a, T));
  }
  function Ud(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function tp() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0;
        a < l.length;
        a++
      ) {
        var n = l[a],
          i = n.transferSize,
          c = n.initiatorType,
          d = n.duration;
        if (i && d && Ud(c)) {
          for (c = 0, d = n.responseEnd, a += 1; a < l.length; a++) {
            var x = l[a],
              E = x.startTime;
            if (E > d) break;
            var R = x.transferSize,
              D = x.initiatorType;
            R &&
              Ud(D) &&
              ((x = x.responseEnd), (c += R * (x < d ? 1 : (d - E) / (x - E))));
          }
          if ((--a, (t += (8 * (i + c)) / (n.duration / 1e3)), e++, 10 < e))
            break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection &&
      ((e = navigator.connection.downlink), typeof e == "number")
      ? e
      : 5;
  }
  var wc = null,
    Ec = null;
  function Ii(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Hd(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Ld(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function zc(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      typeof t.children == "bigint" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Ac = null;
  function lp() {
    var e = window.event;
    return e && e.type === "popstate"
      ? e === Ac
        ? !1
        : ((Ac = e), !0)
      : ((Ac = null), !1);
  }
  var Bd = typeof setTimeout == "function" ? setTimeout : void 0,
    ap = typeof clearTimeout == "function" ? clearTimeout : void 0,
    qd = typeof Promise == "function" ? Promise : void 0,
    np =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof qd < "u"
          ? function (e) {
              return qd.resolve(null).then(e).catch(ip);
            }
          : Bd;
  function ip(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function Tl(e) {
    return e === "head";
  }
  function Yd(e, t) {
    var l = t,
      a = 0;
    do {
      var n = l.nextSibling;
      if ((e.removeChild(l), n && n.nodeType === 8))
        if (((l = n.data), l === "/$" || l === "/&")) {
          if (a === 0) {
            (e.removeChild(n), Ga(t));
            return;
          }
          a--;
        } else if (
          l === "$" ||
          l === "$?" ||
          l === "$~" ||
          l === "$!" ||
          l === "&"
        )
          a++;
        else if (l === "html") Dn(e.ownerDocument.documentElement);
        else if (l === "head") {
          ((l = e.ownerDocument.head), Dn(l));
          for (var i = l.firstChild; i;) {
            var c = i.nextSibling,
              d = i.nodeName;
            (i[Fa] ||
              d === "SCRIPT" ||
              d === "STYLE" ||
              (d === "LINK" && i.rel.toLowerCase() === "stylesheet") ||
              l.removeChild(i),
              (i = c));
          }
        } else l === "body" && Dn(e.ownerDocument.body);
      l = n;
    } while (l);
    Ga(t);
  }
  function Gd(e, t) {
    var l = e;
    e = 0;
    do {
      var a = l.nextSibling;
      if (
        (l.nodeType === 1
          ? t
            ? ((l._stashedDisplay = l.style.display),
              (l.style.display = "none"))
            : ((l.style.display = l._stashedDisplay || ""),
              l.getAttribute("style") === "" && l.removeAttribute("style"))
          : l.nodeType === 3 &&
            (t
              ? ((l._stashedText = l.nodeValue), (l.nodeValue = ""))
              : (l.nodeValue = l._stashedText || "")),
        a && a.nodeType === 8)
      )
        if (((l = a.data), l === "/$")) {
          if (e === 0) break;
          e--;
        } else (l !== "$" && l !== "$?" && l !== "$~" && l !== "$!") || e++;
      l = a;
    } while (l);
  }
  function Tc(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
      var l = t;
      switch (((t = t.nextSibling), l.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (Tc(l), Os(l));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(l);
    }
  }
  function sp(e, t, l, a) {
    for (; e.nodeType === 1;) {
      var n = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (a) {
        if (!e[Fa])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (
                ((i = e.getAttribute("rel")),
                i === "stylesheet" && e.hasAttribute("data-precedence"))
              )
                break;
              if (
                i !== n.rel ||
                e.getAttribute("href") !==
                  (n.href == null || n.href === "" ? null : n.href) ||
                e.getAttribute("crossorigin") !==
                  (n.crossOrigin == null ? null : n.crossOrigin) ||
                e.getAttribute("title") !== (n.title == null ? null : n.title)
              )
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (
                ((i = e.getAttribute("src")),
                (i !== (n.src == null ? null : n.src) ||
                  e.getAttribute("type") !== (n.type == null ? null : n.type) ||
                  e.getAttribute("crossorigin") !==
                    (n.crossOrigin == null ? null : n.crossOrigin)) &&
                  i &&
                  e.hasAttribute("async") &&
                  !e.hasAttribute("itemprop"))
              )
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var i = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === i) return e;
      } else return e;
      if (((e = At(e.nextSibling)), e === null)) break;
    }
    return null;
  }
  function up(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3;)
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !l) ||
        ((e = At(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function Xd(e, t) {
    for (; e.nodeType !== 8;)
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !t) ||
        ((e = At(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function Cc(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Rc(e) {
    return (
      e.data === "$!" ||
      (e.data === "$?" && e.ownerDocument.readyState !== "loading")
    );
  }
  function cp(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading") t();
    else {
      var a = function () {
        (t(), l.removeEventListener("DOMContentLoaded", a));
      };
      (l.addEventListener("DOMContentLoaded", a), (e._reactRetry = a));
    }
  }
  function At(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (
          ((t = e.data),
          t === "$" ||
            t === "$!" ||
            t === "$?" ||
            t === "$~" ||
            t === "&" ||
            t === "F!" ||
            t === "F")
        )
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var Mc = null;
  function Vd(e) {
    e = e.nextSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0) return At(e.nextSibling);
          t--;
        } else
          (l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&") ||
            t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Qd(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (t === 0) return e;
          t--;
        } else (l !== "/$" && l !== "/&") || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Zd(e, t, l) {
    switch (((t = Ii(l)), e)) {
      case "html":
        if (((e = t.documentElement), !e)) throw Error(o(452));
        return e;
      case "head":
        if (((e = t.head), !e)) throw Error(o(453));
        return e;
      case "body":
        if (((e = t.body), !e)) throw Error(o(454));
        return e;
      default:
        throw Error(o(451));
    }
  }
  function Dn(e) {
    for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
    Os(e);
  }
  var Tt = new Map(),
    kd = new Set();
  function Pi(e) {
    return typeof e.getRootNode == "function"
      ? e.getRootNode()
      : e.nodeType === 9
        ? e
        : e.ownerDocument;
  }
  var il = G.d;
  G.d = { f: rp, r: op, D: fp, C: dp, L: hp, m: mp, X: xp, S: pp, M: vp };
  function rp() {
    var e = il.f(),
      t = Qi();
    return e || t;
  }
  function op(e) {
    var t = sa(e);
    t !== null && t.tag === 5 && t.type === "form" ? rf(t) : il.r(e);
  }
  var Ba = typeof document > "u" ? null : document;
  function Kd(e, t, l) {
    var a = Ba;
    if (a && typeof t == "string" && t) {
      var n = bt(t);
      ((n = 'link[rel="' + e + '"][href="' + n + '"]'),
        typeof l == "string" && (n += '[crossorigin="' + l + '"]'),
        kd.has(n) ||
          (kd.add(n),
          (e = { rel: e, crossOrigin: l, href: t }),
          a.querySelector(n) === null &&
            ((t = a.createElement("link")),
            Je(t, "link", e),
            Xe(t),
            a.head.appendChild(t))));
    }
  }
  function fp(e) {
    (il.D(e), Kd("dns-prefetch", e, null));
  }
  function dp(e, t) {
    (il.C(e, t), Kd("preconnect", e, t));
  }
  function hp(e, t, l) {
    il.L(e, t, l);
    var a = Ba;
    if (a && e && t) {
      var n = 'link[rel="preload"][as="' + bt(t) + '"]';
      t === "image" && l && l.imageSrcSet
        ? ((n += '[imagesrcset="' + bt(l.imageSrcSet) + '"]'),
          typeof l.imageSizes == "string" &&
            (n += '[imagesizes="' + bt(l.imageSizes) + '"]'))
        : (n += '[href="' + bt(e) + '"]');
      var i = n;
      switch (t) {
        case "style":
          i = qa(e);
          break;
        case "script":
          i = Ya(e);
      }
      Tt.has(i) ||
        ((e = j(
          {
            rel: "preload",
            href: t === "image" && l && l.imageSrcSet ? void 0 : e,
            as: t,
          },
          l,
        )),
        Tt.set(i, e),
        a.querySelector(n) !== null ||
          (t === "style" && a.querySelector(Un(i))) ||
          (t === "script" && a.querySelector(Hn(i))) ||
          ((t = a.createElement("link")),
          Je(t, "link", e),
          Xe(t),
          a.head.appendChild(t)));
    }
  }
  function mp(e, t) {
    il.m(e, t);
    var l = Ba;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script",
        n =
          'link[rel="modulepreload"][as="' + bt(a) + '"][href="' + bt(e) + '"]',
        i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = Ya(e);
      }
      if (
        !Tt.has(i) &&
        ((e = j({ rel: "modulepreload", href: e }, t)),
        Tt.set(i, e),
        l.querySelector(n) === null)
      ) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Hn(i))) return;
        }
        ((a = l.createElement("link")),
          Je(a, "link", e),
          Xe(a),
          l.head.appendChild(a));
      }
    }
  }
  function pp(e, t, l) {
    il.S(e, t, l);
    var a = Ba;
    if (a && e) {
      var n = ua(a).hoistableStyles,
        i = qa(e);
      t = t || "default";
      var c = n.get(i);
      if (!c) {
        var d = { loading: 0, preload: null };
        if ((c = a.querySelector(Un(i)))) d.loading = 5;
        else {
          ((e = j({ rel: "stylesheet", href: e, "data-precedence": t }, l)),
            (l = Tt.get(i)) && _c(e, l));
          var x = (c = a.createElement("link"));
          (Xe(x),
            Je(x, "link", e),
            (x._p = new Promise(function (E, R) {
              ((x.onload = E), (x.onerror = R));
            })),
            x.addEventListener("load", function () {
              d.loading |= 1;
            }),
            x.addEventListener("error", function () {
              d.loading |= 2;
            }),
            (d.loading |= 4),
            es(c, t, a));
        }
        ((c = { type: "stylesheet", instance: c, count: 1, state: d }),
          n.set(i, c));
      }
    }
  }
  function xp(e, t) {
    il.X(e, t);
    var l = Ba;
    if (l && e) {
      var a = ua(l).hoistableScripts,
        n = Ya(e),
        i = a.get(n);
      i ||
        ((i = l.querySelector(Hn(n))),
        i ||
          ((e = j({ src: e, async: !0 }, t)),
          (t = Tt.get(n)) && Oc(e, t),
          (i = l.createElement("script")),
          Xe(i),
          Je(i, "link", e),
          l.head.appendChild(i)),
        (i = { type: "script", instance: i, count: 1, state: null }),
        a.set(n, i));
    }
  }
  function vp(e, t) {
    il.M(e, t);
    var l = Ba;
    if (l && e) {
      var a = ua(l).hoistableScripts,
        n = Ya(e),
        i = a.get(n);
      i ||
        ((i = l.querySelector(Hn(n))),
        i ||
          ((e = j({ src: e, async: !0, type: "module" }, t)),
          (t = Tt.get(n)) && Oc(e, t),
          (i = l.createElement("script")),
          Xe(i),
          Je(i, "link", e),
          l.head.appendChild(i)),
        (i = { type: "script", instance: i, count: 1, state: null }),
        a.set(n, i));
    }
  }
  function Jd(e, t, l, a) {
    var n = (n = ae.current) ? Pi(n) : null;
    if (!n) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string"
          ? ((t = qa(l.href)),
            (l = ua(n).hoistableStyles),
            (a = l.get(t)),
            a ||
              ((a = { type: "style", instance: null, count: 0, state: null }),
              l.set(t, a)),
            a)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          l.rel === "stylesheet" &&
          typeof l.href == "string" &&
          typeof l.precedence == "string"
        ) {
          e = qa(l.href);
          var i = ua(n).hoistableStyles,
            c = i.get(e);
          if (
            (c ||
              ((n = n.ownerDocument || n),
              (c = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              i.set(e, c),
              (i = n.querySelector(Un(e))) &&
                !i._p &&
                ((c.instance = i), (c.state.loading = 5)),
              Tt.has(e) ||
                ((l = {
                  rel: "preload",
                  as: "style",
                  href: l.href,
                  crossOrigin: l.crossOrigin,
                  integrity: l.integrity,
                  media: l.media,
                  hrefLang: l.hrefLang,
                  referrerPolicy: l.referrerPolicy,
                }),
                Tt.set(e, l),
                i || gp(n, e, l, c.state))),
            t && a === null)
          )
            throw Error(o(528, ""));
          return c;
        }
        if (t && a !== null) throw Error(o(529, ""));
        return null;
      case "script":
        return (
          (t = l.async),
          (l = l.src),
          typeof l == "string" &&
          t &&
          typeof t != "function" &&
          typeof t != "symbol"
            ? ((t = Ya(l)),
              (l = ua(n).hoistableScripts),
              (a = l.get(t)),
              a ||
                ((a = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                l.set(t, a)),
              a)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(o(444, e));
    }
  }
  function qa(e) {
    return 'href="' + bt(e) + '"';
  }
  function Un(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function $d(e) {
    return j({}, e, { "data-precedence": e.precedence, precedence: null });
  }
  function gp(e, t, l, a) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]")
      ? (a.loading = 1)
      : ((t = e.createElement("link")),
        (a.preload = t),
        t.addEventListener("load", function () {
          return (a.loading |= 1);
        }),
        t.addEventListener("error", function () {
          return (a.loading |= 2);
        }),
        Je(t, "link", l),
        Xe(t),
        e.head.appendChild(t));
  }
  function Ya(e) {
    return '[src="' + bt(e) + '"]';
  }
  function Hn(e) {
    return "script[async]" + e;
  }
  function Wd(e, t, l) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case "style":
          var a = e.querySelector('style[data-href~="' + bt(l.href) + '"]');
          if (a) return ((t.instance = a), Xe(a), a);
          var n = j({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null,
          });
          return (
            (a = (e.ownerDocument || e).createElement("style")),
            Xe(a),
            Je(a, "style", n),
            es(a, l.precedence, e),
            (t.instance = a)
          );
        case "stylesheet":
          n = qa(l.href);
          var i = e.querySelector(Un(n));
          if (i) return ((t.state.loading |= 4), (t.instance = i), Xe(i), i);
          ((a = $d(l)),
            (n = Tt.get(n)) && _c(a, n),
            (i = (e.ownerDocument || e).createElement("link")),
            Xe(i));
          var c = i;
          return (
            (c._p = new Promise(function (d, x) {
              ((c.onload = d), (c.onerror = x));
            })),
            Je(i, "link", a),
            (t.state.loading |= 4),
            es(i, l.precedence, e),
            (t.instance = i)
          );
        case "script":
          return (
            (i = Ya(l.src)),
            (n = e.querySelector(Hn(i)))
              ? ((t.instance = n), Xe(n), n)
              : ((a = l),
                (n = Tt.get(i)) && ((a = j({}, l)), Oc(a, n)),
                (e = e.ownerDocument || e),
                (n = e.createElement("script")),
                Xe(n),
                Je(n, "link", a),
                e.head.appendChild(n),
                (t.instance = n))
          );
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" &&
        (t.state.loading & 4) === 0 &&
        ((a = t.instance), (t.state.loading |= 4), es(a, l.precedence, e));
    return t.instance;
  }
  function es(e, t, l) {
    for (
      var a = l.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        n = a.length ? a[a.length - 1] : null,
        i = n,
        c = 0;
      c < a.length;
      c++
    ) {
      var d = a[c];
      if (d.dataset.precedence === t) i = d;
      else if (i !== n) break;
    }
    i
      ? i.parentNode.insertBefore(e, i.nextSibling)
      : ((t = l.nodeType === 9 ? l.head : l), t.insertBefore(e, t.firstChild));
  }
  function _c(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.title == null && (e.title = t.title));
  }
  function Oc(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.integrity == null && (e.integrity = t.integrity));
  }
  var ts = null;
  function Fd(e, t, l) {
    if (ts === null) {
      var a = new Map(),
        n = (ts = new Map());
      n.set(l, a);
    } else ((n = ts), (a = n.get(l)), a || ((a = new Map()), n.set(l, a)));
    if (a.has(e)) return a;
    for (
      a.set(e, null), l = l.getElementsByTagName(e), n = 0;
      n < l.length;
      n++
    ) {
      var i = l[n];
      if (
        !(
          i[Fa] ||
          i[Qe] ||
          (e === "link" && i.getAttribute("rel") === "stylesheet")
        ) &&
        i.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var c = i.getAttribute(t) || "";
        c = e + c;
        var d = a.get(c);
        d ? d.push(i) : a.set(c, [i]);
      }
    }
    return a;
  }
  function Id(e, t, l) {
    ((e = e.ownerDocument || e),
      e.head.insertBefore(
        l,
        t === "title" ? e.querySelector("head > title") : null,
      ));
  }
  function yp(e, t, l) {
    if (l === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof t.precedence != "string" ||
          typeof t.href != "string" ||
          t.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof t.rel != "string" ||
          typeof t.href != "string" ||
          t.href === "" ||
          t.onLoad ||
          t.onError
        )
          break;
        return t.rel === "stylesheet"
          ? ((e = t.disabled), typeof t.precedence == "string" && e == null)
          : !0;
      case "script":
        if (
          t.async &&
          typeof t.async != "function" &&
          typeof t.async != "symbol" &&
          !t.onLoad &&
          !t.onError &&
          t.src &&
          typeof t.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function Pd(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function bp(e, t, l, a) {
    if (
      l.type === "stylesheet" &&
      (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
      (l.state.loading & 4) === 0
    ) {
      if (l.instance === null) {
        var n = qa(a.href),
          i = t.querySelector(Un(n));
        if (i) {
          ((t = i._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (e.count++, (e = ls.bind(e)), t.then(e, e)),
            (l.state.loading |= 4),
            (l.instance = i),
            Xe(i));
          return;
        }
        ((i = t.ownerDocument || t),
          (a = $d(a)),
          (n = Tt.get(n)) && _c(a, n),
          (i = i.createElement("link")),
          Xe(i));
        var c = i;
        ((c._p = new Promise(function (d, x) {
          ((c.onload = d), (c.onerror = x));
        })),
          Je(i, "link", a),
          (l.instance = i));
      }
      (e.stylesheets === null && (e.stylesheets = new Map()),
        e.stylesheets.set(l, t),
        (t = l.state.preload) &&
          (l.state.loading & 3) === 0 &&
          (e.count++,
          (l = ls.bind(e)),
          t.addEventListener("load", l),
          t.addEventListener("error", l)));
    }
  }
  var Dc = 0;
  function Sp(e, t) {
    return (
      e.stylesheets && e.count === 0 && ns(e, e.stylesheets),
      0 < e.count || 0 < e.imgCount
        ? function (l) {
            var a = setTimeout(function () {
              if ((e.stylesheets && ns(e, e.stylesheets), e.unsuspend)) {
                var i = e.unsuspend;
                ((e.unsuspend = null), i());
              }
            }, 6e4 + t);
            0 < e.imgBytes && Dc === 0 && (Dc = 62500 * tp());
            var n = setTimeout(
              function () {
                if (
                  ((e.waitingForImages = !1),
                  e.count === 0 &&
                    (e.stylesheets && ns(e, e.stylesheets), e.unsuspend))
                ) {
                  var i = e.unsuspend;
                  ((e.unsuspend = null), i());
                }
              },
              (e.imgBytes > Dc ? 50 : 800) + t,
            );
            return (
              (e.unsuspend = l),
              function () {
                ((e.unsuspend = null), clearTimeout(a), clearTimeout(n));
              }
            );
          }
        : null
    );
  }
  function ls() {
    if (
      (this.count--,
      this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) ns(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        ((this.unsuspend = null), e());
      }
    }
  }
  var as = null;
  function ns(e, t) {
    ((e.stylesheets = null),
      e.unsuspend !== null &&
        (e.count++,
        (as = new Map()),
        t.forEach(Np, e),
        (as = null),
        ls.call(e)));
  }
  function Np(e, t) {
    if (!(t.state.loading & 4)) {
      var l = as.get(e);
      if (l) var a = l.get(null);
      else {
        ((l = new Map()), as.set(e, l));
        for (
          var n = e.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            i = 0;
          i < n.length;
          i++
        ) {
          var c = n[i];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") &&
            (l.set(c.dataset.precedence, c), (a = c));
        }
        a && l.set(null, a);
      }
      ((n = t.instance),
        (c = n.getAttribute("data-precedence")),
        (i = l.get(c) || a),
        i === a && l.set(null, n),
        l.set(c, n),
        this.count++,
        (a = ls.bind(this)),
        n.addEventListener("load", a),
        n.addEventListener("error", a),
        i
          ? i.parentNode.insertBefore(n, i.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e),
            e.insertBefore(n, e.firstChild)),
        (t.state.loading |= 4));
    }
  }
  var Ln = {
    $$typeof: Z,
    Provider: null,
    Consumer: null,
    _currentValue: W,
    _currentValue2: W,
    _threadCount: 0,
  };
  function jp(e, t, l, a, n, i, c, d, x) {
    ((this.tag = 1),
      (this.containerInfo = e),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = Cs(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Cs(0)),
      (this.hiddenUpdates = Cs(null)),
      (this.identifierPrefix = a),
      (this.onUncaughtError = n),
      (this.onCaughtError = i),
      (this.onRecoverableError = c),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = x),
      (this.incompleteTransitions = new Map()));
  }
  function eh(e, t, l, a, n, i, c, d, x, E, R, D) {
    return (
      (e = new jp(e, t, l, c, x, E, R, D, d)),
      (t = 1),
      i === !0 && (t |= 24),
      (i = ft(3, null, null, t)),
      (e.current = i),
      (i.stateNode = e),
      (t = hu()),
      t.refCount++,
      (e.pooledCache = t),
      t.refCount++,
      (i.memoizedState = { element: a, isDehydrated: l, cache: t }),
      vu(i),
      e
    );
  }
  function th(e) {
    return e ? ((e = va), e) : va;
  }
  function lh(e, t, l, a, n, i) {
    ((n = th(n)),
      a.context === null ? (a.context = n) : (a.pendingContext = n),
      (a = vl(t)),
      (a.payload = { element: l }),
      (i = i === void 0 ? null : i),
      i !== null && (a.callback = i),
      (l = gl(e, a, t)),
      l !== null && (st(l, e, t), pn(l, e, t)));
  }
  function ah(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function Uc(e, t) {
    (ah(e, t), (e = e.alternate) && ah(e, t));
  }
  function nh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Xl(e, 67108864);
      (t !== null && st(t, e, 67108864), Uc(e, 67108864));
    }
  }
  function ih(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = xt();
      t = Rs(t);
      var l = Xl(e, t);
      (l !== null && st(l, e, t), Uc(e, t));
    }
  }
  var is = !0;
  function wp(e, t, l, a) {
    var n = M.T;
    M.T = null;
    var i = G.p;
    try {
      ((G.p = 2), Hc(e, t, l, a));
    } finally {
      ((G.p = i), (M.T = n));
    }
  }
  function Ep(e, t, l, a) {
    var n = M.T;
    M.T = null;
    var i = G.p;
    try {
      ((G.p = 8), Hc(e, t, l, a));
    } finally {
      ((G.p = i), (M.T = n));
    }
  }
  function Hc(e, t, l, a) {
    if (is) {
      var n = Lc(a);
      if (n === null) (Nc(e, t, a, ss, l), uh(e, a));
      else if (Ap(n, e, t, l, a)) a.stopPropagation();
      else if ((uh(e, a), t & 4 && -1 < zp.indexOf(e))) {
        for (; n !== null;) {
          var i = sa(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (((i = i.stateNode), i.current.memoizedState.isDehydrated)) {
                  var c = Ll(i.pendingLanes);
                  if (c !== 0) {
                    var d = i;
                    for (d.pendingLanes |= 2, d.entangledLanes |= 2; c;) {
                      var x = 1 << (31 - rt(c));
                      ((d.entanglements[1] |= x), (c &= ~x));
                    }
                    (qt(i), (he & 6) === 0 && ((Xi = ut() + 500), Mn(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((d = Xl(i, 2)), d !== null && st(d, i, 2), Qi(), Uc(i, 2));
            }
          if (((i = Lc(a)), i === null && Nc(e, t, a, ss, l), i === n)) break;
          n = i;
        }
        n !== null && a.stopPropagation();
      } else Nc(e, t, a, null, l);
    }
  }
  function Lc(e) {
    return ((e = qs(e)), Bc(e));
  }
  var ss = null;
  function Bc(e) {
    if (((ss = null), (e = ia(e)), e !== null)) {
      var t = m(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (((e = g(t)), e !== null)) return e;
          e = null;
        } else if (l === 31) {
          if (((e = N(t)), e !== null)) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return ((ss = e), null);
  }
  function sh(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (fm()) {
          case dr:
            return 2;
          case hr:
            return 8;
          case $n:
          case dm:
            return 32;
          case mr:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var qc = !1,
    Cl = null,
    Rl = null,
    Ml = null,
    Bn = new Map(),
    qn = new Map(),
    _l = [],
    zp =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function uh(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Cl = null;
        break;
      case "dragenter":
      case "dragleave":
        Rl = null;
        break;
      case "mouseover":
      case "mouseout":
        Ml = null;
        break;
      case "pointerover":
      case "pointerout":
        Bn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        qn.delete(t.pointerId);
    }
  }
  function Yn(e, t, l, a, n, i) {
    return e === null || e.nativeEvent !== i
      ? ((e = {
          blockedOn: t,
          domEventName: l,
          eventSystemFlags: a,
          nativeEvent: i,
          targetContainers: [n],
        }),
        t !== null && ((t = sa(t)), t !== null && nh(t)),
        e)
      : ((e.eventSystemFlags |= a),
        (t = e.targetContainers),
        n !== null && t.indexOf(n) === -1 && t.push(n),
        e);
  }
  function Ap(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return ((Cl = Yn(Cl, e, t, l, a, n)), !0);
      case "dragenter":
        return ((Rl = Yn(Rl, e, t, l, a, n)), !0);
      case "mouseover":
        return ((Ml = Yn(Ml, e, t, l, a, n)), !0);
      case "pointerover":
        var i = n.pointerId;
        return (Bn.set(i, Yn(Bn.get(i) || null, e, t, l, a, n)), !0);
      case "gotpointercapture":
        return (
          (i = n.pointerId),
          qn.set(i, Yn(qn.get(i) || null, e, t, l, a, n)),
          !0
        );
    }
    return !1;
  }
  function ch(e) {
    var t = ia(e.target);
    if (t !== null) {
      var l = m(t);
      if (l !== null) {
        if (((t = l.tag), t === 13)) {
          if (((t = g(l)), t !== null)) {
            ((e.blockedOn = t),
              br(e.priority, function () {
                ih(l);
              }));
            return;
          }
        } else if (t === 31) {
          if (((t = N(l)), t !== null)) {
            ((e.blockedOn = t),
              br(e.priority, function () {
                ih(l);
              }));
            return;
          }
        } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function us(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
      var l = Lc(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(l.type, l);
        ((Bs = a), l.target.dispatchEvent(a), (Bs = null));
      } else return ((t = sa(l)), t !== null && nh(t), (e.blockedOn = l), !1);
      t.shift();
    }
    return !0;
  }
  function rh(e, t, l) {
    us(e) && l.delete(t);
  }
  function Tp() {
    ((qc = !1),
      Cl !== null && us(Cl) && (Cl = null),
      Rl !== null && us(Rl) && (Rl = null),
      Ml !== null && us(Ml) && (Ml = null),
      Bn.forEach(rh),
      qn.forEach(rh));
  }
  function cs(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      qc ||
        ((qc = !0),
        u.unstable_scheduleCallback(u.unstable_NormalPriority, Tp)));
  }
  var rs = null;
  function oh(e) {
    rs !== e &&
      ((rs = e),
      u.unstable_scheduleCallback(u.unstable_NormalPriority, function () {
        rs === e && (rs = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t],
            a = e[t + 1],
            n = e[t + 2];
          if (typeof a != "function") {
            if (Bc(a || l) === null) continue;
            break;
          }
          var i = sa(l);
          i !== null &&
            (e.splice(t, 3),
            (t -= 3),
            Lu(i, { pending: !0, data: n, method: l.method, action: a }, a, n));
        }
      }));
  }
  function Ga(e) {
    function t(x) {
      return cs(x, e);
    }
    (Cl !== null && cs(Cl, e),
      Rl !== null && cs(Rl, e),
      Ml !== null && cs(Ml, e),
      Bn.forEach(t),
      qn.forEach(t));
    for (var l = 0; l < _l.length; l++) {
      var a = _l[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < _l.length && ((l = _l[0]), l.blockedOn === null);)
      (ch(l), l.blockedOn === null && _l.shift());
    if (((l = (e.ownerDocument || e).$$reactFormReplay), l != null))
      for (a = 0; a < l.length; a += 3) {
        var n = l[a],
          i = l[a + 1],
          c = n[et] || null;
        if (typeof i == "function") c || oh(l);
        else if (c) {
          var d = null;
          if (i && i.hasAttribute("formAction")) {
            if (((n = i), (c = i[et] || null))) d = c.formAction;
            else if (Bc(n) !== null) continue;
          } else d = c.action;
          (typeof d == "function" ? (l[a + 1] = d) : (l.splice(a, 3), (a -= 3)),
            oh(l));
        }
      }
  }
  function fh() {
    function e(i) {
      i.canIntercept &&
        i.info === "react-transition" &&
        i.intercept({
          handler: function () {
            return new Promise(function (c) {
              return (n = c);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function t() {
      (n !== null && (n(), (n = null)), a || setTimeout(l, 20));
    }
    function l() {
      if (!a && !navigation.transition) {
        var i = navigation.currentEntry;
        i &&
          i.url != null &&
          navigation.navigate(i.url, {
            state: i.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var a = !1,
        n = null;
      return (
        navigation.addEventListener("navigate", e),
        navigation.addEventListener("navigatesuccess", t),
        navigation.addEventListener("navigateerror", t),
        setTimeout(l, 100),
        function () {
          ((a = !0),
            navigation.removeEventListener("navigate", e),
            navigation.removeEventListener("navigatesuccess", t),
            navigation.removeEventListener("navigateerror", t),
            n !== null && (n(), (n = null)));
        }
      );
    }
  }
  function Yc(e) {
    this._internalRoot = e;
  }
  ((os.prototype.render = Yc.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(o(409));
      var l = t.current,
        a = xt();
      lh(l, a, e, t, null, null);
    }),
    (os.prototype.unmount = Yc.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          (lh(e.current, 2, null, e, null, null), Qi(), (t[na] = null));
        }
      }));
  function os(e) {
    this._internalRoot = e;
  }
  os.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = yr();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < _l.length && t !== 0 && t < _l[l].priority; l++);
      (_l.splice(l, 0, e), l === 0 && ch(e));
    }
  };
  var dh = r.version;
  if (dh !== "19.2.4") throw Error(o(527, dh, "19.2.4"));
  G.findDOMNode = function (e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function"
        ? Error(o(188))
        : ((e = Object.keys(e).join(",")), Error(o(268, e)));
    return (
      (e = p(t)),
      (e = e !== null ? C(e) : null),
      (e = e === null ? null : e.stateNode),
      e
    );
  };
  var Cp = {
    bundleType: 0,
    version: "19.2.4",
    rendererPackageName: "react-dom",
    currentDispatcherRef: M,
    reconcilerVersion: "19.2.4",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var fs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!fs.isDisabled && fs.supportsFiber)
      try {
        ((Ja = fs.inject(Cp)), (ct = fs));
      } catch {}
  }
  return (
    (Xn.createRoot = function (e, t) {
      if (!h(e)) throw Error(o(299));
      var l = !1,
        a = "",
        n = yf,
        i = bf,
        c = Sf;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (l = !0),
          t.identifierPrefix !== void 0 && (a = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (n = t.onUncaughtError),
          t.onCaughtError !== void 0 && (i = t.onCaughtError),
          t.onRecoverableError !== void 0 && (c = t.onRecoverableError)),
        (t = eh(e, 1, !1, null, null, l, a, null, n, i, c, fh)),
        (e[na] = t.current),
        Sc(e),
        new Yc(t)
      );
    }),
    (Xn.hydrateRoot = function (e, t, l) {
      if (!h(e)) throw Error(o(299));
      var a = !1,
        n = "",
        i = yf,
        c = bf,
        d = Sf,
        x = null;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (a = !0),
          l.identifierPrefix !== void 0 && (n = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (i = l.onUncaughtError),
          l.onCaughtError !== void 0 && (c = l.onCaughtError),
          l.onRecoverableError !== void 0 && (d = l.onRecoverableError),
          l.formState !== void 0 && (x = l.formState)),
        (t = eh(e, 1, !0, t, l ?? null, a, n, x, i, c, d, fh)),
        (t.context = th(null)),
        (l = t.current),
        (a = xt()),
        (a = Rs(a)),
        (n = vl(a)),
        (n.callback = null),
        gl(l, n, a),
        (l = a),
        (t.current.lanes = l),
        Wa(t, l),
        qt(t),
        (e[na] = t.current),
        Sc(e),
        new os(t)
      );
    }),
    (Xn.version = "19.2.4"),
    Xn
  );
}
var Nh;
function qp() {
  if (Nh) return Vc.exports;
  Nh = 1;
  function u() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (r) {
        console.error(r);
      }
  }
  return (u(), (Vc.exports = Bp()), Vc.exports);
}
var Yp = qp();
const Gp = Dh(Yp);
var jh = "popstate";
function Xp(u = {}) {
  function r(h, m) {
    let {
      pathname: g = "/",
      search: N = "",
      hash: v = "",
    } = aa(h.location.hash.substring(1));
    return (
      !g.startsWith("/") && !g.startsWith(".") && (g = "/" + g),
      Ic(
        "",
        { pathname: g, search: N, hash: v },
        (m.state && m.state.usr) || null,
        (m.state && m.state.key) || "default",
      )
    );
  }
  function f(h, m) {
    let g = h.document.querySelector("base"),
      N = "";
    if (g && g.getAttribute("href")) {
      let v = h.location.href,
        p = v.indexOf("#");
      N = p === -1 ? v : v.slice(0, p);
    }
    return N + "#" + (typeof m == "string" ? m : Zn(m));
  }
  function o(h, m) {
    Ct(
      h.pathname.charAt(0) === "/",
      `relative pathnames are not supported in hash history.push(${JSON.stringify(m)})`,
    );
  }
  return Qp(r, f, o, u);
}
function Ae(u, r) {
  if (u === !1 || u === null || typeof u > "u") throw new Error(r);
}
function Ct(u, r) {
  if (!u) {
    typeof console < "u" && console.warn(r);
    try {
      throw new Error(r);
    } catch {}
  }
}
function Vp() {
  return Math.random().toString(36).substring(2, 10);
}
function wh(u, r) {
  return { usr: u.state, key: u.key, idx: r };
}
function Ic(u, r, f = null, o) {
  return {
    pathname: typeof u == "string" ? u : u.pathname,
    search: "",
    hash: "",
    ...(typeof r == "string" ? aa(r) : r),
    state: f,
    key: (r && r.key) || o || Vp(),
  };
}
function Zn({ pathname: u = "/", search: r = "", hash: f = "" }) {
  return (
    r && r !== "?" && (u += r.charAt(0) === "?" ? r : "?" + r),
    f && f !== "#" && (u += f.charAt(0) === "#" ? f : "#" + f),
    u
  );
}
function aa(u) {
  let r = {};
  if (u) {
    let f = u.indexOf("#");
    f >= 0 && ((r.hash = u.substring(f)), (u = u.substring(0, f)));
    let o = u.indexOf("?");
    (o >= 0 && ((r.search = u.substring(o)), (u = u.substring(0, o))),
      u && (r.pathname = u));
  }
  return r;
}
function Qp(u, r, f, o = {}) {
  let { window: h = document.defaultView, v5Compat: m = !1 } = o,
    g = h.history,
    N = "POP",
    v = null,
    p = C();
  p == null && ((p = 0), g.replaceState({ ...g.state, idx: p }, ""));
  function C() {
    return (g.state || { idx: null }).idx;
  }
  function j() {
    N = "POP";
    let L = C(),
      V = L == null ? null : L - p;
    ((p = L), v && v({ action: N, location: Y.location, delta: V }));
  }
  function O(L, V) {
    N = "PUSH";
    let q = Ic(Y.location, L, V);
    (f && f(q, L), (p = C() + 1));
    let Z = wh(q, p),
      le = Y.createHref(q);
    try {
      g.pushState(Z, "", le);
    } catch (oe) {
      if (oe instanceof DOMException && oe.name === "DataCloneError") throw oe;
      h.location.assign(le);
    }
    m && v && v({ action: N, location: Y.location, delta: 1 });
  }
  function B(L, V) {
    N = "REPLACE";
    let q = Ic(Y.location, L, V);
    (f && f(q, L), (p = C()));
    let Z = wh(q, p),
      le = Y.createHref(q);
    (g.replaceState(Z, "", le),
      m && v && v({ action: N, location: Y.location, delta: 0 }));
  }
  function H(L) {
    return Zp(L);
  }
  let Y = {
    get action() {
      return N;
    },
    get location() {
      return u(h, g);
    },
    listen(L) {
      if (v) throw new Error("A history only accepts one active listener");
      return (
        h.addEventListener(jh, j),
        (v = L),
        () => {
          (h.removeEventListener(jh, j), (v = null));
        }
      );
    },
    createHref(L) {
      return r(h, L);
    },
    createURL: H,
    encodeLocation(L) {
      let V = H(L);
      return { pathname: V.pathname, search: V.search, hash: V.hash };
    },
    push: O,
    replace: B,
    go(L) {
      return g.go(L);
    },
  };
  return Y;
}
function Zp(u, r = !1) {
  let f = "http://localhost";
  (typeof window < "u" &&
    (f =
      window.location.origin !== "null"
        ? window.location.origin
        : window.location.href),
    Ae(f, "No window.location.(origin|href) available to create URL"));
  let o = typeof u == "string" ? u : Zn(u);
  return (
    (o = o.replace(/ $/, "%20")),
    !r && o.startsWith("//") && (o = f + o),
    new URL(o, f)
  );
}
function Uh(u, r, f = "/") {
  return kp(u, r, f, !1);
}
function kp(u, r, f, o) {
  let h = typeof r == "string" ? aa(r) : r,
    m = cl(h.pathname || "/", f);
  if (m == null) return null;
  let g = Hh(u);
  Kp(g);
  let N = null;
  for (let v = 0; N == null && v < g.length; ++v) {
    let p = nx(m);
    N = lx(g[v], p, o);
  }
  return N;
}
function Hh(u, r = [], f = [], o = "", h = !1) {
  let m = (g, N, v = h, p) => {
    let C = {
      relativePath: p === void 0 ? g.path || "" : p,
      caseSensitive: g.caseSensitive === !0,
      childrenIndex: N,
      route: g,
    };
    if (C.relativePath.startsWith("/")) {
      if (!C.relativePath.startsWith(o) && v) return;
      (Ae(
        C.relativePath.startsWith(o),
        `Absolute route path "${C.relativePath}" nested under path "${o}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`,
      ),
        (C.relativePath = C.relativePath.slice(o.length)));
    }
    let j = sl([o, C.relativePath]),
      O = f.concat(C);
    (g.children &&
      g.children.length > 0 &&
      (Ae(
        g.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${j}".`,
      ),
      Hh(g.children, r, O, j, v)),
      !(g.path == null && !g.index) &&
        r.push({ path: j, score: ex(j, g.index), routesMeta: O }));
  };
  return (
    u.forEach((g, N) => {
      if (g.path === "" || !g.path?.includes("?")) m(g, N);
      else for (let v of Lh(g.path)) m(g, N, !0, v);
    }),
    r
  );
}
function Lh(u) {
  let r = u.split("/");
  if (r.length === 0) return [];
  let [f, ...o] = r,
    h = f.endsWith("?"),
    m = f.replace(/\?$/, "");
  if (o.length === 0) return h ? [m, ""] : [m];
  let g = Lh(o.join("/")),
    N = [];
  return (
    N.push(...g.map((v) => (v === "" ? m : [m, v].join("/")))),
    h && N.push(...g),
    N.map((v) => (u.startsWith("/") && v === "" ? "/" : v))
  );
}
function Kp(u) {
  u.sort((r, f) =>
    r.score !== f.score
      ? f.score - r.score
      : tx(
          r.routesMeta.map((o) => o.childrenIndex),
          f.routesMeta.map((o) => o.childrenIndex),
        ),
  );
}
var Jp = /^:[\w-]+$/,
  $p = 3,
  Wp = 2,
  Fp = 1,
  Ip = 10,
  Pp = -2,
  Eh = (u) => u === "*";
function ex(u, r) {
  let f = u.split("/"),
    o = f.length;
  return (
    f.some(Eh) && (o += Pp),
    r && (o += Wp),
    f
      .filter((h) => !Eh(h))
      .reduce((h, m) => h + (Jp.test(m) ? $p : m === "" ? Fp : Ip), o)
  );
}
function tx(u, r) {
  return u.length === r.length && u.slice(0, -1).every((o, h) => o === r[h])
    ? u[u.length - 1] - r[r.length - 1]
    : 0;
}
function lx(u, r, f = !1) {
  let { routesMeta: o } = u,
    h = {},
    m = "/",
    g = [];
  for (let N = 0; N < o.length; ++N) {
    let v = o[N],
      p = N === o.length - 1,
      C = m === "/" ? r : r.slice(m.length) || "/",
      j = gs(
        { path: v.relativePath, caseSensitive: v.caseSensitive, end: p },
        C,
      ),
      O = v.route;
    if (
      (!j &&
        p &&
        f &&
        !o[o.length - 1].route.index &&
        (j = gs(
          { path: v.relativePath, caseSensitive: v.caseSensitive, end: !1 },
          C,
        )),
      !j)
    )
      return null;
    (Object.assign(h, j.params),
      g.push({
        params: h,
        pathname: sl([m, j.pathname]),
        pathnameBase: cx(sl([m, j.pathnameBase])),
        route: O,
      }),
      j.pathnameBase !== "/" && (m = sl([m, j.pathnameBase])));
  }
  return g;
}
function gs(u, r) {
  typeof u == "string" && (u = { path: u, caseSensitive: !1, end: !0 });
  let [f, o] = ax(u.path, u.caseSensitive, u.end),
    h = r.match(f);
  if (!h) return null;
  let m = h[0],
    g = m.replace(/(.)\/+$/, "$1"),
    N = h.slice(1);
  return {
    params: o.reduce((p, { paramName: C, isOptional: j }, O) => {
      if (C === "*") {
        let H = N[O] || "";
        g = m.slice(0, m.length - H.length).replace(/(.)\/+$/, "$1");
      }
      const B = N[O];
      return (
        j && !B ? (p[C] = void 0) : (p[C] = (B || "").replace(/%2F/g, "/")),
        p
      );
    }, {}),
    pathname: m,
    pathnameBase: g,
    pattern: u,
  };
}
function ax(u, r = !1, f = !0) {
  Ct(
    u === "*" || !u.endsWith("*") || u.endsWith("/*"),
    `Route path "${u}" will be treated as if it were "${u.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${u.replace(/\*$/, "/*")}".`,
  );
  let o = [],
    h =
      "^" +
      u
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (g, N, v) => (
            o.push({ paramName: N, isOptional: v != null }),
            v ? "/?([^\\/]+)?" : "/([^\\/]+)"
          ),
        )
        .replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return (
    u.endsWith("*")
      ? (o.push({ paramName: "*" }),
        (h += u === "*" || u === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : f
        ? (h += "\\/*$")
        : u !== "" && u !== "/" && (h += "(?:(?=\\/|$))"),
    [new RegExp(h, r ? void 0 : "i"), o]
  );
}
function nx(u) {
  try {
    return u
      .split("/")
      .map((r) => decodeURIComponent(r).replace(/\//g, "%2F"))
      .join("/");
  } catch (r) {
    return (
      Ct(
        !1,
        `The URL path "${u}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${r}).`,
      ),
      u
    );
  }
}
function cl(u, r) {
  if (r === "/") return u;
  if (!u.toLowerCase().startsWith(r.toLowerCase())) return null;
  let f = r.endsWith("/") ? r.length - 1 : r.length,
    o = u.charAt(f);
  return o && o !== "/" ? null : u.slice(f) || "/";
}
var ix = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
function sx(u, r = "/") {
  let {
      pathname: f,
      search: o = "",
      hash: h = "",
    } = typeof u == "string" ? aa(u) : u,
    m;
  return (
    f
      ? ((f = f.replace(/\/\/+/g, "/")),
        f.startsWith("/") ? (m = zh(f.substring(1), "/")) : (m = zh(f, r)))
      : (m = r),
    { pathname: m, search: rx(o), hash: ox(h) }
  );
}
function zh(u, r) {
  let f = r.replace(/\/+$/, "").split("/");
  return (
    u.split("/").forEach((h) => {
      h === ".." ? f.length > 1 && f.pop() : h !== "." && f.push(h);
    }),
    f.length > 1 ? f.join("/") : "/"
  );
}
function Kc(u, r, f, o) {
  return `Cannot include a '${u}' character in a manually specified \`to.${r}\` field [${JSON.stringify(o)}].  Please separate it out to the \`to.${f}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function ux(u) {
  return u.filter(
    (r, f) => f === 0 || (r.route.path && r.route.path.length > 0),
  );
}
function lr(u) {
  let r = ux(u);
  return r.map((f, o) => (o === r.length - 1 ? f.pathname : f.pathnameBase));
}
function ar(u, r, f, o = !1) {
  let h;
  typeof u == "string"
    ? (h = aa(u))
    : ((h = { ...u }),
      Ae(
        !h.pathname || !h.pathname.includes("?"),
        Kc("?", "pathname", "search", h),
      ),
      Ae(
        !h.pathname || !h.pathname.includes("#"),
        Kc("#", "pathname", "hash", h),
      ),
      Ae(!h.search || !h.search.includes("#"), Kc("#", "search", "hash", h)));
  let m = u === "" || h.pathname === "",
    g = m ? "/" : h.pathname,
    N;
  if (g == null) N = f;
  else {
    let j = r.length - 1;
    if (!o && g.startsWith("..")) {
      let O = g.split("/");
      for (; O[0] === "..";) (O.shift(), (j -= 1));
      h.pathname = O.join("/");
    }
    N = j >= 0 ? r[j] : "/";
  }
  let v = sx(h, N),
    p = g && g !== "/" && g.endsWith("/"),
    C = (m || g === ".") && f.endsWith("/");
  return (!v.pathname.endsWith("/") && (p || C) && (v.pathname += "/"), v);
}
var sl = (u) => u.join("/").replace(/\/\/+/g, "/"),
  cx = (u) => u.replace(/\/+$/, "").replace(/^\/*/, "/"),
  rx = (u) => (!u || u === "?" ? "" : u.startsWith("?") ? u : "?" + u),
  ox = (u) => (!u || u === "#" ? "" : u.startsWith("#") ? u : "#" + u),
  fx = class {
    constructor(u, r, f, o = !1) {
      ((this.status = u),
        (this.statusText = r || ""),
        (this.internal = o),
        f instanceof Error
          ? ((this.data = f.toString()), (this.error = f))
          : (this.data = f));
    }
  };
function dx(u) {
  return (
    u != null &&
    typeof u.status == "number" &&
    typeof u.statusText == "string" &&
    typeof u.internal == "boolean" &&
    "data" in u
  );
}
function hx(u) {
  return (
    u
      .map((r) => r.route.path)
      .filter(Boolean)
      .join("/")
      .replace(/\/\/*/g, "/") || "/"
  );
}
var Bh =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
function qh(u, r) {
  let f = u;
  if (typeof f != "string" || !ix.test(f))
    return { absoluteURL: void 0, isExternal: !1, to: f };
  let o = f,
    h = !1;
  if (Bh)
    try {
      let m = new URL(window.location.href),
        g = f.startsWith("//") ? new URL(m.protocol + f) : new URL(f),
        N = cl(g.pathname, r);
      g.origin === m.origin && N != null
        ? (f = N + g.search + g.hash)
        : (h = !0);
    } catch {
      Ct(
        !1,
        `<Link to="${f}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`,
      );
    }
  return { absoluteURL: o, isExternal: h, to: f };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var Yh = ["POST", "PUT", "PATCH", "DELETE"];
new Set(Yh);
var mx = ["GET", ...Yh];
new Set(mx);
var Za = A.createContext(null);
Za.displayName = "DataRouter";
var Ss = A.createContext(null);
Ss.displayName = "DataRouterState";
var px = A.createContext(!1),
  Gh = A.createContext({ isTransitioning: !1 });
Gh.displayName = "ViewTransition";
var xx = A.createContext(new Map());
xx.displayName = "Fetchers";
var vx = A.createContext(null);
vx.displayName = "Await";
var vt = A.createContext(null);
vt.displayName = "Navigation";
var kn = A.createContext(null);
kn.displayName = "Location";
var Dt = A.createContext({ outlet: null, matches: [], isDataRoute: !1 });
Dt.displayName = "Route";
var nr = A.createContext(null);
nr.displayName = "RouteError";
var Xh = "REACT_ROUTER_ERROR",
  gx = "REDIRECT",
  yx = "ROUTE_ERROR_RESPONSE";
function bx(u) {
  if (u.startsWith(`${Xh}:${gx}:{`))
    try {
      let r = JSON.parse(u.slice(28));
      if (
        typeof r == "object" &&
        r &&
        typeof r.status == "number" &&
        typeof r.statusText == "string" &&
        typeof r.location == "string" &&
        typeof r.reloadDocument == "boolean" &&
        typeof r.replace == "boolean"
      )
        return r;
    } catch {}
}
function Sx(u) {
  if (u.startsWith(`${Xh}:${yx}:{`))
    try {
      let r = JSON.parse(u.slice(40));
      if (
        typeof r == "object" &&
        r &&
        typeof r.status == "number" &&
        typeof r.statusText == "string"
      )
        return new fx(r.status, r.statusText, r.data);
    } catch {}
}
function Nx(u, { relative: r } = {}) {
  Ae(
    ka(),
    "useHref() may be used only in the context of a <Router> component.",
  );
  let { basename: f, navigator: o } = A.useContext(vt),
    { hash: h, pathname: m, search: g } = Kn(u, { relative: r }),
    N = m;
  return (
    f !== "/" && (N = m === "/" ? f : sl([f, m])),
    o.createHref({ pathname: N, search: g, hash: h })
  );
}
function ka() {
  return A.useContext(kn) != null;
}
function Yt() {
  return (
    Ae(
      ka(),
      "useLocation() may be used only in the context of a <Router> component.",
    ),
    A.useContext(kn).location
  );
}
var Vh =
  "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function Qh(u) {
  A.useContext(vt).static || A.useLayoutEffect(u);
}
function ir() {
  let { isDataRoute: u } = A.useContext(Dt);
  return u ? Hx() : jx();
}
function jx() {
  Ae(
    ka(),
    "useNavigate() may be used only in the context of a <Router> component.",
  );
  let u = A.useContext(Za),
    { basename: r, navigator: f } = A.useContext(vt),
    { matches: o } = A.useContext(Dt),
    { pathname: h } = Yt(),
    m = JSON.stringify(lr(o)),
    g = A.useRef(!1);
  return (
    Qh(() => {
      g.current = !0;
    }),
    A.useCallback(
      (v, p = {}) => {
        if ((Ct(g.current, Vh), !g.current)) return;
        if (typeof v == "number") {
          f.go(v);
          return;
        }
        let C = ar(v, JSON.parse(m), h, p.relative === "path");
        (u == null &&
          r !== "/" &&
          (C.pathname = C.pathname === "/" ? r : sl([r, C.pathname])),
          (p.replace ? f.replace : f.push)(C, p.state, p));
      },
      [r, f, m, h, u],
    )
  );
}
A.createContext(null);
function wx() {
  let { matches: u } = A.useContext(Dt),
    r = u[u.length - 1];
  return r ? r.params : {};
}
function Kn(u, { relative: r } = {}) {
  let { matches: f } = A.useContext(Dt),
    { pathname: o } = Yt(),
    h = JSON.stringify(lr(f));
  return A.useMemo(() => ar(u, JSON.parse(h), o, r === "path"), [u, h, o, r]);
}
function Ex(u, r) {
  return Zh(u, r);
}
function Zh(u, r, f, o, h) {
  Ae(
    ka(),
    "useRoutes() may be used only in the context of a <Router> component.",
  );
  let { navigator: m } = A.useContext(vt),
    { matches: g } = A.useContext(Dt),
    N = g[g.length - 1],
    v = N ? N.params : {},
    p = N ? N.pathname : "/",
    C = N ? N.pathnameBase : "/",
    j = N && N.route;
  {
    let q = (j && j.path) || "";
    Kh(
      p,
      !j || q.endsWith("*") || q.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${q}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${q}"> to <Route path="${q === "/" ? "*" : `${q}/*`}">.`,
    );
  }
  let O = Yt(),
    B;
  if (r) {
    let q = typeof r == "string" ? aa(r) : r;
    (Ae(
      C === "/" || q.pathname?.startsWith(C),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${C}" but pathname "${q.pathname}" was given in the \`location\` prop.`,
    ),
      (B = q));
  } else B = O;
  let H = B.pathname || "/",
    Y = H;
  if (C !== "/") {
    let q = C.replace(/^\//, "").split("/");
    Y = "/" + H.replace(/^\//, "").split("/").slice(q.length).join("/");
  }
  let L = Uh(u, { pathname: Y });
  (Ct(
    j || L != null,
    `No routes matched location "${B.pathname}${B.search}${B.hash}" `,
  ),
    Ct(
      L == null ||
        L[L.length - 1].route.element !== void 0 ||
        L[L.length - 1].route.Component !== void 0 ||
        L[L.length - 1].route.lazy !== void 0,
      `Matched leaf route at location "${B.pathname}${B.search}${B.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`,
    ));
  let V = Rx(
    L &&
      L.map((q) =>
        Object.assign({}, q, {
          params: Object.assign({}, v, q.params),
          pathname: sl([
            C,
            m.encodeLocation
              ? m.encodeLocation(
                  q.pathname.replace(/\?/g, "%3F").replace(/#/g, "%23"),
                ).pathname
              : q.pathname,
          ]),
          pathnameBase:
            q.pathnameBase === "/"
              ? C
              : sl([
                  C,
                  m.encodeLocation
                    ? m.encodeLocation(
                        q.pathnameBase
                          .replace(/\?/g, "%3F")
                          .replace(/#/g, "%23"),
                      ).pathname
                    : q.pathnameBase,
                ]),
        }),
      ),
    g,
    f,
    o,
    h,
  );
  return r && V
    ? A.createElement(
        kn.Provider,
        {
          value: {
            location: {
              pathname: "/",
              search: "",
              hash: "",
              state: null,
              key: "default",
              ...B,
            },
            navigationType: "POP",
          },
        },
        V,
      )
    : V;
}
function zx() {
  let u = Ux(),
    r = dx(u)
      ? `${u.status} ${u.statusText}`
      : u instanceof Error
        ? u.message
        : JSON.stringify(u),
    f = u instanceof Error ? u.stack : null,
    o = "rgba(200,200,200, 0.5)",
    h = { padding: "0.5rem", backgroundColor: o },
    m = { padding: "2px 4px", backgroundColor: o },
    g = null;
  return (
    console.error("Error handled by React Router default ErrorBoundary:", u),
    (g = A.createElement(
      A.Fragment,
      null,
      A.createElement("p", null, "💿 Hey developer 👋"),
      A.createElement(
        "p",
        null,
        "You can provide a way better UX than this when your app throws errors by providing your own ",
        A.createElement("code", { style: m }, "ErrorBoundary"),
        " or",
        " ",
        A.createElement("code", { style: m }, "errorElement"),
        " prop on your route.",
      ),
    )),
    A.createElement(
      A.Fragment,
      null,
      A.createElement("h2", null, "Unexpected Application Error!"),
      A.createElement("h3", { style: { fontStyle: "italic" } }, r),
      f ? A.createElement("pre", { style: h }, f) : null,
      g,
    )
  );
}
var Ax = A.createElement(zx, null),
  kh = class extends A.Component {
    constructor(u) {
      (super(u),
        (this.state = {
          location: u.location,
          revalidation: u.revalidation,
          error: u.error,
        }));
    }
    static getDerivedStateFromError(u) {
      return { error: u };
    }
    static getDerivedStateFromProps(u, r) {
      return r.location !== u.location ||
        (r.revalidation !== "idle" && u.revalidation === "idle")
        ? { error: u.error, location: u.location, revalidation: u.revalidation }
        : {
            error: u.error !== void 0 ? u.error : r.error,
            location: r.location,
            revalidation: u.revalidation || r.revalidation,
          };
    }
    componentDidCatch(u, r) {
      this.props.onError
        ? this.props.onError(u, r)
        : console.error(
            "React Router caught the following error during render",
            u,
          );
    }
    render() {
      let u = this.state.error;
      if (
        this.context &&
        typeof u == "object" &&
        u &&
        "digest" in u &&
        typeof u.digest == "string"
      ) {
        const f = Sx(u.digest);
        f && (u = f);
      }
      let r =
        u !== void 0
          ? A.createElement(
              Dt.Provider,
              { value: this.props.routeContext },
              A.createElement(nr.Provider, {
                value: u,
                children: this.props.component,
              }),
            )
          : this.props.children;
      return this.context ? A.createElement(Tx, { error: u }, r) : r;
    }
  };
kh.contextType = px;
var Jc = new WeakMap();
function Tx({ children: u, error: r }) {
  let { basename: f } = A.useContext(vt);
  if (
    typeof r == "object" &&
    r &&
    "digest" in r &&
    typeof r.digest == "string"
  ) {
    let o = bx(r.digest);
    if (o) {
      let h = Jc.get(r);
      if (h) throw h;
      let m = qh(o.location, f);
      if (Bh && !Jc.get(r))
        if (m.isExternal || o.reloadDocument)
          window.location.href = m.absoluteURL || m.to;
        else {
          const g = Promise.resolve().then(() =>
            window.__reactRouterDataRouter.navigate(m.to, {
              replace: o.replace,
            }),
          );
          throw (Jc.set(r, g), g);
        }
      return A.createElement("meta", {
        httpEquiv: "refresh",
        content: `0;url=${m.absoluteURL || m.to}`,
      });
    }
  }
  return u;
}
function Cx({ routeContext: u, match: r, children: f }) {
  let o = A.useContext(Za);
  return (
    o &&
      o.static &&
      o.staticContext &&
      (r.route.errorElement || r.route.ErrorBoundary) &&
      (o.staticContext._deepestRenderedBoundaryId = r.route.id),
    A.createElement(Dt.Provider, { value: u }, f)
  );
}
function Rx(u, r = [], f = null, o = null, h = null) {
  if (u == null) {
    if (!f) return null;
    if (f.errors) u = f.matches;
    else if (r.length === 0 && !f.initialized && f.matches.length > 0)
      u = f.matches;
    else return null;
  }
  let m = u,
    g = f?.errors;
  if (g != null) {
    let C = m.findIndex((j) => j.route.id && g?.[j.route.id] !== void 0);
    (Ae(
      C >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(g).join(",")}`,
    ),
      (m = m.slice(0, Math.min(m.length, C + 1))));
  }
  let N = !1,
    v = -1;
  if (f)
    for (let C = 0; C < m.length; C++) {
      let j = m[C];
      if (
        ((j.route.HydrateFallback || j.route.hydrateFallbackElement) && (v = C),
        j.route.id)
      ) {
        let { loaderData: O, errors: B } = f,
          H =
            j.route.loader &&
            !O.hasOwnProperty(j.route.id) &&
            (!B || B[j.route.id] === void 0);
        if (j.route.lazy || H) {
          ((N = !0), v >= 0 ? (m = m.slice(0, v + 1)) : (m = [m[0]]));
          break;
        }
      }
    }
  let p =
    f && o
      ? (C, j) => {
          o(C, {
            location: f.location,
            params: f.matches?.[0]?.params ?? {},
            unstable_pattern: hx(f.matches),
            errorInfo: j,
          });
        }
      : void 0;
  return m.reduceRight((C, j, O) => {
    let B,
      H = !1,
      Y = null,
      L = null;
    f &&
      ((B = g && j.route.id ? g[j.route.id] : void 0),
      (Y = j.route.errorElement || Ax),
      N &&
        (v < 0 && O === 0
          ? (Kh(
              "route-fallback",
              !1,
              "No `HydrateFallback` element provided to render during initial hydration",
            ),
            (H = !0),
            (L = null))
          : v === O &&
            ((H = !0), (L = j.route.hydrateFallbackElement || null))));
    let V = r.concat(m.slice(0, O + 1)),
      q = () => {
        let Z;
        return (
          B
            ? (Z = Y)
            : H
              ? (Z = L)
              : j.route.Component
                ? (Z = A.createElement(j.route.Component, null))
                : j.route.element
                  ? (Z = j.route.element)
                  : (Z = C),
          A.createElement(Cx, {
            match: j,
            routeContext: { outlet: C, matches: V, isDataRoute: f != null },
            children: Z,
          })
        );
      };
    return f && (j.route.ErrorBoundary || j.route.errorElement || O === 0)
      ? A.createElement(kh, {
          location: f.location,
          revalidation: f.revalidation,
          component: Y,
          error: B,
          children: q(),
          routeContext: { outlet: null, matches: V, isDataRoute: !0 },
          onError: p,
        })
      : q();
  }, null);
}
function sr(u) {
  return `${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Mx(u) {
  let r = A.useContext(Za);
  return (Ae(r, sr(u)), r);
}
function _x(u) {
  let r = A.useContext(Ss);
  return (Ae(r, sr(u)), r);
}
function Ox(u) {
  let r = A.useContext(Dt);
  return (Ae(r, sr(u)), r);
}
function ur(u) {
  let r = Ox(u),
    f = r.matches[r.matches.length - 1];
  return (
    Ae(
      f.route.id,
      `${u} can only be used on routes that contain a unique "id"`,
    ),
    f.route.id
  );
}
function Dx() {
  return ur("useRouteId");
}
function Ux() {
  let u = A.useContext(nr),
    r = _x("useRouteError"),
    f = ur("useRouteError");
  return u !== void 0 ? u : r.errors?.[f];
}
function Hx() {
  let { router: u } = Mx("useNavigate"),
    r = ur("useNavigate"),
    f = A.useRef(!1);
  return (
    Qh(() => {
      f.current = !0;
    }),
    A.useCallback(
      async (h, m = {}) => {
        (Ct(f.current, Vh),
          f.current &&
            (typeof h == "number"
              ? await u.navigate(h)
              : await u.navigate(h, { fromRouteId: r, ...m })));
      },
      [u, r],
    )
  );
}
var Ah = {};
function Kh(u, r, f) {
  !r && !Ah[u] && ((Ah[u] = !0), Ct(!1, f));
}
A.memo(Lx);
function Lx({ routes: u, future: r, state: f, onError: o }) {
  return Zh(u, void 0, f, o, r);
}
function Bx({ to: u, replace: r, state: f, relative: o }) {
  Ae(
    ka(),
    "<Navigate> may be used only in the context of a <Router> component.",
  );
  let { static: h } = A.useContext(vt);
  Ct(
    !h,
    "<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.",
  );
  let { matches: m } = A.useContext(Dt),
    { pathname: g } = Yt(),
    N = ir(),
    v = ar(u, lr(m), g, o === "path"),
    p = JSON.stringify(v);
  return (
    A.useEffect(() => {
      N(JSON.parse(p), { replace: r, state: f, relative: o });
    }, [N, p, o, r, f]),
    null
  );
}
function Ie(u) {
  Ae(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.",
  );
}
function qx({
  basename: u = "/",
  children: r = null,
  location: f,
  navigationType: o = "POP",
  navigator: h,
  static: m = !1,
  unstable_useTransitions: g,
}) {
  Ae(
    !ka(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.",
  );
  let N = u.replace(/^\/*/, "/"),
    v = A.useMemo(
      () => ({
        basename: N,
        navigator: h,
        static: m,
        unstable_useTransitions: g,
        future: {},
      }),
      [N, h, m, g],
    );
  typeof f == "string" && (f = aa(f));
  let {
      pathname: p = "/",
      search: C = "",
      hash: j = "",
      state: O = null,
      key: B = "default",
    } = f,
    H = A.useMemo(() => {
      let Y = cl(p, N);
      return Y == null
        ? null
        : {
            location: { pathname: Y, search: C, hash: j, state: O, key: B },
            navigationType: o,
          };
    }, [N, p, C, j, O, B, o]);
  return (
    Ct(
      H != null,
      `<Router basename="${N}"> is not able to match the URL "${p}${C}${j}" because it does not start with the basename, so the <Router> won't render anything.`,
    ),
    H == null
      ? null
      : A.createElement(
          vt.Provider,
          { value: v },
          A.createElement(kn.Provider, { children: r, value: H }),
        )
  );
}
function Yx({ children: u, location: r }) {
  return Ex(Pc(u), r);
}
function Pc(u, r = []) {
  let f = [];
  return (
    A.Children.forEach(u, (o, h) => {
      if (!A.isValidElement(o)) return;
      let m = [...r, h];
      if (o.type === A.Fragment) {
        f.push.apply(f, Pc(o.props.children, m));
        return;
      }
      (Ae(
        o.type === Ie,
        `[${typeof o.type == "string" ? o.type : o.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`,
      ),
        Ae(
          !o.props.index || !o.props.children,
          "An index route cannot have child routes.",
        ));
      let g = {
        id: o.props.id || m.join("-"),
        caseSensitive: o.props.caseSensitive,
        element: o.props.element,
        Component: o.props.Component,
        index: o.props.index,
        path: o.props.path,
        middleware: o.props.middleware,
        loader: o.props.loader,
        action: o.props.action,
        hydrateFallbackElement: o.props.hydrateFallbackElement,
        HydrateFallback: o.props.HydrateFallback,
        errorElement: o.props.errorElement,
        ErrorBoundary: o.props.ErrorBoundary,
        hasErrorBoundary:
          o.props.hasErrorBoundary === !0 ||
          o.props.ErrorBoundary != null ||
          o.props.errorElement != null,
        shouldRevalidate: o.props.shouldRevalidate,
        handle: o.props.handle,
        lazy: o.props.lazy,
      };
      (o.props.children && (g.children = Pc(o.props.children, m)), f.push(g));
    }),
    f
  );
}
var ps = "get",
  xs = "application/x-www-form-urlencoded";
function Ns(u) {
  return typeof HTMLElement < "u" && u instanceof HTMLElement;
}
function Gx(u) {
  return Ns(u) && u.tagName.toLowerCase() === "button";
}
function Xx(u) {
  return Ns(u) && u.tagName.toLowerCase() === "form";
}
function Vx(u) {
  return Ns(u) && u.tagName.toLowerCase() === "input";
}
function Qx(u) {
  return !!(u.metaKey || u.altKey || u.ctrlKey || u.shiftKey);
}
function Zx(u, r) {
  return u.button === 0 && (!r || r === "_self") && !Qx(u);
}
var ds = null;
function kx() {
  if (ds === null)
    try {
      (new FormData(document.createElement("form"), 0), (ds = !1));
    } catch {
      ds = !0;
    }
  return ds;
}
var Kx = new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain",
]);
function $c(u) {
  return u != null && !Kx.has(u)
    ? (Ct(
        !1,
        `"${u}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${xs}"`,
      ),
      null)
    : u;
}
function Jx(u, r) {
  let f, o, h, m, g;
  if (Xx(u)) {
    let N = u.getAttribute("action");
    ((o = N ? cl(N, r) : null),
      (f = u.getAttribute("method") || ps),
      (h = $c(u.getAttribute("enctype")) || xs),
      (m = new FormData(u)));
  } else if (Gx(u) || (Vx(u) && (u.type === "submit" || u.type === "image"))) {
    let N = u.form;
    if (N == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>',
      );
    let v = u.getAttribute("formaction") || N.getAttribute("action");
    if (
      ((o = v ? cl(v, r) : null),
      (f = u.getAttribute("formmethod") || N.getAttribute("method") || ps),
      (h =
        $c(u.getAttribute("formenctype")) ||
        $c(N.getAttribute("enctype")) ||
        xs),
      (m = new FormData(N, u)),
      !kx())
    ) {
      let { name: p, type: C, value: j } = u;
      if (C === "image") {
        let O = p ? `${p}.` : "";
        (m.append(`${O}x`, "0"), m.append(`${O}y`, "0"));
      } else p && m.append(p, j);
    }
  } else {
    if (Ns(u))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">',
      );
    ((f = ps), (o = null), (h = xs), (g = u));
  }
  return (
    m && h === "text/plain" && ((g = m), (m = void 0)),
    { action: o, method: f.toLowerCase(), encType: h, formData: m, body: g }
  );
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function cr(u, r) {
  if (u === !1 || u === null || typeof u > "u") throw new Error(r);
}
function $x(u, r, f, o) {
  let h =
    typeof u == "string"
      ? new URL(
          u,
          typeof window > "u"
            ? "server://singlefetch/"
            : window.location.origin,
        )
      : u;
  return (
    f
      ? h.pathname.endsWith("/")
        ? (h.pathname = `${h.pathname}_.${o}`)
        : (h.pathname = `${h.pathname}.${o}`)
      : h.pathname === "/"
        ? (h.pathname = `_root.${o}`)
        : r && cl(h.pathname, r) === "/"
          ? (h.pathname = `${r.replace(/\/$/, "")}/_root.${o}`)
          : (h.pathname = `${h.pathname.replace(/\/$/, "")}.${o}`),
    h
  );
}
async function Wx(u, r) {
  if (u.id in r) return r[u.id];
  try {
    let f = await import(u.module);
    return ((r[u.id] = f), f);
  } catch (f) {
    return (
      console.error(
        `Error loading route module \`${u.module}\`, reloading page...`,
      ),
      console.error(f),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => {})
    );
  }
}
function Fx(u) {
  return u == null
    ? !1
    : u.href == null
      ? u.rel === "preload" &&
        typeof u.imageSrcSet == "string" &&
        typeof u.imageSizes == "string"
      : typeof u.rel == "string" && typeof u.href == "string";
}
async function Ix(u, r, f) {
  let o = await Promise.all(
    u.map(async (h) => {
      let m = r.routes[h.route.id];
      if (m) {
        let g = await Wx(m, f);
        return g.links ? g.links() : [];
      }
      return [];
    }),
  );
  return lv(
    o
      .flat(1)
      .filter(Fx)
      .filter((h) => h.rel === "stylesheet" || h.rel === "preload")
      .map((h) =>
        h.rel === "stylesheet"
          ? { ...h, rel: "prefetch", as: "style" }
          : { ...h, rel: "prefetch" },
      ),
  );
}
function Th(u, r, f, o, h, m) {
  let g = (v, p) => (f[p] ? v.route.id !== f[p].route.id : !0),
    N = (v, p) =>
      f[p].pathname !== v.pathname ||
      (f[p].route.path?.endsWith("*") && f[p].params["*"] !== v.params["*"]);
  return m === "assets"
    ? r.filter((v, p) => g(v, p) || N(v, p))
    : m === "data"
      ? r.filter((v, p) => {
          let C = o.routes[v.route.id];
          if (!C || !C.hasLoader) return !1;
          if (g(v, p) || N(v, p)) return !0;
          if (v.route.shouldRevalidate) {
            let j = v.route.shouldRevalidate({
              currentUrl: new URL(
                h.pathname + h.search + h.hash,
                window.origin,
              ),
              currentParams: f[0]?.params || {},
              nextUrl: new URL(u, window.origin),
              nextParams: v.params,
              defaultShouldRevalidate: !0,
            });
            if (typeof j == "boolean") return j;
          }
          return !0;
        })
      : [];
}
function Px(u, r, { includeHydrateFallback: f } = {}) {
  return ev(
    u
      .map((o) => {
        let h = r.routes[o.route.id];
        if (!h) return [];
        let m = [h.module];
        return (
          h.clientActionModule && (m = m.concat(h.clientActionModule)),
          h.clientLoaderModule && (m = m.concat(h.clientLoaderModule)),
          f &&
            h.hydrateFallbackModule &&
            (m = m.concat(h.hydrateFallbackModule)),
          h.imports && (m = m.concat(h.imports)),
          m
        );
      })
      .flat(1),
  );
}
function ev(u) {
  return [...new Set(u)];
}
function tv(u) {
  let r = {},
    f = Object.keys(u).sort();
  for (let o of f) r[o] = u[o];
  return r;
}
function lv(u, r) {
  let f = new Set();
  return (
    new Set(r),
    u.reduce((o, h) => {
      let m = JSON.stringify(tv(h));
      return (f.has(m) || (f.add(m), o.push({ key: m, link: h })), o);
    }, [])
  );
}
function Jh() {
  let u = A.useContext(Za);
  return (
    cr(
      u,
      "You must render this element inside a <DataRouterContext.Provider> element",
    ),
    u
  );
}
function av() {
  let u = A.useContext(Ss);
  return (
    cr(
      u,
      "You must render this element inside a <DataRouterStateContext.Provider> element",
    ),
    u
  );
}
var rr = A.createContext(void 0);
rr.displayName = "FrameworkContext";
function $h() {
  let u = A.useContext(rr);
  return (
    cr(u, "You must render this element inside a <HydratedRouter> element"),
    u
  );
}
function nv(u, r) {
  let f = A.useContext(rr),
    [o, h] = A.useState(!1),
    [m, g] = A.useState(!1),
    {
      onFocus: N,
      onBlur: v,
      onMouseEnter: p,
      onMouseLeave: C,
      onTouchStart: j,
    } = r,
    O = A.useRef(null);
  (A.useEffect(() => {
    if ((u === "render" && g(!0), u === "viewport")) {
      let Y = (V) => {
          V.forEach((q) => {
            g(q.isIntersecting);
          });
        },
        L = new IntersectionObserver(Y, { threshold: 0.5 });
      return (
        O.current && L.observe(O.current),
        () => {
          L.disconnect();
        }
      );
    }
  }, [u]),
    A.useEffect(() => {
      if (o) {
        let Y = setTimeout(() => {
          g(!0);
        }, 100);
        return () => {
          clearTimeout(Y);
        };
      }
    }, [o]));
  let B = () => {
      h(!0);
    },
    H = () => {
      (h(!1), g(!1));
    };
  return f
    ? u !== "intent"
      ? [m, O, {}]
      : [
          m,
          O,
          {
            onFocus: Vn(N, B),
            onBlur: Vn(v, H),
            onMouseEnter: Vn(p, B),
            onMouseLeave: Vn(C, H),
            onTouchStart: Vn(j, B),
          },
        ]
    : [!1, O, {}];
}
function Vn(u, r) {
  return (f) => {
    (u && u(f), f.defaultPrevented || r(f));
  };
}
function iv({ page: u, ...r }) {
  let { router: f } = Jh(),
    o = A.useMemo(() => Uh(f.routes, u, f.basename), [f.routes, u, f.basename]);
  return o ? A.createElement(uv, { page: u, matches: o, ...r }) : null;
}
function sv(u) {
  let { manifest: r, routeModules: f } = $h(),
    [o, h] = A.useState([]);
  return (
    A.useEffect(() => {
      let m = !1;
      return (
        Ix(u, r, f).then((g) => {
          m || h(g);
        }),
        () => {
          m = !0;
        }
      );
    }, [u, r, f]),
    o
  );
}
function uv({ page: u, matches: r, ...f }) {
  let o = Yt(),
    { future: h, manifest: m, routeModules: g } = $h(),
    { basename: N } = Jh(),
    { loaderData: v, matches: p } = av(),
    C = A.useMemo(() => Th(u, r, p, m, o, "data"), [u, r, p, m, o]),
    j = A.useMemo(() => Th(u, r, p, m, o, "assets"), [u, r, p, m, o]),
    O = A.useMemo(() => {
      if (u === o.pathname + o.search + o.hash) return [];
      let Y = new Set(),
        L = !1;
      if (
        (r.forEach((q) => {
          let Z = m.routes[q.route.id];
          !Z ||
            !Z.hasLoader ||
            ((!C.some((le) => le.route.id === q.route.id) &&
              q.route.id in v &&
              g[q.route.id]?.shouldRevalidate) ||
            Z.hasClientLoader
              ? (L = !0)
              : Y.add(q.route.id));
        }),
        Y.size === 0)
      )
        return [];
      let V = $x(u, N, h.unstable_trailingSlashAwareDataRequests, "data");
      return (
        L &&
          Y.size > 0 &&
          V.searchParams.set(
            "_routes",
            r
              .filter((q) => Y.has(q.route.id))
              .map((q) => q.route.id)
              .join(","),
          ),
        [V.pathname + V.search]
      );
    }, [N, h.unstable_trailingSlashAwareDataRequests, v, o, m, C, r, u, g]),
    B = A.useMemo(() => Px(j, m), [j, m]),
    H = sv(j);
  return A.createElement(
    A.Fragment,
    null,
    O.map((Y) =>
      A.createElement("link", {
        key: Y,
        rel: "prefetch",
        as: "fetch",
        href: Y,
        ...f,
      }),
    ),
    B.map((Y) =>
      A.createElement("link", { key: Y, rel: "modulepreload", href: Y, ...f }),
    ),
    H.map(({ key: Y, link: L }) =>
      A.createElement("link", {
        key: Y,
        nonce: f.nonce,
        ...L,
        crossOrigin: L.crossOrigin ?? f.crossOrigin,
      }),
    ),
  );
}
function cv(...u) {
  return (r) => {
    u.forEach((f) => {
      typeof f == "function" ? f(r) : f != null && (f.current = r);
    });
  };
}
var rv =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
try {
  rv && (window.__reactRouterVersion = "7.13.0");
} catch {}
function ov({
  basename: u,
  children: r,
  unstable_useTransitions: f,
  window: o,
}) {
  let h = A.useRef();
  h.current == null && (h.current = Xp({ window: o, v5Compat: !0 }));
  let m = h.current,
    [g, N] = A.useState({ action: m.action, location: m.location }),
    v = A.useCallback(
      (p) => {
        f === !1 ? N(p) : A.startTransition(() => N(p));
      },
      [f],
    );
  return (
    A.useLayoutEffect(() => m.listen(v), [m, v]),
    A.createElement(qx, {
      basename: u,
      children: r,
      location: g.location,
      navigationType: g.action,
      navigator: m,
      unstable_useTransitions: f,
    })
  );
}
var Wh = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  se = A.forwardRef(function (
    {
      onClick: r,
      discover: f = "render",
      prefetch: o = "none",
      relative: h,
      reloadDocument: m,
      replace: g,
      state: N,
      target: v,
      to: p,
      preventScrollReset: C,
      viewTransition: j,
      unstable_defaultShouldRevalidate: O,
      ...B
    },
    H,
  ) {
    let { basename: Y, unstable_useTransitions: L } = A.useContext(vt),
      V = typeof p == "string" && Wh.test(p),
      q = qh(p, Y);
    p = q.to;
    let Z = Nx(p, { relative: h }),
      [le, oe, me] = nv(o, B),
      F = mv(p, {
        replace: g,
        state: N,
        target: v,
        preventScrollReset: C,
        relative: h,
        viewTransition: j,
        unstable_defaultShouldRevalidate: O,
        unstable_useTransitions: L,
      });
    function Te(gt) {
      (r && r(gt), gt.defaultPrevented || F(gt));
    }
    let Ye = A.createElement("a", {
      ...B,
      ...me,
      href: q.absoluteURL || Z,
      onClick: q.isExternal || m ? r : Te,
      ref: cv(H, oe),
      target: v,
      "data-discover": !V && f === "render" ? "true" : void 0,
    });
    return le && !V
      ? A.createElement(A.Fragment, null, Ye, A.createElement(iv, { page: Z }))
      : Ye;
  });
se.displayName = "Link";
var fv = A.forwardRef(function (
  {
    "aria-current": r = "page",
    caseSensitive: f = !1,
    className: o = "",
    end: h = !1,
    style: m,
    to: g,
    viewTransition: N,
    children: v,
    ...p
  },
  C,
) {
  let j = Kn(g, { relative: p.relative }),
    O = Yt(),
    B = A.useContext(Ss),
    { navigator: H, basename: Y } = A.useContext(vt),
    L = B != null && yv(j) && N === !0,
    V = H.encodeLocation ? H.encodeLocation(j).pathname : j.pathname,
    q = O.pathname,
    Z =
      B && B.navigation && B.navigation.location
        ? B.navigation.location.pathname
        : null;
  (f ||
    ((q = q.toLowerCase()),
    (Z = Z ? Z.toLowerCase() : null),
    (V = V.toLowerCase())),
    Z && Y && (Z = cl(Z, Y) || Z));
  const le = V !== "/" && V.endsWith("/") ? V.length - 1 : V.length;
  let oe = q === V || (!h && q.startsWith(V) && q.charAt(le) === "/"),
    me =
      Z != null &&
      (Z === V || (!h && Z.startsWith(V) && Z.charAt(V.length) === "/")),
    F = { isActive: oe, isPending: me, isTransitioning: L },
    Te = oe ? r : void 0,
    Ye;
  typeof o == "function"
    ? (Ye = o(F))
    : (Ye = [
        o,
        oe ? "active" : null,
        me ? "pending" : null,
        L ? "transitioning" : null,
      ]
        .filter(Boolean)
        .join(" "));
  let gt = typeof m == "function" ? m(F) : m;
  return A.createElement(
    se,
    {
      ...p,
      "aria-current": Te,
      className: Ye,
      ref: C,
      style: gt,
      to: g,
      viewTransition: N,
    },
    typeof v == "function" ? v(F) : v,
  );
});
fv.displayName = "NavLink";
var dv = A.forwardRef(
  (
    {
      discover: u = "render",
      fetcherKey: r,
      navigate: f,
      reloadDocument: o,
      replace: h,
      state: m,
      method: g = ps,
      action: N,
      onSubmit: v,
      relative: p,
      preventScrollReset: C,
      viewTransition: j,
      unstable_defaultShouldRevalidate: O,
      ...B
    },
    H,
  ) => {
    let { unstable_useTransitions: Y } = A.useContext(vt),
      L = vv(),
      V = gv(N, { relative: p }),
      q = g.toLowerCase() === "get" ? "get" : "post",
      Z = typeof N == "string" && Wh.test(N),
      le = (oe) => {
        if ((v && v(oe), oe.defaultPrevented)) return;
        oe.preventDefault();
        let me = oe.nativeEvent.submitter,
          F = me?.getAttribute("formmethod") || g,
          Te = () =>
            L(me || oe.currentTarget, {
              fetcherKey: r,
              method: F,
              navigate: f,
              replace: h,
              state: m,
              relative: p,
              preventScrollReset: C,
              viewTransition: j,
              unstable_defaultShouldRevalidate: O,
            });
        Y && f !== !1 ? A.startTransition(() => Te()) : Te();
      };
    return A.createElement("form", {
      ref: H,
      method: q,
      action: V,
      onSubmit: o ? v : le,
      ...B,
      "data-discover": !Z && u === "render" ? "true" : void 0,
    });
  },
);
dv.displayName = "Form";
function hv(u) {
  return `${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Fh(u) {
  let r = A.useContext(Za);
  return (Ae(r, hv(u)), r);
}
function mv(
  u,
  {
    target: r,
    replace: f,
    state: o,
    preventScrollReset: h,
    relative: m,
    viewTransition: g,
    unstable_defaultShouldRevalidate: N,
    unstable_useTransitions: v,
  } = {},
) {
  let p = ir(),
    C = Yt(),
    j = Kn(u, { relative: m });
  return A.useCallback(
    (O) => {
      if (Zx(O, r)) {
        O.preventDefault();
        let B = f !== void 0 ? f : Zn(C) === Zn(j),
          H = () =>
            p(u, {
              replace: B,
              state: o,
              preventScrollReset: h,
              relative: m,
              viewTransition: g,
              unstable_defaultShouldRevalidate: N,
            });
        v ? A.startTransition(() => H()) : H();
      }
    },
    [C, p, j, f, o, r, u, h, m, g, N, v],
  );
}
var pv = 0,
  xv = () => `__${String(++pv)}__`;
function vv() {
  let { router: u } = Fh("useSubmit"),
    { basename: r } = A.useContext(vt),
    f = Dx(),
    o = u.fetch,
    h = u.navigate;
  return A.useCallback(
    async (m, g = {}) => {
      let { action: N, method: v, encType: p, formData: C, body: j } = Jx(m, r);
      if (g.navigate === !1) {
        let O = g.fetcherKey || xv();
        await o(O, f, g.action || N, {
          unstable_defaultShouldRevalidate: g.unstable_defaultShouldRevalidate,
          preventScrollReset: g.preventScrollReset,
          formData: C,
          body: j,
          formMethod: g.method || v,
          formEncType: g.encType || p,
          flushSync: g.flushSync,
        });
      } else
        await h(g.action || N, {
          unstable_defaultShouldRevalidate: g.unstable_defaultShouldRevalidate,
          preventScrollReset: g.preventScrollReset,
          formData: C,
          body: j,
          formMethod: g.method || v,
          formEncType: g.encType || p,
          replace: g.replace,
          state: g.state,
          fromRouteId: f,
          flushSync: g.flushSync,
          viewTransition: g.viewTransition,
        });
    },
    [o, h, r, f],
  );
}
function gv(u, { relative: r } = {}) {
  let { basename: f } = A.useContext(vt),
    o = A.useContext(Dt);
  Ae(o, "useFormAction must be used inside a RouteContext");
  let [h] = o.matches.slice(-1),
    m = { ...Kn(u || ".", { relative: r }) },
    g = Yt();
  if (u == null) {
    m.search = g.search;
    let N = new URLSearchParams(m.search),
      v = N.getAll("index");
    if (v.some((C) => C === "")) {
      (N.delete("index"),
        v.filter((j) => j).forEach((j) => N.append("index", j)));
      let C = N.toString();
      m.search = C ? `?${C}` : "";
    }
  }
  return (
    (!u || u === ".") &&
      h.route.index &&
      (m.search = m.search ? m.search.replace(/^\?/, "?index&") : "?index"),
    f !== "/" && (m.pathname = m.pathname === "/" ? f : sl([f, m.pathname])),
    Zn(m)
  );
}
function yv(u, { relative: r } = {}) {
  let f = A.useContext(Gh);
  Ae(
    f != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?",
  );
  let { basename: o } = Fh("useViewTransitionState"),
    h = Kn(u, { relative: r });
  if (!f.isTransitioning) return !1;
  let m = cl(f.currentLocation.pathname, o) || f.currentLocation.pathname,
    g = cl(f.nextLocation.pathname, o) || f.nextLocation.pathname;
  return gs(h.pathname, g) != null || gs(h.pathname, m) != null;
}
var Ch = "1.3.25";
function Ih(u, r, f) {
  return Math.max(u, Math.min(r, f));
}
function bv(u, r, f) {
  return (1 - f) * u + f * r;
}
function Sv(u, r, f, o) {
  return bv(u, r, 1 - Math.exp(-f * o));
}
function Nv(u, r) {
  return ((u % r) + r) % r;
}
var jv = class {
  isRunning = !1;
  value = 0;
  from = 0;
  to = 0;
  currentTime = 0;
  lerp;
  duration;
  easing;
  onUpdate;
  advance(u) {
    if (!this.isRunning) return;
    let r = !1;
    if (this.duration && this.easing) {
      this.currentTime += u;
      const f = Ih(0, this.currentTime / this.duration, 1);
      r = f >= 1;
      const o = r ? 1 : this.easing(f);
      this.value = this.from + (this.to - this.from) * o;
    } else
      this.lerp
        ? ((this.value = Sv(this.value, this.to, this.lerp * 60, u)),
          Math.round(this.value) === Math.round(this.to) &&
            ((this.value = this.to), (r = !0)))
        : ((this.value = this.to), (r = !0));
    (r && this.stop(), this.onUpdate?.(this.value, r));
  }
  stop() {
    this.isRunning = !1;
  }
  fromTo(u, r, { lerp: f, duration: o, easing: h, onStart: m, onUpdate: g }) {
    ((this.from = this.value = u),
      (this.to = r),
      (this.lerp = f),
      (this.duration = o),
      (this.easing = h),
      (this.currentTime = 0),
      (this.isRunning = !0),
      m?.(),
      (this.onUpdate = g));
  }
};
function wv(u, r) {
  let f;
  return function (...o) {
    (clearTimeout(f),
      (f = setTimeout(() => {
        ((f = void 0), u.apply(this, o));
      }, r)));
  };
}
var Ev = class {
    width = 0;
    height = 0;
    scrollHeight = 0;
    scrollWidth = 0;
    debouncedResize;
    wrapperResizeObserver;
    contentResizeObserver;
    constructor(u, r, { autoResize: f = !0, debounce: o = 250 } = {}) {
      ((this.wrapper = u),
        (this.content = r),
        f &&
          ((this.debouncedResize = wv(this.resize, o)),
          this.wrapper instanceof Window
            ? window.addEventListener("resize", this.debouncedResize)
            : ((this.wrapperResizeObserver = new ResizeObserver(
                this.debouncedResize,
              )),
              this.wrapperResizeObserver.observe(this.wrapper)),
          (this.contentResizeObserver = new ResizeObserver(
            this.debouncedResize,
          )),
          this.contentResizeObserver.observe(this.content)),
        this.resize());
    }
    destroy() {
      (this.wrapperResizeObserver?.disconnect(),
        this.contentResizeObserver?.disconnect(),
        this.wrapper === window &&
          this.debouncedResize &&
          window.removeEventListener("resize", this.debouncedResize));
    }
    resize = () => {
      (this.onWrapperResize(), this.onContentResize());
    };
    onWrapperResize = () => {
      this.wrapper instanceof Window
        ? ((this.width = window.innerWidth), (this.height = window.innerHeight))
        : ((this.width = this.wrapper.clientWidth),
          (this.height = this.wrapper.clientHeight));
    };
    onContentResize = () => {
      this.wrapper instanceof Window
        ? ((this.scrollHeight = this.content.scrollHeight),
          (this.scrollWidth = this.content.scrollWidth))
        : ((this.scrollHeight = this.wrapper.scrollHeight),
          (this.scrollWidth = this.wrapper.scrollWidth));
    };
    get limit() {
      return {
        x: this.scrollWidth - this.width,
        y: this.scrollHeight - this.height,
      };
    }
  },
  Ph = class {
    events = {};
    emit(u, ...r) {
      const f = this.events[u] || [];
      for (let o = 0, h = f.length; o < h; o++) f[o]?.(...r);
    }
    on(u, r) {
      return (
        this.events[u] ? this.events[u].push(r) : (this.events[u] = [r]),
        () => {
          this.events[u] = this.events[u]?.filter((f) => r !== f);
        }
      );
    }
    off(u, r) {
      this.events[u] = this.events[u]?.filter((f) => r !== f);
    }
    destroy() {
      this.events = {};
    }
  };
const zv = 100 / 6,
  Dl = { passive: !1 };
function Rh(u, r) {
  return u === 1 ? zv : u === 2 ? r : 1;
}
var Av = class {
  touchStart = { x: 0, y: 0 };
  lastDelta = { x: 0, y: 0 };
  window = { width: 0, height: 0 };
  emitter = new Ph();
  constructor(u, r = { wheelMultiplier: 1, touchMultiplier: 1 }) {
    ((this.element = u),
      (this.options = r),
      window.addEventListener("resize", this.onWindowResize),
      this.onWindowResize(),
      this.element.addEventListener("wheel", this.onWheel, Dl),
      this.element.addEventListener("touchstart", this.onTouchStart, Dl),
      this.element.addEventListener("touchmove", this.onTouchMove, Dl),
      this.element.addEventListener("touchend", this.onTouchEnd, Dl));
  }
  on(u, r) {
    return this.emitter.on(u, r);
  }
  destroy() {
    (this.emitter.destroy(),
      window.removeEventListener("resize", this.onWindowResize),
      this.element.removeEventListener("wheel", this.onWheel, Dl),
      this.element.removeEventListener("touchstart", this.onTouchStart, Dl),
      this.element.removeEventListener("touchmove", this.onTouchMove, Dl),
      this.element.removeEventListener("touchend", this.onTouchEnd, Dl));
  }
  onTouchStart = (u) => {
    const { clientX: r, clientY: f } = u.targetTouches ? u.targetTouches[0] : u;
    ((this.touchStart.x = r),
      (this.touchStart.y = f),
      (this.lastDelta = { x: 0, y: 0 }),
      this.emitter.emit("scroll", { deltaX: 0, deltaY: 0, event: u }));
  };
  onTouchMove = (u) => {
    const { clientX: r, clientY: f } = u.targetTouches ? u.targetTouches[0] : u,
      o = -(r - this.touchStart.x) * this.options.touchMultiplier,
      h = -(f - this.touchStart.y) * this.options.touchMultiplier;
    ((this.touchStart.x = r),
      (this.touchStart.y = f),
      (this.lastDelta = { x: o, y: h }),
      this.emitter.emit("scroll", { deltaX: o, deltaY: h, event: u }));
  };
  onTouchEnd = (u) => {
    this.emitter.emit("scroll", {
      deltaX: this.lastDelta.x,
      deltaY: this.lastDelta.y,
      event: u,
    });
  };
  onWheel = (u) => {
    let { deltaX: r, deltaY: f, deltaMode: o } = u;
    const h = Rh(o, this.window.width),
      m = Rh(o, this.window.height);
    ((r *= h),
      (f *= m),
      (r *= this.options.wheelMultiplier),
      (f *= this.options.wheelMultiplier),
      this.emitter.emit("scroll", { deltaX: r, deltaY: f, event: u }));
  };
  onWindowResize = () => {
    this.window = { width: window.innerWidth, height: window.innerHeight };
  };
};
const Mh = (u) => Math.min(1, 1.001 - 2 ** (-10 * u));
var Tv = class {
  _isScrolling = !1;
  _isStopped = !1;
  _isLocked = !1;
  _preventNextNativeScrollEvent = !1;
  _resetVelocityTimeout = null;
  _rafId = null;
  _isDraggingSelection = !1;
  isTouching;
  isIos;
  time = 0;
  userData = {};
  lastVelocity = 0;
  velocity = 0;
  direction = 0;
  options;
  targetScroll;
  animatedScroll;
  animate = new jv();
  emitter = new Ph();
  dimensions;
  virtualScroll;
  constructor({
    wrapper: u = window,
    content: r = document.documentElement,
    eventsTarget: f = u,
    smoothWheel: o = !0,
    syncTouch: h = !1,
    syncTouchLerp: m = 0.075,
    touchInertiaExponent: g = 1.7,
    duration: N,
    easing: v,
    lerp: p = 0.1,
    infinite: C = !1,
    orientation: j = "vertical",
    gestureOrientation: O = j === "horizontal" ? "both" : "vertical",
    touchMultiplier: B = 1,
    wheelMultiplier: H = 1,
    autoResize: Y = !0,
    prevent: L,
    virtualScroll: V,
    overscroll: q = !0,
    autoRaf: Z = !1,
    anchors: le = !1,
    autoToggle: oe = !1,
    allowNestedScroll: me = !1,
    __experimental__naiveDimensions: F = !1,
    naiveDimensions: Te = F,
    stopInertiaOnNavigate: Ye = !1,
  } = {}) {
    ((window.lenisVersion = Ch),
      window.lenis || (window.lenis = {}),
      (window.lenis.version = Ch),
      j === "horizontal" && (window.lenis.horizontal = !0),
      h === !0 && (window.lenis.touch = !0),
      (this.isIos = /(iPad|iPhone|iPod)/g.test(navigator.userAgent)),
      (!u || u === document.documentElement) && (u = window),
      typeof N == "number" && typeof v != "function"
        ? (v = Mh)
        : typeof v == "function" && typeof N != "number" && (N = 1),
      (this.options = {
        wrapper: u,
        content: r,
        eventsTarget: f,
        smoothWheel: o,
        syncTouch: h,
        syncTouchLerp: m,
        touchInertiaExponent: g,
        duration: N,
        easing: v,
        lerp: p,
        infinite: C,
        gestureOrientation: O,
        orientation: j,
        touchMultiplier: B,
        wheelMultiplier: H,
        autoResize: Y,
        prevent: L,
        virtualScroll: V,
        overscroll: q,
        autoRaf: Z,
        anchors: le,
        autoToggle: oe,
        allowNestedScroll: me,
        naiveDimensions: Te,
        stopInertiaOnNavigate: Ye,
      }),
      (this.dimensions = new Ev(u, r, { autoResize: Y })),
      this.updateClassName(),
      (this.targetScroll = this.animatedScroll = this.actualScroll),
      this.options.wrapper.addEventListener("scroll", this.onNativeScroll),
      this.options.wrapper.addEventListener("scrollend", this.onScrollEnd, {
        capture: !0,
      }),
      (this.options.anchors || this.options.stopInertiaOnNavigate) &&
        this.options.wrapper.addEventListener("click", this.onClick),
      this.options.wrapper.addEventListener("pointerdown", this.onPointerDown),
      (this.virtualScroll = new Av(f, {
        touchMultiplier: B,
        wheelMultiplier: H,
      })),
      this.virtualScroll.on("scroll", this.onVirtualScroll),
      this.options.autoToggle &&
        (this.checkOverflow(),
        this.rootElement.addEventListener(
          "transitionend",
          this.onTransitionEnd,
        )),
      this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf)));
  }
  destroy() {
    (this.emitter.destroy(),
      this.options.wrapper.removeEventListener("scroll", this.onNativeScroll),
      this.options.wrapper.removeEventListener("scrollend", this.onScrollEnd, {
        capture: !0,
      }),
      this.options.wrapper.removeEventListener(
        "pointerdown",
        this.onPointerDown,
      ),
      (this.options.anchors || this.options.stopInertiaOnNavigate) &&
        this.options.wrapper.removeEventListener("click", this.onClick),
      this.virtualScroll.destroy(),
      this.dimensions.destroy(),
      this.cleanUpClassName(),
      this._rafId && cancelAnimationFrame(this._rafId));
  }
  on(u, r) {
    return this.emitter.on(u, r);
  }
  off(u, r) {
    return this.emitter.off(u, r);
  }
  onScrollEnd = (u) => {
    u instanceof CustomEvent ||
      ((this.isScrolling === "smooth" || this.isScrolling === !1) &&
        u.stopPropagation());
  };
  dispatchScrollendEvent = () => {
    this.options.wrapper.dispatchEvent(
      new CustomEvent("scrollend", {
        bubbles: this.options.wrapper === window,
        detail: { lenisScrollEnd: !0 },
      }),
    );
  };
  get overflow() {
    const u = this.isHorizontal ? "overflow-x" : "overflow-y";
    return getComputedStyle(this.rootElement)[u];
  }
  checkOverflow() {
    ["hidden", "clip"].includes(this.overflow)
      ? this.internalStop()
      : this.internalStart();
  }
  onTransitionEnd = (u) => {
    u.propertyName?.includes("overflow") &&
      u.target === this.rootElement &&
      this.checkOverflow();
  };
  setScroll(u) {
    this.isHorizontal
      ? this.options.wrapper.scrollTo({ left: u, behavior: "instant" })
      : this.options.wrapper.scrollTo({ top: u, behavior: "instant" });
  }
  onClick = (u) => {
    const r = u
        .composedPath()
        .filter((o) => o instanceof HTMLAnchorElement && o.href)
        .map((o) => new URL(o.href)),
      f = new URL(window.location.href);
    if (this.options.anchors) {
      const o = r.find(
        (h) => f.host === h.host && f.pathname === h.pathname && h.hash,
      );
      if (o) {
        const h =
            typeof this.options.anchors == "object" && this.options.anchors
              ? this.options.anchors
              : void 0,
          m = decodeURIComponent(o.hash);
        this.scrollTo(m, h);
        return;
      }
    }
    if (
      this.options.stopInertiaOnNavigate &&
      r.some((o) => f.host === o.host && f.pathname !== o.pathname)
    ) {
      this.reset();
      return;
    }
  };
  onPointerDown = (u) => {
    u.button === 1 && this.reset();
  };
  isTouchOnSelectionHandle(u) {
    const r = window.getSelection();
    if (!r || r.isCollapsed || r.rangeCount === 0) return !1;
    const f = u.targetTouches[0] ?? u.changedTouches[0];
    if (!f) return !1;
    const o = r.getRangeAt(0).getClientRects();
    if (o.length === 0) return !1;
    const h = o[0],
      m = o[o.length - 1],
      g = 40,
      N = Math.hypot(f.clientX - h.left, f.clientY - h.top) <= g,
      v = Math.hypot(f.clientX - m.right, f.clientY - m.bottom) <= g;
    return N || v;
  }
  onVirtualScroll = (u) => {
    if (
      typeof this.options.virtualScroll == "function" &&
      this.options.virtualScroll(u) === !1
    )
      return;
    const { deltaX: r, deltaY: f, event: o } = u;
    if (
      (this.emitter.emit("virtual-scroll", { deltaX: r, deltaY: f, event: o }),
      o.ctrlKey || o.lenisStopPropagation)
    )
      return;
    const h = o.type.includes("touch"),
      m = o.type.includes("wheel");
    if (
      h &&
      this.isIos &&
      (o.type === "touchstart" &&
        (this._isDraggingSelection = this.isTouchOnSelectionHandle(o)),
      this._isDraggingSelection)
    ) {
      o.type === "touchend" && (this._isDraggingSelection = !1);
      return;
    }
    this.isTouching = o.type === "touchstart" || o.type === "touchmove";
    const g = r === 0 && f === 0;
    if (
      this.options.syncTouch &&
      h &&
      o.type === "touchstart" &&
      g &&
      !this.isStopped &&
      !this.isLocked
    ) {
      this.reset();
      return;
    }
    const N =
      (this.options.gestureOrientation === "vertical" && f === 0) ||
      (this.options.gestureOrientation === "horizontal" && r === 0);
    if (g || N) return;
    let v = o.composedPath();
    v = v.slice(0, v.indexOf(this.rootElement));
    const p = this.options.prevent,
      C = Math.abs(r) >= Math.abs(f) ? "horizontal" : "vertical";
    if (
      v.find(
        (H) =>
          H instanceof HTMLElement &&
          ((typeof p == "function" && p?.(H)) ||
            H.hasAttribute?.("data-lenis-prevent") ||
            (C === "vertical" &&
              H.hasAttribute?.("data-lenis-prevent-vertical")) ||
            (C === "horizontal" &&
              H.hasAttribute?.("data-lenis-prevent-horizontal")) ||
            (h && H.hasAttribute?.("data-lenis-prevent-touch")) ||
            (m && H.hasAttribute?.("data-lenis-prevent-wheel")) ||
            (this.options.allowNestedScroll &&
              this.hasNestedScroll(H, { deltaX: r, deltaY: f }))),
      )
    )
      return;
    if (this.isStopped || this.isLocked) {
      o.cancelable && o.preventDefault();
      return;
    }
    if (!((this.options.syncTouch && h) || (this.options.smoothWheel && m))) {
      ((this.isScrolling = "native"),
        this.animate.stop(),
        (o.lenisStopPropagation = !0));
      return;
    }
    let j = f;
    (this.options.gestureOrientation === "both"
      ? (j = Math.abs(f) > Math.abs(r) ? f : r)
      : this.options.gestureOrientation === "horizontal" && (j = r),
      (!this.options.overscroll ||
        this.options.infinite ||
        (this.options.wrapper !== window &&
          this.limit > 0 &&
          ((this.animatedScroll > 0 && this.animatedScroll < this.limit) ||
            (this.animatedScroll === 0 && f > 0) ||
            (this.animatedScroll === this.limit && f < 0)))) &&
        (o.lenisStopPropagation = !0),
      o.cancelable && o.preventDefault());
    const O = h && this.options.syncTouch,
      B = h && o.type === "touchend";
    (B &&
      (j =
        Math.sign(j) *
        Math.abs(this.velocity) ** this.options.touchInertiaExponent),
      this.scrollTo(this.targetScroll + j, {
        programmatic: !1,
        ...(O
          ? { lerp: B ? this.options.syncTouchLerp : 1 }
          : {
              lerp: this.options.lerp,
              duration: this.options.duration,
              easing: this.options.easing,
            }),
      }));
  };
  resize() {
    (this.dimensions.resize(),
      (this.animatedScroll = this.targetScroll = this.actualScroll),
      this.emit());
  }
  emit() {
    this.emitter.emit("scroll", this);
  }
  onNativeScroll = () => {
    if (
      (this._resetVelocityTimeout !== null &&
        (clearTimeout(this._resetVelocityTimeout),
        (this._resetVelocityTimeout = null)),
      this._preventNextNativeScrollEvent)
    ) {
      this._preventNextNativeScrollEvent = !1;
      return;
    }
    if (this.isScrolling === !1 || this.isScrolling === "native") {
      const u = this.animatedScroll;
      ((this.animatedScroll = this.targetScroll = this.actualScroll),
        (this.lastVelocity = this.velocity),
        (this.velocity = this.animatedScroll - u),
        (this.direction = Math.sign(this.animatedScroll - u)),
        this.isStopped || (this.isScrolling = "native"),
        this.emit(),
        this.velocity !== 0 &&
          (this._resetVelocityTimeout = setTimeout(() => {
            ((this.lastVelocity = this.velocity),
              (this.velocity = 0),
              (this.isScrolling = !1),
              this.emit());
          }, 400)));
    }
  };
  reset() {
    ((this.isLocked = !1),
      (this.isScrolling = !1),
      (this.animatedScroll = this.targetScroll = this.actualScroll),
      (this.lastVelocity = this.velocity = 0),
      this.animate.stop());
  }
  start() {
    if (this.isStopped) {
      if (this.options.autoToggle) {
        this.rootElement.style.removeProperty("overflow");
        return;
      }
      this.internalStart();
    }
  }
  internalStart() {
    this.isStopped && (this.reset(), (this.isStopped = !1), this.emit());
  }
  stop() {
    if (!this.isStopped) {
      if (this.options.autoToggle) {
        this.rootElement.style.setProperty("overflow", "clip");
        return;
      }
      this.internalStop();
    }
  }
  internalStop() {
    this.isStopped || (this.reset(), (this.isStopped = !0), this.emit());
  }
  raf = (u) => {
    const r = u - (this.time || u);
    ((this.time = u),
      this.animate.advance(r * 0.001),
      this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf)));
  };
  scrollTo(
    u,
    {
      offset: r = 0,
      immediate: f = !1,
      lock: o = !1,
      programmatic: h = !0,
      lerp: m = h ? this.options.lerp : void 0,
      duration: g = h ? this.options.duration : void 0,
      easing: N = h ? this.options.easing : void 0,
      onStart: v,
      onComplete: p,
      force: C = !1,
      userData: j,
    } = {},
  ) {
    if ((this.isStopped || this.isLocked) && !C) return;
    let O = u,
      B = r;
    if (typeof O == "string" && ["top", "left", "start", "#"].includes(O))
      O = 0;
    else if (typeof O == "string" && ["bottom", "right", "end"].includes(O))
      O = this.limit;
    else {
      let H = null;
      if (
        (typeof O == "string"
          ? ((H = O.startsWith("#")
              ? document.getElementById(O.slice(1))
              : document.querySelector(O)),
            H ||
              (O === "#top"
                ? (O = 0)
                : console.warn("Lenis: Target not found", O)))
          : O instanceof HTMLElement && O?.nodeType && (H = O),
        H)
      ) {
        if (this.options.wrapper !== window) {
          const le = this.rootElement.getBoundingClientRect();
          B -= this.isHorizontal ? le.left : le.top;
        }
        const Y = H.getBoundingClientRect(),
          L = getComputedStyle(H),
          V = this.isHorizontal
            ? Number.parseFloat(L.scrollMarginLeft)
            : Number.parseFloat(L.scrollMarginTop),
          q = getComputedStyle(this.rootElement),
          Z = this.isHorizontal
            ? Number.parseFloat(q.scrollPaddingLeft)
            : Number.parseFloat(q.scrollPaddingTop);
        O =
          (this.isHorizontal ? Y.left : Y.top) +
          this.animatedScroll -
          (Number.isNaN(V) ? 0 : V) -
          (Number.isNaN(Z) ? 0 : Z);
      }
    }
    if (typeof O == "number") {
      if (((O += B), this.options.infinite)) {
        if (h) {
          this.targetScroll = this.animatedScroll = this.scroll;
          const H = O - this.animatedScroll;
          H > this.limit / 2
            ? (O -= this.limit)
            : H < -this.limit / 2 && (O += this.limit);
        }
      } else O = Ih(0, O, this.limit);
      if (O === this.targetScroll) {
        (v?.(this), p?.(this));
        return;
      }
      if (((this.userData = j ?? {}), f)) {
        ((this.animatedScroll = this.targetScroll = O),
          this.setScroll(this.scroll),
          this.reset(),
          this.preventNextNativeScrollEvent(),
          this.emit(),
          p?.(this),
          (this.userData = {}),
          requestAnimationFrame(() => {
            this.dispatchScrollendEvent();
          }));
        return;
      }
      (h || (this.targetScroll = O),
        typeof g == "number" && typeof N != "function"
          ? (N = Mh)
          : typeof N == "function" && typeof g != "number" && (g = 1),
        this.animate.fromTo(this.animatedScroll, O, {
          duration: g,
          easing: N,
          lerp: m,
          onStart: () => {
            (o && (this.isLocked = !0),
              (this.isScrolling = "smooth"),
              v?.(this));
          },
          onUpdate: (H, Y) => {
            ((this.isScrolling = "smooth"),
              (this.lastVelocity = this.velocity),
              (this.velocity = H - this.animatedScroll),
              (this.direction = Math.sign(this.velocity)),
              (this.animatedScroll = H),
              this.setScroll(this.scroll),
              h && (this.targetScroll = H),
              Y || this.emit(),
              Y &&
                (this.reset(),
                this.emit(),
                p?.(this),
                (this.userData = {}),
                requestAnimationFrame(() => {
                  this.dispatchScrollendEvent();
                }),
                this.preventNextNativeScrollEvent()));
          },
        }));
    }
  }
  preventNextNativeScrollEvent() {
    ((this._preventNextNativeScrollEvent = !0),
      requestAnimationFrame(() => {
        this._preventNextNativeScrollEvent = !1;
      }));
  }
  hasNestedScroll(u, { deltaX: r, deltaY: f }) {
    const o = Date.now();
    u._lenis || (u._lenis = {});
    const h = u._lenis;
    let m, g, N, v, p, C, j, O, B, H;
    if (o - (h.time ?? 0) > 2e3) {
      h.time = Date.now();
      const me = window.getComputedStyle(u);
      if (
        ((h.computedStyle = me),
        (m = ["auto", "overlay", "scroll"].includes(me.overflowX)),
        (g = ["auto", "overlay", "scroll"].includes(me.overflowY)),
        (p = ["auto"].includes(me.overscrollBehaviorX)),
        (C = ["auto"].includes(me.overscrollBehaviorY)),
        (h.hasOverflowX = m),
        (h.hasOverflowY = g),
        !(m || g))
      )
        return !1;
      ((j = u.scrollWidth),
        (O = u.scrollHeight),
        (B = u.clientWidth),
        (H = u.clientHeight),
        (N = j > B),
        (v = O > H),
        (h.isScrollableX = N),
        (h.isScrollableY = v),
        (h.scrollWidth = j),
        (h.scrollHeight = O),
        (h.clientWidth = B),
        (h.clientHeight = H),
        (h.hasOverscrollBehaviorX = p),
        (h.hasOverscrollBehaviorY = C));
    } else
      ((N = h.isScrollableX),
        (v = h.isScrollableY),
        (m = h.hasOverflowX),
        (g = h.hasOverflowY),
        (j = h.scrollWidth),
        (O = h.scrollHeight),
        (B = h.clientWidth),
        (H = h.clientHeight),
        (p = h.hasOverscrollBehaviorX),
        (C = h.hasOverscrollBehaviorY));
    if (!((m && N) || (g && v))) return !1;
    const Y = Math.abs(r) >= Math.abs(f) ? "horizontal" : "vertical";
    let L, V, q, Z, le, oe;
    if (Y === "horizontal")
      ((L = Math.round(u.scrollLeft)),
        (V = j - B),
        (q = r),
        (Z = m),
        (le = N),
        (oe = p));
    else if (Y === "vertical")
      ((L = Math.round(u.scrollTop)),
        (V = O - H),
        (q = f),
        (Z = g),
        (le = v),
        (oe = C));
    else return !1;
    return !oe && (L >= V || L <= 0) ? !0 : (q > 0 ? L < V : L > 0) && Z && le;
  }
  get rootElement() {
    return this.options.wrapper === window
      ? document.documentElement
      : this.options.wrapper;
  }
  get limit() {
    return this.options.naiveDimensions
      ? this.isHorizontal
        ? this.rootElement.scrollWidth - this.rootElement.clientWidth
        : this.rootElement.scrollHeight - this.rootElement.clientHeight
      : this.dimensions.limit[this.isHorizontal ? "x" : "y"];
  }
  get isHorizontal() {
    return this.options.orientation === "horizontal";
  }
  get actualScroll() {
    const u = this.options.wrapper;
    return this.isHorizontal
      ? (u.scrollX ?? u.scrollLeft)
      : (u.scrollY ?? u.scrollTop);
  }
  get scroll() {
    return this.options.infinite
      ? Nv(this.animatedScroll, this.limit)
      : this.animatedScroll;
  }
  get progress() {
    return this.limit === 0 ? 1 : this.scroll / this.limit;
  }
  get isScrolling() {
    return this._isScrolling;
  }
  set isScrolling(u) {
    this._isScrolling !== u &&
      ((this._isScrolling = u), this.updateClassName());
  }
  get isStopped() {
    return this._isStopped;
  }
  set isStopped(u) {
    this._isStopped !== u && ((this._isStopped = u), this.updateClassName());
  }
  get isLocked() {
    return this._isLocked;
  }
  set isLocked(u) {
    this._isLocked !== u && ((this._isLocked = u), this.updateClassName());
  }
  get isSmooth() {
    return this.isScrolling === "smooth";
  }
  get className() {
    let u = "lenis";
    return (
      this.options.autoToggle && (u += " lenis-autoToggle"),
      this.isStopped && (u += " lenis-stopped"),
      this.isLocked && (u += " lenis-locked"),
      this.isScrolling && (u += " lenis-scrolling"),
      this.isScrolling === "smooth" && (u += " lenis-smooth"),
      u
    );
  }
  updateClassName() {
    (this.cleanUpClassName(),
      this.className.split(" ").forEach((u) => {
        this.rootElement.classList.add(u);
      }));
  }
  cleanUpClassName() {
    for (const u of Array.from(this.rootElement.classList))
      (u === "lenis" || u.startsWith("lenis-")) &&
        this.rootElement.classList.remove(u);
  }
};
const em = (...u) =>
  u
    .filter((r, f, o) => !!r && r.trim() !== "" && o.indexOf(r) === f)
    .join(" ")
    .trim();
const Cv = (u) => u.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const Rv = (u) =>
  u.replace(/^([A-Z])|[\s-_]+(\w)/g, (r, f, o) =>
    o ? o.toUpperCase() : f.toLowerCase(),
  );
const _h = (u) => {
  const r = Rv(u);
  return r.charAt(0).toUpperCase() + r.slice(1);
};
var Mv = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const _v = (u) => {
  for (const r in u)
    if (r.startsWith("aria-") || r === "role" || r === "title") return !0;
  return !1;
};
const Ov = A.forwardRef(
  (
    {
      color: u = "currentColor",
      size: r = 24,
      strokeWidth: f = 2,
      absoluteStrokeWidth: o,
      className: h = "",
      children: m,
      iconNode: g,
      ...N
    },
    v,
  ) =>
    A.createElement(
      "svg",
      {
        ref: v,
        ...Mv,
        width: r,
        height: r,
        stroke: u,
        strokeWidth: o ? (Number(f) * 24) / Number(r) : f,
        className: em("lucide", h),
        ...(!m && !_v(N) && { "aria-hidden": "true" }),
        ...N,
      },
      [
        ...g.map(([p, C]) => A.createElement(p, C)),
        ...(Array.isArray(m) ? m : [m]),
      ],
    ),
);
const Ce = (u, r) => {
  const f = A.forwardRef(({ className: o, ...h }, m) =>
    A.createElement(Ov, {
      ref: m,
      iconNode: r,
      className: em(`lucide-${Cv(_h(u))}`, `lucide-${u}`, o),
      ...h,
    }),
  );
  return ((f.displayName = _h(u)), f);
};
const Dv = [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }],
  ],
  Qn = Ce("arrow-right", Dv);
const Uv = [
    [
      "path",
      {
        d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
        key: "1yiouv",
      },
    ],
    ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }],
  ],
  Hv = Ce("award", Uv);
const Lv = [
    ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
    [
      "rect",
      { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" },
    ],
  ],
  tm = Ce("briefcase", Lv);
const Bv = [
    ["path", { d: "M10 12h4", key: "a56b0p" }],
    ["path", { d: "M10 8h4", key: "1sr2af" }],
    ["path", { d: "M14 21v-3a2 2 0 0 0-4 0v3", key: "1rgiei" }],
    [
      "path",
      {
        d: "M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",
        key: "secmi2",
      },
    ],
    ["path", { d: "M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16", key: "16ra0t" }],
  ],
  lm = Ce("building-2", Bv);
const qv = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]],
  Wc = Ce("check", qv);
const Yv = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }],
  ],
  ys = Ce("circle-check", Yv);
const Gv = [
    ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ],
  Xv = Ce("clock", Gv);
const Vv = [
    [
      "path",
      {
        d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
        key: "9ktpf1",
      },
    ],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ],
  Qv = Ce("compass", Vv);
const Zv = [
    ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
    [
      "path",
      { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" },
    ],
  ],
  kv = Ce("dollar-sign", Zv);
const Kv = [
    ["path", { d: "M10.5 3 8 9l4 13 4-13-2.5-6", key: "b3dvk1" }],
    [
      "path",
      {
        d: "M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z",
        key: "7w4byz",
      },
    ],
    ["path", { d: "M2 9h20", key: "16fsjt" }],
  ],
  Jv = Ce("gem", Kv);
const $v = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    [
      "path",
      { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" },
    ],
    ["path", { d: "M2 12h20", key: "9i4pu4" }],
  ],
  Va = Ce("globe", $v);
const Wv = [
    [
      "path",
      {
        d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
        key: "j76jl0",
      },
    ],
    ["path", { d: "M22 10v6", key: "1lu8f3" }],
    ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }],
  ],
  Fv = Ce("graduation-cap", Wv);
const Iv = [
    [
      "path",
      {
        d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
        key: "1gvzjb",
      },
    ],
    ["path", { d: "M9 18h6", key: "x1upvd" }],
    ["path", { d: "M10 22h4", key: "ceow96" }],
  ],
  Pv = Ce("lightbulb", Iv);
const eg = [
    [
      "rect",
      {
        width: "18",
        height: "11",
        x: "3",
        y: "11",
        rx: "2",
        ry: "2",
        key: "1w4ew1",
      },
    ],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }],
  ],
  tg = Ce("lock", eg);
const lg = [
    [
      "path",
      {
        d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
        key: "1r0f0z",
      },
    ],
    ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
  ],
  ag = Ce("map-pin", lg);
const ng = [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }],
  ],
  ig = Ce("menu", ng);
const sg = [
    ["path", { d: "M12 3v18", key: "108xh3" }],
    ["path", { d: "m19 8 3 8a5 5 0 0 1-6 0zV7", key: "zcdpyk" }],
    ["path", { d: "M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1", key: "1yorad" }],
    ["path", { d: "m5 8 3 8a5 5 0 0 1-6 0zV7", key: "eua70x" }],
    ["path", { d: "M7 21h10", key: "1b0cd5" }],
  ],
  am = Ce("scale", sg);
const ug = [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ],
  cg = Ce("search", ug);
const rg = [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y",
      },
    ],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }],
  ],
  ul = Ce("shield-check", rg);
const og = [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }],
  ],
  er = Ce("trending-up", og);
const fg = [
    ["path", { d: "m16 11 2 2 4-4", key: "9rsbq5" }],
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ],
  dg = Ce("user-check", fg);
const hg = [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ],
  vs = Ce("users", hg);
const mg = [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ],
  pg = Ce("x", mg),
  nm = "" + new URL("noble_logo_circular-DhRoMbX3.png", import.meta.url).href,
  xg = () => {
    const [u, r] = A.useState(!1),
      [f, o] = A.useState(!1),
      h = Yt(),
      g = ["/services", "/privacy", "/terms", "/aml", "/disclaimer"].includes(
        h.pathname,
      ),
      N = f || u || g || h.pathname === "/";
    A.useEffect(() => {
      const p = () => {
        window.scrollY > 20 ? o(!0) : o(!1);
      };
      return (
        window.addEventListener("scroll", p),
        p(),
        () => window.removeEventListener("scroll", p)
      );
    }, []);
    const v = [
      { name: "Home", path: "/" },
      { name: "Programs", path: "/programs" },
      { name: "Services", path: "/services" },
      { name: "About", path: "/about" },
      { name: "Contact", path: "/contact" },
    ];
    return s.jsxs("header", {
      className: `fixed top-0 left-0 w-full h-[84px] z-50 transition-all duration-300 ${f || u || g ? "bg-white/85 backdrop-blur-md border-b border-slate-200/50 shadow-sm" : "bg-transparent border-b border-transparent"}`,
      children: [
        s.jsx("div", {
          className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full",
          children: s.jsxs("div", {
            className: "flex justify-between h-full items-center",
            children: [
              s.jsxs(se, {
                to: "/",
                className: "flex items-center gap-3 group",
                children: [
                  s.jsx("img", {
                    src: nm,
                    alt: "Noble Citizenship By Investment",
                    className: "logo-main",
                  }),
                  s.jsxs("div", {
                    className: "flex flex-col leading-tight justify-center",
                    children: [
                      s.jsx("span", {
                        className: `text-2xl font-serif font-bold tracking-tight transition-colors ${N ? "text-slate-900 group-hover:text-blue-800" : "text-white group-hover:text-amber-400"}`,
                        children: "Noble",
                      }),
                      s.jsx("span", {
                        className:
                          "text-[10px] sm:text-xs font-bold tracking-widest uppercase text-amber-500 mt-0.5",
                        children: "Citizenship By Investment",
                      }),
                    ],
                  }),
                ],
              }),
              s.jsx("div", {
                className:
                  "hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center space-x-8",
                children: v.map((p) =>
                  s.jsx(
                    se,
                    {
                      to: p.path,
                      className: `text-sm font-medium transition-all pb-1 border-b-2 ${h.pathname === p.path ? (N ? "text-slate-900 border-slate-900" : "text-amber-400 border-amber-400") : N ? "text-slate-800 border-transparent hover:text-slate-900" : "text-slate-200 border-transparent hover:text-white"}`,
                      children: p.name,
                    },
                    p.path,
                  ),
                ),
              }),
              s.jsxs("div", {
                className: "flex items-center gap-4",
                children: [
                  s.jsx(se, {
                    to: "/contact",
                    className:
                      "hidden sm:inline-flex bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full transition-all shadow-md hover:shadow-lg items-center gap-2 border border-slate-700/50",
                    children: "Book a Consultation",
                  }),
                  s.jsx("div", {
                    className: "md:hidden flex items-center",
                    children: s.jsx("button", {
                      onClick: () => r(!u),
                      className: `focus:outline-none transition-colors ${N ? "text-slate-800 hover:text-slate-900" : "text-slate-200 hover:text-white"}`,
                      children: u
                        ? s.jsx(pg, { className: "w-6 h-6" })
                        : s.jsx(ig, { className: "w-6 h-6" }),
                    }),
                  }),
                ],
              }),
            ],
          }),
        }),
        u &&
          s.jsx("div", {
            className:
              "md:hidden bg-white border-b border-gray-100 animate-in slide-in-from-top duration-300",
            children: s.jsxs("div", {
              className: "px-4 pt-2 pb-6 space-y-1",
              children: [
                v.map((p) =>
                  s.jsx(
                    se,
                    {
                      to: p.path,
                      onClick: () => r(!1),
                      className:
                        "block px-3 py-4 text-base font-medium text-slate-700 hover:text-blue-800 hover:bg-gray-50 rounded-lg",
                      children: p.name,
                    },
                    p.path,
                  ),
                ),
                s.jsx(se, {
                  to: "/contact",
                  onClick: () => r(!1),
                  className:
                    "mt-4 block w-full text-center bg-blue-800 text-white px-6 py-3 rounded-lg text-sm font-semibold",
                  children: "Get Started",
                }),
              ],
            }),
          }),
      ],
    });
  },
  im = ({ size: u = 20, className: r = "" }) =>
    s.jsx("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: u,
      height: u,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: `group-hover:animate-phone-ring ${r}`,
      children: s.jsx("path", {
        d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
      }),
    }),
  sm = ({ size: u = 20, className: r = "" }) =>
    s.jsxs("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: u,
      height: u,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: `group ${r}`,
      children: [
        s.jsx("rect", { width: "20", height: "16", x: "2", y: "4", rx: "2" }),
        s.jsx("path", {
          className:
            "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-top group-hover:scale-y-[-1] group-hover:translate-y-[8px]",
          d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",
        }),
      ],
    }),
  vg = ({ size: u = 20, className: r = "" }) =>
    s.jsxs("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: u,
      height: u,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: `group ${r}`,
      children: [
        s.jsx("path", {
          className:
            "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-[-4px]",
          d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z",
        }),
        s.jsx("circle", {
          className:
            "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center group-hover:scale-125",
          cx: "12",
          cy: "10",
          r: "3",
        }),
      ],
    }),
  gg = ({ size: u = 20, className: r = "" }) =>
    s.jsxs("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: u,
      height: u,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: `transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 hover:rotate-3 ${r}`,
      children: [
        s.jsx("path", {
          d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
        }),
        s.jsx("rect", { width: "4", height: "12", x: "2", y: "9" }),
        s.jsx("circle", { cx: "4", cy: "4", r: "2" }),
      ],
    }),
  yg = ({ size: u = 20, className: r = "" }) =>
    s.jsx("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: u,
      height: u,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: `transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 hover:rotate-[-6deg] ${r}`,
      children: s.jsx("path", {
        d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
      }),
    }),
  bg = ({ size: u = 20, className: r = "" }) =>
    s.jsxs("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: u,
      height: u,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: `transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 hover:rotate-3 ${r}`,
      children: [
        s.jsx("rect", {
          width: "20",
          height: "20",
          x: "2",
          y: "2",
          rx: "5",
          ry: "5",
        }),
        s.jsx("path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" }),
        s.jsx("line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5" }),
      ],
    }),
  Ue = ({
    children: u,
    className: r = "",
    stagger: f = !1,
    staggerDelay: o = 0.1,
  }) => {
    const h = A.useRef(null),
      [m, g] = A.useState(!1);
    return (
      A.useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          g(!0);
          return;
        }
        const v = new IntersectionObserver(
            ([C]) => {
              C.isIntersecting && (g(!0), v.unobserve(C.target));
            },
            { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
          ),
          p = h.current;
        return (
          p && v.observe(p),
          () => {
            p && v.unobserve(p);
          }
        );
      }, []),
      f
        ? s.jsx("div", {
            ref: h,
            className: r,
            children: ta.Children.map(u, (N, v) =>
              ta.isValidElement(N)
                ? ta.cloneElement(N, {
                    className: `${N.props.className || ""} transition-all duration-750 ease-[cubic-bezier(0.215,0.61,0.355,1)] ${m ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"}`,
                    style: {
                      ...N.props.style,
                      transitionDelay: m ? `${v * o}s` : "0s",
                    },
                  })
                : N,
            ),
          })
        : s.jsx("div", {
            ref: h,
            className: `${r} transition-all duration-750 ease-[cubic-bezier(0.215,0.61,0.355,1)] ${m ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`,
            children: u,
          })
    );
  },
  Sg = () =>
    s.jsx("footer", {
      className: "bg-slate-900 text-white pt-16 pb-8",
      children: s.jsxs("div", {
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
        children: [
          s.jsxs(Ue, {
            stagger: !0,
            staggerDelay: 0.08,
            className:
              "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12",
            children: [
              s.jsxs("div", {
                className: "space-y-6",
                children: [
                  s.jsxs(se, {
                    to: "/",
                    className: "flex items-center gap-3 group",
                    children: [
                      s.jsx("img", {
                        src: nm,
                        alt: "Noble Citizenship By Investment",
                        className:
                          "h-14 w-14 object-cover rounded-full transition-transform duration-300 group-hover:scale-105",
                      }),
                      s.jsxs("div", {
                        className: "flex flex-col leading-tight justify-center",
                        children: [
                          s.jsx("span", {
                            className:
                              "text-xl font-serif font-bold tracking-tight text-white group-hover:text-amber-400 transition-colors",
                            children: "Noble",
                          }),
                          s.jsx("span", {
                            className:
                              "text-[10px] sm:text-xs font-semibold tracking-wider uppercase text-amber-500 mt-0.5",
                            children: "Citizenship By Investment",
                          }),
                        ],
                      }),
                    ],
                  }),
                  s.jsx("p", {
                    className: "text-slate-400 text-sm leading-relaxed",
                    children:
                      "Global leaders in residency and citizenship-by-investment solutions. We guide high-net-worth individuals to ultimate global freedom.",
                  }),
                  s.jsxs("div", {
                    className: "flex space-x-4",
                    children: [
                      s.jsx("a", {
                        href: "https://www.facebook.com/profile.php?id=61592095765120",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className:
                          "text-slate-400 hover:text-white transition-colors",
                        "aria-label": "Facebook",
                        children: s.jsx(yg, { size: 20 }),
                      }),
                      s.jsx("a", {
                        href: "https://www.linkedin.com/company/noble-citizenship-by-investment",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className:
                          "text-slate-400 hover:text-white transition-colors",
                        "aria-label": "LinkedIn",
                        children: s.jsx(gg, { size: 20 }),
                      }),
                      s.jsx("a", {
                        href: "https://www.instagram.com/noblecitizenshipbyinvestment",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className:
                          "text-slate-400 hover:text-white transition-colors",
                        "aria-label": "Instagram",
                        children: s.jsx(bg, { size: 20 }),
                      }),
                    ],
                  }),
                ],
              }),
              s.jsxs("div", {
                children: [
                  s.jsx("h4", {
                    className: "text-lg font-bold mb-6",
                    children: "Quick Links",
                  }),
                  s.jsxs("ul", {
                    className: "space-y-4 text-sm text-slate-400",
                    children: [
                      s.jsx("li", {
                        children: s.jsx(se, {
                          to: "/programs",
                          className: "hover:text-white transition-colors",
                          children: "Our Programs",
                        }),
                      }),
                      s.jsx("li", {
                        children: s.jsx(se, {
                          to: "/services",
                          className: "hover:text-white transition-colors",
                          children: "Client Services",
                        }),
                      }),
                      s.jsx("li", {
                        children: s.jsx(se, {
                          to: "/about",
                          className: "hover:text-white transition-colors",
                          children: "About Noble",
                        }),
                      }),
                      s.jsx("li", {
                        children: s.jsx(se, {
                          to: "/contact",
                          className: "hover:text-white transition-colors",
                          children: "Contact Us",
                        }),
                      }),
                      s.jsx("li", {
                        children: s.jsx(se, {
                          to: "/privacy",
                          className: "hover:text-white transition-colors",
                          children: "Privacy Policy",
                        }),
                      }),
                    ],
                  }),
                ],
              }),
              s.jsxs("div", {
                children: [
                  s.jsx("h4", {
                    className: "text-lg font-bold mb-6",
                    children: "Popular Solutions",
                  }),
                  s.jsxs("ul", {
                    className: "space-y-4 text-sm text-slate-400",
                    children: [
                      s.jsx("li", {
                        children: s.jsx(se, {
                          to: "/programs",
                          className: "hover:text-white transition-colors",
                          children: "Greece Golden Visa",
                        }),
                      }),
                      s.jsx("li", {
                        children: s.jsx(se, {
                          to: "/programs",
                          className: "hover:text-white transition-colors",
                          children: "St. Kitts & Nevis CBI",
                        }),
                      }),
                      s.jsx("li", {
                        children: s.jsx(se, {
                          to: "/programs",
                          className: "hover:text-white transition-colors",
                          children: "Dominica Citizenship",
                        }),
                      }),
                      s.jsx("li", {
                        children: s.jsx(se, {
                          to: "/programs",
                          className: "hover:text-white transition-colors",
                          children: "Portugal D7 Visa",
                        }),
                      }),
                      s.jsx("li", {
                        children: s.jsx(se, {
                          to: "/programs",
                          className: "hover:text-white transition-colors",
                          children: "Turkey Real Estate Path",
                        }),
                      }),
                    ],
                  }),
                ],
              }),
              s.jsxs("div", {
                children: [
                  s.jsx("h4", {
                    className: "text-lg font-bold mb-6",
                    children: "Get in Touch",
                  }),
                  s.jsxs("ul", {
                    className: "space-y-4 text-sm text-slate-400",
                    children: [
                      s.jsxs("li", {
                        className: "flex items-start gap-3 group",
                        children: [
                          s.jsx(im, {
                            size: 18,
                            className: "text-amber-500 shrink-0 mt-0.5",
                          }),
                          s.jsxs("div", {
                            className: "space-y-1",
                            children: [
                              s.jsx("a", {
                                href: "tel:+966552442334",
                                className:
                                  "hover:text-white transition-colors block",
                                children: "KSA: +966 55 244 2334",
                              }),
                              s.jsx("a", {
                                href: "tel:+971552442334",
                                className:
                                  "hover:text-white transition-colors block",
                                children: "UAE: +971 55 244 2334",
                              }),
                              s.jsx("a", {
                                href: "tel:+442031297699",
                                className:
                                  "hover:text-white transition-colors block",
                                children: "UK: +44 20 3129 7699",
                              }),
                            ],
                          }),
                        ],
                      }),
                      s.jsxs("li", {
                        className: "flex items-center gap-3 group",
                        children: [
                          s.jsx(sm, {
                            size: 18,
                            className: "text-amber-500 shrink-0",
                          }),
                          s.jsx("a", {
                            href: "mailto:info@noblecitizenship.com",
                            className: "hover:text-white transition-colors",
                            children: "info@noblecitizenship.com",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          s.jsxs("div", {
            className:
              "pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500",
            children: [
              s.jsxs("p", {
                children: [
                  "© ",
                  new Date().getFullYear(),
                  " Noble Global Solutions. All rights reserved.",
                ],
              }),
              s.jsxs("div", {
                className: "flex gap-6",
                children: [
                  s.jsx(se, {
                    to: "/terms",
                    className: "hover:text-white",
                    children: "Terms of Service",
                  }),
                  s.jsx(se, {
                    to: "/aml",
                    className: "hover:text-white",
                    children: "AML Policy",
                  }),
                  s.jsx(se, {
                    to: "/disclaimer",
                    className: "hover:text-white",
                    children: "Disclaimer",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    }),
  bs = [
    {
      id: "antigua-barbuda",
      country: "Antigua & Barbuda",
      region: "Caribbean",
      minInvestment: "US$230,000 minimum contribution",
      timeframe: "3-4 Months",
      type: "Citizenship",
      imageUrl:
        "https://images.unsplash.com/photo-1527354490195-9abc2e0b93cb?auto=format&fit=crop&q=80&w=1200",
      description:
        "Outstanding value for families with a fast processing time.",
      overview:
        "The Antigua & Barbuda Citizenship by Investment Program is one of the most cost-effective routes to second citizenship for families. Established in 2013, it offers visa-free access to over 150 countries including the UK, EU Schengen Area, Singapore, and Hong Kong.",
      keyAdvantages: [
        "Visa-free travel to 150+ countries",
        "Cost-effective for families of four or more",
        "No personal income tax",
        "Dual citizenship recognized",
      ],
      investmentRoutes: [
        {
          route: "National Development Fund (NDF) Donation",
          cost: "$230,000 (minimum contribution)",
        },
        { route: "Real Estate Investment", cost: "$200,000 (minimum)" },
        {
          route: "University of West Indies Fund",
          cost: "$230,000 (minimum contribution)",
        },
      ],
      familyEligibility:
        "Spouse, dependent children under 30, dependent parents over 55, and unmarried siblings can be included.",
      timelineSteps: [
        { step: "Submission & Due Diligence", duration: "Month 1-2" },
        { step: "Approval in Principle", duration: "Month 3" },
        { step: "Investment & Citizenship Certificate", duration: "Month 3-4" },
      ],
      strategicSuitability:
        "Ideal for larger families seeking a cost-effective second passport with strong global mobility.",
      benefits: [
        "Family-friendly pricing",
        "Beautiful dual-island nation",
        "Global mobility",
      ],
    },
    {
      id: "dominica",
      country: "Dominica",
      region: "Caribbean",
      minInvestment: "US$200,000 minimum contribution",
      timeframe: "3-4 Months",
      type: "Citizenship",
      imageUrl:
        "https://images.unsplash.com/photo-1575221165108-1c5d11ee1c51?auto=format&fit=crop&q=80&w=1200",
      description: "A prestigious and efficient route to second citizenship.",
      overview:
        "Established in 1993, the Dominica Citizenship by Investment Program is one of the longest-running programs in the world. Known for its efficiency and affordability for single applicants.",
      keyAdvantages: [
        "Visa-free travel to 140+ countries",
        "Most affordable for single applicants",
        "No physical residency requirement",
        "Generational citizenship transfer",
      ],
      investmentRoutes: [
        {
          route: "Economic Diversification Fund (EDF)",
          cost: "$200,000 (minimum contribution)",
        },
        { route: "Real Estate Investment", cost: "$200,000 (minimum)" },
      ],
      familyEligibility:
        "Spouse, dependent children under 30, and dependent parents/grandparents over 65.",
      timelineSteps: [
        { step: "Submission", duration: "Month 1" },
        { step: "Due Diligence & Approval", duration: "Month 2-3" },
        { step: "Investment & Passport", duration: "Month 3-4" },
      ],
      strategicSuitability:
        "Excellent for single investors or couples seeking a low-cost entry point into global citizenship.",
      benefits: ["Cost-effective", "Established program", "Visa-free Schengen"],
    },
    {
      id: "grenada",
      country: "Grenada",
      region: "Caribbean",
      minInvestment: "US$235,000 minimum contribution",
      timeframe: "3-4 Months",
      type: "Citizenship",
      imageUrl:
        "https://images.unsplash.com/photo-1601771281064-e9340d2cb2b3?auto=format&fit=crop&q=80&w=1200",
      description:
        "The only Caribbean program with USA E-2 Treaty eligibility.",
      overview:
        "Grenada’s Citizenship by Investment Program offers a unique advantage: it is the only Caribbean program that holds an E-2 Investor Visa treaty with the United States, allowing citizens to apply for US residency via business investment.",
      keyAdvantages: [
        "Access to USA E-2 Investor Visa",
        "Visa-free travel to China (rare benefit)",
        "Visa-free to UK, EU Schengen, Russia",
        "No tax on worldwide income",
      ],
      investmentRoutes: [
        {
          route: "National Transformation Fund (NTF)",
          cost: "$235,000 (minimum contribution)",
        },
        { route: "Real Estate Investment", cost: "$220,000 (minimum)" },
      ],
      familyEligibility:
        "Spouse, children under 30, dependent parents, and unmarried siblings.",
      timelineSteps: [
        { step: "Application Submission", duration: "Month 1" },
        { step: "Government Processing", duration: "Month 2-3" },
        { step: "Approval & Passport", duration: "Month 4" },
      ],
      strategicSuitability:
        "Top choice for investors seeking a potential gateway to the USA and visa-free access to China.",
      benefits: ["USA E-2 Treaty", "China Visa-Free", "Strong passport"],
    },
    {
      id: "st-kitts",
      country: "St. Kitts & Nevis",
      region: "Caribbean",
      minInvestment: "$250,000",
      timeframe: "4-6 Months",
      type: "Citizenship",
      imageUrl:
        "https://images.unsplash.com/photo-1563938419647-b9d577b75fb5?auto=format&fit=crop&q=80&w=1200",
      description:
        "The oldest and most prestigious citizenship program in the world.",
      overview:
        'Established in 1984, the St. Kitts & Nevis program is the "Platinum Standard" of the CBI industry. It offers a mature, reliable, and prestigious second citizenship with strong diplomatic relations.',
      keyAdvantages: [
        "Visa-free travel to 155+ countries",
        "Oldest and most trusted program",
        "Accelerated Application Process (AAP) available",
        "Zero tax on worldwide income",
      ],
      investmentRoutes: [
        {
          route: "Sustainable Island State Contribution (SISC)",
          cost: "$250,000",
        },
        { route: "Real Estate Investment", cost: "$400,000 (minimum)" },
      ],
      familyEligibility: "Spouse, children under 25, and parents over 65.",
      timelineSteps: [
        { step: "Submission", duration: "Month 1" },
        { step: "Processing", duration: "Month 2-4" },
        { step: "Approval & Passport", duration: "Month 5-6" },
      ],
      strategicSuitability:
        "Best for HNWIs who prioritize prestige, longevity of the program, and visa-free access.",
      benefits: ["Platinum Standard", "High prestige", "Accelerated path"],
    },
    {
      id: "st-lucia",
      country: "St. Lucia",
      region: "Caribbean",
      minInvestment: "US$240,000 minimum contribution",
      timeframe: "3-4 Months",
      type: "Citizenship",
      imageUrl:
        "https://images.unsplash.com/photo-1706645616928-1902d9a6b929?auto=format&fit=crop&q=80&w=1200",
      description: "A modern, diverse, and cost-effective citizenship option.",
      overview:
        "Launched in 2016, St. Lucia’s program is the newest in the Caribbean. It offers unique investment options, including government bonds, and maintains high due diligence standards.",
      keyAdvantages: [
        "Visa-free to UK, EU Schengen, Hong Kong",
        "Unique Government Bond option",
        "Cost-effective donation option",
        "No physical presence required",
      ],
      investmentRoutes: [
        {
          route: "National Economic Fund",
          cost: "$240,000 (minimum contribution)",
        },
        { route: "Real Estate Project", cost: "$200,000" },
        {
          route: "National Action Bonds",
          cost: "$300,000 (refundable after 5 years)",
        },
      ],
      familyEligibility:
        "Spouse, children under 30, parents over 55, and siblings under 18.",
      timelineSteps: [
        { step: "Application", duration: "Month 1" },
        { step: "Due Diligence", duration: "Month 2-3" },
        { step: "Certificate Issuance", duration: "Month 3-4" },
      ],
      strategicSuitability:
        "Ideal for those seeking a capital-preservation route (bonds) or a low-cost donation.",
      benefits: ["Bond option", "Newest program", "Flexible routes"],
    },
    {
      id: "portugal",
      country: "Portugal",
      region: "Europe",
      minInvestment: "€500,000",
      timeframe: "8-12 Months (Residency)",
      type: "Residency",
      imageUrl:
        "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&q=80&w=800",
      description: "One of the most popular paths to European citizenship.",
      overview:
        "The Portugal Golden Visa is a residency-by-investment program that provides a pathway to EU citizenship after 5 years, with only 7 days of physical presence required per year.",
      keyAdvantages: [
        "Path to EU Citizenship after 5 years",
        "Live, work, and study in Portugal",
        "Visa-free travel across the Schengen Area",
        "Low physical presence requirement",
      ],
      investmentRoutes: [
        { route: "Investment Fund", cost: "€500,000" },
        { route: "Donation to Arts/Heritage", cost: "€250,000" },
        { route: "Scientific Research", cost: "€500,000" },
      ],
      familyEligibility:
        "Spouse, dependent children over 18 (if studying), and dependent parents.",
      timelineSteps: [
        { step: "Investment Execution", duration: "Month 1-2" },
        { step: "Application Submission", duration: "Month 3" },
        { step: "Biometrics & Approval", duration: "Month 8-12" },
      ],
      strategicSuitability:
        "Perfect for those planning for future EU citizenship without relocating immediately.",
      benefits: [
        "Path to EU Passport",
        "Stable economy",
        "Minimal stay required",
      ],
    },
    {
      id: "greece",
      country: "Greece",
      region: "Europe",
      minInvestment: "€250,000",
      timeframe: "3-6 Months",
      type: "Residency",
      imageUrl:
        "https://images.unsplash.com/photo-1503152394-c571994fd383?auto=format&fit=crop&q=80&w=800",
      description: "A gateway to Europe via real estate investment.",
      overview:
        "The Greece Golden Visa offers immediate five-year residency for a real estate investment. It is one of the most affordable routes to the Schengen Zone.",
      keyAdvantages: [
        "Lowest real estate investment threshold in Europe",
        "Immediate 5-year residency",
        "Visa-free Schengen travel",
        "No residence requirement to maintain status",
      ],
      investmentRoutes: [
        { route: "Real Estate (Standard)", cost: "€250,000" },
        { route: "Real Estate (Prime Areas)", cost: "€500,000 / €800,000" },
      ],
      familyEligibility:
        "Spouse, children up to 21, and parents of both spouses.",
      timelineSteps: [
        { step: "Property Purchase", duration: "Month 1-2" },
        { step: "Application", duration: "Month 3" },
        { step: "Card Issuance", duration: "Month 4-6" },
      ],
      strategicSuitability:
        "Best for investors seeking income-generating real estate assets in Europe with residency benefits.",
      benefits: ["Schengen Travel", "Real Estate Asset", "No min stay"],
    },
    {
      id: "hungary",
      country: "Hungary",
      region: "Europe",
      minInvestment: "€250,000",
      timeframe: "2-4 Months",
      type: "Residency",
      imageUrl: "hungary.jpg",
      description:
        "€250,000 investment in an approved real estate fund (or €1,000,000 public interest donation, where applicable)",
      overview:
        "The Hungarian Guest Investor Program (Golden Visa) allows investors to obtain a 10-year renewable residency permit. The pathway requires a €250,000 real estate fund investment or a €1,000,000 public interest donation.",
      keyAdvantages: [
        "10-year residency permit",
        "Visa-free Schengen travel",
        "Includes family members",
        "No minimum stay requirement",
      ],
      investmentRoutes: [
        { route: "Real Estate Fund", cost: "€250,000" },
        { route: "Donation", cost: "€1,000,000" },
      ],
      familyEligibility: "Spouse and minor children.",
      timelineSteps: [
        { step: "Investment", duration: "Month 1" },
        { step: "Application", duration: "Month 2" },
        { step: "Approval", duration: "Month 3-4" },
      ],
      strategicSuitability:
        "Excellent for those seeking long-term European residency (10 years) with a tangible asset.",
      benefits: ["10-Year Visa", "Central Europe", "Strategic Location"],
    },
    {
      id: "latvia",
      country: "Latvia",
      region: "Europe",
      minInvestment: "€50,000",
      timeframe: "1-3 Months",
      type: "Residency",
      imageUrl: "latvia.jpg",
      description: "A highly affordable route to European residency.",
      overview:
        "Latvia offers a Golden Visa through business investment or equity, providing a very low-cost entry point into the European Union market and Schengen Zone.",
      keyAdvantages: [
        "Low capital requirement",
        "Fast processing time",
        "Access to European market",
        "Schengen travel",
      ],
      investmentRoutes: [
        {
          route: "Company Capital Investment",
          cost: "€50,000 (+ €10,000 fee)",
        },
        { route: "Real Estate", cost: "€250,000" },
      ],
      familyEligibility: "Spouse and minor children.",
      timelineSteps: [
        { step: "Investment", duration: "Month 1" },
        { step: "Submission", duration: "Month 2" },
        { step: "Residency Granted", duration: "Month 3" },
      ],
      strategicSuitability:
        "Ideal for entrepreneurs wanting a business foothold in the EU with minimal capital outlay.",
      benefits: ["Low Cost", "Business Access", "Fast Track"],
    },
    {
      id: "turkey",
      country: "Turkey",
      region: "Europe",
      minInvestment: "US$400,000",
      timeframe: "Approximately 4-8 Months",
      type: "Citizenship",
      imageUrl:
        "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&q=80&w=800",
      description:
        "Secure Turkish citizenship through a government-approved investment and unlock access to a dynamic transcontinental economy.",
      overview:
        "Secure Turkish citizenship through a government-approved investment and unlock access to a dynamic economy, a strategic global location, and long-term opportunities for you and your family.",
      keyAdvantages: [
        "Visa-free access to 110+ countries",
        "Eligibility for the USA E-2 Investor Visa",
        "No residency or physical presence requirements",
        "Full family citizenship granted",
      ],
      investmentRoutes: [
        { route: "Real Estate Purchase", cost: "$400,000 (minimum)" },
        { route: "Capital Investment or Bank Deposit", cost: "$500,000" },
      ],
      familyEligibility: "Spouse & Children Under 18",
      timelineSteps: [
        { step: "Property Selection & Investment", duration: "Month 1" },
        { step: "Certificate of Eligibility & Residency", duration: "Month 2" },
        { step: "Citizenship Application Submission", duration: "Month 3-4" },
        { step: "Approval & Passport Issuance", duration: "Month 4-8" },
      ],
      strategicSuitability:
        "Excellent for investors looking for a transcontinental lifestyle, dynamic market access, and a gateway to the United States E-2 Visa.",
      benefits: [
        "Transcontinental Hub",
        "E-2 Visa Access",
        "Spouse & Kids Under 18",
      ],
    },
    {
      id: "vanuatu",
      country: "Vanuatu",
      region: "Pacific",
      minInvestment: "$130,000",
      timeframe: "1-2 Months",
      type: "Citizenship",
      imageUrl: "vanuatu.jpg",
      description: "The fastest citizenship program in the world.",
      overview:
        "The Vanuatu Development Support Program (DSP) is the only rapid citizenship program in the Asia-Pacific region. It is renowned for its speed, processing applications in as little as 30-60 days.",
      keyAdvantages: [
        "Fastest processing globally (30-60 days)",
        "No physical residency required",
        "Tax-efficient jurisdiction",
        "Confidential process",
      ],
      investmentRoutes: [
        { route: "Donation (Single)", cost: "$130,000" },
        { route: "Donation (Couple)", cost: "$150,000" },
        { route: "Donation (Family of 4)", cost: "$180,000" },
      ],
      familyEligibility: "Spouse, children under 25, and parents over 50.",
      timelineSteps: [
        { step: "FIU Check", duration: "Week 1-2" },
        { step: "Full Application", duration: "Week 3-4" },
        { step: "Citizenship Granted", duration: "Week 5-8" },
      ],
      strategicSuitability:
        "The solution for urgent mobility needs or those seeking a tax-neutral Pacific base.",
      benefits: ["Super Fast", "Tax Free", "Pacific Hub"],
    },
    {
      id: "sao-tome",
      country: "São Tomé & Príncipe",
      region: "Africa",
      minInvestment: "USD 90,000",
      timeframe: "Approx. 2 Months",
      type: "Citizenship",
      imageUrl: "sao_tome.jpg",
      description:
        "Africa's Newest Citizenship by Investment Programme offering full citizenship for life through a National Transformation Fund contribution.",
      overview:
        "São Tomé & Príncipe offers one of the world's newest Citizenship by Investment programmes, providing investors and their families with a second passport through a government-approved National Transformation Fund contribution. The programme offers full citizenship for life, with no residency requirement and a fully remote application process.",
      keyAdvantages: [
        "Citizenship granted for life",
        "Family-inclusive programme",
        "No residency requirement",
        "Fully remote application",
        "Fast processing (~2 months)",
        "Dual citizenship permitted",
        "Supports national infrastructure & sustainable development projects",
      ],
      investmentRoutes: [
        {
          route: "National Transformation Fund Contribution",
          cost: "Starting from USD 90,000",
        },
      ],
      familyEligibility:
        "Spouse, dependent children, parents (subject to programme requirements), and additional dependants.",
      timelineSteps: [
        { step: "Document Preparation & Submission", duration: "Month 1" },
        {
          step: "Due Diligence & Approval in Principle",
          duration: "Month 1-2",
        },
        {
          step: "Government Contribution & Passport Issuance",
          duration: "Month 2",
        },
      ],
      strategicSuitability:
        "Ideal for investors seeking one of the world's most affordable and fastest citizenship programmes while diversifying their global citizenship portfolio.",
      benefits: [
        "Africa's Newest CBI",
        "USD 90,000 Starting",
        "Fully Remote Application",
      ],
    },
    {
      id: "nauru",
      country: "Nauru",
      region: "Pacific",
      minInvestment: "USD 105,000",
      timeframe: "Approx. 3-4 Months",
      type: "Citizenship",
      imageUrl: "nauru.jpg",
      description:
        "A modern citizenship programme supporting national climate resilience and long-term economic development.",
      overview:
        "Nauru's Economic & Climate Resilience Citizenship Programme provides qualified investors with second citizenship through a government contribution that supports national climate resilience and long-term economic development. The programme combines efficient processing with a strong due diligence framework and no residency requirement.",
      keyAdvantages: [
        "Citizenship through government contribution",
        "Family-inclusive programme",
        "No residency requirement",
        "Dual citizenship permitted",
        "Comprehensive due diligence",
        "Supports national climate resilience initiatives",
        "Efficient digital application process",
      ],
      investmentRoutes: [
        {
          route: "Economic & Climate Resilience Contribution",
          cost: "Starting from USD 105,000",
        },
      ],
      familyEligibility:
        "Spouse, dependent children, parents (subject to programme requirements), and additional qualifying dependants.",
      timelineSteps: [
        { step: "Filing & Due Diligence Review", duration: "Month 1" },
        { step: "Government Assessment & Approval", duration: "Month 2-3" },
        { step: "Contribution & Passport Issuance", duration: "Month 3-4" },
      ],
      strategicSuitability:
        "Ideal for globally minded investors seeking a modern citizenship programme with a focus on sustainability, international diversification, and long-term family planning.",
      benefits: [
        "Climate Resilience Focus",
        "USD 105,000 Starting",
        "Efficient Digital Process",
      ],
    },
  ],
  Ng = [
    {
      title: "Citizenship by Investment (CBI)",
      description:
        "Direct citizenship solutions through government-approved investment programs. We handle the entire process from eligibility check to passport issuance.",
      icon: s.jsx(ul, { className: "w-8 h-8 text-blue-800" }),
      imageUrl:
        "https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Residency by Investment (RBI)",
      description:
        "Strategic residency and long-term mobility planning across Europe and global jurisdictions. Secure your foothold in the EU and beyond.",
      icon: s.jsx(Va, { className: "w-8 h-8 text-blue-800" }),
      imageUrl:
        "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Global Structuring Advisory",
      description:
        "Integrated planning across citizenship, residency, taxation, and wealth preservation. We align your portfolio with your mobility goals.",
      icon: s.jsx(tm, { className: "w-8 h-8 text-blue-800" }),
      imageUrl:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600",
    },
  ],
  hs = (u) => {
    if (!u) return "";
    if (
      u.startsWith("http://") ||
      u.startsWith("https://") ||
      u.startsWith("data:")
    )
      return u;
    const r = "./",
      f = u.startsWith("/") ? u.substring(1) : u;
    return r.endsWith("/") ? `${r}${f}` : `${r}/${f}`;
  },
  Qa = ({
    src: u,
    alt: r,
    className: f = "",
    fallbackSrc: o = "noble_logo_new.jpg",
    aspectRatio: h = "aspect-[16/9]",
    placeholderColor: m = "bg-[#131C31]",
    loading: g = "lazy",
    ...N
  }) => {
    const [v, p] = A.useState(!1),
      [C, j] = A.useState(() => hs(u)),
      [O, B] = A.useState(!1),
      H = A.useRef(null);
    (A.useEffect(() => {
      (j(hs(u)), p(!1), B(!1));
    }, [u]),
      A.useEffect(() => {
        H.current && H.current.complete && p(!0);
      }, [C]));
    const Y = (Z) => {
        const le = hs(Z);
        return le.includes("images.unsplash.com")
          ? le.replace(/w=\d+/, "w=20").replace(/q=\d+/, "q=20") + "&blur=10"
          : 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9" width="16" height="9"><rect width="100%" height="100%" fill="%23131C31"/></svg>';
      },
      L = () => {
        p(!0);
      },
      V = () => {
        O || (B(!0), j(hs(o)));
      },
      q = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return s.jsxs("div", {
      className: `relative overflow-hidden ${h} ${m} ${f}`,
      children: [
        !v &&
          !O &&
          s.jsx("img", {
            src: Y(u),
            alt: "Loading placeholder",
            className:
              "absolute inset-0 w-full h-full object-cover blur-md scale-105 transition-opacity duration-500",
            style: { contentVisibility: "auto" },
          }),
        s.jsx("img", {
          ref: H,
          src: C,
          alt: r,
          loading: g,
          onLoad: L,
          onError: V,
          className: `absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${v ? "opacity-100" : "opacity-0"} ${q ? "transition-none" : ""}`,
          ...N,
        }),
      ],
    });
  },
  la = ({ children: u, range: r = 60, strength: f = 0.35 }) => {
    const o = A.useRef(null);
    return (
      A.useEffect(() => {
        const h = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          m = window.matchMedia("(hover: none)").matches;
        if (h || m) return;
        const g = o.current;
        if (!g) return;
        let N = 0,
          v = 0,
          p = 0,
          C = 0,
          j = null;
        const O = (Y) => {
            const L = g.getBoundingClientRect(),
              V = L.left + L.width / 2,
              q = L.top + L.height / 2,
              Z = Y.clientX - V,
              le = Y.clientY - q;
            Math.hypot(Z, le) < r
              ? ((p = Z * f), (C = le * f))
              : ((p = 0), (C = 0));
          },
          B = () => {
            ((p = 0), (C = 0));
          },
          H = () => {
            ((N += (p - N) * 0.15),
              (v += (C - v) * 0.15),
              (g.style.transform = `translate3d(${N.toFixed(2)}px, ${v.toFixed(2)}px, 0)`),
              (j = requestAnimationFrame(H)));
          };
        return (
          window.addEventListener("mousemove", O),
          g.addEventListener("mouseleave", B),
          (j = requestAnimationFrame(H)),
          () => {
            (window.removeEventListener("mousemove", O),
              g.removeEventListener("mouseleave", B),
              j && cancelAnimationFrame(j),
              (g.style.transform = ""));
          }
        );
      }, [r, f]),
      ta.cloneElement(u, {
        ref: (h) => {
          o.current = h;
          const { ref: m } = u;
          m &&
            (typeof m == "function"
              ? m(h)
              : m && "current" in m && (m.current = h));
        },
      })
    );
  },
  jg = () => {
    const u = ir(),
      [r, f] = A.useState("All"),
      [o, h] = A.useState("All"),
      [m, g] = A.useState("All"),
      N = () => {
        u("/programs");
      };
    return s.jsxs("div", {
      className: "bg-slate-50 font-sans text-slate-800 antialiased",
      children: [
        s.jsxs("section", {
          className:
            "relative min-h-[85vh] lg:min-h-[92vh] flex items-center justify-center overflow-hidden bg-slate-950 pt-28 pb-16",
          children: [
            s.jsxs("div", {
              className: "absolute inset-0 z-0",
              children: [
                s.jsx("img", {
                  src: "./family_hero_beach.jpg",
                  alt: "Noble Second Citizenship & Residency",
                  className:
                    "w-full h-full object-cover object-center scale-105 transition-transform duration-1000",
                }),
                s.jsx("div", {
                  className:
                    "absolute inset-0 bg-gradient-to-r from-white/30 via-transparent to-transparent z-10",
                }),
              ],
            }),
            s.jsx("div", {
              className:
                "relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full",
              children: s.jsxs("div", {
                className: "max-w-3xl space-y-6 pt-6",
                children: [
                  s.jsxs("div", {
                    className:
                      "inline-flex items-center gap-2 bg-slate-900 border border-amber-500/50 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-500 shadow-lg",
                    children: [
                      s.jsx(ul, { className: "w-4 h-4 text-amber-500" }),
                      "Government Approved Investment Pathways",
                    ],
                  }),
                  s.jsxs("h1", {
                    className:
                      "text-5xl sm:text-6xl lg:text-7xl font-serif leading-[1.1] tracking-tight text-slate-900 font-bold",
                    children: [
                      "Your World. ",
                      s.jsx("br", {}),
                      s.jsx("span", {
                        className:
                          "text-amber-500 italic font-serif font-normal",
                        children: "Without Borders.",
                      }),
                    ],
                  }),
                  s.jsx("p", {
                    className:
                      "text-lg sm:text-xl text-slate-900 font-medium italic leading-relaxed max-w-2xl",
                    children:
                      "Privately structured second citizenship & residency for high-net-worth families seeking mobility, asset security, and generational freedom.",
                  }),
                  s.jsxs("div", {
                    className: "flex flex-col sm:flex-row gap-4 pt-4",
                    children: [
                      s.jsx(la, {
                        children: s.jsxs(se, {
                          to: "/programs",
                          className:
                            "bg-amber-500 hover:bg-amber-400 text-slate-900 px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-xl hover:-translate-y-0.5",
                          children: [
                            "Explore Possibilities ",
                            s.jsx(Qn, { className: "w-4 h-4" }),
                          ],
                        }),
                      }),
                      s.jsx(la, {
                        children: s.jsx(se, {
                          to: "/contact",
                          className:
                            "bg-slate-950 hover:bg-slate-900 text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider flex items-center justify-center transition-all hover:-translate-y-0.5",
                          children: "Book Private Advisory",
                        }),
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    className:
                      "grid grid-cols-2 sm:grid-cols-4 gap-4 pt-10 border-t border-slate-900/20 text-xs sm:text-sm font-medium text-white drop-shadow-md",
                    children: [
                      s.jsxs("div", {
                        className: "flex items-center gap-2.5",
                        children: [
                          s.jsx(Va, {
                            className: "w-4 h-4 text-amber-400 flex-shrink-0",
                          }),
                          s.jsx("span", {
                            children: "Global Freedom & Mobility",
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        className: "flex items-center gap-2.5",
                        children: [
                          s.jsx(ul, {
                            className: "w-4 h-4 text-amber-400 flex-shrink-0",
                          }),
                          s.jsx("span", {
                            children: "Confidential Asset Security",
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        className: "flex items-center gap-2.5",
                        children: [
                          s.jsx(Jv, {
                            className: "w-4 h-4 text-amber-400 flex-shrink-0",
                          }),
                          s.jsx("span", {
                            children: "Family & Generational Legacy",
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        className: "flex items-center gap-2.5",
                        children: [
                          s.jsx(Hv, {
                            className: "w-4 h-4 text-amber-400 flex-shrink-0",
                          }),
                          s.jsx("span", { children: "Tailored UHNW Advisory" }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        }),
        s.jsxs("section", {
          className:
            "relative z-30 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 pb-16",
          children: [
            s.jsx(Ue, {
              stagger: !0,
              staggerDelay: 0.08,
              className: "grid grid-cols-1 md:grid-cols-3 gap-6",
              children: Ng.map((v, p) =>
                s.jsx(
                  "div",
                  {
                    className:
                      "bg-white rounded-2xl p-8 shadow-lg shadow-slate-200/50 border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between",
                    children: s.jsxs("div", {
                      children: [
                        s.jsx("div", {
                          className:
                            "w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center text-sky-800 mb-6",
                          children: v.icon,
                        }),
                        s.jsx("h3", {
                          className:
                            "text-xl font-serif font-bold text-slate-900 mb-3",
                          children: v.title,
                        }),
                        s.jsx("p", {
                          className: "text-slate-600 text-sm leading-relaxed",
                          children: v.description,
                        }),
                      ],
                    }),
                  },
                  p,
                ),
              ),
            }),
            s.jsx(Ue, {
              children: s.jsxs("div", {
                className:
                  "bg-slate-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800",
                children: [
                  s.jsxs("div", {
                    className:
                      "flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800 mb-6",
                    children: [
                      s.jsxs("div", {
                        className: "flex items-center gap-2",
                        children: [
                          s.jsx(cg, { className: "w-5 h-5 text-amber-400" }),
                          s.jsx("h2", {
                            className:
                              "text-lg font-serif font-bold tracking-widest text-amber-400 uppercase",
                            children: "Program Match Finder",
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        className:
                          "flex flex-wrap items-center gap-4 text-xs text-slate-300 font-medium",
                        children: [
                          s.jsxs("span", {
                            className: "flex items-center gap-1.5",
                            children: [
                              s.jsx(ul, {
                                className: "w-4 h-4 text-amber-400",
                              }),
                              " 100% Confidential",
                            ],
                          }),
                          s.jsxs("span", {
                            className: "flex items-center gap-1.5",
                            children: [
                              s.jsx(Va, {
                                className: "w-4 h-4 text-amber-400",
                              }),
                              " 150+ Passport Destinations",
                            ],
                          }),
                          s.jsxs("span", {
                            className: "flex items-center gap-1.5",
                            children: [
                              s.jsx(ys, {
                                className: "w-4 h-4 text-amber-400",
                              }),
                              " Government Direct",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    className:
                      "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end",
                    children: [
                      s.jsxs("div", {
                        className: "space-y-2",
                        children: [
                          s.jsxs("label", {
                            className:
                              "text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5",
                            children: [
                              s.jsx(Va, { className: "w-3.5 h-3.5" }),
                              " Goal / Pathway",
                            ],
                          }),
                          s.jsxs("select", {
                            value: r,
                            onChange: (v) => f(v.target.value),
                            className:
                              "w-full bg-slate-900/90 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 transition-colors",
                            children: [
                              s.jsx("option", {
                                value: "All",
                                children:
                                  "All Solutions (Citizenship & Residency)",
                              }),
                              s.jsx("option", {
                                value: "Citizenship",
                                children: "Citizenship by Investment",
                              }),
                              s.jsx("option", {
                                value: "Residency",
                                children: "Residency by Investment",
                              }),
                            ],
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        className: "space-y-2",
                        children: [
                          s.jsxs("label", {
                            className:
                              "text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5",
                            children: [
                              s.jsx(lm, { className: "w-3.5 h-3.5" }),
                              " Target Region",
                            ],
                          }),
                          s.jsxs("select", {
                            value: o,
                            onChange: (v) => h(v.target.value),
                            className:
                              "w-full bg-slate-900/90 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 transition-colors",
                            children: [
                              s.jsx("option", {
                                value: "All",
                                children: "Global (All Regions)",
                              }),
                              s.jsx("option", {
                                value: "Caribbean",
                                children: "Caribbean",
                              }),
                              s.jsx("option", {
                                value: "Europe",
                                children: "Europe",
                              }),
                              s.jsx("option", {
                                value: "Pacific",
                                children: "Pacific",
                              }),
                              s.jsx("option", {
                                value: "Africa",
                                children: "Africa",
                              }),
                            ],
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        className: "space-y-2",
                        children: [
                          s.jsxs("label", {
                            className:
                              "text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5",
                            children: [
                              s.jsx(Qv, { className: "w-3.5 h-3.5" }),
                              " Investment Budget",
                            ],
                          }),
                          s.jsxs("select", {
                            value: m,
                            onChange: (v) => g(v.target.value),
                            className:
                              "w-full bg-slate-900/90 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 transition-colors",
                            children: [
                              s.jsx("option", {
                                value: "All",
                                children: "Flexible / Any Budget",
                              }),
                              s.jsx("option", {
                                value: "under150",
                                children: "Under $150,000",
                              }),
                              s.jsx("option", {
                                value: "150-250",
                                children: "$150,000 - $250,000",
                              }),
                              s.jsx("option", {
                                value: "over250",
                                children: "Over $250,000",
                              }),
                            ],
                          }),
                        ],
                      }),
                      s.jsx("div", {
                        children: s.jsxs("button", {
                          onClick: N,
                          className:
                            "w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm uppercase tracking-wider rounded-xl py-3 px-6 transition-all shadow-lg hover:shadow-amber-500/20 flex items-center justify-center gap-2 cursor-pointer",
                          children: [
                            "Find Programs ",
                            s.jsx(Qn, { className: "w-4 h-4" }),
                          ],
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        }),
        s.jsx("section", {
          className: "py-20 bg-white border-t border-slate-100",
          children: s.jsx("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: s.jsxs("div", {
              className: "grid grid-cols-1 lg:grid-cols-2 gap-16 items-center",
              children: [
                s.jsxs("div", {
                  children: [
                    s.jsx("h2", {
                      className:
                        "text-3xl sm:text-4xl font-serif font-bold text-slate-900 mb-8",
                      children: "Why Choose Noble Advisory",
                    }),
                    s.jsx(Ue, {
                      stagger: !0,
                      staggerDelay: 0.08,
                      className: "space-y-6",
                      children: [
                        {
                          title: "Independent Advisory",
                          desc: "Not program brokerage. We work strictly for your family office or personal requirements.",
                        },
                        {
                          title: "Confidentiality First",
                          desc: "Strict data security protocols and compliance-first private structuring.",
                        },
                        {
                          title: "Multi-Jurisdiction Expertise",
                          desc: "Direct government-sanctioned programs across Caribbean, Europe, Pacific & Africa.",
                        },
                        {
                          title: "UHNW Experience",
                          desc: "Tailored specifically for family offices, high-net-worth investors, and corporate leaders.",
                        },
                        {
                          title: "Long-Term Strategy",
                          desc: "Planning beyond passport acquisition for generational legacy and tax optimization.",
                        },
                      ].map((v, p) =>
                        s.jsxs(
                          "div",
                          {
                            className:
                              "flex gap-4 p-3 -m-3 rounded-xl transition-all duration-300 hover:bg-slate-50 cursor-default",
                            children: [
                              s.jsx("div", {
                                className: "mt-1 flex-shrink-0",
                                children: s.jsx(ys, {
                                  className: "w-6 h-6 text-amber-500",
                                }),
                              }),
                              s.jsxs("div", {
                                children: [
                                  s.jsx("h4", {
                                    className:
                                      "font-bold text-slate-900 text-base",
                                    children: v.title,
                                  }),
                                  s.jsx("p", {
                                    className: "text-slate-600 text-sm mt-0.5",
                                    children: v.desc,
                                  }),
                                ],
                              }),
                            ],
                          },
                          p,
                        ),
                      ),
                    }),
                  ],
                }),
                s.jsxs(Ue, {
                  className: "relative",
                  children: [
                    s.jsx(Qa, {
                      src: "./caribbean_passports.jpg",
                      alt: "Noble Advisory Private Meeting",
                      className: "rounded-3xl shadow-2xl",
                      aspectRatio: "aspect-[4/3]",
                    }),
                    s.jsxs("div", {
                      className:
                        "absolute -bottom-6 -left-6 bg-slate-950 text-white p-6 sm:p-8 rounded-2xl max-w-xs shadow-2xl border border-slate-800 hidden md:block",
                      children: [
                        s.jsx("p", {
                          className: "font-serif italic text-lg text-amber-400",
                          children: '"Freedom is the ultimate asset class."',
                        }),
                        s.jsx("p", {
                          className: "text-xs text-slate-400 mt-2 font-medium",
                          children: "Noble Private Advisory",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
        }),
        s.jsx("section", {
          className: "py-20 bg-slate-100/70 border-t border-slate-200/60",
          children: s.jsxs("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [
              s.jsxs("div", {
                className: "text-center max-w-2xl mx-auto mb-16",
                children: [
                  s.jsx("h2", {
                    className:
                      "text-3xl sm:text-4xl font-serif font-bold text-slate-900",
                    children: "Our Advisory Process",
                  }),
                  s.jsx("p", {
                    className: "text-slate-600 mt-3 text-base",
                    children:
                      "A structured, confidential pathway from initial evaluation to passport issuance.",
                  }),
                ],
              }),
              s.jsx(Ue, {
                stagger: !0,
                staggerDelay: 0.08,
                className:
                  "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
                children: [
                  {
                    step: "01",
                    title: "Private Consultation",
                    desc: "Confidential assessment of mobility goals and wealth structuring needs.",
                    image: "./process_step1.jpg",
                  },
                  {
                    step: "02",
                    title: "Strategic Selection",
                    desc: "Matching client objectives with optimal government-approved jurisdictions.",
                    image: "./process_step2.jpg",
                  },
                  {
                    step: "03",
                    title: "Due Diligence",
                    desc: "Pre-screening documentation to ensure 100% compliance and approval success.",
                    image: "./process_step3.jpg",
                  },
                  {
                    step: "04",
                    title: "Government Submission",
                    desc: "Filing official applications with authorized citizenship units.",
                    image: "./process_step4.jpg",
                  },
                  {
                    step: "05",
                    title: "Approval & Issuance",
                    desc: "Receiving approval in principle, fulfilling investment, and passport delivery.",
                    image: "./process_step5.jpg",
                  },
                  {
                    step: "06",
                    title: "Ongoing Structuring",
                    desc: "Post-citizenship concierge support, renewal management, and family additions.",
                    image: "./process_step6.jpg",
                  },
                ].map((v, p) =>
                  s.jsxs(
                    "div",
                    {
                      className:
                        "bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col",
                      children: [
                        s.jsx("div", {
                          className:
                            "h-44 overflow-hidden relative bg-slate-900",
                          children: s.jsx(Qa, {
                            src: v.image,
                            alt: v.title,
                            className:
                              "w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90",
                            aspectRatio: "aspect-auto h-full w-full",
                          }),
                        }),
                        s.jsxs("div", {
                          className: "p-6 relative flex-1",
                          children: [
                            s.jsx("div", {
                              className:
                                "text-amber-500 font-serif text-3xl font-bold mb-2",
                              children: v.step,
                            }),
                            s.jsx("h3", {
                              className:
                                "text-lg font-serif font-bold text-slate-900 mb-2",
                              children: v.title,
                            }),
                            s.jsx("p", {
                              className:
                                "text-slate-600 text-sm leading-relaxed",
                              children: v.desc,
                            }),
                          ],
                        }),
                      ],
                    },
                    p,
                  ),
                ),
              }),
              s.jsx("div", {
                className: "mt-10 text-center",
                children: s.jsxs(se, {
                  to: "/process",
                  className:
                    "text-slate-900 font-bold hover:text-amber-600 text-sm inline-flex items-center gap-2",
                  children: [
                    "View Full Process Details ",
                    s.jsx(Qn, { className: "w-4 h-4" }),
                  ],
                }),
              }),
            ],
          }),
        }),
        s.jsx("section", {
          className: "py-20 bg-white",
          children: s.jsx("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: s.jsxs(Ue, {
              stagger: !0,
              staggerDelay: 0.12,
              className: "grid grid-cols-1 md:grid-cols-2 gap-12 items-center",
              children: [
                s.jsxs("div", {
                  children: [
                    s.jsx("h3", {
                      className:
                        "text-3xl font-serif font-bold text-slate-900 mb-6",
                      children: "Who We Serve",
                    }),
                    s.jsx("ul", {
                      className: "space-y-4",
                      children: [
                        "Global Entrepreneurs & Business Owners",
                        "High-Net-Worth Individuals & Family Offices",
                        "International Investors & Asset Managers",
                        "Corporate Executives & Tech Founders",
                        "Families Seeking Generational Security",
                      ].map((v, p) =>
                        s.jsxs(
                          "li",
                          {
                            className:
                              "flex items-center gap-3 text-base text-slate-700 transition-all duration-300 hover:translate-x-1 cursor-default",
                            children: [
                              s.jsx(dg, {
                                className:
                                  "w-5 h-5 text-amber-500 flex-shrink-0",
                              }),
                              s.jsx("span", { children: v }),
                            ],
                          },
                          p,
                        ),
                      ),
                    }),
                  ],
                }),
                s.jsxs("div", {
                  className:
                    "bg-slate-950 text-white rounded-3xl p-8 sm:p-10 border border-slate-800 shadow-xl flex flex-col justify-center",
                  children: [
                    s.jsx(tg, { className: "w-10 h-10 text-amber-400 mb-6" }),
                    s.jsx("h3", {
                      className:
                        "text-2xl font-serif font-bold text-white mb-3",
                      children: "Absolute Confidentiality",
                    }),
                    s.jsx("p", {
                      className: "text-slate-300 leading-relaxed text-sm",
                      children:
                        "Every engagement is governed under strict non-disclosure protocols and professional legal discretion. Your personal data and financial profile are handled with maximum confidentiality throughout every step of the process.",
                    }),
                  ],
                }),
              ],
            }),
          }),
        }),
        s.jsx("section", {
          className:
            "py-20 bg-slate-950 text-white text-center border-t border-slate-900",
          children: s.jsx("div", {
            className: "max-w-4xl mx-auto px-4",
            children: s.jsxs(Ue, {
              children: [
                s.jsxs("h2", {
                  className:
                    "text-3xl sm:text-5xl font-serif font-bold mb-6 leading-tight",
                  children: [
                    "Your Global Options, ",
                    s.jsx("span", {
                      className: "text-amber-400 italic",
                      children: "Structured Privately.",
                    }),
                  ],
                }),
                s.jsx("p", {
                  className:
                    "text-lg text-slate-300 mb-8 font-light max-w-2xl mx-auto",
                  children:
                    "Schedule a private, confidential consultation with a senior Noble advisor today.",
                }),
                s.jsx(la, {
                  children: s.jsx(se, {
                    to: "/contact",
                    className:
                      "inline-flex bg-amber-500 hover:bg-amber-400 text-slate-950 px-10 py-5 rounded-full font-bold text-sm uppercase tracking-wider transition-all shadow-xl hover:shadow-amber-500/20 hover:scale-105",
                    children: "Schedule Confidential Consultation",
                  }),
                }),
              ],
            }),
          }),
        }),
      ],
    });
  },
  Fc = (u) => {
    if (!u) return;
    if (
      u.startsWith("http://") ||
      u.startsWith("https://") ||
      u.startsWith("data:")
    )
      return u;
    const r = "./",
      f = u.startsWith("/") ? u.substring(1) : u;
    return r.endsWith("/") ? `${r}${f}` : `${r}/${f}`;
  },
  Xa = ({
    src: u,
    alt: r,
    className: f,
    fallbackSrc: o = "noble_logo_new.jpg",
    ...h
  }) => {
    const [m, g] = A.useState(() => Fc(u)),
      [N, v] = A.useState(!1);
    A.useEffect(() => {
      (g(Fc(u)), v(!1));
    }, [u]);
    const p = () => {
      N || (v(!0), g(Fc(o)));
    };
    return s.jsx("img", {
      src: m,
      alt: r,
      className: `object-cover ${f}`,
      onError: p,
      ...h,
    });
  },
  wg = () =>
    s.jsxs("div", {
      className: "",
      children: [
        s.jsxs("section", {
          className: "relative h-[60vh] flex items-center overflow-hidden",
          children: [
            s.jsx("div", {
              className: "absolute inset-0 z-0",
              children: s.jsx("img", {
                src: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80&w=2000",
                className: "w-full h-full object-cover brightness-[0.4]",
                alt: "Noble Advisory",
              }),
            }),
            s.jsx("div", {
              className:
                "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center",
              children: s.jsxs("h1", {
                className:
                  "text-5xl md:text-7xl font-serif leading-tight mb-6 animate-in fade-in slide-in-from-bottom-8 duration-1000",
                children: [
                  "A Private Advisory for a ",
                  s.jsx("span", {
                    className: "text-amber-400",
                    children: "Borderless World",
                  }),
                ],
              }),
            }),
          ],
        }),
        s.jsx("section", {
          className: "py-24 bg-white",
          children: s.jsxs("div", {
            className:
              "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-lg leading-relaxed text-slate-600",
            children: [
              s.jsx("h2", {
                className: "text-4xl font-serif text-blue-900 mb-8",
                children: "Who We Are",
              }),
              s.jsx("p", {
                className: "mb-6",
                children:
                  "Noble is an independent citizenship and residency advisory firm serving individuals and families seeking strategic global mobility and long-term security.",
              }),
              s.jsx("p", {
                children:
                  "We operate as consultants — not brokers — providing objective, structured guidance aligned with each client’s personal and financial goals.",
              }),
            ],
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-slate-50",
          children: s.jsx("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: s.jsxs("div", {
              className: "flex flex-col lg:flex-row items-center gap-16",
              children: [
                s.jsx("div", {
                  className: "lg:w-2/5",
                  children: s.jsx(Xa, {
                    src: "zayed_ahmad_al_tamimi.jpg",
                    alt: "Zayed Ahmad Al Tamimi — Founder, Noble Group of Companies",
                    className:
                      "rounded-3xl shadow-xl w-full object-cover aspect-[4/5]",
                  }),
                }),
                s.jsxs("div", {
                  className: "lg:w-3/5",
                  children: [
                    s.jsx("p", {
                      className:
                        "text-amber-600 font-bold uppercase tracking-widest text-sm mb-3",
                      children: "Founder & Leadership",
                    }),
                    s.jsx("h2", {
                      className: "text-4xl font-serif text-blue-900 mb-6",
                      children: "Zayed Ahmad Al Tamimi",
                    }),
                    s.jsx("p", {
                      className: "text-lg text-slate-600 mb-6 leading-relaxed",
                      children:
                        "Zayed Ahmad Al Tamimi is the founder of the Noble Group of Companies, bringing decades of cross-border business experience and a trusted international network to Noble's private advisory practice. His vision is simple: to give individuals, families, and investors objective, structured guidance on global citizenship and residency — delivered with complete discretion.",
                    }),
                    s.jsx("p", {
                      className: "text-lg text-slate-600 mb-10 leading-relaxed",
                      children:
                        "Under his leadership, the Noble Group has grown into a diversified family of companies spanning advisory, investment, and business services across the GCC, Europe, and beyond.",
                    }),
                    s.jsxs("div", {
                      className: "grid grid-cols-1 sm:grid-cols-2 gap-6",
                      children: [
                        s.jsxs("div", {
                          className:
                            "bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex gap-4 items-start",
                          children: [
                            s.jsx(lm, {
                              className: "w-8 h-8 text-amber-500 shrink-0",
                            }),
                            s.jsxs("div", {
                              children: [
                                s.jsx("h4", {
                                  className: "font-bold text-blue-900 mb-1",
                                  children: "Noble Group of Companies",
                                }),
                                s.jsx("p", {
                                  className: "text-sm text-slate-600",
                                  children:
                                    "A diversified group with interests across advisory, investment, and business services.",
                                }),
                              ],
                            }),
                          ],
                        }),
                        s.jsxs("div", {
                          className:
                            "bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex gap-4 items-start",
                          children: [
                            s.jsx(tm, {
                              className: "w-8 h-8 text-amber-500 shrink-0",
                            }),
                            s.jsxs("div", {
                              children: [
                                s.jsx("h4", {
                                  className: "font-bold text-blue-900 mb-1",
                                  children: "Global Reach",
                                }),
                                s.jsx("p", {
                                  className: "text-sm text-slate-600",
                                  children:
                                    "Serving clients across the KSA, UAE, UK, and international markets.",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-white",
          children: s.jsx("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: s.jsxs("div", {
              className: "grid grid-cols-1 md:grid-cols-2 gap-12",
              children: [
                s.jsxs("div", {
                  className:
                    "bg-slate-50 p-10 rounded-3xl shadow-sm border border-gray-100",
                  children: [
                    s.jsx("h3", {
                      className: "text-3xl font-serif text-blue-900 mb-6",
                      children: "Mission",
                    }),
                    s.jsx("p", {
                      className: "text-slate-600 text-lg",
                      children:
                        "To deliver trusted, discreet advisory for global citizenship and residency planning.",
                    }),
                  ],
                }),
                s.jsxs("div", {
                  className:
                    "bg-slate-50 p-10 rounded-3xl shadow-sm border border-gray-100",
                  children: [
                    s.jsx("h3", {
                      className: "text-3xl font-serif text-blue-900 mb-6",
                      children: "Vision",
                    }),
                    s.jsx("p", {
                      className: "text-slate-600 text-lg",
                      children:
                        "To be a leading private advisory firm for cross-border mobility and generational security.",
                    }),
                  ],
                }),
              ],
            }),
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-white",
          children: s.jsx("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: s.jsxs("div", {
              className: "flex flex-col lg:flex-row items-center gap-16",
              children: [
                s.jsxs("div", {
                  className: "lg:w-1/2",
                  children: [
                    s.jsx("h2", {
                      className: "text-4xl font-serif text-blue-900 mb-6",
                      children: "Advisory Philosophy",
                    }),
                    s.jsx("p", {
                      className: "text-lg text-slate-600 mb-6",
                      children:
                        "Every citizenship or residency decision impacts taxation, mobility, family security, and legacy planning.",
                    }),
                    s.jsx("p", {
                      className: "text-lg text-slate-600 mb-8",
                      children:
                        "Our role is to ensure each decision is strategic — not transactional.",
                    }),
                    s.jsx("div", {
                      className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
                      children: [
                        "Consultancy-led",
                        "Jurisdiction-neutral advice",
                        "Long-term planning approach",
                        "Compliance-first methodology",
                      ].map((u, r) =>
                        s.jsxs(
                          "div",
                          {
                            className: "flex items-center gap-2",
                            children: [
                              s.jsx(ys, {
                                className:
                                  "w-5 h-5 text-amber-500 flex-shrink-0",
                              }),
                              s.jsx("span", {
                                className: "text-blue-900 font-medium",
                                children: u,
                              }),
                            ],
                          },
                          r,
                        ),
                      ),
                    }),
                  ],
                }),
                s.jsx("div", {
                  className: "lg:w-1/2",
                  children: s.jsx("img", {
                    src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1000",
                    alt: "Philosophy",
                    className: "rounded-3xl shadow-xl",
                  }),
                }),
              ],
            }),
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-blue-900 text-white",
          children: s.jsx("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: s.jsxs("div", {
              className: "grid grid-cols-1 md:grid-cols-2 gap-16",
              children: [
                s.jsxs("div", {
                  children: [
                    s.jsx("div", {
                      className: "mb-6",
                      children: s.jsx(am, {
                        className: "w-12 h-12 text-amber-400",
                      }),
                    }),
                    s.jsx("h3", {
                      className: "text-3xl font-serif mb-4",
                      children: "Governance & Compliance",
                    }),
                    s.jsx("p", {
                      className: "text-blue-100 text-lg leading-relaxed",
                      children:
                        "We adhere strictly to international compliance standards and work only with government-authorized programs.",
                    }),
                  ],
                }),
                s.jsxs("div", {
                  children: [
                    s.jsx("div", {
                      className: "mb-6",
                      children: s.jsx(ul, {
                        className: "w-12 h-12 text-amber-400",
                      }),
                    }),
                    s.jsx("h3", {
                      className: "text-3xl font-serif mb-4",
                      children: "Confidentiality & Ethics",
                    }),
                    s.jsx("p", {
                      className: "text-blue-100 text-lg leading-relaxed",
                      children:
                        "Client privacy and discretion remain central to every engagement.",
                    }),
                  ],
                }),
              ],
            }),
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-slate-50 text-center",
          children: s.jsxs("div", {
            className: "max-w-4xl mx-auto px-4",
            children: [
              s.jsx("h2", {
                className: "text-4xl font-serif text-blue-900 mb-8",
                children: "Ready to Discuss Your Options?",
              }),
              s.jsx(se, {
                to: "/contact",
                className:
                  "inline-block bg-sky-600 hover:bg-sky-700 text-white px-10 py-5 rounded-full font-bold text-lg transition-all shadow-xl hover:scale-105",
                children: "Speak with a Noble Advisor",
              }),
            ],
          }),
        }),
      ],
    }),
  Oh = ({ program: u }) =>
    s.jsxs("div", {
      className:
        "group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col h-full",
      children: [
        s.jsxs("div", {
          className: "relative h-56 overflow-hidden",
          children: [
            s.jsx(Qa, {
              src: u.imageUrl,
              alt: u.country,
              className:
                "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110",
              aspectRatio: "aspect-auto h-full w-full",
            }),
            s.jsx("div", {
              className:
                "absolute top-4 left-4 bg-blue-900 text-white text-[10px] font-bold px-3 py-1 uppercase rounded-full tracking-widest z-10",
              children: u.region,
            }),
          ],
        }),
        s.jsxs("div", {
          className: "p-6 flex-1 flex flex-col",
          children: [
            s.jsx("h3", {
              className: "text-xl font-serif text-blue-900 mb-2",
              children: u.country,
            }),
            s.jsxs("p", {
              className:
                "text-sm text-slate-500 mb-4 font-medium uppercase tracking-wider",
              children: ["Starting from ", u.minInvestment],
            }),
            s.jsx("p", {
              className: "text-slate-600 text-sm mb-6 leading-relaxed flex-1",
              children: u.description,
            }),
            s.jsxs(se, {
              to: `/programs/${u.id}`,
              className:
                "flex items-center gap-2 text-blue-800 font-bold text-sm hover:gap-3 transition-all",
              children: ["View Program Details ", s.jsx(Qn, { size: 16 })],
            }),
          ],
        }),
      ],
    }),
  Eg = () => {
    const u = bs.filter((f) => f.type === "Citizenship"),
      r = bs.filter((f) => f.type === "Residency");
    return s.jsxs("div", {
      className: "",
      children: [
        s.jsxs("section", {
          className:
            "relative h-[50vh] flex items-center overflow-hidden bg-blue-900",
          children: [
            s.jsx("div", {
              className: "absolute inset-0 z-0 opacity-20",
              children: s.jsx(Qa, {
                src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000",
                className: "w-full h-full object-cover",
                alt: "World Map",
                aspectRatio: "aspect-auto h-full w-full",
                loading: "eager",
              }),
            }),
            s.jsx("div", {
              className:
                "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center",
              children: s.jsx(Ue, {
                children: s.jsxs("h1", {
                  className:
                    "text-4xl md:text-6xl font-serif leading-tight mb-6",
                  children: [
                    "Direct Citizenship & ",
                    s.jsx("br", {}),
                    " ",
                    s.jsx("span", {
                      className: "text-amber-400",
                      children: "Strategic Residency Solutions",
                    }),
                  ],
                }),
              }),
            }),
          ],
        }),
        s.jsx("section", {
          className: "py-24 bg-white",
          children: s.jsxs("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [
              s.jsxs(Ue, {
                className: "flex items-center gap-4 mb-12",
                children: [
                  s.jsx("div", {
                    className: "p-3 bg-blue-50 rounded-xl",
                    children: s.jsx(ul, { className: "w-8 h-8 text-blue-900" }),
                  }),
                  s.jsx("h2", {
                    className: "text-3xl font-serif text-blue-900",
                    children: "Citizenship by Investment",
                  }),
                ],
              }),
              s.jsx(Ue, {
                stagger: !0,
                staggerDelay: 0.08,
                className:
                  "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
                children: u.map((f) => s.jsx(Oh, { program: f }, f.id)),
              }),
              s.jsx(Ue, {
                className: "mt-12 text-center",
                children: s.jsx(la, {
                  children: s.jsx(se, {
                    to: "/programs/caribbean",
                    className:
                      "inline-block border border-blue-900 text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-blue-900 hover:text-white transition-all",
                    children: "View All Caribbean Programs",
                  }),
                }),
              }),
            ],
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-slate-50",
          children: s.jsxs("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [
              s.jsxs(Ue, {
                className: "flex items-center gap-4 mb-12",
                children: [
                  s.jsx("div", {
                    className: "p-3 bg-blue-50 rounded-xl",
                    children: s.jsx(Va, { className: "w-8 h-8 text-blue-900" }),
                  }),
                  s.jsx("h2", {
                    className: "text-3xl font-serif text-blue-900",
                    children: "Residency by Investment",
                  }),
                ],
              }),
              s.jsx(Ue, {
                stagger: !0,
                staggerDelay: 0.08,
                className:
                  "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
                children: r.map((f) => s.jsx(Oh, { program: f }, f.id)),
              }),
            ],
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-blue-900 text-white text-center",
          children: s.jsx("div", {
            className: "max-w-4xl mx-auto px-4",
            children: s.jsxs(Ue, {
              children: [
                s.jsx("h2", {
                  className: "text-4xl md:text-5xl font-serif mb-8",
                  children: "Not Sure Which Program is Right?",
                }),
                s.jsx("p", {
                  className: "text-xl text-blue-100 mb-10 font-light",
                  children:
                    "Let our advisors analyze your goals and recommend the optimal jurisdiction.",
                }),
                s.jsx(la, {
                  children: s.jsx(se, {
                    to: "/contact",
                    className:
                      "inline-block bg-sky-600 hover:bg-sky-700 text-white px-10 py-5 rounded-full font-bold text-lg transition-all shadow-xl hover:scale-105",
                    children: "Compare Options with an Advisor",
                  }),
                }),
              ],
            }),
          }),
        }),
      ],
    });
  },
  zg = () => {
    const u = bs.filter((r) => r.region === "Caribbean");
    return s.jsxs("div", {
      className: "",
      children: [
        s.jsxs("section", {
          className: "relative h-[60vh] flex items-center overflow-hidden",
          children: [
            s.jsx("div", {
              className: "absolute inset-0 z-0",
              children: s.jsx(Qa, {
                src: "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&q=80&w=2000",
                className: "w-full h-full object-cover brightness-[0.4]",
                alt: "Caribbean",
                aspectRatio: "aspect-auto h-full w-full",
                loading: "eager",
              }),
            }),
            s.jsx("div", {
              className:
                "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center",
              children: s.jsx(Ue, {
                children: s.jsxs("h1", {
                  className:
                    "text-5xl md:text-7xl font-serif leading-tight mb-6",
                  children: [
                    "The World’s Leading ",
                    s.jsx("br", {}),
                    " ",
                    s.jsx("span", {
                      className: "text-amber-400",
                      children: "Citizenship Programs",
                    }),
                  ],
                }),
              }),
            }),
          ],
        }),
        s.jsx("section", {
          className: "py-16 bg-white text-center",
          children: s.jsx("div", {
            className: "max-w-4xl mx-auto px-4",
            children: s.jsx(Ue, {
              children: s.jsx("p", {
                className: "text-xl text-slate-600 font-light leading-relaxed",
                children:
                  "The Caribbean offers the most established and efficient routes to second citizenship. With processing times as fast as 3 months and investment thresholds starting at $200,000, these programs provide globally recognized passports for you and your family.",
              }),
            }),
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-slate-50",
          children: s.jsx("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: s.jsx(Ue, {
              stagger: !0,
              staggerDelay: 0.08,
              className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
              children: u.map((r) =>
                s.jsxs(
                  "div",
                  {
                    className:
                      "group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-gray-100 flex flex-col h-full",
                    children: [
                      s.jsxs("div", {
                        className: "relative h-64 overflow-hidden",
                        children: [
                          s.jsx(Qa, {
                            src: r.imageUrl,
                            alt: r.country,
                            className:
                              "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110",
                            aspectRatio: "aspect-auto h-full w-full",
                          }),
                          s.jsx("div", {
                            className:
                              "absolute bottom-4 left-4 text-white z-10",
                            children: s.jsx("h3", {
                              className:
                                "text-2xl font-serif font-bold drop-shadow-md",
                              children: r.country,
                            }),
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        className: "p-8 flex-1 flex flex-col",
                        children: [
                          s.jsx("p", {
                            className:
                              "text-slate-600 mb-6 flex-1 text-sm leading-relaxed",
                            children: r.description,
                          }),
                          s.jsx(la, {
                            children: s.jsx(se, {
                              to: `/programs/${r.id}`,
                              className:
                                "w-full text-center py-3 border border-blue-900 text-blue-900 rounded-lg font-bold hover:bg-blue-900 hover:text-white transition-all",
                              children: "View Program Details",
                            }),
                          }),
                        ],
                      }),
                    ],
                  },
                  r.id,
                ),
              ),
            }),
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-white hidden md:block",
          children: s.jsx("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: s.jsxs(Ue, {
              children: [
                s.jsx("h2", {
                  className:
                    "text-3xl font-serif text-blue-900 mb-12 text-center",
                  children: "Quick Comparison",
                }),
                s.jsx("div", {
                  className: "overflow-x-auto",
                  children: s.jsxs("table", {
                    className: "w-full text-left border-collapse",
                    children: [
                      s.jsx("thead", {
                        children: s.jsxs("tr", {
                          className: "border-b-2 border-slate-100",
                          children: [
                            s.jsx("th", {
                              className:
                                "p-4 text-slate-400 font-medium uppercase text-xs tracking-wider",
                              children: "Country",
                            }),
                            s.jsx("th", {
                              className:
                                "p-4 text-slate-400 font-medium uppercase text-xs tracking-wider",
                              children: "Min. Investment",
                            }),
                            s.jsx("th", {
                              className:
                                "p-4 text-slate-400 font-medium uppercase text-xs tracking-wider",
                              children: "Processing Time",
                            }),
                            s.jsx("th", {
                              className:
                                "p-4 text-slate-400 font-medium uppercase text-xs tracking-wider",
                              children: "Visa-Free Access",
                            }),
                            s.jsx("th", {
                              className:
                                "p-4 text-slate-400 font-medium uppercase text-xs tracking-wider",
                              children: "Action",
                            }),
                          ],
                        }),
                      }),
                      s.jsx("tbody", {
                        children: u.map((r) =>
                          s.jsxs(
                            "tr",
                            {
                              className:
                                "border-b border-slate-50 hover:bg-slate-50 transition-colors",
                              children: [
                                s.jsx("td", {
                                  className: "p-4 font-bold text-blue-900",
                                  children: r.country,
                                }),
                                s.jsx("td", {
                                  className: "p-4 text-slate-600",
                                  children: r.minInvestment,
                                }),
                                s.jsx("td", {
                                  className: "p-4 text-slate-600",
                                  children: r.timeframe,
                                }),
                                s.jsx("td", {
                                  className: "p-4 text-slate-600",
                                  children: "140+ Countries",
                                }),
                                s.jsx("td", {
                                  className: "p-4",
                                  children: s.jsxs(se, {
                                    to: `/programs/${r.id}`,
                                    className:
                                      "text-amber-500 font-bold text-sm hover:underline flex items-center gap-1",
                                    children: [
                                      "Details ",
                                      s.jsx(Qn, { size: 14 }),
                                    ],
                                  }),
                                }),
                              ],
                            },
                            r.id,
                          ),
                        ),
                      }),
                    ],
                  }),
                }),
              ],
            }),
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-blue-900 text-white text-center",
          children: s.jsx("div", {
            className: "max-w-4xl mx-auto px-4",
            children: s.jsxs(Ue, {
              children: [
                s.jsx("h2", {
                  className: "text-4xl md:text-5xl font-serif mb-8",
                  children: "Secure Your Future Today",
                }),
                s.jsx(la, {
                  children: s.jsx(se, {
                    to: "/contact",
                    className:
                      "inline-block bg-sky-600 hover:bg-sky-700 text-white px-10 py-5 rounded-full font-bold text-lg transition-all shadow-xl hover:scale-105",
                    children: "Book a Caribbean Consultation",
                  }),
                }),
              ],
            }),
          }),
        }),
      ],
    });
  },
  Ag = () => {
    const { id: u } = wx(),
      r = bs.find((o) => o.id === u);
    if (!r) return s.jsx(Bx, { to: "/programs", replace: !0 });
    const f = ({ title: o, items: h, icon: m }) =>
      s.jsxs("div", {
        className:
          "bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-full",
        children: [
          s.jsxs("div", {
            className: "flex items-center gap-4 mb-6",
            children: [
              s.jsx("div", {
                className: "p-3 bg-blue-50 rounded-xl text-blue-900",
                children: m,
              }),
              s.jsx("h3", {
                className: "text-xl font-bold text-blue-900",
                children: o,
              }),
            ],
          }),
          s.jsx("ul", {
            className: "space-y-4",
            children: h.map((g, N) =>
              s.jsxs(
                "li",
                {
                  className:
                    "flex items-start gap-3 text-slate-600 font-light leading-relaxed",
                  children: [
                    s.jsx(ys, {
                      className: "w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5",
                    }),
                    s.jsx("span", { children: g }),
                  ],
                },
                N,
              ),
            ),
          }),
        ],
      });
    return s.jsxs("div", {
      className: "",
      children: [
        s.jsxs("section", {
          className: "relative h-[65vh] flex items-center overflow-hidden",
          children: [
            s.jsx("div", {
              className: "absolute inset-0 z-0",
              children: s.jsx(Xa, {
                src: r.imageUrl,
                className: "w-full h-full object-cover brightness-[0.4]",
                alt: r.country,
              }),
            }),
            s.jsxs("div", {
              className:
                "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center animate-in fade-in slide-in-from-bottom-8 duration-1000",
              children: [
                s.jsxs("span", {
                  className:
                    "inline-block bg-amber-500 text-blue-900 text-xs font-bold tracking-[0.2em] px-3 py-1 uppercase rounded-sm mb-6",
                  children: [r.type, " Program"],
                }),
                s.jsx("h1", {
                  className:
                    "text-5xl md:text-7xl font-serif leading-tight mb-6",
                  children: r.country,
                }),
                s.jsxs("div", {
                  className:
                    "flex flex-wrap justify-center gap-6 text-sm font-medium uppercase tracking-widest text-slate-300",
                  children: [
                    s.jsxs("span", {
                      className: "flex items-center gap-2",
                      children: [
                        s.jsx(ag, { size: 16, className: "text-amber-400" }),
                        " ",
                        r.region,
                      ],
                    }),
                    s.jsxs("span", {
                      className: "flex items-center gap-2",
                      children: [
                        s.jsx(kv, { size: 16, className: "text-amber-400" }),
                        " From ",
                        r.minInvestment,
                      ],
                    }),
                    s.jsxs("span", {
                      className: "flex items-center gap-2",
                      children: [
                        s.jsx(Xv, { size: 16, className: "text-amber-400" }),
                        " ",
                        r.timeframe,
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        s.jsx("section", {
          className: "py-24 bg-white",
          children: s.jsxs("div", {
            className: "max-w-4xl mx-auto px-4 text-center",
            children: [
              s.jsx("h2", {
                className: "text-3xl font-serif text-blue-900 mb-8",
                children: "Program Overview",
              }),
              s.jsx("p", {
                className: "text-xl text-slate-600 leading-relaxed font-light",
                children: r.overview || r.description,
              }),
            ],
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-slate-50",
          children: s.jsx("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: s.jsxs("div", {
              className: "grid grid-cols-1 md:grid-cols-2 gap-8",
              children: [
                s.jsx(f, {
                  title: "Key Advantages",
                  items: r.keyAdvantages || r.benefits,
                  icon: s.jsx(ul, { className: "w-6 h-6" }),
                }),
                s.jsxs("div", {
                  className:
                    "bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-full",
                  children: [
                    s.jsxs("div", {
                      className: "flex items-center gap-4 mb-6",
                      children: [
                        s.jsx("div", {
                          className: "p-3 bg-blue-50 rounded-xl text-blue-900",
                          children: s.jsx(vs, { className: "w-6 h-6" }),
                        }),
                        s.jsx("h3", {
                          className: "text-xl font-bold text-blue-900",
                          children: "Family Eligibility",
                        }),
                      ],
                    }),
                    s.jsx("p", {
                      className:
                        "text-slate-600 leading-relaxed text-lg font-light",
                      children:
                        r.familyEligibility ||
                        "Family inclusion details available upon consultation.",
                    }),
                  ],
                }),
              ],
            }),
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-white",
          children: s.jsxs("div", {
            className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [
              s.jsx("h2", {
                className:
                  "text-3xl font-serif text-blue-900 mb-12 text-center",
                children: "Investment Routes",
              }),
              s.jsx("div", {
                className: "grid grid-cols-1 gap-6",
                children: (r.investmentRoutes || []).map((o, h) =>
                  s.jsxs(
                    "div",
                    {
                      className:
                        "flex flex-col md:flex-row items-center justify-between p-8 bg-white rounded-2xl shadow-sm border border-gray-200 hover:border-blue-200 hover:shadow-md transition-all",
                      children: [
                        s.jsxs("div", {
                          className: "flex items-center gap-4 mb-4 md:mb-0",
                          children: [
                            s.jsx("div", {
                              className:
                                "bg-amber-100 p-3 rounded-full text-amber-600 font-bold w-12 h-12 flex items-center justify-center",
                              children: h + 1,
                            }),
                            s.jsx("div", {
                              children: s.jsx("h4", {
                                className: "text-xl font-bold text-blue-900",
                                children: o.route,
                              }),
                            }),
                          ],
                        }),
                        s.jsxs("div", {
                          className: "text-right",
                          children: [
                            s.jsx("p", {
                              className:
                                "text-sm text-slate-400 uppercase tracking-widest font-bold mb-1",
                              children: "Investment",
                            }),
                            s.jsx("p", {
                              className: "text-2xl font-serif text-blue-900",
                              children: o.cost,
                            }),
                          ],
                        }),
                      ],
                    },
                    h,
                  ),
                ),
              }),
            ],
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-slate-900 text-white",
          children: s.jsxs("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [
              s.jsxs("div", {
                className:
                  "flex flex-col md:flex-row justify-between items-end mb-16 gap-6",
                children: [
                  s.jsx("h2", {
                    className: "text-3xl font-serif",
                    children: "Application Timeline",
                  }),
                  s.jsxs("p", {
                    className: "text-slate-400",
                    children: ["Standard processing path for ", r.country, "."],
                  }),
                ],
              }),
              s.jsxs("div", {
                className: "relative",
                children: [
                  s.jsx("div", {
                    className:
                      "absolute top-1/2 left-0 w-full h-0.5 bg-white/10 hidden md:block -translate-y-1/2",
                  }),
                  s.jsx("div", {
                    className:
                      "grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10",
                    children: (r.timelineSteps || []).map((o, h) =>
                      s.jsxs(
                        "div",
                        {
                          className:
                            "bg-slate-800 border border-white/10 p-8 rounded-2xl text-center hover:bg-slate-700 transition-all",
                          children: [
                            s.jsx("div", {
                              className:
                                "bg-amber-500 text-blue-900 w-10 h-10 rounded-full flex items-center justify-center font-bold mx-auto mb-6",
                              children: h + 1,
                            }),
                            s.jsx("h3", {
                              className: "text-xl font-bold mb-2",
                              children: o.step,
                            }),
                            s.jsx("p", {
                              className: "text-amber-400 font-medium",
                              children: o.duration,
                            }),
                          ],
                        },
                        h,
                      ),
                    ),
                  }),
                ],
              }),
            ],
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-amber-50",
          children: s.jsxs("div", {
            className: "max-w-4xl mx-auto px-4 text-center",
            children: [
              s.jsx("h2", {
                className: "text-3xl font-serif text-blue-900 mb-8",
                children: "Strategic Suitability",
              }),
              s.jsxs("p", {
                className:
                  "text-xl text-blue-900 leading-relaxed font-serif italic",
                children: [
                  '"',
                  r.strategicSuitability ||
                    "Contact us for a tailored assessment.",
                  '"',
                ],
              }),
            ],
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-blue-900 text-white text-center",
          children: s.jsxs("div", {
            className: "max-w-4xl mx-auto px-4",
            children: [
              s.jsx("h2", {
                className: "text-4xl md:text-5xl font-serif mb-8",
                children: "Request Program Brief",
              }),
              s.jsxs("p", {
                className: "text-xl text-blue-100 mb-10 font-light",
                children: [
                  "Get the official ",
                  r.country,
                  " program guide and fee structure.",
                ],
              }),
              s.jsx(se, {
                to: "/contact",
                className:
                  "inline-block bg-sky-600 hover:bg-sky-700 text-white px-10 py-5 rounded-full font-bold text-lg transition-all shadow-xl hover:scale-105",
                children: "Request Brief & Consultation",
              }),
            ],
          }),
        }),
      ],
    });
  },
  Tg = () =>
    s.jsxs("div", {
      className: "",
      children: [
        s.jsxs("section", {
          className: "relative h-[60vh] flex items-center overflow-hidden",
          children: [
            s.jsx("div", {
              className: "absolute inset-0 z-0",
              children: s.jsx("img", {
                src: "https://images.unsplash.com/photo-1555529733-0e670560f7e1?auto=format&fit=crop&q=80&w=2000",
                className: "w-full h-full object-cover brightness-[0.4]",
                alt: "Process",
              }),
            }),
            s.jsxs("div", {
              className:
                "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center",
              children: [
                s.jsxs("h1", {
                  className:
                    "text-5xl md:text-7xl font-serif leading-tight mb-6 animate-in fade-in slide-in-from-bottom-8 duration-1000",
                  children: [
                    "Structured. Discreet. ",
                    s.jsx("span", {
                      className: "text-amber-400",
                      children: "Proven.",
                    }),
                  ],
                }),
                s.jsx("p", {
                  className: "text-xl md:text-2xl font-light text-slate-200",
                  children: "Your Roadmap to Global Freedom.",
                }),
              ],
            }),
          ],
        }),
        s.jsx("section", {
          className: "py-24 bg-white",
          children: s.jsx("div", {
            className: "max-w-4xl mx-auto px-4",
            children: s.jsxs("div", {
              className:
                "space-y-12 relative border-l-2 border-slate-200 pl-8 ml-4 md:ml-0 md:pl-16",
              children: [
                s.jsxs("div", {
                  className: "relative",
                  children: [
                    s.jsx("div", {
                      className:
                        "absolute -left-[43px] md:-left-[75px] top-0 bg-blue-900 text-white w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center font-bold text-lg md:text-2xl border-4 border-white shadow-lg",
                      children: "1",
                    }),
                    s.jsxs("div", {
                      className:
                        "bg-slate-50 p-8 rounded-2xl shadow-sm border border-gray-100",
                      children: [
                        s.jsx("h3", {
                          className: "text-2xl font-serif text-blue-900 mb-2",
                          children: "Private Assessment",
                        }),
                        s.jsx("p", {
                          className: "text-slate-600",
                          children:
                            "Confidential consultation and objective mapping of your needs and eligibility.",
                        }),
                      ],
                    }),
                  ],
                }),
                s.jsxs("div", {
                  className: "relative",
                  children: [
                    s.jsx("div", {
                      className:
                        "absolute -left-[43px] md:-left-[75px] top-0 bg-blue-900 text-white w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center font-bold text-lg md:text-2xl border-4 border-white shadow-lg",
                      children: "2",
                    }),
                    s.jsxs("div", {
                      className:
                        "bg-slate-50 p-8 rounded-2xl shadow-sm border border-gray-100",
                      children: [
                        s.jsx("h3", {
                          className: "text-2xl font-serif text-blue-900 mb-2",
                          children: "Strategic Alignment",
                        }),
                        s.jsx("p", {
                          className: "text-slate-600",
                          children:
                            "Jurisdiction selection based on goals, budget, and family structure.",
                        }),
                      ],
                    }),
                  ],
                }),
                s.jsxs("div", {
                  className: "relative",
                  children: [
                    s.jsx("div", {
                      className:
                        "absolute -left-[43px] md:-left-[75px] top-0 bg-blue-900 text-white w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center font-bold text-lg md:text-2xl border-4 border-white shadow-lg",
                      children: "3",
                    }),
                    s.jsxs("div", {
                      className:
                        "bg-slate-50 p-8 rounded-2xl shadow-sm border border-gray-100",
                      children: [
                        s.jsx("h3", {
                          className: "text-2xl font-serif text-blue-900 mb-2",
                          children: "Due Diligence & Documentation",
                        }),
                        s.jsx("p", {
                          className: "text-slate-600",
                          children:
                            "Comprehensive preparation and compliance review to ensure a smooth application.",
                        }),
                      ],
                    }),
                  ],
                }),
                s.jsxs("div", {
                  className: "relative",
                  children: [
                    s.jsx("div", {
                      className:
                        "absolute -left-[43px] md:-left-[75px] top-0 bg-blue-900 text-white w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center font-bold text-lg md:text-2xl border-4 border-white shadow-lg",
                      children: "4",
                    }),
                    s.jsxs("div", {
                      className:
                        "bg-slate-50 p-8 rounded-2xl shadow-sm border border-gray-100",
                      children: [
                        s.jsx("h3", {
                          className: "text-2xl font-serif text-blue-900 mb-2",
                          children: "Government Submission",
                        }),
                        s.jsx("p", {
                          className: "text-slate-600",
                          children:
                            "Official filing and representation by our authorized legal teams.",
                        }),
                      ],
                    }),
                  ],
                }),
                s.jsxs("div", {
                  className: "relative",
                  children: [
                    s.jsx("div", {
                      className:
                        "absolute -left-[43px] md:-left-[75px] top-0 bg-blue-900 text-white w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center font-bold text-lg md:text-2xl border-4 border-white shadow-lg",
                      children: "5",
                    }),
                    s.jsxs("div", {
                      className:
                        "bg-green-50 p-8 rounded-2xl shadow-sm border border-green-100",
                      children: [
                        s.jsx("h3", {
                          className: "text-2xl font-serif text-green-900 mb-2",
                          children: "Approval & Issuance",
                        }),
                        s.jsx("p", {
                          className: "text-slate-600",
                          children:
                            "Citizenship or residency granted, passports issued, and new life unlocked.",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-blue-900 text-white",
          children: s.jsxs("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
            children: [
              s.jsx("h2", {
                className: "text-3xl font-serif mb-8",
                children: "Post-Approval Support",
              }),
              s.jsx("p", {
                className: "text-xl text-blue-100 mb-12 max-w-3xl mx-auto",
                children:
                  "Our relationship doesn't end with a passport. We assist with renewals, additional family structuring, and future planning.",
              }),
              s.jsxs("div", {
                className: "grid grid-cols-1 md:grid-cols-3 gap-8",
                children: [
                  s.jsxs("div", {
                    className:
                      "bg-white/10 p-6 rounded-2xl backdrop-blur-md border border-white/20",
                    children: [
                      s.jsx(Wc, {
                        className: "w-8 h-8 text-amber-400 mx-auto mb-4",
                      }),
                      s.jsx("h3", {
                        className: "font-bold text-lg mb-2",
                        children: "Passport Renewals",
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    className:
                      "bg-white/10 p-6 rounded-2xl backdrop-blur-md border border-white/20",
                    children: [
                      s.jsx(Wc, {
                        className: "w-8 h-8 text-amber-400 mx-auto mb-4",
                      }),
                      s.jsx("h3", {
                        className: "font-bold text-lg mb-2",
                        children: "Adding Dependents",
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    className:
                      "bg-white/10 p-6 rounded-2xl backdrop-blur-md border border-white/20",
                    children: [
                      s.jsx(Wc, {
                        className: "w-8 h-8 text-amber-400 mx-auto mb-4",
                      }),
                      s.jsx("h3", {
                        className: "font-bold text-lg mb-2",
                        children: "Tax Residency Updates",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-slate-50 text-center",
          children: s.jsxs("div", {
            className: "max-w-4xl mx-auto px-4",
            children: [
              s.jsx("h2", {
                className: "text-4xl font-serif text-blue-900 mb-8",
                children: "Ready to Start?",
              }),
              s.jsx("p", {
                className: "text-lg text-slate-600 mb-8",
                children: "Let us guide you through every step of the process.",
              }),
              s.jsx(se, {
                to: "/contact",
                className:
                  "inline-block bg-sky-600 hover:bg-sky-700 text-white px-10 py-5 rounded-full font-bold text-lg transition-all shadow-xl hover:scale-105",
                children: "Begin Your Assessment",
              }),
            ],
          }),
        }),
      ],
    }),
  Cg = () =>
    s.jsxs("div", {
      className: "",
      children: [
        s.jsxs("section", {
          className: "relative h-[60vh] flex items-center overflow-hidden",
          children: [
            s.jsx("div", {
              className: "absolute inset-0 z-0",
              children: s.jsx("img", {
                src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=2000",
                className: "w-full h-full object-cover brightness-[0.4]",
                alt: "Advisory Philosophy",
              }),
            }),
            s.jsx("div", {
              className:
                "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center",
              children: s.jsxs("h1", {
                className:
                  "text-5xl md:text-7xl font-serif leading-tight mb-6 animate-in fade-in slide-in-from-bottom-8 duration-1000",
                children: [
                  "Strategy Before ",
                  s.jsx("span", {
                    className: "text-amber-400",
                    children: "Selection",
                  }),
                ],
              }),
            }),
          ],
        }),
        s.jsx("section", {
          className: "py-24 bg-white",
          children: s.jsxs("div", {
            className: "max-w-4xl mx-auto px-4 text-center",
            children: [
              s.jsx("h2", {
                className: "text-3xl font-serif text-blue-900 mb-6",
                children: "Consultant-Led Approach",
              }),
              s.jsx("p", {
                className: "text-xl text-slate-600 leading-relaxed font-light",
                children:
                  "We start with your objectives — not a program. We believe true advisory begins with listening, analyzing, and understanding the unique complexities of your life and business.",
              }),
            ],
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-slate-50",
          children: s.jsxs("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [
              s.jsxs("div", {
                className: "text-center mb-16",
                children: [
                  s.jsx("h2", {
                    className: "text-4xl font-serif text-blue-900",
                    children: "Decision Framework",
                  }),
                  s.jsx("p", {
                    className: "text-slate-600 mt-4",
                    children:
                      "We evaluate every option against critical criteria.",
                  }),
                ],
              }),
              s.jsx("div", {
                className:
                  "grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6",
                children: [
                  { title: "Mobility Needs", icon: s.jsx(vs, {}) },
                  { title: "Tax Exposure", icon: s.jsx(er, {}) },
                  { title: "Family Structure", icon: s.jsx(vs, {}) },
                  { title: "Investment Appetite", icon: s.jsx(am, {}) },
                  { title: "Relocation Goals", icon: s.jsx(Pv, {}) },
                ].map((u, r) =>
                  s.jsxs(
                    "div",
                    {
                      className:
                        "bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-all",
                      children: [
                        s.jsx("div", {
                          className: "text-amber-500 w-10 h-10 mx-auto mb-4",
                          children: ta.cloneElement(u.icon, {
                            className: "w-10 h-10",
                          }),
                        }),
                        s.jsx("h3", {
                          className: "font-bold text-blue-900",
                          children: u.title,
                        }),
                      ],
                    },
                    r,
                  ),
                ),
              }),
            ],
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-white",
          children: s.jsxs("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16",
            children: [
              s.jsxs("div", {
                className: "flex flex-col md:flex-row gap-12 items-start",
                children: [
                  s.jsx("div", {
                    className: "p-6 bg-blue-50 rounded-full",
                    children: s.jsx(ul, {
                      className: "w-12 h-12 text-blue-900",
                    }),
                  }),
                  s.jsxs("div", {
                    children: [
                      s.jsx("h3", {
                        className: "text-3xl font-serif text-blue-900 mb-4",
                        children: "Compliance Standards",
                      }),
                      s.jsx("p", {
                        className: "text-lg text-slate-600 leading-relaxed",
                        children:
                          "Strict due diligence ensures program suitability and approval strength. We do not cut corners; we build robust applications that stand up to government scrutiny.",
                      }),
                    ],
                  }),
                ],
              }),
              s.jsxs("div", {
                className: "flex flex-col md:flex-row gap-12 items-start",
                children: [
                  s.jsx("div", {
                    className: "p-6 bg-blue-50 rounded-full",
                    children: s.jsx(er, {
                      className: "w-12 h-12 text-blue-900",
                    }),
                  }),
                  s.jsxs("div", {
                    children: [
                      s.jsx("h3", {
                        className: "text-3xl font-serif text-blue-900 mb-4",
                        children: "Long-Term Structuring",
                      }),
                      s.jsx("p", {
                        className: "text-lg text-slate-600 leading-relaxed",
                        children:
                          "Citizenship and residency are integrated into broader wealth and legacy planning. We consider the impact on your estate, tax residency, and future generations.",
                      }),
                    ],
                  }),
                ],
              }),
              s.jsxs("div", {
                className: "flex flex-col md:flex-row gap-12 items-start",
                children: [
                  s.jsx("div", {
                    className: "p-6 bg-blue-50 rounded-full",
                    children: s.jsx(vs, {
                      className: "w-12 h-12 text-blue-900",
                    }),
                  }),
                  s.jsxs("div", {
                    children: [
                      s.jsx("h3", {
                        className: "text-3xl font-serif text-blue-900 mb-4",
                        children: "Client Commitment",
                      }),
                      s.jsx("p", {
                        className: "text-lg text-slate-600 leading-relaxed",
                        children:
                          "We act solely in the client’s strategic interest with full transparency and discretion. Your success and security are our only metrics.",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-blue-900 text-white text-center",
          children: s.jsxs("div", {
            className: "max-w-4xl mx-auto px-4",
            children: [
              s.jsx("h2", {
                className: "text-4xl md:text-5xl font-serif mb-8",
                children: "Align Your Strategy",
              }),
              s.jsx("p", {
                className: "text-xl text-blue-100 mb-10 font-light",
                children: "Partner with advisors who put strategy first.",
              }),
              s.jsx(se, {
                to: "/contact",
                className:
                  "inline-block bg-sky-600 hover:bg-sky-700 text-white px-10 py-5 rounded-full font-bold text-lg transition-all shadow-xl hover:scale-105",
                children: "Schedule a Confidential Consultation",
              }),
            ],
          }),
        }),
      ],
    }),
  Rg = () =>
    s.jsxs("div", {
      className: "",
      children: [
        s.jsxs("section", {
          className: "relative h-[60vh] flex items-center overflow-hidden",
          children: [
            s.jsx("div", {
              className: "absolute inset-0 z-0",
              children: s.jsx(Xa, {
                src: "https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&q=80&w=2000",
                className: "w-full h-full object-cover brightness-[0.4]",
                alt: "Safety and Security",
              }),
            }),
            s.jsxs("div", {
              className:
                "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center",
              children: [
                s.jsxs("h1", {
                  className:
                    "text-5xl md:text-7xl font-serif leading-tight mb-6 animate-in fade-in slide-in-from-bottom-8 duration-1000",
                  children: [
                    "Security. Mobility. ",
                    s.jsx("span", {
                      className: "text-amber-400",
                      children: "Optionality.",
                    }),
                  ],
                }),
                s.jsx("p", {
                  className: "text-xl md:text-2xl font-light text-slate-200",
                  children: "The Strategic Necessity of Global Citizenship.",
                }),
              ],
            }),
          ],
        }),
        s.jsx("section", {
          className: "py-24 bg-white",
          children: s.jsxs("div", {
            className: "max-w-4xl mx-auto px-4 text-center",
            children: [
              s.jsx("h2", {
                className: "text-3xl font-serif text-blue-900 mb-6",
                children: "Global Context",
              }),
              s.jsx("p", {
                className: "text-lg text-slate-600 leading-relaxed font-light",
                children:
                  "Political shifts, regulatory changes, and global uncertainty have made second citizenship a strategic necessity for many families and investors. It is no longer just about travel convenience; it is about securing your future.",
              }),
            ],
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-slate-50",
          children: s.jsx("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: s.jsx("div", {
              className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8",
              children: [
                {
                  title: "Visa-Free Mobility",
                  icon: s.jsx(Va, {}),
                  text: "Access 140+ countries without visa hassles.",
                },
                {
                  title: "Stable Jurisdictions",
                  icon: s.jsx(ul, {}),
                  text: "Secure assets in politically stable regions.",
                },
                {
                  title: "Education & Lifestyle",
                  icon: s.jsx(Fv, {}),
                  text: "World-class education and healthcare access.",
                },
                {
                  title: "Wealth Diversification",
                  icon: s.jsx(er, {}),
                  text: "Optimize tax and asset protection strategies.",
                },
              ].map((u, r) =>
                s.jsxs(
                  "div",
                  {
                    className:
                      "bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all text-center",
                    children: [
                      s.jsx("div", {
                        className: "text-blue-900 w-12 h-12 mx-auto mb-6",
                        children: ta.cloneElement(u.icon, {
                          className: "w-12 h-12",
                        }),
                      }),
                      s.jsx("h3", {
                        className: "text-xl font-bold text-blue-900 mb-4",
                        children: u.title,
                      }),
                      s.jsx("p", {
                        className: "text-slate-600 font-light",
                        children: u.text,
                      }),
                    ],
                  },
                  r,
                ),
              ),
            }),
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-white",
          children: s.jsxs("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24",
            children: [
              s.jsxs("div", {
                className: "flex flex-col md:flex-row gap-12 items-center",
                children: [
                  s.jsxs("div", {
                    className: "md:w-1/2",
                    children: [
                      s.jsx("h2", {
                        className: "text-4xl font-serif text-blue-900 mb-6",
                        children: "Family & Generational Planning",
                      }),
                      s.jsx("p", {
                        className: "text-lg text-slate-600 leading-relaxed",
                        children:
                          "Second citizenship isn't just for you. It can extend to spouses, children, and future generations, creating a legacy of freedom and opportunity that lasts forever.",
                      }),
                    ],
                  }),
                  s.jsx("div", {
                    className: "md:w-1/2",
                    children: s.jsx(Xa, {
                      src: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=800",
                      className: "rounded-3xl shadow-xl w-full",
                      alt: "Family",
                    }),
                  }),
                ],
              }),
              s.jsxs("div", {
                className:
                  "flex flex-col md:flex-row-reverse gap-12 items-center",
                children: [
                  s.jsxs("div", {
                    className: "md:w-1/2",
                    children: [
                      s.jsx("h2", {
                        className: "text-4xl font-serif text-blue-900 mb-6",
                        children: "Business & Mobility Advantages",
                      }),
                      s.jsx("p", {
                        className: "text-lg text-slate-600 leading-relaxed",
                        children:
                          "Entrepreneurs benefit from improved banking access, business expansion into new markets, and the flexibility to travel at a moment's notice to seal the deal.",
                      }),
                    ],
                  }),
                  s.jsx("div", {
                    className: "md:w-1/2",
                    children: s.jsx(Xa, {
                      src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
                      className: "rounded-3xl shadow-xl w-full",
                      alt: "Business",
                    }),
                  }),
                ],
              }),
              s.jsxs("div", {
                className: "flex flex-col md:flex-row gap-12 items-center",
                children: [
                  s.jsxs("div", {
                    className: "md:w-1/2",
                    children: [
                      s.jsx("h2", {
                        className: "text-4xl font-serif text-blue-900 mb-6",
                        children: "Risk Diversification",
                      }),
                      s.jsx("p", {
                        className: "text-lg text-slate-600 leading-relaxed",
                        children:
                          'A second citizenship acts as the ultimate geopolitical and financial insurance. In an unpredictable world, having a "Plan B" provides peace of mind that no other asset can match.',
                      }),
                    ],
                  }),
                  s.jsx("div", {
                    className: "md:w-1/2",
                    children: s.jsx(Xa, {
                      src: "https://images.unsplash.com/photo-1616514197671-15d99ce7a6f8?auto=format&fit=crop&q=80&w=800",
                      className: "rounded-3xl shadow-xl w-full",
                      alt: "Risk Management",
                    }),
                  }),
                ],
              }),
            ],
          }),
        }),
        s.jsx("section", {
          className: "py-24 bg-blue-900 text-white text-center",
          children: s.jsxs("div", {
            className: "max-w-4xl mx-auto px-4",
            children: [
              s.jsx("h2", {
                className: "text-4xl md:text-5xl font-serif mb-8",
                children: "Secure Your Future Today",
              }),
              s.jsx("p", {
                className: "text-xl text-blue-100 mb-10 font-light",
                children:
                  "Discover how a second citizenship can transform your life and legacy.",
              }),
              s.jsx(se, {
                to: "/programs",
                className:
                  "inline-block bg-sky-600 hover:bg-sky-700 text-white px-10 py-5 rounded-full font-bold text-lg transition-all shadow-xl hover:scale-105",
                children: "Explore Your Strategic Options",
              }),
            ],
          }),
        }),
      ],
    }),
  Mg = () =>
    s.jsx("div", {
      className:
        "min-h-screen bg-[#09111E] flex flex-col justify-center py-24 px-4 sm:px-6 lg:px-8",
      children: s.jsxs(Ue, {
        className: "max-w-7xl mx-auto w-full",
        children: [
          s.jsxs("div", {
            className: "text-center max-w-3xl mx-auto space-y-6 mb-16",
            children: [
              s.jsx("span", {
                className:
                  "text-[#C5A059] font-bold text-xs uppercase tracking-widest block",
                children: "START YOUR JOURNEY",
              }),
              s.jsx("h1", {
                className:
                  "text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight",
                children: "Book a Private Consultation",
              }),
              s.jsx("p", {
                className:
                  "text-slate-400 text-base md:text-lg leading-relaxed font-light",
                children:
                  "Speak with a specialist advisor about your second citizenship or residency goals. Every advisory session is private, confidential, and customized to your unique objectives.",
              }),
            ],
          }),
          s.jsxs("div", {
            className: "grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch",
            children: [
              s.jsxs("div", {
                className:
                  "bg-[#131C31] p-8 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden group hover:border-[#C5A059]/30 transition-all duration-300 flex flex-col",
                children: [
                  s.jsx("div", {
                    className:
                      "absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none",
                  }),
                  s.jsx("div", {
                    className:
                      "w-14 h-14 rounded-2xl bg-slate-850 border border-slate-800/80 flex items-center justify-center text-[#C5A059] mb-8 group-hover:scale-110 transition-transform duration-300 shadow-inner",
                    children: s.jsx(im, { size: 24 }),
                  }),
                  s.jsx("h3", {
                    className: "text-xl font-serif text-white mb-4",
                    children: "Phone Advisory",
                  }),
                  s.jsx("p", {
                    className: "text-slate-400 text-sm font-light mb-6",
                    children:
                      "Connect with our advisory offices directly for immediate assistance.",
                  }),
                  s.jsxs("div", {
                    className:
                      "mt-auto space-y-3 pt-6 border-t border-slate-800/60",
                    children: [
                      s.jsxs("a", {
                        href: "tel:+966552442334",
                        className:
                          "flex justify-between items-center text-sm font-medium hover:text-[#C5A059] group/link transition-colors",
                        children: [
                          s.jsx("span", {
                            className: "text-slate-500",
                            children: "Saudi Arabia",
                          }),
                          s.jsx("span", {
                            className:
                              "text-white group-hover/link:text-[#C5A059] transition-colors",
                            children: "+966 55 244 2334",
                          }),
                        ],
                      }),
                      s.jsxs("a", {
                        href: "tel:+971552442334",
                        className:
                          "flex justify-between items-center text-sm font-medium hover:text-[#C5A059] group/link transition-colors",
                        children: [
                          s.jsx("span", {
                            className: "text-slate-500",
                            children: "United Arab Emirates",
                          }),
                          s.jsx("span", {
                            className:
                              "text-white group-hover/link:text-[#C5A059] transition-colors",
                            children: "+971 55 244 2334",
                          }),
                        ],
                      }),
                      s.jsxs("a", {
                        href: "tel:+442031297699",
                        className:
                          "flex justify-between items-center text-sm font-medium hover:text-[#C5A059] group/link transition-colors",
                        children: [
                          s.jsx("span", {
                            className: "text-slate-500",
                            children: "United Kingdom",
                          }),
                          s.jsx("span", {
                            className:
                              "text-white group-hover/link:text-[#C5A059] transition-colors",
                            children: "+44 20 3129 7699",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              s.jsxs("div", {
                className:
                  "bg-[#131C31] p-8 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden group hover:border-[#C5A059]/30 transition-all duration-300 flex flex-col",
                children: [
                  s.jsx("div", {
                    className:
                      "absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none",
                  }),
                  s.jsx("div", {
                    className:
                      "w-14 h-14 rounded-2xl bg-slate-850 border border-slate-800/80 flex items-center justify-center text-[#C5A059] mb-8 group-hover:scale-110 transition-transform duration-300 shadow-inner",
                    children: s.jsx(sm, { size: 24 }),
                  }),
                  s.jsx("h3", {
                    className: "text-xl font-serif text-white mb-4",
                    children: "Email Advisory",
                  }),
                  s.jsx("p", {
                    className: "text-slate-400 text-sm font-light mb-6",
                    children:
                      "Send us an inquiry and our client relations team will match you with the right advisor.",
                  }),
                  s.jsxs("div", {
                    className: "mt-auto pt-6 border-t border-slate-800/60",
                    children: [
                      s.jsx("a", {
                        href: "mailto:info@noblecitizenship.com",
                        className:
                          "block text-center bg-slate-800/40 hover:bg-[#C5A059] text-white hover:text-slate-950 font-medium py-3 rounded-xl border border-slate-700/50 hover:border-transparent transition-all duration-300 text-sm",
                        children: "info@noblecitizenship.com",
                      }),
                      s.jsx("span", {
                        className:
                          "block text-center text-slate-500 text-xs mt-3 font-light",
                        children: "Average response time: 2 hours",
                      }),
                    ],
                  }),
                ],
              }),
              s.jsxs("div", {
                className:
                  "bg-[#131C31] p-8 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden group hover:border-[#C5A059]/30 transition-all duration-300 flex flex-col",
                children: [
                  s.jsx("div", {
                    className:
                      "absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none",
                  }),
                  s.jsx("div", {
                    className:
                      "w-14 h-14 rounded-2xl bg-slate-850 border border-slate-800/80 flex items-center justify-center text-[#C5A059] mb-8 group-hover:scale-110 transition-transform duration-300 shadow-inner",
                    children: s.jsx(vg, { size: 24 }),
                  }),
                  s.jsx("h3", {
                    className: "text-xl font-serif text-white mb-4",
                    children: "Global Offices",
                  }),
                  s.jsx("p", {
                    className: "text-slate-400 text-sm font-light mb-6",
                    children:
                      "Our private offices operate in key financial hubs globally to support your needs.",
                  }),
                  s.jsxs("div", {
                    className:
                      "mt-auto space-y-3 pt-6 border-t border-slate-800/60 text-sm",
                    children: [
                      s.jsxs("div", {
                        className:
                          "flex justify-between items-center text-slate-400",
                        children: [
                          s.jsx("span", {
                            className: "text-slate-500",
                            children: "Riyadh",
                          }),
                          s.jsx("span", {
                            className: "text-white font-medium",
                            children: "Kingdom of Saudi Arabia",
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        className:
                          "flex justify-between items-center text-slate-400",
                        children: [
                          s.jsx("span", {
                            className: "text-slate-500",
                            children: "Dubai",
                          }),
                          s.jsx("span", {
                            className: "text-white font-medium",
                            children: "United Arab Emirates",
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        className:
                          "flex justify-between items-center text-slate-400",
                        children: [
                          s.jsx("span", {
                            className: "text-slate-500",
                            children: "London",
                          }),
                          s.jsx("span", {
                            className: "text-white font-medium",
                            children: "United Kingdom",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    }),
  ms = () =>
    s.jsx("div", {
      className: "hero-container pb-24 px-4 bg-gray-50 min-h-screen",
      children: s.jsxs("div", {
        className:
          "max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100",
        children: [
          s.jsx("h1", {
            className: "text-3xl font-serif text-blue-900 mb-8",
            children: "Legal Documents",
          }),
          s.jsxs("div", {
            className: "space-y-8 text-slate-600",
            children: [
              s.jsxs("section", {
                children: [
                  s.jsx("h2", {
                    className: "text-xl font-bold text-blue-800 mb-4",
                    children: "Privacy Policy",
                  }),
                  s.jsx("p", {
                    children:
                      "At Noble, we are committed to protecting your privacy and personal data. We strictly adhere to GDPR compliance and Swiss banking privacy standards. Your information is never shared with third parties without your explicit consent.",
                  }),
                ],
              }),
              s.jsxs("section", {
                children: [
                  s.jsx("h2", {
                    className: "text-xl font-bold text-blue-800 mb-4",
                    children: "Terms of Service",
                  }),
                  s.jsx("p", {
                    children:
                      "By engaging with our services, you agree to our standard terms of engagement. Detailed terms will be provided during your initial consultation.",
                  }),
                ],
              }),
              s.jsxs("section", {
                children: [
                  s.jsx("h2", {
                    className: "text-xl font-bold text-blue-800 mb-4",
                    children: "AML Policy",
                  }),
                  s.jsx("p", {
                    children:
                      "We maintain strict Anti-Money Laundering (AML) and Know Your Customer (KYC) compliance protocols in accordance with international regulations.",
                  }),
                ],
              }),
              s.jsxs("section", {
                children: [
                  s.jsx("h2", {
                    className: "text-xl font-bold text-blue-800 mb-4",
                    children: "Disclaimer",
                  }),
                  s.jsx("p", {
                    children:
                      "The information provided on this website is for general informational purposes only and does not constitute legal or financial advice. Investment citizenship programs are subject to change by respective governments.",
                  }),
                ],
              }),
              s.jsx("div", {
                className: "pt-8 border-t border-gray-100",
                children: s.jsx(se, {
                  to: "/contact",
                  className: "text-blue-800 font-bold hover:underline",
                  children: "Contact us for full legal documentation",
                }),
              }),
            ],
          }),
        ],
      }),
    }),
  _g = () =>
    s.jsxs("div", {
      className: "hero-container pb-24 text-center",
      children: [
        s.jsx("h1", {
          className: "text-4xl font-serif text-blue-900 mb-8",
          children: "Professional Services",
        }),
        s.jsx("p", {
          className: "text-slate-600 max-w-2xl mx-auto px-4",
          children:
            "Noble offers a comprehensive range of legal and strategic services for global investors. From due diligence to wealth preservation, our specialists ensure your migration is seamless and successful.",
        }),
        s.jsx("div", {
          className: "mt-12 flex justify-center",
          children: s.jsx("img", {
            src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200",
            alt: "Professional Services",
            className:
              "w-full max-w-4xl h-auto rounded-3xl shadow-2xl mx-4 object-cover",
          }),
        }),
      ],
    }),
  Og = () => {
    const u = Yt();
    return (
      A.useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
          return;
        const f = new Tv({
            duration: 1.2,
            easing: (h) => Math.min(1, 1.001 - Math.pow(2, -10 * h)),
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: !0,
            wheelMultiplier: 1,
            touchMultiplier: 2,
          }),
          o = (h) => {
            (f.raf(h), requestAnimationFrame(o));
          };
        return (
          requestAnimationFrame(o),
          () => {
            f.destroy();
          }
        );
      }, []),
      A.useEffect(() => {
        window.scrollTo(0, 0);
      }, [u.pathname]),
      s.jsxs("div", {
        className:
          "min-h-screen flex flex-col selection:bg-amber-200 selection:text-blue-900 overflow-x-hidden",
        children: [
          s.jsx(xg, {}),
          s.jsx("main", {
            className: "flex-1",
            children: s.jsxs(Yx, {
              children: [
                s.jsx(Ie, { path: "/", element: s.jsx(jg, {}) }),
                s.jsx(Ie, { path: "/about", element: s.jsx(wg, {}) }),
                s.jsx(Ie, { path: "/programs", element: s.jsx(Eg, {}) }),
                s.jsx(Ie, {
                  path: "/programs/caribbean",
                  element: s.jsx(zg, {}),
                }),
                s.jsx(Ie, { path: "/programs/:id", element: s.jsx(Ag, {}) }),
                s.jsx(Ie, { path: "/process", element: s.jsx(Tg, {}) }),
                s.jsx(Ie, {
                  path: "/advisory-philosophy",
                  element: s.jsx(Cg, {}),
                }),
                s.jsx(Ie, {
                  path: "/why-second-citizenship",
                  element: s.jsx(Rg, {}),
                }),
                s.jsx(Ie, { path: "/services", element: s.jsx(_g, {}) }),
                s.jsx(Ie, { path: "/contact", element: s.jsx(Mg, {}) }),
                s.jsx(Ie, { path: "/privacy", element: s.jsx(ms, {}) }),
                s.jsx(Ie, { path: "/terms", element: s.jsx(ms, {}) }),
                s.jsx(Ie, { path: "/aml", element: s.jsx(ms, {}) }),
                s.jsx(Ie, { path: "/disclaimer", element: s.jsx(ms, {}) }),
              ],
            }),
          }),
          s.jsx(Sg, {}),
        ],
      })
    );
  },
  um = document.getElementById("root");
if (!um) throw new Error("Could not find root element to mount to");
const Dg = Gp.createRoot(um);
Dg.render(
  s.jsx(ta.StrictMode, { children: s.jsx(ov, { children: s.jsx(Og, {}) }) }),
);
