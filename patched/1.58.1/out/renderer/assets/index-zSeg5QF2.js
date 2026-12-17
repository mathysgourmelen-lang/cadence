var jsxRuntime = { exports: {} };
var reactJsxRuntime_production = {};
var hasRequiredReactJsxRuntime_production;
function requireReactJsxRuntime_production() {
  if (hasRequiredReactJsxRuntime_production) return reactJsxRuntime_production;
  hasRequiredReactJsxRuntime_production = 1;
  var REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element"), REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment");
  function jsxProd(type, config, maybeKey) {
    var key = null;
    void 0 !== maybeKey && (key = "" + maybeKey);
    void 0 !== config.key && (key = "" + config.key);
    if ("key" in config) {
      maybeKey = {};
      for (var propName in config)
        "key" !== propName && (maybeKey[propName] = config[propName]);
    } else maybeKey = config;
    config = maybeKey.ref;
    return {
      $$typeof: REACT_ELEMENT_TYPE,
      type,
      key,
      ref: void 0 !== config ? config : null,
      props: maybeKey
    };
  }
  reactJsxRuntime_production.Fragment = REACT_FRAGMENT_TYPE;
  reactJsxRuntime_production.jsx = jsxProd;
  reactJsxRuntime_production.jsxs = jsxProd;
  return reactJsxRuntime_production;
}
var hasRequiredJsxRuntime;
function requireJsxRuntime() {
  if (hasRequiredJsxRuntime) return jsxRuntime.exports;
  hasRequiredJsxRuntime = 1;
  {
    jsxRuntime.exports = requireReactJsxRuntime_production();
  }
  return jsxRuntime.exports;
}
var jsxRuntimeExports = requireJsxRuntime();
var react = { exports: {} };
var react_production = {};
var hasRequiredReact_production;
function requireReact_production() {
  if (hasRequiredReact_production) return react_production;
  hasRequiredReact_production = 1;
  var REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = /* @__PURE__ */ Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = /* @__PURE__ */ Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = /* @__PURE__ */ Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = /* @__PURE__ */ Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = /* @__PURE__ */ Symbol.for("react.suspense"), REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo"), REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy"), MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
  function getIteratorFn(maybeIterable) {
    if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
    maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
    return "function" === typeof maybeIterable ? maybeIterable : null;
  }
  var ReactNoopUpdateQueue = {
    isMounted: function() {
      return false;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, assign = Object.assign, emptyObject = {};
  function Component(props, context, updater) {
    this.props = props;
    this.context = context;
    this.refs = emptyObject;
    this.updater = updater || ReactNoopUpdateQueue;
  }
  Component.prototype.isReactComponent = {};
  Component.prototype.setState = function(partialState, callback) {
    if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, partialState, callback, "setState");
  };
  Component.prototype.forceUpdate = function(callback) {
    this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
  };
  function ComponentDummy() {
  }
  ComponentDummy.prototype = Component.prototype;
  function PureComponent(props, context, updater) {
    this.props = props;
    this.context = context;
    this.refs = emptyObject;
    this.updater = updater || ReactNoopUpdateQueue;
  }
  var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
  pureComponentPrototype.constructor = PureComponent;
  assign(pureComponentPrototype, Component.prototype);
  pureComponentPrototype.isPureReactComponent = true;
  var isArrayImpl = Array.isArray, ReactSharedInternals = { H: null, A: null, T: null, S: null, V: null }, hasOwnProperty = Object.prototype.hasOwnProperty;
  function ReactElement(type, key, self, source, owner, props) {
    self = props.ref;
    return {
      $$typeof: REACT_ELEMENT_TYPE,
      type,
      key,
      ref: void 0 !== self ? self : null,
      props
    };
  }
  function cloneAndReplaceKey(oldElement, newKey) {
    return ReactElement(
      oldElement.type,
      newKey,
      void 0,
      void 0,
      void 0,
      oldElement.props
    );
  }
  function isValidElement(object) {
    return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
  }
  function escape(key) {
    var escaperLookup = { "=": "=0", ":": "=2" };
    return "$" + key.replace(/[=:]/g, function(match) {
      return escaperLookup[match];
    });
  }
  var userProvidedKeyEscapeRegex = /\/+/g;
  function getElementKey(element, index) {
    return "object" === typeof element && null !== element && null != element.key ? escape("" + element.key) : index.toString(36);
  }
  function noop$1() {
  }
  function resolveThenable(thenable) {
    switch (thenable.status) {
      case "fulfilled":
        return thenable.value;
      case "rejected":
        throw thenable.reason;
      default:
        switch ("string" === typeof thenable.status ? thenable.then(noop$1, noop$1) : (thenable.status = "pending", thenable.then(
          function(fulfilledValue) {
            "pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
          },
          function(error) {
            "pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
          }
        )), thenable.status) {
          case "fulfilled":
            return thenable.value;
          case "rejected":
            throw thenable.reason;
        }
    }
    throw thenable;
  }
  function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
    var type = typeof children;
    if ("undefined" === type || "boolean" === type) children = null;
    var invokeCallback = false;
    if (null === children) invokeCallback = true;
    else
      switch (type) {
        case "bigint":
        case "string":
        case "number":
          invokeCallback = true;
          break;
        case "object":
          switch (children.$$typeof) {
            case REACT_ELEMENT_TYPE:
            case REACT_PORTAL_TYPE:
              invokeCallback = true;
              break;
            case REACT_LAZY_TYPE:
              return invokeCallback = children._init, mapIntoArray(
                invokeCallback(children._payload),
                array,
                escapedPrefix,
                nameSoFar,
                callback
              );
          }
      }
    if (invokeCallback)
      return callback = callback(children), invokeCallback = "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", null != invokeCallback && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
        return c;
      })) : null != callback && (isValidElement(callback) && (callback = cloneAndReplaceKey(
        callback,
        escapedPrefix + (null == callback.key || children && children.key === callback.key ? "" : ("" + callback.key).replace(
          userProvidedKeyEscapeRegex,
          "$&/"
        ) + "/") + invokeCallback
      )), array.push(callback)), 1;
    invokeCallback = 0;
    var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
    if (isArrayImpl(children))
      for (var i = 0; i < children.length; i++)
        nameSoFar = children[i], type = nextNamePrefix + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(
          nameSoFar,
          array,
          escapedPrefix,
          type,
          callback
        );
    else if (i = getIteratorFn(children), "function" === typeof i)
      for (children = i.call(children), i = 0; !(nameSoFar = children.next()).done; )
        nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(
          nameSoFar,
          array,
          escapedPrefix,
          type,
          callback
        );
    else if ("object" === type) {
      if ("function" === typeof children.then)
        return mapIntoArray(
          resolveThenable(children),
          array,
          escapedPrefix,
          nameSoFar,
          callback
        );
      array = String(children);
      throw Error(
        "Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return invokeCallback;
  }
  function mapChildren(children, func, context) {
    if (null == children) return children;
    var result = [], count = 0;
    mapIntoArray(children, result, "", "", function(child) {
      return func.call(context, child, count++);
    });
    return result;
  }
  function lazyInitializer(payload) {
    if (-1 === payload._status) {
      var ctor = payload._result;
      ctor = ctor();
      ctor.then(
        function(moduleObject) {
          if (0 === payload._status || -1 === payload._status)
            payload._status = 1, payload._result = moduleObject;
        },
        function(error) {
          if (0 === payload._status || -1 === payload._status)
            payload._status = 2, payload._result = error;
        }
      );
      -1 === payload._status && (payload._status = 0, payload._result = ctor);
    }
    if (1 === payload._status) return payload._result.default;
    throw payload._result;
  }
  var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
    if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
      var event = new window.ErrorEvent("error", {
        bubbles: true,
        cancelable: true,
        message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
        error
      });
      if (!window.dispatchEvent(event)) return;
    } else if ("object" === typeof process && "function" === typeof process.emit) {
      process.emit("uncaughtException", error);
      return;
    }
    console.error(error);
  };
  function noop() {
  }
  react_production.Children = {
    map: mapChildren,
    forEach: function(children, forEachFunc, forEachContext) {
      mapChildren(
        children,
        function() {
          forEachFunc.apply(this, arguments);
        },
        forEachContext
      );
    },
    count: function(children) {
      var n = 0;
      mapChildren(children, function() {
        n++;
      });
      return n;
    },
    toArray: function(children) {
      return mapChildren(children, function(child) {
        return child;
      }) || [];
    },
    only: function(children) {
      if (!isValidElement(children))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return children;
    }
  };
  react_production.Component = Component;
  react_production.Fragment = REACT_FRAGMENT_TYPE;
  react_production.Profiler = REACT_PROFILER_TYPE;
  react_production.PureComponent = PureComponent;
  react_production.StrictMode = REACT_STRICT_MODE_TYPE;
  react_production.Suspense = REACT_SUSPENSE_TYPE;
  react_production.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
  react_production.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(size) {
      return ReactSharedInternals.H.useMemoCache(size);
    }
  };
  react_production.cache = function(fn) {
    return function() {
      return fn.apply(null, arguments);
    };
  };
  react_production.cloneElement = function(element, config, children) {
    if (null === element || void 0 === element)
      throw Error(
        "The argument must be a React element, but you passed " + element + "."
      );
    var props = assign({}, element.props), key = element.key, owner = void 0;
    if (null != config)
      for (propName in void 0 !== config.ref && (owner = void 0), void 0 !== config.key && (key = "" + config.key), config)
        !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
    var propName = arguments.length - 2;
    if (1 === propName) props.children = children;
    else if (1 < propName) {
      for (var childArray = Array(propName), i = 0; i < propName; i++)
        childArray[i] = arguments[i + 2];
      props.children = childArray;
    }
    return ReactElement(element.type, key, void 0, void 0, owner, props);
  };
  react_production.createContext = function(defaultValue) {
    defaultValue = {
      $$typeof: REACT_CONTEXT_TYPE,
      _currentValue: defaultValue,
      _currentValue2: defaultValue,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    };
    defaultValue.Provider = defaultValue;
    defaultValue.Consumer = {
      $$typeof: REACT_CONSUMER_TYPE,
      _context: defaultValue
    };
    return defaultValue;
  };
  react_production.createElement = function(type, config, children) {
    var propName, props = {}, key = null;
    if (null != config)
      for (propName in void 0 !== config.key && (key = "" + config.key), config)
        hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (props[propName] = config[propName]);
    var childrenLength = arguments.length - 2;
    if (1 === childrenLength) props.children = children;
    else if (1 < childrenLength) {
      for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++)
        childArray[i] = arguments[i + 2];
      props.children = childArray;
    }
    if (type && type.defaultProps)
      for (propName in childrenLength = type.defaultProps, childrenLength)
        void 0 === props[propName] && (props[propName] = childrenLength[propName]);
    return ReactElement(type, key, void 0, void 0, null, props);
  };
  react_production.createRef = function() {
    return { current: null };
  };
  react_production.forwardRef = function(render) {
    return { $$typeof: REACT_FORWARD_REF_TYPE, render };
  };
  react_production.isValidElement = isValidElement;
  react_production.lazy = function(ctor) {
    return {
      $$typeof: REACT_LAZY_TYPE,
      _payload: { _status: -1, _result: ctor },
      _init: lazyInitializer
    };
  };
  react_production.memo = function(type, compare) {
    return {
      $$typeof: REACT_MEMO_TYPE,
      type,
      compare: void 0 === compare ? null : compare
    };
  };
  react_production.startTransition = function(scope) {
    var prevTransition = ReactSharedInternals.T, currentTransition = {};
    ReactSharedInternals.T = currentTransition;
    try {
      var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
      null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
      "object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
    } catch (error) {
      reportGlobalError(error);
    } finally {
      ReactSharedInternals.T = prevTransition;
    }
  };
  react_production.unstable_useCacheRefresh = function() {
    return ReactSharedInternals.H.useCacheRefresh();
  };
  react_production.use = function(usable) {
    return ReactSharedInternals.H.use(usable);
  };
  react_production.useActionState = function(action, initialState, permalink) {
    return ReactSharedInternals.H.useActionState(action, initialState, permalink);
  };
  react_production.useCallback = function(callback, deps) {
    return ReactSharedInternals.H.useCallback(callback, deps);
  };
  react_production.useContext = function(Context) {
    return ReactSharedInternals.H.useContext(Context);
  };
  react_production.useDebugValue = function() {
  };
  react_production.useDeferredValue = function(value, initialValue) {
    return ReactSharedInternals.H.useDeferredValue(value, initialValue);
  };
  react_production.useEffect = function(create, createDeps, update) {
    var dispatcher = ReactSharedInternals.H;
    if ("function" === typeof update)
      throw Error(
        "useEffect CRUD overload is not enabled in this build of React."
      );
    return dispatcher.useEffect(create, createDeps);
  };
  react_production.useId = function() {
    return ReactSharedInternals.H.useId();
  };
  react_production.useImperativeHandle = function(ref, create, deps) {
    return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
  };
  react_production.useInsertionEffect = function(create, deps) {
    return ReactSharedInternals.H.useInsertionEffect(create, deps);
  };
  react_production.useLayoutEffect = function(create, deps) {
    return ReactSharedInternals.H.useLayoutEffect(create, deps);
  };
  react_production.useMemo = function(create, deps) {
    return ReactSharedInternals.H.useMemo(create, deps);
  };
  react_production.useOptimistic = function(passthrough, reducer) {
    return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
  };
  react_production.useReducer = function(reducer, initialArg, init) {
    return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
  };
  react_production.useRef = function(initialValue) {
    return ReactSharedInternals.H.useRef(initialValue);
  };
  react_production.useState = function(initialState) {
    return ReactSharedInternals.H.useState(initialState);
  };
  react_production.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
    return ReactSharedInternals.H.useSyncExternalStore(
      subscribe,
      getSnapshot,
      getServerSnapshot
    );
  };
  react_production.useTransition = function() {
    return ReactSharedInternals.H.useTransition();
  };
  react_production.version = "19.1.1";
  return react_production;
}
var hasRequiredReact;
function requireReact() {
  if (hasRequiredReact) return react.exports;
  hasRequiredReact = 1;
  {
    react.exports = requireReact_production();
  }
  return react.exports;
}
var reactExports = requireReact();
var client = { exports: {} };
var reactDomClient_production = {};
var scheduler = { exports: {} };
var scheduler_production = {};
var hasRequiredScheduler_production;
function requireScheduler_production() {
  if (hasRequiredScheduler_production) return scheduler_production;
  hasRequiredScheduler_production = 1;
  (function(exports) {
    function push(heap, node) {
      var index = heap.length;
      heap.push(node);
      a: for (; 0 < index; ) {
        var parentIndex = index - 1 >>> 1, parent = heap[parentIndex];
        if (0 < compare(parent, node))
          heap[parentIndex] = node, heap[index] = parent, index = parentIndex;
        else break a;
      }
    }
    function peek(heap) {
      return 0 === heap.length ? null : heap[0];
    }
    function pop(heap) {
      if (0 === heap.length) return null;
      var first = heap[0], last = heap.pop();
      if (last !== first) {
        heap[0] = last;
        a: for (var index = 0, length = heap.length, halfLength = length >>> 1; index < halfLength; ) {
          var leftIndex = 2 * (index + 1) - 1, left = heap[leftIndex], rightIndex = leftIndex + 1, right = heap[rightIndex];
          if (0 > compare(left, last))
            rightIndex < length && 0 > compare(right, left) ? (heap[index] = right, heap[rightIndex] = last, index = rightIndex) : (heap[index] = left, heap[leftIndex] = last, index = leftIndex);
          else if (rightIndex < length && 0 > compare(right, last))
            heap[index] = right, heap[rightIndex] = last, index = rightIndex;
          else break a;
        }
      }
      return first;
    }
    function compare(a, b) {
      var diff = a.sortIndex - b.sortIndex;
      return 0 !== diff ? diff : a.id - b.id;
    }
    exports.unstable_now = void 0;
    if ("object" === typeof performance && "function" === typeof performance.now) {
      var localPerformance = performance;
      exports.unstable_now = function() {
        return localPerformance.now();
      };
    } else {
      var localDate = Date, initialTime = localDate.now();
      exports.unstable_now = function() {
        return localDate.now() - initialTime;
      };
    }
    var taskQueue = [], timerQueue = [], taskIdCounter = 1, currentTask = null, currentPriorityLevel = 3, isPerformingWork = false, isHostCallbackScheduled = false, isHostTimeoutScheduled = false, needsPaint = false, localSetTimeout = "function" === typeof setTimeout ? setTimeout : null, localClearTimeout = "function" === typeof clearTimeout ? clearTimeout : null, localSetImmediate = "undefined" !== typeof setImmediate ? setImmediate : null;
    function advanceTimers(currentTime) {
      for (var timer = peek(timerQueue); null !== timer; ) {
        if (null === timer.callback) pop(timerQueue);
        else if (timer.startTime <= currentTime)
          pop(timerQueue), timer.sortIndex = timer.expirationTime, push(taskQueue, timer);
        else break;
        timer = peek(timerQueue);
      }
    }
    function handleTimeout(currentTime) {
      isHostTimeoutScheduled = false;
      advanceTimers(currentTime);
      if (!isHostCallbackScheduled)
        if (null !== peek(taskQueue))
          isHostCallbackScheduled = true, isMessageLoopRunning || (isMessageLoopRunning = true, schedulePerformWorkUntilDeadline());
        else {
          var firstTimer = peek(timerQueue);
          null !== firstTimer && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
        }
    }
    var isMessageLoopRunning = false, taskTimeoutID = -1, frameInterval = 5, startTime = -1;
    function shouldYieldToHost() {
      return needsPaint ? true : exports.unstable_now() - startTime < frameInterval ? false : true;
    }
    function performWorkUntilDeadline() {
      needsPaint = false;
      if (isMessageLoopRunning) {
        var currentTime = exports.unstable_now();
        startTime = currentTime;
        var hasMoreWork = true;
        try {
          a: {
            isHostCallbackScheduled = false;
            isHostTimeoutScheduled && (isHostTimeoutScheduled = false, localClearTimeout(taskTimeoutID), taskTimeoutID = -1);
            isPerformingWork = true;
            var previousPriorityLevel = currentPriorityLevel;
            try {
              b: {
                advanceTimers(currentTime);
                for (currentTask = peek(taskQueue); null !== currentTask && !(currentTask.expirationTime > currentTime && shouldYieldToHost()); ) {
                  var callback = currentTask.callback;
                  if ("function" === typeof callback) {
                    currentTask.callback = null;
                    currentPriorityLevel = currentTask.priorityLevel;
                    var continuationCallback = callback(
                      currentTask.expirationTime <= currentTime
                    );
                    currentTime = exports.unstable_now();
                    if ("function" === typeof continuationCallback) {
                      currentTask.callback = continuationCallback;
                      advanceTimers(currentTime);
                      hasMoreWork = true;
                      break b;
                    }
                    currentTask === peek(taskQueue) && pop(taskQueue);
                    advanceTimers(currentTime);
                  } else pop(taskQueue);
                  currentTask = peek(taskQueue);
                }
                if (null !== currentTask) hasMoreWork = true;
                else {
                  var firstTimer = peek(timerQueue);
                  null !== firstTimer && requestHostTimeout(
                    handleTimeout,
                    firstTimer.startTime - currentTime
                  );
                  hasMoreWork = false;
                }
              }
              break a;
            } finally {
              currentTask = null, currentPriorityLevel = previousPriorityLevel, isPerformingWork = false;
            }
            hasMoreWork = void 0;
          }
        } finally {
          hasMoreWork ? schedulePerformWorkUntilDeadline() : isMessageLoopRunning = false;
        }
      }
    }
    var schedulePerformWorkUntilDeadline;
    if ("function" === typeof localSetImmediate)
      schedulePerformWorkUntilDeadline = function() {
        localSetImmediate(performWorkUntilDeadline);
      };
    else if ("undefined" !== typeof MessageChannel) {
      var channel = new MessageChannel(), port = channel.port2;
      channel.port1.onmessage = performWorkUntilDeadline;
      schedulePerformWorkUntilDeadline = function() {
        port.postMessage(null);
      };
    } else
      schedulePerformWorkUntilDeadline = function() {
        localSetTimeout(performWorkUntilDeadline, 0);
      };
    function requestHostTimeout(callback, ms) {
      taskTimeoutID = localSetTimeout(function() {
        callback(exports.unstable_now());
      }, ms);
    }
    exports.unstable_IdlePriority = 5;
    exports.unstable_ImmediatePriority = 1;
    exports.unstable_LowPriority = 4;
    exports.unstable_NormalPriority = 3;
    exports.unstable_Profiling = null;
    exports.unstable_UserBlockingPriority = 2;
    exports.unstable_cancelCallback = function(task) {
      task.callback = null;
    };
    exports.unstable_forceFrameRate = function(fps) {
      0 > fps || 125 < fps ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : frameInterval = 0 < fps ? Math.floor(1e3 / fps) : 5;
    };
    exports.unstable_getCurrentPriorityLevel = function() {
      return currentPriorityLevel;
    };
    exports.unstable_next = function(eventHandler) {
      switch (currentPriorityLevel) {
        case 1:
        case 2:
        case 3:
          var priorityLevel = 3;
          break;
        default:
          priorityLevel = currentPriorityLevel;
      }
      var previousPriorityLevel = currentPriorityLevel;
      currentPriorityLevel = priorityLevel;
      try {
        return eventHandler();
      } finally {
        currentPriorityLevel = previousPriorityLevel;
      }
    };
    exports.unstable_requestPaint = function() {
      needsPaint = true;
    };
    exports.unstable_runWithPriority = function(priorityLevel, eventHandler) {
      switch (priorityLevel) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          priorityLevel = 3;
      }
      var previousPriorityLevel = currentPriorityLevel;
      currentPriorityLevel = priorityLevel;
      try {
        return eventHandler();
      } finally {
        currentPriorityLevel = previousPriorityLevel;
      }
    };
    exports.unstable_scheduleCallback = function(priorityLevel, callback, options) {
      var currentTime = exports.unstable_now();
      "object" === typeof options && null !== options ? (options = options.delay, options = "number" === typeof options && 0 < options ? currentTime + options : currentTime) : options = currentTime;
      switch (priorityLevel) {
        case 1:
          var timeout = -1;
          break;
        case 2:
          timeout = 250;
          break;
        case 5:
          timeout = 1073741823;
          break;
        case 4:
          timeout = 1e4;
          break;
        default:
          timeout = 5e3;
      }
      timeout = options + timeout;
      priorityLevel = {
        id: taskIdCounter++,
        callback,
        priorityLevel,
        startTime: options,
        expirationTime: timeout,
        sortIndex: -1
      };
      options > currentTime ? (priorityLevel.sortIndex = options, push(timerQueue, priorityLevel), null === peek(taskQueue) && priorityLevel === peek(timerQueue) && (isHostTimeoutScheduled ? (localClearTimeout(taskTimeoutID), taskTimeoutID = -1) : isHostTimeoutScheduled = true, requestHostTimeout(handleTimeout, options - currentTime))) : (priorityLevel.sortIndex = timeout, push(taskQueue, priorityLevel), isHostCallbackScheduled || isPerformingWork || (isHostCallbackScheduled = true, isMessageLoopRunning || (isMessageLoopRunning = true, schedulePerformWorkUntilDeadline())));
      return priorityLevel;
    };
    exports.unstable_shouldYield = shouldYieldToHost;
    exports.unstable_wrapCallback = function(callback) {
      var parentPriorityLevel = currentPriorityLevel;
      return function() {
        var previousPriorityLevel = currentPriorityLevel;
        currentPriorityLevel = parentPriorityLevel;
        try {
          return callback.apply(this, arguments);
        } finally {
          currentPriorityLevel = previousPriorityLevel;
        }
      };
    };
  })(scheduler_production);
  return scheduler_production;
}
var hasRequiredScheduler;
function requireScheduler() {
  if (hasRequiredScheduler) return scheduler.exports;
  hasRequiredScheduler = 1;
  {
    scheduler.exports = requireScheduler_production();
  }
  return scheduler.exports;
}
var reactDom = { exports: {} };
var reactDom_production = {};
var hasRequiredReactDom_production;
function requireReactDom_production() {
  if (hasRequiredReactDom_production) return reactDom_production;
  hasRequiredReactDom_production = 1;
  var React = requireReact();
  function formatProdErrorMessage(code) {
    var url = "https://react.dev/errors/" + code;
    if (1 < arguments.length) {
      url += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var i = 2; i < arguments.length; i++)
        url += "&args[]=" + encodeURIComponent(arguments[i]);
    }
    return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function noop() {
  }
  var Internals = {
    d: {
      f: noop,
      r: function() {
        throw Error(formatProdErrorMessage(522));
      },
      D: noop,
      C: noop,
      L: noop,
      m: noop,
      X: noop,
      S: noop,
      M: noop
    },
    p: 0,
    findDOMNode: null
  }, REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal");
  function createPortal$1(children, containerInfo, implementation) {
    var key = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
    return {
      $$typeof: REACT_PORTAL_TYPE,
      key: null == key ? null : "" + key,
      children,
      containerInfo,
      implementation
    };
  }
  var ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function getCrossOriginStringAs(as, input) {
    if ("font" === as) return "";
    if ("string" === typeof input)
      return "use-credentials" === input ? input : "";
  }
  reactDom_production.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Internals;
  reactDom_production.createPortal = function(children, container) {
    var key = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
    if (!container || 1 !== container.nodeType && 9 !== container.nodeType && 11 !== container.nodeType)
      throw Error(formatProdErrorMessage(299));
    return createPortal$1(children, container, null, key);
  };
  reactDom_production.flushSync = function(fn) {
    var previousTransition = ReactSharedInternals.T, previousUpdatePriority = Internals.p;
    try {
      if (ReactSharedInternals.T = null, Internals.p = 2, fn) return fn();
    } finally {
      ReactSharedInternals.T = previousTransition, Internals.p = previousUpdatePriority, Internals.d.f();
    }
  };
  reactDom_production.preconnect = function(href, options) {
    "string" === typeof href && (options ? (options = options.crossOrigin, options = "string" === typeof options ? "use-credentials" === options ? options : "" : void 0) : options = null, Internals.d.C(href, options));
  };
  reactDom_production.prefetchDNS = function(href) {
    "string" === typeof href && Internals.d.D(href);
  };
  reactDom_production.preinit = function(href, options) {
    if ("string" === typeof href && options && "string" === typeof options.as) {
      var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin), integrity = "string" === typeof options.integrity ? options.integrity : void 0, fetchPriority = "string" === typeof options.fetchPriority ? options.fetchPriority : void 0;
      "style" === as ? Internals.d.S(
        href,
        "string" === typeof options.precedence ? options.precedence : void 0,
        {
          crossOrigin,
          integrity,
          fetchPriority
        }
      ) : "script" === as && Internals.d.X(href, {
        crossOrigin,
        integrity,
        fetchPriority,
        nonce: "string" === typeof options.nonce ? options.nonce : void 0
      });
    }
  };
  reactDom_production.preinitModule = function(href, options) {
    if ("string" === typeof href)
      if ("object" === typeof options && null !== options) {
        if (null == options.as || "script" === options.as) {
          var crossOrigin = getCrossOriginStringAs(
            options.as,
            options.crossOrigin
          );
          Internals.d.M(href, {
            crossOrigin,
            integrity: "string" === typeof options.integrity ? options.integrity : void 0,
            nonce: "string" === typeof options.nonce ? options.nonce : void 0
          });
        }
      } else null == options && Internals.d.M(href);
  };
  reactDom_production.preload = function(href, options) {
    if ("string" === typeof href && "object" === typeof options && null !== options && "string" === typeof options.as) {
      var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin);
      Internals.d.L(href, as, {
        crossOrigin,
        integrity: "string" === typeof options.integrity ? options.integrity : void 0,
        nonce: "string" === typeof options.nonce ? options.nonce : void 0,
        type: "string" === typeof options.type ? options.type : void 0,
        fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0,
        referrerPolicy: "string" === typeof options.referrerPolicy ? options.referrerPolicy : void 0,
        imageSrcSet: "string" === typeof options.imageSrcSet ? options.imageSrcSet : void 0,
        imageSizes: "string" === typeof options.imageSizes ? options.imageSizes : void 0,
        media: "string" === typeof options.media ? options.media : void 0
      });
    }
  };
  reactDom_production.preloadModule = function(href, options) {
    if ("string" === typeof href)
      if (options) {
        var crossOrigin = getCrossOriginStringAs(options.as, options.crossOrigin);
        Internals.d.m(href, {
          as: "string" === typeof options.as && "script" !== options.as ? options.as : void 0,
          crossOrigin,
          integrity: "string" === typeof options.integrity ? options.integrity : void 0
        });
      } else Internals.d.m(href);
  };
  reactDom_production.requestFormReset = function(form) {
    Internals.d.r(form);
  };
  reactDom_production.unstable_batchedUpdates = function(fn, a) {
    return fn(a);
  };
  reactDom_production.useFormState = function(action, initialState, permalink) {
    return ReactSharedInternals.H.useFormState(action, initialState, permalink);
  };
  reactDom_production.useFormStatus = function() {
    return ReactSharedInternals.H.useHostTransitionStatus();
  };
  reactDom_production.version = "19.1.1";
  return reactDom_production;
}
var hasRequiredReactDom;
function requireReactDom() {
  if (hasRequiredReactDom) return reactDom.exports;
  hasRequiredReactDom = 1;
  function checkDCE() {
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
      return;
    }
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
    } catch (err) {
      console.error(err);
    }
  }
  {
    checkDCE();
    reactDom.exports = requireReactDom_production();
  }
  return reactDom.exports;
}
var hasRequiredReactDomClient_production;
function requireReactDomClient_production() {
  if (hasRequiredReactDomClient_production) return reactDomClient_production;
  hasRequiredReactDomClient_production = 1;
  var Scheduler = requireScheduler(), React = requireReact(), ReactDOM = requireReactDom();
  function formatProdErrorMessage(code) {
    var url = "https://react.dev/errors/" + code;
    if (1 < arguments.length) {
      url += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var i = 2; i < arguments.length; i++)
        url += "&args[]=" + encodeURIComponent(arguments[i]);
    }
    return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function isValidContainer(node) {
    return !(!node || 1 !== node.nodeType && 9 !== node.nodeType && 11 !== node.nodeType);
  }
  function getNearestMountedFiber(fiber) {
    var node = fiber, nearestMounted = fiber;
    if (fiber.alternate) for (; node.return; ) node = node.return;
    else {
      fiber = node;
      do
        node = fiber, 0 !== (node.flags & 4098) && (nearestMounted = node.return), fiber = node.return;
      while (fiber);
    }
    return 3 === node.tag ? nearestMounted : null;
  }
  function getSuspenseInstanceFromFiber(fiber) {
    if (13 === fiber.tag) {
      var suspenseState = fiber.memoizedState;
      null === suspenseState && (fiber = fiber.alternate, null !== fiber && (suspenseState = fiber.memoizedState));
      if (null !== suspenseState) return suspenseState.dehydrated;
    }
    return null;
  }
  function assertIsMounted(fiber) {
    if (getNearestMountedFiber(fiber) !== fiber)
      throw Error(formatProdErrorMessage(188));
  }
  function findCurrentFiberUsingSlowPath(fiber) {
    var alternate = fiber.alternate;
    if (!alternate) {
      alternate = getNearestMountedFiber(fiber);
      if (null === alternate) throw Error(formatProdErrorMessage(188));
      return alternate !== fiber ? null : fiber;
    }
    for (var a = fiber, b = alternate; ; ) {
      var parentA = a.return;
      if (null === parentA) break;
      var parentB = parentA.alternate;
      if (null === parentB) {
        b = parentA.return;
        if (null !== b) {
          a = b;
          continue;
        }
        break;
      }
      if (parentA.child === parentB.child) {
        for (parentB = parentA.child; parentB; ) {
          if (parentB === a) return assertIsMounted(parentA), fiber;
          if (parentB === b) return assertIsMounted(parentA), alternate;
          parentB = parentB.sibling;
        }
        throw Error(formatProdErrorMessage(188));
      }
      if (a.return !== b.return) a = parentA, b = parentB;
      else {
        for (var didFindChild = false, child$0 = parentA.child; child$0; ) {
          if (child$0 === a) {
            didFindChild = true;
            a = parentA;
            b = parentB;
            break;
          }
          if (child$0 === b) {
            didFindChild = true;
            b = parentA;
            a = parentB;
            break;
          }
          child$0 = child$0.sibling;
        }
        if (!didFindChild) {
          for (child$0 = parentB.child; child$0; ) {
            if (child$0 === a) {
              didFindChild = true;
              a = parentB;
              b = parentA;
              break;
            }
            if (child$0 === b) {
              didFindChild = true;
              b = parentB;
              a = parentA;
              break;
            }
            child$0 = child$0.sibling;
          }
          if (!didFindChild) throw Error(formatProdErrorMessage(189));
        }
      }
      if (a.alternate !== b) throw Error(formatProdErrorMessage(190));
    }
    if (3 !== a.tag) throw Error(formatProdErrorMessage(188));
    return a.stateNode.current === a ? fiber : alternate;
  }
  function findCurrentHostFiberImpl(node) {
    var tag = node.tag;
    if (5 === tag || 26 === tag || 27 === tag || 6 === tag) return node;
    for (node = node.child; null !== node; ) {
      tag = findCurrentHostFiberImpl(node);
      if (null !== tag) return tag;
      node = node.sibling;
    }
    return null;
  }
  var assign = Object.assign, REACT_LEGACY_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.element"), REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = /* @__PURE__ */ Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = /* @__PURE__ */ Symbol.for("react.profiler"), REACT_PROVIDER_TYPE = /* @__PURE__ */ Symbol.for("react.provider"), REACT_CONSUMER_TYPE = /* @__PURE__ */ Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = /* @__PURE__ */ Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = /* @__PURE__ */ Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = /* @__PURE__ */ Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo"), REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy");
  var REACT_ACTIVITY_TYPE = /* @__PURE__ */ Symbol.for("react.activity");
  var REACT_MEMO_CACHE_SENTINEL = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel");
  var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
  function getIteratorFn(maybeIterable) {
    if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
    maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
    return "function" === typeof maybeIterable ? maybeIterable : null;
  }
  var REACT_CLIENT_REFERENCE = /* @__PURE__ */ Symbol.for("react.client.reference");
  function getComponentNameFromType(type) {
    if (null == type) return null;
    if ("function" === typeof type)
      return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
    if ("string" === typeof type) return type;
    switch (type) {
      case REACT_FRAGMENT_TYPE:
        return "Fragment";
      case REACT_PROFILER_TYPE:
        return "Profiler";
      case REACT_STRICT_MODE_TYPE:
        return "StrictMode";
      case REACT_SUSPENSE_TYPE:
        return "Suspense";
      case REACT_SUSPENSE_LIST_TYPE:
        return "SuspenseList";
      case REACT_ACTIVITY_TYPE:
        return "Activity";
    }
    if ("object" === typeof type)
      switch (type.$$typeof) {
        case REACT_PORTAL_TYPE:
          return "Portal";
        case REACT_CONTEXT_TYPE:
          return (type.displayName || "Context") + ".Provider";
        case REACT_CONSUMER_TYPE:
          return (type._context.displayName || "Context") + ".Consumer";
        case REACT_FORWARD_REF_TYPE:
          var innerType = type.render;
          type = type.displayName;
          type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
          return type;
        case REACT_MEMO_TYPE:
          return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
        case REACT_LAZY_TYPE:
          innerType = type._payload;
          type = type._init;
          try {
            return getComponentNameFromType(type(innerType));
          } catch (x) {
          }
      }
    return null;
  }
  var isArrayImpl = Array.isArray, ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ReactDOMSharedInternals = ReactDOM.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, sharedNotPendingObject = {
    pending: false,
    data: null,
    method: null,
    action: null
  }, valueStack = [], index = -1;
  function createCursor(defaultValue) {
    return { current: defaultValue };
  }
  function pop(cursor) {
    0 > index || (cursor.current = valueStack[index], valueStack[index] = null, index--);
  }
  function push(cursor, value) {
    index++;
    valueStack[index] = cursor.current;
    cursor.current = value;
  }
  var contextStackCursor = createCursor(null), contextFiberStackCursor = createCursor(null), rootInstanceStackCursor = createCursor(null), hostTransitionProviderCursor = createCursor(null);
  function pushHostContainer(fiber, nextRootInstance) {
    push(rootInstanceStackCursor, nextRootInstance);
    push(contextFiberStackCursor, fiber);
    push(contextStackCursor, null);
    switch (nextRootInstance.nodeType) {
      case 9:
      case 11:
        fiber = (fiber = nextRootInstance.documentElement) ? (fiber = fiber.namespaceURI) ? getOwnHostContext(fiber) : 0 : 0;
        break;
      default:
        if (fiber = nextRootInstance.tagName, nextRootInstance = nextRootInstance.namespaceURI)
          nextRootInstance = getOwnHostContext(nextRootInstance), fiber = getChildHostContextProd(nextRootInstance, fiber);
        else
          switch (fiber) {
            case "svg":
              fiber = 1;
              break;
            case "math":
              fiber = 2;
              break;
            default:
              fiber = 0;
          }
    }
    pop(contextStackCursor);
    push(contextStackCursor, fiber);
  }
  function popHostContainer() {
    pop(contextStackCursor);
    pop(contextFiberStackCursor);
    pop(rootInstanceStackCursor);
  }
  function pushHostContext(fiber) {
    null !== fiber.memoizedState && push(hostTransitionProviderCursor, fiber);
    var context = contextStackCursor.current;
    var JSCompiler_inline_result = getChildHostContextProd(context, fiber.type);
    context !== JSCompiler_inline_result && (push(contextFiberStackCursor, fiber), push(contextStackCursor, JSCompiler_inline_result));
  }
  function popHostContext(fiber) {
    contextFiberStackCursor.current === fiber && (pop(contextStackCursor), pop(contextFiberStackCursor));
    hostTransitionProviderCursor.current === fiber && (pop(hostTransitionProviderCursor), HostTransitionContext._currentValue = sharedNotPendingObject);
  }
  var hasOwnProperty = Object.prototype.hasOwnProperty, scheduleCallback$3 = Scheduler.unstable_scheduleCallback, cancelCallback$1 = Scheduler.unstable_cancelCallback, shouldYield = Scheduler.unstable_shouldYield, requestPaint = Scheduler.unstable_requestPaint, now = Scheduler.unstable_now, getCurrentPriorityLevel = Scheduler.unstable_getCurrentPriorityLevel, ImmediatePriority = Scheduler.unstable_ImmediatePriority, UserBlockingPriority = Scheduler.unstable_UserBlockingPriority, NormalPriority$1 = Scheduler.unstable_NormalPriority, LowPriority = Scheduler.unstable_LowPriority, IdlePriority = Scheduler.unstable_IdlePriority, log$1 = Scheduler.log, unstable_setDisableYieldValue = Scheduler.unstable_setDisableYieldValue, rendererID = null, injectedHook = null;
  function setIsStrictModeForDevtools(newIsStrictMode) {
    "function" === typeof log$1 && unstable_setDisableYieldValue(newIsStrictMode);
    if (injectedHook && "function" === typeof injectedHook.setStrictMode)
      try {
        injectedHook.setStrictMode(rendererID, newIsStrictMode);
      } catch (err) {
      }
  }
  var clz32 = Math.clz32 ? Math.clz32 : clz32Fallback, log = Math.log, LN2 = Math.LN2;
  function clz32Fallback(x) {
    x >>>= 0;
    return 0 === x ? 32 : 31 - (log(x) / LN2 | 0) | 0;
  }
  var nextTransitionLane = 256, nextRetryLane = 4194304;
  function getHighestPriorityLanes(lanes) {
    var pendingSyncLanes = lanes & 42;
    if (0 !== pendingSyncLanes) return pendingSyncLanes;
    switch (lanes & -lanes) {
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
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return lanes & 4194048;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return lanes & 62914560;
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
        return lanes;
    }
  }
  function getNextLanes(root2, wipLanes, rootHasPendingCommit) {
    var pendingLanes = root2.pendingLanes;
    if (0 === pendingLanes) return 0;
    var nextLanes = 0, suspendedLanes = root2.suspendedLanes, pingedLanes = root2.pingedLanes;
    root2 = root2.warmLanes;
    var nonIdlePendingLanes = pendingLanes & 134217727;
    0 !== nonIdlePendingLanes ? (pendingLanes = nonIdlePendingLanes & ~suspendedLanes, 0 !== pendingLanes ? nextLanes = getHighestPriorityLanes(pendingLanes) : (pingedLanes &= nonIdlePendingLanes, 0 !== pingedLanes ? nextLanes = getHighestPriorityLanes(pingedLanes) : rootHasPendingCommit || (rootHasPendingCommit = nonIdlePendingLanes & ~root2, 0 !== rootHasPendingCommit && (nextLanes = getHighestPriorityLanes(rootHasPendingCommit))))) : (nonIdlePendingLanes = pendingLanes & ~suspendedLanes, 0 !== nonIdlePendingLanes ? nextLanes = getHighestPriorityLanes(nonIdlePendingLanes) : 0 !== pingedLanes ? nextLanes = getHighestPriorityLanes(pingedLanes) : rootHasPendingCommit || (rootHasPendingCommit = pendingLanes & ~root2, 0 !== rootHasPendingCommit && (nextLanes = getHighestPriorityLanes(rootHasPendingCommit))));
    return 0 === nextLanes ? 0 : 0 !== wipLanes && wipLanes !== nextLanes && 0 === (wipLanes & suspendedLanes) && (suspendedLanes = nextLanes & -nextLanes, rootHasPendingCommit = wipLanes & -wipLanes, suspendedLanes >= rootHasPendingCommit || 32 === suspendedLanes && 0 !== (rootHasPendingCommit & 4194048)) ? wipLanes : nextLanes;
  }
  function checkIfRootIsPrerendering(root2, renderLanes2) {
    return 0 === (root2.pendingLanes & ~(root2.suspendedLanes & ~root2.pingedLanes) & renderLanes2);
  }
  function computeExpirationTime(lane, currentTime) {
    switch (lane) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return currentTime + 250;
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
        return currentTime + 5e3;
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
  function claimNextTransitionLane() {
    var lane = nextTransitionLane;
    nextTransitionLane <<= 1;
    0 === (nextTransitionLane & 4194048) && (nextTransitionLane = 256);
    return lane;
  }
  function claimNextRetryLane() {
    var lane = nextRetryLane;
    nextRetryLane <<= 1;
    0 === (nextRetryLane & 62914560) && (nextRetryLane = 4194304);
    return lane;
  }
  function createLaneMap(initial) {
    for (var laneMap = [], i = 0; 31 > i; i++) laneMap.push(initial);
    return laneMap;
  }
  function markRootUpdated$1(root2, updateLane) {
    root2.pendingLanes |= updateLane;
    268435456 !== updateLane && (root2.suspendedLanes = 0, root2.pingedLanes = 0, root2.warmLanes = 0);
  }
  function markRootFinished(root2, finishedLanes, remainingLanes, spawnedLane, updatedLanes, suspendedRetryLanes) {
    var previouslyPendingLanes = root2.pendingLanes;
    root2.pendingLanes = remainingLanes;
    root2.suspendedLanes = 0;
    root2.pingedLanes = 0;
    root2.warmLanes = 0;
    root2.expiredLanes &= remainingLanes;
    root2.entangledLanes &= remainingLanes;
    root2.errorRecoveryDisabledLanes &= remainingLanes;
    root2.shellSuspendCounter = 0;
    var entanglements = root2.entanglements, expirationTimes = root2.expirationTimes, hiddenUpdates = root2.hiddenUpdates;
    for (remainingLanes = previouslyPendingLanes & ~remainingLanes; 0 < remainingLanes; ) {
      var index$5 = 31 - clz32(remainingLanes), lane = 1 << index$5;
      entanglements[index$5] = 0;
      expirationTimes[index$5] = -1;
      var hiddenUpdatesForLane = hiddenUpdates[index$5];
      if (null !== hiddenUpdatesForLane)
        for (hiddenUpdates[index$5] = null, index$5 = 0; index$5 < hiddenUpdatesForLane.length; index$5++) {
          var update = hiddenUpdatesForLane[index$5];
          null !== update && (update.lane &= -536870913);
        }
      remainingLanes &= ~lane;
    }
    0 !== spawnedLane && markSpawnedDeferredLane(root2, spawnedLane, 0);
    0 !== suspendedRetryLanes && 0 === updatedLanes && 0 !== root2.tag && (root2.suspendedLanes |= suspendedRetryLanes & ~(previouslyPendingLanes & ~finishedLanes));
  }
  function markSpawnedDeferredLane(root2, spawnedLane, entangledLanes) {
    root2.pendingLanes |= spawnedLane;
    root2.suspendedLanes &= ~spawnedLane;
    var spawnedLaneIndex = 31 - clz32(spawnedLane);
    root2.entangledLanes |= spawnedLane;
    root2.entanglements[spawnedLaneIndex] = root2.entanglements[spawnedLaneIndex] | 1073741824 | entangledLanes & 4194090;
  }
  function markRootEntangled(root2, entangledLanes) {
    var rootEntangledLanes = root2.entangledLanes |= entangledLanes;
    for (root2 = root2.entanglements; rootEntangledLanes; ) {
      var index$6 = 31 - clz32(rootEntangledLanes), lane = 1 << index$6;
      lane & entangledLanes | root2[index$6] & entangledLanes && (root2[index$6] |= entangledLanes);
      rootEntangledLanes &= ~lane;
    }
  }
  function getBumpedLaneForHydrationByLane(lane) {
    switch (lane) {
      case 2:
        lane = 1;
        break;
      case 8:
        lane = 4;
        break;
      case 32:
        lane = 16;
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
        lane = 128;
        break;
      case 268435456:
        lane = 134217728;
        break;
      default:
        lane = 0;
    }
    return lane;
  }
  function lanesToEventPriority(lanes) {
    lanes &= -lanes;
    return 2 < lanes ? 8 < lanes ? 0 !== (lanes & 134217727) ? 32 : 268435456 : 8 : 2;
  }
  function resolveUpdatePriority() {
    var updatePriority = ReactDOMSharedInternals.p;
    if (0 !== updatePriority) return updatePriority;
    updatePriority = window.event;
    return void 0 === updatePriority ? 32 : getEventPriority(updatePriority.type);
  }
  function runWithPriority(priority, fn) {
    var previousPriority = ReactDOMSharedInternals.p;
    try {
      return ReactDOMSharedInternals.p = priority, fn();
    } finally {
      ReactDOMSharedInternals.p = previousPriority;
    }
  }
  var randomKey = Math.random().toString(36).slice(2), internalInstanceKey = "__reactFiber$" + randomKey, internalPropsKey = "__reactProps$" + randomKey, internalContainerInstanceKey = "__reactContainer$" + randomKey, internalEventHandlersKey = "__reactEvents$" + randomKey, internalEventHandlerListenersKey = "__reactListeners$" + randomKey, internalEventHandlesSetKey = "__reactHandles$" + randomKey, internalRootNodeResourcesKey = "__reactResources$" + randomKey, internalHoistableMarker = "__reactMarker$" + randomKey;
  function detachDeletedInstance(node) {
    delete node[internalInstanceKey];
    delete node[internalPropsKey];
    delete node[internalEventHandlersKey];
    delete node[internalEventHandlerListenersKey];
    delete node[internalEventHandlesSetKey];
  }
  function getClosestInstanceFromNode(targetNode) {
    var targetInst = targetNode[internalInstanceKey];
    if (targetInst) return targetInst;
    for (var parentNode = targetNode.parentNode; parentNode; ) {
      if (targetInst = parentNode[internalContainerInstanceKey] || parentNode[internalInstanceKey]) {
        parentNode = targetInst.alternate;
        if (null !== targetInst.child || null !== parentNode && null !== parentNode.child)
          for (targetNode = getParentSuspenseInstance(targetNode); null !== targetNode; ) {
            if (parentNode = targetNode[internalInstanceKey]) return parentNode;
            targetNode = getParentSuspenseInstance(targetNode);
          }
        return targetInst;
      }
      targetNode = parentNode;
      parentNode = targetNode.parentNode;
    }
    return null;
  }
  function getInstanceFromNode(node) {
    if (node = node[internalInstanceKey] || node[internalContainerInstanceKey]) {
      var tag = node.tag;
      if (5 === tag || 6 === tag || 13 === tag || 26 === tag || 27 === tag || 3 === tag)
        return node;
    }
    return null;
  }
  function getNodeFromInstance(inst) {
    var tag = inst.tag;
    if (5 === tag || 26 === tag || 27 === tag || 6 === tag) return inst.stateNode;
    throw Error(formatProdErrorMessage(33));
  }
  function getResourcesFromRoot(root2) {
    var resources = root2[internalRootNodeResourcesKey];
    resources || (resources = root2[internalRootNodeResourcesKey] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() });
    return resources;
  }
  function markNodeAsHoistable(node) {
    node[internalHoistableMarker] = true;
  }
  var allNativeEvents = /* @__PURE__ */ new Set(), registrationNameDependencies = {};
  function registerTwoPhaseEvent(registrationName, dependencies) {
    registerDirectEvent(registrationName, dependencies);
    registerDirectEvent(registrationName + "Capture", dependencies);
  }
  function registerDirectEvent(registrationName, dependencies) {
    registrationNameDependencies[registrationName] = dependencies;
    for (registrationName = 0; registrationName < dependencies.length; registrationName++)
      allNativeEvents.add(dependencies[registrationName]);
  }
  var VALID_ATTRIBUTE_NAME_REGEX = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), illegalAttributeNameCache = {}, validatedAttributeNameCache = {};
  function isAttributeNameSafe(attributeName) {
    if (hasOwnProperty.call(validatedAttributeNameCache, attributeName))
      return true;
    if (hasOwnProperty.call(illegalAttributeNameCache, attributeName)) return false;
    if (VALID_ATTRIBUTE_NAME_REGEX.test(attributeName))
      return validatedAttributeNameCache[attributeName] = true;
    illegalAttributeNameCache[attributeName] = true;
    return false;
  }
  function setValueForAttribute(node, name, value) {
    if (isAttributeNameSafe(name))
      if (null === value) node.removeAttribute(name);
      else {
        switch (typeof value) {
          case "undefined":
          case "function":
          case "symbol":
            node.removeAttribute(name);
            return;
          case "boolean":
            var prefix$8 = name.toLowerCase().slice(0, 5);
            if ("data-" !== prefix$8 && "aria-" !== prefix$8) {
              node.removeAttribute(name);
              return;
            }
        }
        node.setAttribute(name, "" + value);
      }
  }
  function setValueForKnownAttribute(node, name, value) {
    if (null === value) node.removeAttribute(name);
    else {
      switch (typeof value) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          node.removeAttribute(name);
          return;
      }
      node.setAttribute(name, "" + value);
    }
  }
  function setValueForNamespacedAttribute(node, namespace, name, value) {
    if (null === value) node.removeAttribute(name);
    else {
      switch (typeof value) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          node.removeAttribute(name);
          return;
      }
      node.setAttributeNS(namespace, name, "" + value);
    }
  }
  var prefix, suffix;
  function describeBuiltInComponentFrame(name) {
    if (void 0 === prefix)
      try {
        throw Error();
      } catch (x) {
        var match = x.stack.trim().match(/\n( *(at )?)/);
        prefix = match && match[1] || "";
        suffix = -1 < x.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < x.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return "\n" + prefix + name + suffix;
  }
  var reentry = false;
  function describeNativeComponentFrame(fn, construct) {
    if (!fn || reentry) return "";
    reentry = true;
    var previousPrepareStackTrace = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var RunInRootFrame = {
        DetermineComponentFrameRoot: function() {
          try {
            if (construct) {
              var Fake = function() {
                throw Error();
              };
              Object.defineProperty(Fake.prototype, "props", {
                set: function() {
                  throw Error();
                }
              });
              if ("object" === typeof Reflect && Reflect.construct) {
                try {
                  Reflect.construct(Fake, []);
                } catch (x) {
                  var control = x;
                }
                Reflect.construct(fn, [], Fake);
              } else {
                try {
                  Fake.call();
                } catch (x$9) {
                  control = x$9;
                }
                fn.call(Fake.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (x$10) {
                control = x$10;
              }
              (Fake = fn()) && "function" === typeof Fake.catch && Fake.catch(function() {
              });
            }
          } catch (sample) {
            if (sample && control && "string" === typeof sample.stack)
              return [sample.stack, control.stack];
          }
          return [null, null];
        }
      };
      RunInRootFrame.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var namePropDescriptor = Object.getOwnPropertyDescriptor(
        RunInRootFrame.DetermineComponentFrameRoot,
        "name"
      );
      namePropDescriptor && namePropDescriptor.configurable && Object.defineProperty(
        RunInRootFrame.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var _RunInRootFrame$Deter = RunInRootFrame.DetermineComponentFrameRoot(), sampleStack = _RunInRootFrame$Deter[0], controlStack = _RunInRootFrame$Deter[1];
      if (sampleStack && controlStack) {
        var sampleLines = sampleStack.split("\n"), controlLines = controlStack.split("\n");
        for (namePropDescriptor = RunInRootFrame = 0; RunInRootFrame < sampleLines.length && !sampleLines[RunInRootFrame].includes("DetermineComponentFrameRoot"); )
          RunInRootFrame++;
        for (; namePropDescriptor < controlLines.length && !controlLines[namePropDescriptor].includes(
          "DetermineComponentFrameRoot"
        ); )
          namePropDescriptor++;
        if (RunInRootFrame === sampleLines.length || namePropDescriptor === controlLines.length)
          for (RunInRootFrame = sampleLines.length - 1, namePropDescriptor = controlLines.length - 1; 1 <= RunInRootFrame && 0 <= namePropDescriptor && sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]; )
            namePropDescriptor--;
        for (; 1 <= RunInRootFrame && 0 <= namePropDescriptor; RunInRootFrame--, namePropDescriptor--)
          if (sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
            if (1 !== RunInRootFrame || 1 !== namePropDescriptor) {
              do
                if (RunInRootFrame--, namePropDescriptor--, 0 > namePropDescriptor || sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
                  var frame = "\n" + sampleLines[RunInRootFrame].replace(" at new ", " at ");
                  fn.displayName && frame.includes("<anonymous>") && (frame = frame.replace("<anonymous>", fn.displayName));
                  return frame;
                }
              while (1 <= RunInRootFrame && 0 <= namePropDescriptor);
            }
            break;
          }
      }
    } finally {
      reentry = false, Error.prepareStackTrace = previousPrepareStackTrace;
    }
    return (previousPrepareStackTrace = fn ? fn.displayName || fn.name : "") ? describeBuiltInComponentFrame(previousPrepareStackTrace) : "";
  }
  function describeFiber(fiber) {
    switch (fiber.tag) {
      case 26:
      case 27:
      case 5:
        return describeBuiltInComponentFrame(fiber.type);
      case 16:
        return describeBuiltInComponentFrame("Lazy");
      case 13:
        return describeBuiltInComponentFrame("Suspense");
      case 19:
        return describeBuiltInComponentFrame("SuspenseList");
      case 0:
      case 15:
        return describeNativeComponentFrame(fiber.type, false);
      case 11:
        return describeNativeComponentFrame(fiber.type.render, false);
      case 1:
        return describeNativeComponentFrame(fiber.type, true);
      case 31:
        return describeBuiltInComponentFrame("Activity");
      default:
        return "";
    }
  }
  function getStackByFiberInDevAndProd(workInProgress2) {
    try {
      var info = "";
      do
        info += describeFiber(workInProgress2), workInProgress2 = workInProgress2.return;
      while (workInProgress2);
      return info;
    } catch (x) {
      return "\nError generating stack: " + x.message + "\n" + x.stack;
    }
  }
  function getToStringValue(value) {
    switch (typeof value) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return value;
      case "object":
        return value;
      default:
        return "";
    }
  }
  function isCheckable(elem) {
    var type = elem.type;
    return (elem = elem.nodeName) && "input" === elem.toLowerCase() && ("checkbox" === type || "radio" === type);
  }
  function trackValueOnNode(node) {
    var valueField = isCheckable(node) ? "checked" : "value", descriptor = Object.getOwnPropertyDescriptor(
      node.constructor.prototype,
      valueField
    ), currentValue = "" + node[valueField];
    if (!node.hasOwnProperty(valueField) && "undefined" !== typeof descriptor && "function" === typeof descriptor.get && "function" === typeof descriptor.set) {
      var get = descriptor.get, set = descriptor.set;
      Object.defineProperty(node, valueField, {
        configurable: true,
        get: function() {
          return get.call(this);
        },
        set: function(value) {
          currentValue = "" + value;
          set.call(this, value);
        }
      });
      Object.defineProperty(node, valueField, {
        enumerable: descriptor.enumerable
      });
      return {
        getValue: function() {
          return currentValue;
        },
        setValue: function(value) {
          currentValue = "" + value;
        },
        stopTracking: function() {
          node._valueTracker = null;
          delete node[valueField];
        }
      };
    }
  }
  function track(node) {
    node._valueTracker || (node._valueTracker = trackValueOnNode(node));
  }
  function updateValueIfChanged(node) {
    if (!node) return false;
    var tracker = node._valueTracker;
    if (!tracker) return true;
    var lastValue = tracker.getValue();
    var value = "";
    node && (value = isCheckable(node) ? node.checked ? "true" : "false" : node.value);
    node = value;
    return node !== lastValue ? (tracker.setValue(node), true) : false;
  }
  function getActiveElement(doc) {
    doc = doc || ("undefined" !== typeof document ? document : void 0);
    if ("undefined" === typeof doc) return null;
    try {
      return doc.activeElement || doc.body;
    } catch (e) {
      return doc.body;
    }
  }
  var escapeSelectorAttributeValueInsideDoubleQuotesRegex = /[\n"\\]/g;
  function escapeSelectorAttributeValueInsideDoubleQuotes(value) {
    return value.replace(
      escapeSelectorAttributeValueInsideDoubleQuotesRegex,
      function(ch) {
        return "\\" + ch.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function updateInput(element, value, defaultValue, lastDefaultValue, checked, defaultChecked, type, name) {
    element.name = "";
    null != type && "function" !== typeof type && "symbol" !== typeof type && "boolean" !== typeof type ? element.type = type : element.removeAttribute("type");
    if (null != value)
      if ("number" === type) {
        if (0 === value && "" === element.value || element.value != value)
          element.value = "" + getToStringValue(value);
      } else
        element.value !== "" + getToStringValue(value) && (element.value = "" + getToStringValue(value));
    else
      "submit" !== type && "reset" !== type || element.removeAttribute("value");
    null != value ? setDefaultValue(element, type, getToStringValue(value)) : null != defaultValue ? setDefaultValue(element, type, getToStringValue(defaultValue)) : null != lastDefaultValue && element.removeAttribute("value");
    null == checked && null != defaultChecked && (element.defaultChecked = !!defaultChecked);
    null != checked && (element.checked = checked && "function" !== typeof checked && "symbol" !== typeof checked);
    null != name && "function" !== typeof name && "symbol" !== typeof name && "boolean" !== typeof name ? element.name = "" + getToStringValue(name) : element.removeAttribute("name");
  }
  function initInput(element, value, defaultValue, checked, defaultChecked, type, name, isHydrating2) {
    null != type && "function" !== typeof type && "symbol" !== typeof type && "boolean" !== typeof type && (element.type = type);
    if (null != value || null != defaultValue) {
      if (!("submit" !== type && "reset" !== type || void 0 !== value && null !== value))
        return;
      defaultValue = null != defaultValue ? "" + getToStringValue(defaultValue) : "";
      value = null != value ? "" + getToStringValue(value) : defaultValue;
      isHydrating2 || value === element.value || (element.value = value);
      element.defaultValue = value;
    }
    checked = null != checked ? checked : defaultChecked;
    checked = "function" !== typeof checked && "symbol" !== typeof checked && !!checked;
    element.checked = isHydrating2 ? element.checked : !!checked;
    element.defaultChecked = !!checked;
    null != name && "function" !== typeof name && "symbol" !== typeof name && "boolean" !== typeof name && (element.name = name);
  }
  function setDefaultValue(node, type, value) {
    "number" === type && getActiveElement(node.ownerDocument) === node || node.defaultValue === "" + value || (node.defaultValue = "" + value);
  }
  function updateOptions(node, multiple, propValue, setDefaultSelected) {
    node = node.options;
    if (multiple) {
      multiple = {};
      for (var i = 0; i < propValue.length; i++)
        multiple["$" + propValue[i]] = true;
      for (propValue = 0; propValue < node.length; propValue++)
        i = multiple.hasOwnProperty("$" + node[propValue].value), node[propValue].selected !== i && (node[propValue].selected = i), i && setDefaultSelected && (node[propValue].defaultSelected = true);
    } else {
      propValue = "" + getToStringValue(propValue);
      multiple = null;
      for (i = 0; i < node.length; i++) {
        if (node[i].value === propValue) {
          node[i].selected = true;
          setDefaultSelected && (node[i].defaultSelected = true);
          return;
        }
        null !== multiple || node[i].disabled || (multiple = node[i]);
      }
      null !== multiple && (multiple.selected = true);
    }
  }
  function updateTextarea(element, value, defaultValue) {
    if (null != value && (value = "" + getToStringValue(value), value !== element.value && (element.value = value), null == defaultValue)) {
      element.defaultValue !== value && (element.defaultValue = value);
      return;
    }
    element.defaultValue = null != defaultValue ? "" + getToStringValue(defaultValue) : "";
  }
  function initTextarea(element, value, defaultValue, children) {
    if (null == value) {
      if (null != children) {
        if (null != defaultValue) throw Error(formatProdErrorMessage(92));
        if (isArrayImpl(children)) {
          if (1 < children.length) throw Error(formatProdErrorMessage(93));
          children = children[0];
        }
        defaultValue = children;
      }
      null == defaultValue && (defaultValue = "");
      value = defaultValue;
    }
    defaultValue = getToStringValue(value);
    element.defaultValue = defaultValue;
    children = element.textContent;
    children === defaultValue && "" !== children && null !== children && (element.value = children);
  }
  function setTextContent(node, text) {
    if (text) {
      var firstChild = node.firstChild;
      if (firstChild && firstChild === node.lastChild && 3 === firstChild.nodeType) {
        firstChild.nodeValue = text;
        return;
      }
    }
    node.textContent = text;
  }
  var unitlessNumbers = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function setValueForStyle(style2, styleName, value) {
    var isCustomProperty = 0 === styleName.indexOf("--");
    null == value || "boolean" === typeof value || "" === value ? isCustomProperty ? style2.setProperty(styleName, "") : "float" === styleName ? style2.cssFloat = "" : style2[styleName] = "" : isCustomProperty ? style2.setProperty(styleName, value) : "number" !== typeof value || 0 === value || unitlessNumbers.has(styleName) ? "float" === styleName ? style2.cssFloat = value : style2[styleName] = ("" + value).trim() : style2[styleName] = value + "px";
  }
  function setValueForStyles(node, styles, prevStyles) {
    if (null != styles && "object" !== typeof styles)
      throw Error(formatProdErrorMessage(62));
    node = node.style;
    if (null != prevStyles) {
      for (var styleName in prevStyles)
        !prevStyles.hasOwnProperty(styleName) || null != styles && styles.hasOwnProperty(styleName) || (0 === styleName.indexOf("--") ? node.setProperty(styleName, "") : "float" === styleName ? node.cssFloat = "" : node[styleName] = "");
      for (var styleName$16 in styles)
        styleName = styles[styleName$16], styles.hasOwnProperty(styleName$16) && prevStyles[styleName$16] !== styleName && setValueForStyle(node, styleName$16, styleName);
    } else
      for (var styleName$17 in styles)
        styles.hasOwnProperty(styleName$17) && setValueForStyle(node, styleName$17, styles[styleName$17]);
  }
  function isCustomElement(tagName) {
    if (-1 === tagName.indexOf("-")) return false;
    switch (tagName) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return false;
      default:
        return true;
    }
  }
  var aliases = /* @__PURE__ */ new Map([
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
    ["xHeight", "x-height"]
  ]), isJavaScriptProtocol = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function sanitizeURL(url) {
    return isJavaScriptProtocol.test("" + url) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : url;
  }
  var currentReplayingEvent = null;
  function getEventTarget(nativeEvent) {
    nativeEvent = nativeEvent.target || nativeEvent.srcElement || window;
    nativeEvent.correspondingUseElement && (nativeEvent = nativeEvent.correspondingUseElement);
    return 3 === nativeEvent.nodeType ? nativeEvent.parentNode : nativeEvent;
  }
  var restoreTarget = null, restoreQueue = null;
  function restoreStateOfTarget(target) {
    var internalInstance = getInstanceFromNode(target);
    if (internalInstance && (target = internalInstance.stateNode)) {
      var props = target[internalPropsKey] || null;
      a: switch (target = internalInstance.stateNode, internalInstance.type) {
        case "input":
          updateInput(
            target,
            props.value,
            props.defaultValue,
            props.defaultValue,
            props.checked,
            props.defaultChecked,
            props.type,
            props.name
          );
          internalInstance = props.name;
          if ("radio" === props.type && null != internalInstance) {
            for (props = target; props.parentNode; ) props = props.parentNode;
            props = props.querySelectorAll(
              'input[name="' + escapeSelectorAttributeValueInsideDoubleQuotes(
                "" + internalInstance
              ) + '"][type="radio"]'
            );
            for (internalInstance = 0; internalInstance < props.length; internalInstance++) {
              var otherNode = props[internalInstance];
              if (otherNode !== target && otherNode.form === target.form) {
                var otherProps = otherNode[internalPropsKey] || null;
                if (!otherProps) throw Error(formatProdErrorMessage(90));
                updateInput(
                  otherNode,
                  otherProps.value,
                  otherProps.defaultValue,
                  otherProps.defaultValue,
                  otherProps.checked,
                  otherProps.defaultChecked,
                  otherProps.type,
                  otherProps.name
                );
              }
            }
            for (internalInstance = 0; internalInstance < props.length; internalInstance++)
              otherNode = props[internalInstance], otherNode.form === target.form && updateValueIfChanged(otherNode);
          }
          break a;
        case "textarea":
          updateTextarea(target, props.value, props.defaultValue);
          break a;
        case "select":
          internalInstance = props.value, null != internalInstance && updateOptions(target, !!props.multiple, internalInstance, false);
      }
    }
  }
  var isInsideEventHandler = false;
  function batchedUpdates$1(fn, a, b) {
    if (isInsideEventHandler) return fn(a, b);
    isInsideEventHandler = true;
    try {
      var JSCompiler_inline_result = fn(a);
      return JSCompiler_inline_result;
    } finally {
      if (isInsideEventHandler = false, null !== restoreTarget || null !== restoreQueue) {
        if (flushSyncWork$1(), restoreTarget && (a = restoreTarget, fn = restoreQueue, restoreQueue = restoreTarget = null, restoreStateOfTarget(a), fn))
          for (a = 0; a < fn.length; a++) restoreStateOfTarget(fn[a]);
      }
    }
  }
  function getListener(inst, registrationName) {
    var stateNode = inst.stateNode;
    if (null === stateNode) return null;
    var props = stateNode[internalPropsKey] || null;
    if (null === props) return null;
    stateNode = props[registrationName];
    a: switch (registrationName) {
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
        (props = !props.disabled) || (inst = inst.type, props = !("button" === inst || "input" === inst || "select" === inst || "textarea" === inst));
        inst = !props;
        break a;
      default:
        inst = false;
    }
    if (inst) return null;
    if (stateNode && "function" !== typeof stateNode)
      throw Error(
        formatProdErrorMessage(231, registrationName, typeof stateNode)
      );
    return stateNode;
  }
  var canUseDOM = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement), passiveBrowserEventsSupported = false;
  if (canUseDOM)
    try {
      var options = {};
      Object.defineProperty(options, "passive", {
        get: function() {
          passiveBrowserEventsSupported = true;
        }
      });
      window.addEventListener("test", options, options);
      window.removeEventListener("test", options, options);
    } catch (e) {
      passiveBrowserEventsSupported = false;
    }
  var root = null, startText = null, fallbackText = null;
  function getData() {
    if (fallbackText) return fallbackText;
    var start, startValue = startText, startLength = startValue.length, end, endValue = "value" in root ? root.value : root.textContent, endLength = endValue.length;
    for (start = 0; start < startLength && startValue[start] === endValue[start]; start++) ;
    var minEnd = startLength - start;
    for (end = 1; end <= minEnd && startValue[startLength - end] === endValue[endLength - end]; end++) ;
    return fallbackText = endValue.slice(start, 1 < end ? 1 - end : void 0);
  }
  function getEventCharCode(nativeEvent) {
    var keyCode = nativeEvent.keyCode;
    "charCode" in nativeEvent ? (nativeEvent = nativeEvent.charCode, 0 === nativeEvent && 13 === keyCode && (nativeEvent = 13)) : nativeEvent = keyCode;
    10 === nativeEvent && (nativeEvent = 13);
    return 32 <= nativeEvent || 13 === nativeEvent ? nativeEvent : 0;
  }
  function functionThatReturnsTrue() {
    return true;
  }
  function functionThatReturnsFalse() {
    return false;
  }
  function createSyntheticEvent(Interface) {
    function SyntheticBaseEvent(reactName, reactEventType, targetInst, nativeEvent, nativeEventTarget) {
      this._reactName = reactName;
      this._targetInst = targetInst;
      this.type = reactEventType;
      this.nativeEvent = nativeEvent;
      this.target = nativeEventTarget;
      this.currentTarget = null;
      for (var propName in Interface)
        Interface.hasOwnProperty(propName) && (reactName = Interface[propName], this[propName] = reactName ? reactName(nativeEvent) : nativeEvent[propName]);
      this.isDefaultPrevented = (null != nativeEvent.defaultPrevented ? nativeEvent.defaultPrevented : false === nativeEvent.returnValue) ? functionThatReturnsTrue : functionThatReturnsFalse;
      this.isPropagationStopped = functionThatReturnsFalse;
      return this;
    }
    assign(SyntheticBaseEvent.prototype, {
      preventDefault: function() {
        this.defaultPrevented = true;
        var event = this.nativeEvent;
        event && (event.preventDefault ? event.preventDefault() : "unknown" !== typeof event.returnValue && (event.returnValue = false), this.isDefaultPrevented = functionThatReturnsTrue);
      },
      stopPropagation: function() {
        var event = this.nativeEvent;
        event && (event.stopPropagation ? event.stopPropagation() : "unknown" !== typeof event.cancelBubble && (event.cancelBubble = true), this.isPropagationStopped = functionThatReturnsTrue);
      },
      persist: function() {
      },
      isPersistent: functionThatReturnsTrue
    });
    return SyntheticBaseEvent;
  }
  var EventInterface = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(event) {
      return event.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, SyntheticEvent = createSyntheticEvent(EventInterface), UIEventInterface = assign({}, EventInterface, { view: 0, detail: 0 }), SyntheticUIEvent = createSyntheticEvent(UIEventInterface), lastMovementX, lastMovementY, lastMouseEvent, MouseEventInterface = assign({}, UIEventInterface, {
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
    getModifierState: getEventModifierState,
    button: 0,
    buttons: 0,
    relatedTarget: function(event) {
      return void 0 === event.relatedTarget ? event.fromElement === event.srcElement ? event.toElement : event.fromElement : event.relatedTarget;
    },
    movementX: function(event) {
      if ("movementX" in event) return event.movementX;
      event !== lastMouseEvent && (lastMouseEvent && "mousemove" === event.type ? (lastMovementX = event.screenX - lastMouseEvent.screenX, lastMovementY = event.screenY - lastMouseEvent.screenY) : lastMovementY = lastMovementX = 0, lastMouseEvent = event);
      return lastMovementX;
    },
    movementY: function(event) {
      return "movementY" in event ? event.movementY : lastMovementY;
    }
  }), SyntheticMouseEvent = createSyntheticEvent(MouseEventInterface), DragEventInterface = assign({}, MouseEventInterface, { dataTransfer: 0 }), SyntheticDragEvent = createSyntheticEvent(DragEventInterface), FocusEventInterface = assign({}, UIEventInterface, { relatedTarget: 0 }), SyntheticFocusEvent = createSyntheticEvent(FocusEventInterface), AnimationEventInterface = assign({}, EventInterface, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), SyntheticAnimationEvent = createSyntheticEvent(AnimationEventInterface), ClipboardEventInterface = assign({}, EventInterface, {
    clipboardData: function(event) {
      return "clipboardData" in event ? event.clipboardData : window.clipboardData;
    }
  }), SyntheticClipboardEvent = createSyntheticEvent(ClipboardEventInterface), CompositionEventInterface = assign({}, EventInterface, { data: 0 }), SyntheticCompositionEvent = createSyntheticEvent(CompositionEventInterface), normalizeKey = {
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
    MozPrintableKey: "Unidentified"
  }, translateToKey = {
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
    224: "Meta"
  }, modifierKeyToProp = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function modifierStateGetter(keyArg) {
    var nativeEvent = this.nativeEvent;
    return nativeEvent.getModifierState ? nativeEvent.getModifierState(keyArg) : (keyArg = modifierKeyToProp[keyArg]) ? !!nativeEvent[keyArg] : false;
  }
  function getEventModifierState() {
    return modifierStateGetter;
  }
  var KeyboardEventInterface = assign({}, UIEventInterface, {
    key: function(nativeEvent) {
      if (nativeEvent.key) {
        var key = normalizeKey[nativeEvent.key] || nativeEvent.key;
        if ("Unidentified" !== key) return key;
      }
      return "keypress" === nativeEvent.type ? (nativeEvent = getEventCharCode(nativeEvent), 13 === nativeEvent ? "Enter" : String.fromCharCode(nativeEvent)) : "keydown" === nativeEvent.type || "keyup" === nativeEvent.type ? translateToKey[nativeEvent.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: getEventModifierState,
    charCode: function(event) {
      return "keypress" === event.type ? getEventCharCode(event) : 0;
    },
    keyCode: function(event) {
      return "keydown" === event.type || "keyup" === event.type ? event.keyCode : 0;
    },
    which: function(event) {
      return "keypress" === event.type ? getEventCharCode(event) : "keydown" === event.type || "keyup" === event.type ? event.keyCode : 0;
    }
  }), SyntheticKeyboardEvent = createSyntheticEvent(KeyboardEventInterface), PointerEventInterface = assign({}, MouseEventInterface, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), SyntheticPointerEvent = createSyntheticEvent(PointerEventInterface), TouchEventInterface = assign({}, UIEventInterface, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: getEventModifierState
  }), SyntheticTouchEvent = createSyntheticEvent(TouchEventInterface), TransitionEventInterface = assign({}, EventInterface, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), SyntheticTransitionEvent = createSyntheticEvent(TransitionEventInterface), WheelEventInterface = assign({}, MouseEventInterface, {
    deltaX: function(event) {
      return "deltaX" in event ? event.deltaX : "wheelDeltaX" in event ? -event.wheelDeltaX : 0;
    },
    deltaY: function(event) {
      return "deltaY" in event ? event.deltaY : "wheelDeltaY" in event ? -event.wheelDeltaY : "wheelDelta" in event ? -event.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), SyntheticWheelEvent = createSyntheticEvent(WheelEventInterface), ToggleEventInterface = assign({}, EventInterface, {
    newState: 0,
    oldState: 0
  }), SyntheticToggleEvent = createSyntheticEvent(ToggleEventInterface), END_KEYCODES = [9, 13, 27, 32], canUseCompositionEvent = canUseDOM && "CompositionEvent" in window, documentMode = null;
  canUseDOM && "documentMode" in document && (documentMode = document.documentMode);
  var canUseTextInputEvent = canUseDOM && "TextEvent" in window && !documentMode, useFallbackCompositionData = canUseDOM && (!canUseCompositionEvent || documentMode && 8 < documentMode && 11 >= documentMode), SPACEBAR_CHAR = String.fromCharCode(32), hasSpaceKeypress = false;
  function isFallbackCompositionEnd(domEventName, nativeEvent) {
    switch (domEventName) {
      case "keyup":
        return -1 !== END_KEYCODES.indexOf(nativeEvent.keyCode);
      case "keydown":
        return 229 !== nativeEvent.keyCode;
      case "keypress":
      case "mousedown":
      case "focusout":
        return true;
      default:
        return false;
    }
  }
  function getDataFromCustomEvent(nativeEvent) {
    nativeEvent = nativeEvent.detail;
    return "object" === typeof nativeEvent && "data" in nativeEvent ? nativeEvent.data : null;
  }
  var isComposing = false;
  function getNativeBeforeInputChars(domEventName, nativeEvent) {
    switch (domEventName) {
      case "compositionend":
        return getDataFromCustomEvent(nativeEvent);
      case "keypress":
        if (32 !== nativeEvent.which) return null;
        hasSpaceKeypress = true;
        return SPACEBAR_CHAR;
      case "textInput":
        return domEventName = nativeEvent.data, domEventName === SPACEBAR_CHAR && hasSpaceKeypress ? null : domEventName;
      default:
        return null;
    }
  }
  function getFallbackBeforeInputChars(domEventName, nativeEvent) {
    if (isComposing)
      return "compositionend" === domEventName || !canUseCompositionEvent && isFallbackCompositionEnd(domEventName, nativeEvent) ? (domEventName = getData(), fallbackText = startText = root = null, isComposing = false, domEventName) : null;
    switch (domEventName) {
      case "paste":
        return null;
      case "keypress":
        if (!(nativeEvent.ctrlKey || nativeEvent.altKey || nativeEvent.metaKey) || nativeEvent.ctrlKey && nativeEvent.altKey) {
          if (nativeEvent.char && 1 < nativeEvent.char.length)
            return nativeEvent.char;
          if (nativeEvent.which) return String.fromCharCode(nativeEvent.which);
        }
        return null;
      case "compositionend":
        return useFallbackCompositionData && "ko" !== nativeEvent.locale ? null : nativeEvent.data;
      default:
        return null;
    }
  }
  var supportedInputTypes = {
    color: true,
    date: true,
    datetime: true,
    "datetime-local": true,
    email: true,
    month: true,
    number: true,
    password: true,
    range: true,
    search: true,
    tel: true,
    text: true,
    time: true,
    url: true,
    week: true
  };
  function isTextInputElement(elem) {
    var nodeName = elem && elem.nodeName && elem.nodeName.toLowerCase();
    return "input" === nodeName ? !!supportedInputTypes[elem.type] : "textarea" === nodeName ? true : false;
  }
  function createAndAccumulateChangeEvent(dispatchQueue, inst, nativeEvent, target) {
    restoreTarget ? restoreQueue ? restoreQueue.push(target) : restoreQueue = [target] : restoreTarget = target;
    inst = accumulateTwoPhaseListeners(inst, "onChange");
    0 < inst.length && (nativeEvent = new SyntheticEvent(
      "onChange",
      "change",
      null,
      nativeEvent,
      target
    ), dispatchQueue.push({ event: nativeEvent, listeners: inst }));
  }
  var activeElement$1 = null, activeElementInst$1 = null;
  function runEventInBatch(dispatchQueue) {
    processDispatchQueue(dispatchQueue, 0);
  }
  function getInstIfValueChanged(targetInst) {
    var targetNode = getNodeFromInstance(targetInst);
    if (updateValueIfChanged(targetNode)) return targetInst;
  }
  function getTargetInstForChangeEvent(domEventName, targetInst) {
    if ("change" === domEventName) return targetInst;
  }
  var isInputEventSupported = false;
  if (canUseDOM) {
    var JSCompiler_inline_result$jscomp$282;
    if (canUseDOM) {
      var isSupported$jscomp$inline_417 = "oninput" in document;
      if (!isSupported$jscomp$inline_417) {
        var element$jscomp$inline_418 = document.createElement("div");
        element$jscomp$inline_418.setAttribute("oninput", "return;");
        isSupported$jscomp$inline_417 = "function" === typeof element$jscomp$inline_418.oninput;
      }
      JSCompiler_inline_result$jscomp$282 = isSupported$jscomp$inline_417;
    } else JSCompiler_inline_result$jscomp$282 = false;
    isInputEventSupported = JSCompiler_inline_result$jscomp$282 && (!document.documentMode || 9 < document.documentMode);
  }
  function stopWatchingForValueChange() {
    activeElement$1 && (activeElement$1.detachEvent("onpropertychange", handlePropertyChange), activeElementInst$1 = activeElement$1 = null);
  }
  function handlePropertyChange(nativeEvent) {
    if ("value" === nativeEvent.propertyName && getInstIfValueChanged(activeElementInst$1)) {
      var dispatchQueue = [];
      createAndAccumulateChangeEvent(
        dispatchQueue,
        activeElementInst$1,
        nativeEvent,
        getEventTarget(nativeEvent)
      );
      batchedUpdates$1(runEventInBatch, dispatchQueue);
    }
  }
  function handleEventsForInputEventPolyfill(domEventName, target, targetInst) {
    "focusin" === domEventName ? (stopWatchingForValueChange(), activeElement$1 = target, activeElementInst$1 = targetInst, activeElement$1.attachEvent("onpropertychange", handlePropertyChange)) : "focusout" === domEventName && stopWatchingForValueChange();
  }
  function getTargetInstForInputEventPolyfill(domEventName) {
    if ("selectionchange" === domEventName || "keyup" === domEventName || "keydown" === domEventName)
      return getInstIfValueChanged(activeElementInst$1);
  }
  function getTargetInstForClickEvent(domEventName, targetInst) {
    if ("click" === domEventName) return getInstIfValueChanged(targetInst);
  }
  function getTargetInstForInputOrChangeEvent(domEventName, targetInst) {
    if ("input" === domEventName || "change" === domEventName)
      return getInstIfValueChanged(targetInst);
  }
  function is(x, y) {
    return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
  }
  var objectIs = "function" === typeof Object.is ? Object.is : is;
  function shallowEqual(objA, objB) {
    if (objectIs(objA, objB)) return true;
    if ("object" !== typeof objA || null === objA || "object" !== typeof objB || null === objB)
      return false;
    var keysA = Object.keys(objA), keysB = Object.keys(objB);
    if (keysA.length !== keysB.length) return false;
    for (keysB = 0; keysB < keysA.length; keysB++) {
      var currentKey = keysA[keysB];
      if (!hasOwnProperty.call(objB, currentKey) || !objectIs(objA[currentKey], objB[currentKey]))
        return false;
    }
    return true;
  }
  function getLeafNode(node) {
    for (; node && node.firstChild; ) node = node.firstChild;
    return node;
  }
  function getNodeForCharacterOffset(root2, offset) {
    var node = getLeafNode(root2);
    root2 = 0;
    for (var nodeEnd; node; ) {
      if (3 === node.nodeType) {
        nodeEnd = root2 + node.textContent.length;
        if (root2 <= offset && nodeEnd >= offset)
          return { node, offset: offset - root2 };
        root2 = nodeEnd;
      }
      a: {
        for (; node; ) {
          if (node.nextSibling) {
            node = node.nextSibling;
            break a;
          }
          node = node.parentNode;
        }
        node = void 0;
      }
      node = getLeafNode(node);
    }
  }
  function containsNode(outerNode, innerNode) {
    return outerNode && innerNode ? outerNode === innerNode ? true : outerNode && 3 === outerNode.nodeType ? false : innerNode && 3 === innerNode.nodeType ? containsNode(outerNode, innerNode.parentNode) : "contains" in outerNode ? outerNode.contains(innerNode) : outerNode.compareDocumentPosition ? !!(outerNode.compareDocumentPosition(innerNode) & 16) : false : false;
  }
  function getActiveElementDeep(containerInfo) {
    containerInfo = null != containerInfo && null != containerInfo.ownerDocument && null != containerInfo.ownerDocument.defaultView ? containerInfo.ownerDocument.defaultView : window;
    for (var element = getActiveElement(containerInfo.document); element instanceof containerInfo.HTMLIFrameElement; ) {
      try {
        var JSCompiler_inline_result = "string" === typeof element.contentWindow.location.href;
      } catch (err) {
        JSCompiler_inline_result = false;
      }
      if (JSCompiler_inline_result) containerInfo = element.contentWindow;
      else break;
      element = getActiveElement(containerInfo.document);
    }
    return element;
  }
  function hasSelectionCapabilities(elem) {
    var nodeName = elem && elem.nodeName && elem.nodeName.toLowerCase();
    return nodeName && ("input" === nodeName && ("text" === elem.type || "search" === elem.type || "tel" === elem.type || "url" === elem.type || "password" === elem.type) || "textarea" === nodeName || "true" === elem.contentEditable);
  }
  var skipSelectionChangeEvent = canUseDOM && "documentMode" in document && 11 >= document.documentMode, activeElement = null, activeElementInst = null, lastSelection = null, mouseDown = false;
  function constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget) {
    var doc = nativeEventTarget.window === nativeEventTarget ? nativeEventTarget.document : 9 === nativeEventTarget.nodeType ? nativeEventTarget : nativeEventTarget.ownerDocument;
    mouseDown || null == activeElement || activeElement !== getActiveElement(doc) || (doc = activeElement, "selectionStart" in doc && hasSelectionCapabilities(doc) ? doc = { start: doc.selectionStart, end: doc.selectionEnd } : (doc = (doc.ownerDocument && doc.ownerDocument.defaultView || window).getSelection(), doc = {
      anchorNode: doc.anchorNode,
      anchorOffset: doc.anchorOffset,
      focusNode: doc.focusNode,
      focusOffset: doc.focusOffset
    }), lastSelection && shallowEqual(lastSelection, doc) || (lastSelection = doc, doc = accumulateTwoPhaseListeners(activeElementInst, "onSelect"), 0 < doc.length && (nativeEvent = new SyntheticEvent(
      "onSelect",
      "select",
      null,
      nativeEvent,
      nativeEventTarget
    ), dispatchQueue.push({ event: nativeEvent, listeners: doc }), nativeEvent.target = activeElement)));
  }
  function makePrefixMap(styleProp, eventName) {
    var prefixes = {};
    prefixes[styleProp.toLowerCase()] = eventName.toLowerCase();
    prefixes["Webkit" + styleProp] = "webkit" + eventName;
    prefixes["Moz" + styleProp] = "moz" + eventName;
    return prefixes;
  }
  var vendorPrefixes = {
    animationend: makePrefixMap("Animation", "AnimationEnd"),
    animationiteration: makePrefixMap("Animation", "AnimationIteration"),
    animationstart: makePrefixMap("Animation", "AnimationStart"),
    transitionrun: makePrefixMap("Transition", "TransitionRun"),
    transitionstart: makePrefixMap("Transition", "TransitionStart"),
    transitioncancel: makePrefixMap("Transition", "TransitionCancel"),
    transitionend: makePrefixMap("Transition", "TransitionEnd")
  }, prefixedEventNames = {}, style = {};
  canUseDOM && (style = document.createElement("div").style, "AnimationEvent" in window || (delete vendorPrefixes.animationend.animation, delete vendorPrefixes.animationiteration.animation, delete vendorPrefixes.animationstart.animation), "TransitionEvent" in window || delete vendorPrefixes.transitionend.transition);
  function getVendorPrefixedEventName(eventName) {
    if (prefixedEventNames[eventName]) return prefixedEventNames[eventName];
    if (!vendorPrefixes[eventName]) return eventName;
    var prefixMap = vendorPrefixes[eventName], styleProp;
    for (styleProp in prefixMap)
      if (prefixMap.hasOwnProperty(styleProp) && styleProp in style)
        return prefixedEventNames[eventName] = prefixMap[styleProp];
    return eventName;
  }
  var ANIMATION_END = getVendorPrefixedEventName("animationend"), ANIMATION_ITERATION = getVendorPrefixedEventName("animationiteration"), ANIMATION_START = getVendorPrefixedEventName("animationstart"), TRANSITION_RUN = getVendorPrefixedEventName("transitionrun"), TRANSITION_START = getVendorPrefixedEventName("transitionstart"), TRANSITION_CANCEL = getVendorPrefixedEventName("transitioncancel"), TRANSITION_END = getVendorPrefixedEventName("transitionend"), topLevelEventsToReactNames = /* @__PURE__ */ new Map(), simpleEventPluginEvents = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  simpleEventPluginEvents.push("scrollEnd");
  function registerSimpleEvent(domEventName, reactName) {
    topLevelEventsToReactNames.set(domEventName, reactName);
    registerTwoPhaseEvent(reactName, [domEventName]);
  }
  var CapturedStacks = /* @__PURE__ */ new WeakMap();
  function createCapturedValueAtFiber(value, source) {
    if ("object" === typeof value && null !== value) {
      var existing = CapturedStacks.get(value);
      if (void 0 !== existing) return existing;
      source = {
        value,
        source,
        stack: getStackByFiberInDevAndProd(source)
      };
      CapturedStacks.set(value, source);
      return source;
    }
    return {
      value,
      source,
      stack: getStackByFiberInDevAndProd(source)
    };
  }
  var concurrentQueues = [], concurrentQueuesIndex = 0, concurrentlyUpdatedLanes = 0;
  function finishQueueingConcurrentUpdates() {
    for (var endIndex = concurrentQueuesIndex, i = concurrentlyUpdatedLanes = concurrentQueuesIndex = 0; i < endIndex; ) {
      var fiber = concurrentQueues[i];
      concurrentQueues[i++] = null;
      var queue = concurrentQueues[i];
      concurrentQueues[i++] = null;
      var update = concurrentQueues[i];
      concurrentQueues[i++] = null;
      var lane = concurrentQueues[i];
      concurrentQueues[i++] = null;
      if (null !== queue && null !== update) {
        var pending = queue.pending;
        null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
        queue.pending = update;
      }
      0 !== lane && markUpdateLaneFromFiberToRoot(fiber, update, lane);
    }
  }
  function enqueueUpdate$1(fiber, queue, update, lane) {
    concurrentQueues[concurrentQueuesIndex++] = fiber;
    concurrentQueues[concurrentQueuesIndex++] = queue;
    concurrentQueues[concurrentQueuesIndex++] = update;
    concurrentQueues[concurrentQueuesIndex++] = lane;
    concurrentlyUpdatedLanes |= lane;
    fiber.lanes |= lane;
    fiber = fiber.alternate;
    null !== fiber && (fiber.lanes |= lane);
  }
  function enqueueConcurrentHookUpdate(fiber, queue, update, lane) {
    enqueueUpdate$1(fiber, queue, update, lane);
    return getRootForUpdatedFiber(fiber);
  }
  function enqueueConcurrentRenderForLane(fiber, lane) {
    enqueueUpdate$1(fiber, null, null, lane);
    return getRootForUpdatedFiber(fiber);
  }
  function markUpdateLaneFromFiberToRoot(sourceFiber, update, lane) {
    sourceFiber.lanes |= lane;
    var alternate = sourceFiber.alternate;
    null !== alternate && (alternate.lanes |= lane);
    for (var isHidden = false, parent = sourceFiber.return; null !== parent; )
      parent.childLanes |= lane, alternate = parent.alternate, null !== alternate && (alternate.childLanes |= lane), 22 === parent.tag && (sourceFiber = parent.stateNode, null === sourceFiber || sourceFiber._visibility & 1 || (isHidden = true)), sourceFiber = parent, parent = parent.return;
    return 3 === sourceFiber.tag ? (parent = sourceFiber.stateNode, isHidden && null !== update && (isHidden = 31 - clz32(lane), sourceFiber = parent.hiddenUpdates, alternate = sourceFiber[isHidden], null === alternate ? sourceFiber[isHidden] = [update] : alternate.push(update), update.lane = lane | 536870912), parent) : null;
  }
  function getRootForUpdatedFiber(sourceFiber) {
    if (50 < nestedUpdateCount)
      throw nestedUpdateCount = 0, rootWithNestedUpdates = null, Error(formatProdErrorMessage(185));
    for (var parent = sourceFiber.return; null !== parent; )
      sourceFiber = parent, parent = sourceFiber.return;
    return 3 === sourceFiber.tag ? sourceFiber.stateNode : null;
  }
  var emptyContextObject = {};
  function FiberNode(tag, pendingProps, key, mode) {
    this.tag = tag;
    this.key = key;
    this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
    this.index = 0;
    this.refCleanup = this.ref = null;
    this.pendingProps = pendingProps;
    this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
    this.mode = mode;
    this.subtreeFlags = this.flags = 0;
    this.deletions = null;
    this.childLanes = this.lanes = 0;
    this.alternate = null;
  }
  function createFiberImplClass(tag, pendingProps, key, mode) {
    return new FiberNode(tag, pendingProps, key, mode);
  }
  function shouldConstruct(Component) {
    Component = Component.prototype;
    return !(!Component || !Component.isReactComponent);
  }
  function createWorkInProgress(current, pendingProps) {
    var workInProgress2 = current.alternate;
    null === workInProgress2 ? (workInProgress2 = createFiberImplClass(
      current.tag,
      pendingProps,
      current.key,
      current.mode
    ), workInProgress2.elementType = current.elementType, workInProgress2.type = current.type, workInProgress2.stateNode = current.stateNode, workInProgress2.alternate = current, current.alternate = workInProgress2) : (workInProgress2.pendingProps = pendingProps, workInProgress2.type = current.type, workInProgress2.flags = 0, workInProgress2.subtreeFlags = 0, workInProgress2.deletions = null);
    workInProgress2.flags = current.flags & 65011712;
    workInProgress2.childLanes = current.childLanes;
    workInProgress2.lanes = current.lanes;
    workInProgress2.child = current.child;
    workInProgress2.memoizedProps = current.memoizedProps;
    workInProgress2.memoizedState = current.memoizedState;
    workInProgress2.updateQueue = current.updateQueue;
    pendingProps = current.dependencies;
    workInProgress2.dependencies = null === pendingProps ? null : { lanes: pendingProps.lanes, firstContext: pendingProps.firstContext };
    workInProgress2.sibling = current.sibling;
    workInProgress2.index = current.index;
    workInProgress2.ref = current.ref;
    workInProgress2.refCleanup = current.refCleanup;
    return workInProgress2;
  }
  function resetWorkInProgress(workInProgress2, renderLanes2) {
    workInProgress2.flags &= 65011714;
    var current = workInProgress2.alternate;
    null === current ? (workInProgress2.childLanes = 0, workInProgress2.lanes = renderLanes2, workInProgress2.child = null, workInProgress2.subtreeFlags = 0, workInProgress2.memoizedProps = null, workInProgress2.memoizedState = null, workInProgress2.updateQueue = null, workInProgress2.dependencies = null, workInProgress2.stateNode = null) : (workInProgress2.childLanes = current.childLanes, workInProgress2.lanes = current.lanes, workInProgress2.child = current.child, workInProgress2.subtreeFlags = 0, workInProgress2.deletions = null, workInProgress2.memoizedProps = current.memoizedProps, workInProgress2.memoizedState = current.memoizedState, workInProgress2.updateQueue = current.updateQueue, workInProgress2.type = current.type, renderLanes2 = current.dependencies, workInProgress2.dependencies = null === renderLanes2 ? null : {
      lanes: renderLanes2.lanes,
      firstContext: renderLanes2.firstContext
    });
    return workInProgress2;
  }
  function createFiberFromTypeAndProps(type, key, pendingProps, owner, mode, lanes) {
    var fiberTag = 0;
    owner = type;
    if ("function" === typeof type) shouldConstruct(type) && (fiberTag = 1);
    else if ("string" === typeof type)
      fiberTag = isHostHoistableType(
        type,
        pendingProps,
        contextStackCursor.current
      ) ? 26 : "html" === type || "head" === type || "body" === type ? 27 : 5;
    else
      a: switch (type) {
        case REACT_ACTIVITY_TYPE:
          return type = createFiberImplClass(31, pendingProps, key, mode), type.elementType = REACT_ACTIVITY_TYPE, type.lanes = lanes, type;
        case REACT_FRAGMENT_TYPE:
          return createFiberFromFragment(pendingProps.children, mode, lanes, key);
        case REACT_STRICT_MODE_TYPE:
          fiberTag = 8;
          mode |= 24;
          break;
        case REACT_PROFILER_TYPE:
          return type = createFiberImplClass(12, pendingProps, key, mode | 2), type.elementType = REACT_PROFILER_TYPE, type.lanes = lanes, type;
        case REACT_SUSPENSE_TYPE:
          return type = createFiberImplClass(13, pendingProps, key, mode), type.elementType = REACT_SUSPENSE_TYPE, type.lanes = lanes, type;
        case REACT_SUSPENSE_LIST_TYPE:
          return type = createFiberImplClass(19, pendingProps, key, mode), type.elementType = REACT_SUSPENSE_LIST_TYPE, type.lanes = lanes, type;
        default:
          if ("object" === typeof type && null !== type)
            switch (type.$$typeof) {
              case REACT_PROVIDER_TYPE:
              case REACT_CONTEXT_TYPE:
                fiberTag = 10;
                break a;
              case REACT_CONSUMER_TYPE:
                fiberTag = 9;
                break a;
              case REACT_FORWARD_REF_TYPE:
                fiberTag = 11;
                break a;
              case REACT_MEMO_TYPE:
                fiberTag = 14;
                break a;
              case REACT_LAZY_TYPE:
                fiberTag = 16;
                owner = null;
                break a;
            }
          fiberTag = 29;
          pendingProps = Error(
            formatProdErrorMessage(130, null === type ? "null" : typeof type, "")
          );
          owner = null;
      }
    key = createFiberImplClass(fiberTag, pendingProps, key, mode);
    key.elementType = type;
    key.type = owner;
    key.lanes = lanes;
    return key;
  }
  function createFiberFromFragment(elements, mode, lanes, key) {
    elements = createFiberImplClass(7, elements, key, mode);
    elements.lanes = lanes;
    return elements;
  }
  function createFiberFromText(content, mode, lanes) {
    content = createFiberImplClass(6, content, null, mode);
    content.lanes = lanes;
    return content;
  }
  function createFiberFromPortal(portal, mode, lanes) {
    mode = createFiberImplClass(
      4,
      null !== portal.children ? portal.children : [],
      portal.key,
      mode
    );
    mode.lanes = lanes;
    mode.stateNode = {
      containerInfo: portal.containerInfo,
      pendingChildren: null,
      implementation: portal.implementation
    };
    return mode;
  }
  var forkStack = [], forkStackIndex = 0, treeForkProvider = null, treeForkCount = 0, idStack = [], idStackIndex = 0, treeContextProvider = null, treeContextId = 1, treeContextOverflow = "";
  function pushTreeFork(workInProgress2, totalChildren) {
    forkStack[forkStackIndex++] = treeForkCount;
    forkStack[forkStackIndex++] = treeForkProvider;
    treeForkProvider = workInProgress2;
    treeForkCount = totalChildren;
  }
  function pushTreeId(workInProgress2, totalChildren, index2) {
    idStack[idStackIndex++] = treeContextId;
    idStack[idStackIndex++] = treeContextOverflow;
    idStack[idStackIndex++] = treeContextProvider;
    treeContextProvider = workInProgress2;
    var baseIdWithLeadingBit = treeContextId;
    workInProgress2 = treeContextOverflow;
    var baseLength = 32 - clz32(baseIdWithLeadingBit) - 1;
    baseIdWithLeadingBit &= ~(1 << baseLength);
    index2 += 1;
    var length = 32 - clz32(totalChildren) + baseLength;
    if (30 < length) {
      var numberOfOverflowBits = baseLength - baseLength % 5;
      length = (baseIdWithLeadingBit & (1 << numberOfOverflowBits) - 1).toString(32);
      baseIdWithLeadingBit >>= numberOfOverflowBits;
      baseLength -= numberOfOverflowBits;
      treeContextId = 1 << 32 - clz32(totalChildren) + baseLength | index2 << baseLength | baseIdWithLeadingBit;
      treeContextOverflow = length + workInProgress2;
    } else
      treeContextId = 1 << length | index2 << baseLength | baseIdWithLeadingBit, treeContextOverflow = workInProgress2;
  }
  function pushMaterializedTreeId(workInProgress2) {
    null !== workInProgress2.return && (pushTreeFork(workInProgress2, 1), pushTreeId(workInProgress2, 1, 0));
  }
  function popTreeContext(workInProgress2) {
    for (; workInProgress2 === treeForkProvider; )
      treeForkProvider = forkStack[--forkStackIndex], forkStack[forkStackIndex] = null, treeForkCount = forkStack[--forkStackIndex], forkStack[forkStackIndex] = null;
    for (; workInProgress2 === treeContextProvider; )
      treeContextProvider = idStack[--idStackIndex], idStack[idStackIndex] = null, treeContextOverflow = idStack[--idStackIndex], idStack[idStackIndex] = null, treeContextId = idStack[--idStackIndex], idStack[idStackIndex] = null;
  }
  var hydrationParentFiber = null, nextHydratableInstance = null, isHydrating = false, hydrationErrors = null, rootOrSingletonContext = false, HydrationMismatchException = Error(formatProdErrorMessage(519));
  function throwOnHydrationMismatch(fiber) {
    var error = Error(formatProdErrorMessage(418, ""));
    queueHydrationError(createCapturedValueAtFiber(error, fiber));
    throw HydrationMismatchException;
  }
  function prepareToHydrateHostInstance(fiber) {
    var instance = fiber.stateNode, type = fiber.type, props = fiber.memoizedProps;
    instance[internalInstanceKey] = fiber;
    instance[internalPropsKey] = props;
    switch (type) {
      case "dialog":
        listenToNonDelegatedEvent("cancel", instance);
        listenToNonDelegatedEvent("close", instance);
        break;
      case "iframe":
      case "object":
      case "embed":
        listenToNonDelegatedEvent("load", instance);
        break;
      case "video":
      case "audio":
        for (type = 0; type < mediaEventTypes.length; type++)
          listenToNonDelegatedEvent(mediaEventTypes[type], instance);
        break;
      case "source":
        listenToNonDelegatedEvent("error", instance);
        break;
      case "img":
      case "image":
      case "link":
        listenToNonDelegatedEvent("error", instance);
        listenToNonDelegatedEvent("load", instance);
        break;
      case "details":
        listenToNonDelegatedEvent("toggle", instance);
        break;
      case "input":
        listenToNonDelegatedEvent("invalid", instance);
        initInput(
          instance,
          props.value,
          props.defaultValue,
          props.checked,
          props.defaultChecked,
          props.type,
          props.name,
          true
        );
        track(instance);
        break;
      case "select":
        listenToNonDelegatedEvent("invalid", instance);
        break;
      case "textarea":
        listenToNonDelegatedEvent("invalid", instance), initTextarea(instance, props.value, props.defaultValue, props.children), track(instance);
    }
    type = props.children;
    "string" !== typeof type && "number" !== typeof type && "bigint" !== typeof type || instance.textContent === "" + type || true === props.suppressHydrationWarning || checkForUnmatchedText(instance.textContent, type) ? (null != props.popover && (listenToNonDelegatedEvent("beforetoggle", instance), listenToNonDelegatedEvent("toggle", instance)), null != props.onScroll && listenToNonDelegatedEvent("scroll", instance), null != props.onScrollEnd && listenToNonDelegatedEvent("scrollend", instance), null != props.onClick && (instance.onclick = noop$1), instance = true) : instance = false;
    instance || throwOnHydrationMismatch(fiber);
  }
  function popToNextHostParent(fiber) {
    for (hydrationParentFiber = fiber.return; hydrationParentFiber; )
      switch (hydrationParentFiber.tag) {
        case 5:
        case 13:
          rootOrSingletonContext = false;
          return;
        case 27:
        case 3:
          rootOrSingletonContext = true;
          return;
        default:
          hydrationParentFiber = hydrationParentFiber.return;
      }
  }
  function popHydrationState(fiber) {
    if (fiber !== hydrationParentFiber) return false;
    if (!isHydrating) return popToNextHostParent(fiber), isHydrating = true, false;
    var tag = fiber.tag, JSCompiler_temp;
    if (JSCompiler_temp = 3 !== tag && 27 !== tag) {
      if (JSCompiler_temp = 5 === tag)
        JSCompiler_temp = fiber.type, JSCompiler_temp = !("form" !== JSCompiler_temp && "button" !== JSCompiler_temp) || shouldSetTextContent(fiber.type, fiber.memoizedProps);
      JSCompiler_temp = !JSCompiler_temp;
    }
    JSCompiler_temp && nextHydratableInstance && throwOnHydrationMismatch(fiber);
    popToNextHostParent(fiber);
    if (13 === tag) {
      fiber = fiber.memoizedState;
      fiber = null !== fiber ? fiber.dehydrated : null;
      if (!fiber) throw Error(formatProdErrorMessage(317));
      a: {
        fiber = fiber.nextSibling;
        for (tag = 0; fiber; ) {
          if (8 === fiber.nodeType)
            if (JSCompiler_temp = fiber.data, "/$" === JSCompiler_temp) {
              if (0 === tag) {
                nextHydratableInstance = getNextHydratable(fiber.nextSibling);
                break a;
              }
              tag--;
            } else
              "$" !== JSCompiler_temp && "$!" !== JSCompiler_temp && "$?" !== JSCompiler_temp || tag++;
          fiber = fiber.nextSibling;
        }
        nextHydratableInstance = null;
      }
    } else
      27 === tag ? (tag = nextHydratableInstance, isSingletonScope(fiber.type) ? (fiber = previousHydratableOnEnteringScopedSingleton, previousHydratableOnEnteringScopedSingleton = null, nextHydratableInstance = fiber) : nextHydratableInstance = tag) : nextHydratableInstance = hydrationParentFiber ? getNextHydratable(fiber.stateNode.nextSibling) : null;
    return true;
  }
  function resetHydrationState() {
    nextHydratableInstance = hydrationParentFiber = null;
    isHydrating = false;
  }
  function upgradeHydrationErrorsToRecoverable() {
    var queuedErrors = hydrationErrors;
    null !== queuedErrors && (null === workInProgressRootRecoverableErrors ? workInProgressRootRecoverableErrors = queuedErrors : workInProgressRootRecoverableErrors.push.apply(
      workInProgressRootRecoverableErrors,
      queuedErrors
    ), hydrationErrors = null);
    return queuedErrors;
  }
  function queueHydrationError(error) {
    null === hydrationErrors ? hydrationErrors = [error] : hydrationErrors.push(error);
  }
  var valueCursor = createCursor(null), currentlyRenderingFiber$1 = null, lastContextDependency = null;
  function pushProvider(providerFiber, context, nextValue) {
    push(valueCursor, context._currentValue);
    context._currentValue = nextValue;
  }
  function popProvider(context) {
    context._currentValue = valueCursor.current;
    pop(valueCursor);
  }
  function scheduleContextWorkOnParentPath(parent, renderLanes2, propagationRoot) {
    for (; null !== parent; ) {
      var alternate = parent.alternate;
      (parent.childLanes & renderLanes2) !== renderLanes2 ? (parent.childLanes |= renderLanes2, null !== alternate && (alternate.childLanes |= renderLanes2)) : null !== alternate && (alternate.childLanes & renderLanes2) !== renderLanes2 && (alternate.childLanes |= renderLanes2);
      if (parent === propagationRoot) break;
      parent = parent.return;
    }
  }
  function propagateContextChanges(workInProgress2, contexts, renderLanes2, forcePropagateEntireTree) {
    var fiber = workInProgress2.child;
    null !== fiber && (fiber.return = workInProgress2);
    for (; null !== fiber; ) {
      var list = fiber.dependencies;
      if (null !== list) {
        var nextFiber = fiber.child;
        list = list.firstContext;
        a: for (; null !== list; ) {
          var dependency = list;
          list = fiber;
          for (var i = 0; i < contexts.length; i++)
            if (dependency.context === contexts[i]) {
              list.lanes |= renderLanes2;
              dependency = list.alternate;
              null !== dependency && (dependency.lanes |= renderLanes2);
              scheduleContextWorkOnParentPath(
                list.return,
                renderLanes2,
                workInProgress2
              );
              forcePropagateEntireTree || (nextFiber = null);
              break a;
            }
          list = dependency.next;
        }
      } else if (18 === fiber.tag) {
        nextFiber = fiber.return;
        if (null === nextFiber) throw Error(formatProdErrorMessage(341));
        nextFiber.lanes |= renderLanes2;
        list = nextFiber.alternate;
        null !== list && (list.lanes |= renderLanes2);
        scheduleContextWorkOnParentPath(nextFiber, renderLanes2, workInProgress2);
        nextFiber = null;
      } else nextFiber = fiber.child;
      if (null !== nextFiber) nextFiber.return = fiber;
      else
        for (nextFiber = fiber; null !== nextFiber; ) {
          if (nextFiber === workInProgress2) {
            nextFiber = null;
            break;
          }
          fiber = nextFiber.sibling;
          if (null !== fiber) {
            fiber.return = nextFiber.return;
            nextFiber = fiber;
            break;
          }
          nextFiber = nextFiber.return;
        }
      fiber = nextFiber;
    }
  }
  function propagateParentContextChanges(current, workInProgress2, renderLanes2, forcePropagateEntireTree) {
    current = null;
    for (var parent = workInProgress2, isInsidePropagationBailout = false; null !== parent; ) {
      if (!isInsidePropagationBailout) {
        if (0 !== (parent.flags & 524288)) isInsidePropagationBailout = true;
        else if (0 !== (parent.flags & 262144)) break;
      }
      if (10 === parent.tag) {
        var currentParent = parent.alternate;
        if (null === currentParent) throw Error(formatProdErrorMessage(387));
        currentParent = currentParent.memoizedProps;
        if (null !== currentParent) {
          var context = parent.type;
          objectIs(parent.pendingProps.value, currentParent.value) || (null !== current ? current.push(context) : current = [context]);
        }
      } else if (parent === hostTransitionProviderCursor.current) {
        currentParent = parent.alternate;
        if (null === currentParent) throw Error(formatProdErrorMessage(387));
        currentParent.memoizedState.memoizedState !== parent.memoizedState.memoizedState && (null !== current ? current.push(HostTransitionContext) : current = [HostTransitionContext]);
      }
      parent = parent.return;
    }
    null !== current && propagateContextChanges(
      workInProgress2,
      current,
      renderLanes2,
      forcePropagateEntireTree
    );
    workInProgress2.flags |= 262144;
  }
  function checkIfContextChanged(currentDependencies) {
    for (currentDependencies = currentDependencies.firstContext; null !== currentDependencies; ) {
      if (!objectIs(
        currentDependencies.context._currentValue,
        currentDependencies.memoizedValue
      ))
        return true;
      currentDependencies = currentDependencies.next;
    }
    return false;
  }
  function prepareToReadContext(workInProgress2) {
    currentlyRenderingFiber$1 = workInProgress2;
    lastContextDependency = null;
    workInProgress2 = workInProgress2.dependencies;
    null !== workInProgress2 && (workInProgress2.firstContext = null);
  }
  function readContext(context) {
    return readContextForConsumer(currentlyRenderingFiber$1, context);
  }
  function readContextDuringReconciliation(consumer, context) {
    null === currentlyRenderingFiber$1 && prepareToReadContext(consumer);
    return readContextForConsumer(consumer, context);
  }
  function readContextForConsumer(consumer, context) {
    var value = context._currentValue;
    context = { context, memoizedValue: value, next: null };
    if (null === lastContextDependency) {
      if (null === consumer) throw Error(formatProdErrorMessage(308));
      lastContextDependency = context;
      consumer.dependencies = { lanes: 0, firstContext: context };
      consumer.flags |= 524288;
    } else lastContextDependency = lastContextDependency.next = context;
    return value;
  }
  var AbortControllerLocal = "undefined" !== typeof AbortController ? AbortController : function() {
    var listeners2 = [], signal = this.signal = {
      aborted: false,
      addEventListener: function(type, listener) {
        listeners2.push(listener);
      }
    };
    this.abort = function() {
      signal.aborted = true;
      listeners2.forEach(function(listener) {
        return listener();
      });
    };
  }, scheduleCallback$2 = Scheduler.unstable_scheduleCallback, NormalPriority = Scheduler.unstable_NormalPriority, CacheContext = {
    $$typeof: REACT_CONTEXT_TYPE,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function createCache() {
    return {
      controller: new AbortControllerLocal(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function releaseCache(cache) {
    cache.refCount--;
    0 === cache.refCount && scheduleCallback$2(NormalPriority, function() {
      cache.controller.abort();
    });
  }
  var currentEntangledListeners = null, currentEntangledPendingCount = 0, currentEntangledLane = 0, currentEntangledActionThenable = null;
  function entangleAsyncAction(transition, thenable) {
    if (null === currentEntangledListeners) {
      var entangledListeners = currentEntangledListeners = [];
      currentEntangledPendingCount = 0;
      currentEntangledLane = requestTransitionLane();
      currentEntangledActionThenable = {
        status: "pending",
        value: void 0,
        then: function(resolve) {
          entangledListeners.push(resolve);
        }
      };
    }
    currentEntangledPendingCount++;
    thenable.then(pingEngtangledActionScope, pingEngtangledActionScope);
    return thenable;
  }
  function pingEngtangledActionScope() {
    if (0 === --currentEntangledPendingCount && null !== currentEntangledListeners) {
      null !== currentEntangledActionThenable && (currentEntangledActionThenable.status = "fulfilled");
      var listeners2 = currentEntangledListeners;
      currentEntangledListeners = null;
      currentEntangledLane = 0;
      currentEntangledActionThenable = null;
      for (var i = 0; i < listeners2.length; i++) (0, listeners2[i])();
    }
  }
  function chainThenableValue(thenable, result) {
    var listeners2 = [], thenableWithOverride = {
      status: "pending",
      value: null,
      reason: null,
      then: function(resolve) {
        listeners2.push(resolve);
      }
    };
    thenable.then(
      function() {
        thenableWithOverride.status = "fulfilled";
        thenableWithOverride.value = result;
        for (var i = 0; i < listeners2.length; i++) (0, listeners2[i])(result);
      },
      function(error) {
        thenableWithOverride.status = "rejected";
        thenableWithOverride.reason = error;
        for (error = 0; error < listeners2.length; error++)
          (0, listeners2[error])(void 0);
      }
    );
    return thenableWithOverride;
  }
  var prevOnStartTransitionFinish = ReactSharedInternals.S;
  ReactSharedInternals.S = function(transition, returnValue) {
    "object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && entangleAsyncAction(transition, returnValue);
    null !== prevOnStartTransitionFinish && prevOnStartTransitionFinish(transition, returnValue);
  };
  var resumedCache = createCursor(null);
  function peekCacheFromPool() {
    var cacheResumedFromPreviousRender = resumedCache.current;
    return null !== cacheResumedFromPreviousRender ? cacheResumedFromPreviousRender : workInProgressRoot.pooledCache;
  }
  function pushTransition(offscreenWorkInProgress, prevCachePool) {
    null === prevCachePool ? push(resumedCache, resumedCache.current) : push(resumedCache, prevCachePool.pool);
  }
  function getSuspendedCache() {
    var cacheFromPool = peekCacheFromPool();
    return null === cacheFromPool ? null : { parent: CacheContext._currentValue, pool: cacheFromPool };
  }
  var SuspenseException = Error(formatProdErrorMessage(460)), SuspenseyCommitException = Error(formatProdErrorMessage(474)), SuspenseActionException = Error(formatProdErrorMessage(542)), noopSuspenseyCommitThenable = { then: function() {
  } };
  function isThenableResolved(thenable) {
    thenable = thenable.status;
    return "fulfilled" === thenable || "rejected" === thenable;
  }
  function noop$3() {
  }
  function trackUsedThenable(thenableState2, thenable, index2) {
    index2 = thenableState2[index2];
    void 0 === index2 ? thenableState2.push(thenable) : index2 !== thenable && (thenable.then(noop$3, noop$3), thenable = index2);
    switch (thenable.status) {
      case "fulfilled":
        return thenable.value;
      case "rejected":
        throw thenableState2 = thenable.reason, checkIfUseWrappedInAsyncCatch(thenableState2), thenableState2;
      default:
        if ("string" === typeof thenable.status) thenable.then(noop$3, noop$3);
        else {
          thenableState2 = workInProgressRoot;
          if (null !== thenableState2 && 100 < thenableState2.shellSuspendCounter)
            throw Error(formatProdErrorMessage(482));
          thenableState2 = thenable;
          thenableState2.status = "pending";
          thenableState2.then(
            function(fulfilledValue) {
              if ("pending" === thenable.status) {
                var fulfilledThenable = thenable;
                fulfilledThenable.status = "fulfilled";
                fulfilledThenable.value = fulfilledValue;
              }
            },
            function(error) {
              if ("pending" === thenable.status) {
                var rejectedThenable = thenable;
                rejectedThenable.status = "rejected";
                rejectedThenable.reason = error;
              }
            }
          );
        }
        switch (thenable.status) {
          case "fulfilled":
            return thenable.value;
          case "rejected":
            throw thenableState2 = thenable.reason, checkIfUseWrappedInAsyncCatch(thenableState2), thenableState2;
        }
        suspendedThenable = thenable;
        throw SuspenseException;
    }
  }
  var suspendedThenable = null;
  function getSuspendedThenable() {
    if (null === suspendedThenable) throw Error(formatProdErrorMessage(459));
    var thenable = suspendedThenable;
    suspendedThenable = null;
    return thenable;
  }
  function checkIfUseWrappedInAsyncCatch(rejectedReason) {
    if (rejectedReason === SuspenseException || rejectedReason === SuspenseActionException)
      throw Error(formatProdErrorMessage(483));
  }
  var hasForceUpdate = false;
  function initializeUpdateQueue(fiber) {
    fiber.updateQueue = {
      baseState: fiber.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function cloneUpdateQueue(current, workInProgress2) {
    current = current.updateQueue;
    workInProgress2.updateQueue === current && (workInProgress2.updateQueue = {
      baseState: current.baseState,
      firstBaseUpdate: current.firstBaseUpdate,
      lastBaseUpdate: current.lastBaseUpdate,
      shared: current.shared,
      callbacks: null
    });
  }
  function createUpdate(lane) {
    return { lane, tag: 0, payload: null, callback: null, next: null };
  }
  function enqueueUpdate(fiber, update, lane) {
    var updateQueue = fiber.updateQueue;
    if (null === updateQueue) return null;
    updateQueue = updateQueue.shared;
    if (0 !== (executionContext & 2)) {
      var pending = updateQueue.pending;
      null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
      updateQueue.pending = update;
      update = getRootForUpdatedFiber(fiber);
      markUpdateLaneFromFiberToRoot(fiber, null, lane);
      return update;
    }
    enqueueUpdate$1(fiber, updateQueue, update, lane);
    return getRootForUpdatedFiber(fiber);
  }
  function entangleTransitions(root2, fiber, lane) {
    fiber = fiber.updateQueue;
    if (null !== fiber && (fiber = fiber.shared, 0 !== (lane & 4194048))) {
      var queueLanes = fiber.lanes;
      queueLanes &= root2.pendingLanes;
      lane |= queueLanes;
      fiber.lanes = lane;
      markRootEntangled(root2, lane);
    }
  }
  function enqueueCapturedUpdate(workInProgress2, capturedUpdate) {
    var queue = workInProgress2.updateQueue, current = workInProgress2.alternate;
    if (null !== current && (current = current.updateQueue, queue === current)) {
      var newFirst = null, newLast = null;
      queue = queue.firstBaseUpdate;
      if (null !== queue) {
        do {
          var clone = {
            lane: queue.lane,
            tag: queue.tag,
            payload: queue.payload,
            callback: null,
            next: null
          };
          null === newLast ? newFirst = newLast = clone : newLast = newLast.next = clone;
          queue = queue.next;
        } while (null !== queue);
        null === newLast ? newFirst = newLast = capturedUpdate : newLast = newLast.next = capturedUpdate;
      } else newFirst = newLast = capturedUpdate;
      queue = {
        baseState: current.baseState,
        firstBaseUpdate: newFirst,
        lastBaseUpdate: newLast,
        shared: current.shared,
        callbacks: current.callbacks
      };
      workInProgress2.updateQueue = queue;
      return;
    }
    workInProgress2 = queue.lastBaseUpdate;
    null === workInProgress2 ? queue.firstBaseUpdate = capturedUpdate : workInProgress2.next = capturedUpdate;
    queue.lastBaseUpdate = capturedUpdate;
  }
  var didReadFromEntangledAsyncAction = false;
  function suspendIfUpdateReadFromEntangledAsyncAction() {
    if (didReadFromEntangledAsyncAction) {
      var entangledActionThenable = currentEntangledActionThenable;
      if (null !== entangledActionThenable) throw entangledActionThenable;
    }
  }
  function processUpdateQueue(workInProgress$jscomp$0, props, instance$jscomp$0, renderLanes2) {
    didReadFromEntangledAsyncAction = false;
    var queue = workInProgress$jscomp$0.updateQueue;
    hasForceUpdate = false;
    var firstBaseUpdate = queue.firstBaseUpdate, lastBaseUpdate = queue.lastBaseUpdate, pendingQueue = queue.shared.pending;
    if (null !== pendingQueue) {
      queue.shared.pending = null;
      var lastPendingUpdate = pendingQueue, firstPendingUpdate = lastPendingUpdate.next;
      lastPendingUpdate.next = null;
      null === lastBaseUpdate ? firstBaseUpdate = firstPendingUpdate : lastBaseUpdate.next = firstPendingUpdate;
      lastBaseUpdate = lastPendingUpdate;
      var current = workInProgress$jscomp$0.alternate;
      null !== current && (current = current.updateQueue, pendingQueue = current.lastBaseUpdate, pendingQueue !== lastBaseUpdate && (null === pendingQueue ? current.firstBaseUpdate = firstPendingUpdate : pendingQueue.next = firstPendingUpdate, current.lastBaseUpdate = lastPendingUpdate));
    }
    if (null !== firstBaseUpdate) {
      var newState = queue.baseState;
      lastBaseUpdate = 0;
      current = firstPendingUpdate = lastPendingUpdate = null;
      pendingQueue = firstBaseUpdate;
      do {
        var updateLane = pendingQueue.lane & -536870913, isHiddenUpdate = updateLane !== pendingQueue.lane;
        if (isHiddenUpdate ? (workInProgressRootRenderLanes & updateLane) === updateLane : (renderLanes2 & updateLane) === updateLane) {
          0 !== updateLane && updateLane === currentEntangledLane && (didReadFromEntangledAsyncAction = true);
          null !== current && (current = current.next = {
            lane: 0,
            tag: pendingQueue.tag,
            payload: pendingQueue.payload,
            callback: null,
            next: null
          });
          a: {
            var workInProgress2 = workInProgress$jscomp$0, update = pendingQueue;
            updateLane = props;
            var instance = instance$jscomp$0;
            switch (update.tag) {
              case 1:
                workInProgress2 = update.payload;
                if ("function" === typeof workInProgress2) {
                  newState = workInProgress2.call(instance, newState, updateLane);
                  break a;
                }
                newState = workInProgress2;
                break a;
              case 3:
                workInProgress2.flags = workInProgress2.flags & -65537 | 128;
              case 0:
                workInProgress2 = update.payload;
                updateLane = "function" === typeof workInProgress2 ? workInProgress2.call(instance, newState, updateLane) : workInProgress2;
                if (null === updateLane || void 0 === updateLane) break a;
                newState = assign({}, newState, updateLane);
                break a;
              case 2:
                hasForceUpdate = true;
            }
          }
          updateLane = pendingQueue.callback;
          null !== updateLane && (workInProgress$jscomp$0.flags |= 64, isHiddenUpdate && (workInProgress$jscomp$0.flags |= 8192), isHiddenUpdate = queue.callbacks, null === isHiddenUpdate ? queue.callbacks = [updateLane] : isHiddenUpdate.push(updateLane));
        } else
          isHiddenUpdate = {
            lane: updateLane,
            tag: pendingQueue.tag,
            payload: pendingQueue.payload,
            callback: pendingQueue.callback,
            next: null
          }, null === current ? (firstPendingUpdate = current = isHiddenUpdate, lastPendingUpdate = newState) : current = current.next = isHiddenUpdate, lastBaseUpdate |= updateLane;
        pendingQueue = pendingQueue.next;
        if (null === pendingQueue)
          if (pendingQueue = queue.shared.pending, null === pendingQueue)
            break;
          else
            isHiddenUpdate = pendingQueue, pendingQueue = isHiddenUpdate.next, isHiddenUpdate.next = null, queue.lastBaseUpdate = isHiddenUpdate, queue.shared.pending = null;
      } while (1);
      null === current && (lastPendingUpdate = newState);
      queue.baseState = lastPendingUpdate;
      queue.firstBaseUpdate = firstPendingUpdate;
      queue.lastBaseUpdate = current;
      null === firstBaseUpdate && (queue.shared.lanes = 0);
      workInProgressRootSkippedLanes |= lastBaseUpdate;
      workInProgress$jscomp$0.lanes = lastBaseUpdate;
      workInProgress$jscomp$0.memoizedState = newState;
    }
  }
  function callCallback(callback, context) {
    if ("function" !== typeof callback)
      throw Error(formatProdErrorMessage(191, callback));
    callback.call(context);
  }
  function commitCallbacks(updateQueue, context) {
    var callbacks = updateQueue.callbacks;
    if (null !== callbacks)
      for (updateQueue.callbacks = null, updateQueue = 0; updateQueue < callbacks.length; updateQueue++)
        callCallback(callbacks[updateQueue], context);
  }
  var currentTreeHiddenStackCursor = createCursor(null), prevEntangledRenderLanesCursor = createCursor(0);
  function pushHiddenContext(fiber, context) {
    fiber = entangledRenderLanes;
    push(prevEntangledRenderLanesCursor, fiber);
    push(currentTreeHiddenStackCursor, context);
    entangledRenderLanes = fiber | context.baseLanes;
  }
  function reuseHiddenContextOnStack() {
    push(prevEntangledRenderLanesCursor, entangledRenderLanes);
    push(currentTreeHiddenStackCursor, currentTreeHiddenStackCursor.current);
  }
  function popHiddenContext() {
    entangledRenderLanes = prevEntangledRenderLanesCursor.current;
    pop(currentTreeHiddenStackCursor);
    pop(prevEntangledRenderLanesCursor);
  }
  var renderLanes = 0, currentlyRenderingFiber = null, currentHook = null, workInProgressHook = null, didScheduleRenderPhaseUpdate = false, didScheduleRenderPhaseUpdateDuringThisPass = false, shouldDoubleInvokeUserFnsInHooksDEV = false, localIdCounter = 0, thenableIndexCounter$1 = 0, thenableState$1 = null, globalClientIdCounter = 0;
  function throwInvalidHookError() {
    throw Error(formatProdErrorMessage(321));
  }
  function areHookInputsEqual(nextDeps, prevDeps) {
    if (null === prevDeps) return false;
    for (var i = 0; i < prevDeps.length && i < nextDeps.length; i++)
      if (!objectIs(nextDeps[i], prevDeps[i])) return false;
    return true;
  }
  function renderWithHooks(current, workInProgress2, Component, props, secondArg, nextRenderLanes) {
    renderLanes = nextRenderLanes;
    currentlyRenderingFiber = workInProgress2;
    workInProgress2.memoizedState = null;
    workInProgress2.updateQueue = null;
    workInProgress2.lanes = 0;
    ReactSharedInternals.H = null === current || null === current.memoizedState ? HooksDispatcherOnMount : HooksDispatcherOnUpdate;
    shouldDoubleInvokeUserFnsInHooksDEV = false;
    nextRenderLanes = Component(props, secondArg);
    shouldDoubleInvokeUserFnsInHooksDEV = false;
    didScheduleRenderPhaseUpdateDuringThisPass && (nextRenderLanes = renderWithHooksAgain(
      workInProgress2,
      Component,
      props,
      secondArg
    ));
    finishRenderingHooks(current);
    return nextRenderLanes;
  }
  function finishRenderingHooks(current) {
    ReactSharedInternals.H = ContextOnlyDispatcher;
    var didRenderTooFewHooks = null !== currentHook && null !== currentHook.next;
    renderLanes = 0;
    workInProgressHook = currentHook = currentlyRenderingFiber = null;
    didScheduleRenderPhaseUpdate = false;
    thenableIndexCounter$1 = 0;
    thenableState$1 = null;
    if (didRenderTooFewHooks) throw Error(formatProdErrorMessage(300));
    null === current || didReceiveUpdate || (current = current.dependencies, null !== current && checkIfContextChanged(current) && (didReceiveUpdate = true));
  }
  function renderWithHooksAgain(workInProgress2, Component, props, secondArg) {
    currentlyRenderingFiber = workInProgress2;
    var numberOfReRenders = 0;
    do {
      didScheduleRenderPhaseUpdateDuringThisPass && (thenableState$1 = null);
      thenableIndexCounter$1 = 0;
      didScheduleRenderPhaseUpdateDuringThisPass = false;
      if (25 <= numberOfReRenders) throw Error(formatProdErrorMessage(301));
      numberOfReRenders += 1;
      workInProgressHook = currentHook = null;
      if (null != workInProgress2.updateQueue) {
        var children = workInProgress2.updateQueue;
        children.lastEffect = null;
        children.events = null;
        children.stores = null;
        null != children.memoCache && (children.memoCache.index = 0);
      }
      ReactSharedInternals.H = HooksDispatcherOnRerender;
      children = Component(props, secondArg);
    } while (didScheduleRenderPhaseUpdateDuringThisPass);
    return children;
  }
  function TransitionAwareHostComponent() {
    var dispatcher = ReactSharedInternals.H, maybeThenable = dispatcher.useState()[0];
    maybeThenable = "function" === typeof maybeThenable.then ? useThenable(maybeThenable) : maybeThenable;
    dispatcher = dispatcher.useState()[0];
    (null !== currentHook ? currentHook.memoizedState : null) !== dispatcher && (currentlyRenderingFiber.flags |= 1024);
    return maybeThenable;
  }
  function checkDidRenderIdHook() {
    var didRenderIdHook = 0 !== localIdCounter;
    localIdCounter = 0;
    return didRenderIdHook;
  }
  function bailoutHooks(current, workInProgress2, lanes) {
    workInProgress2.updateQueue = current.updateQueue;
    workInProgress2.flags &= -2053;
    current.lanes &= ~lanes;
  }
  function resetHooksOnUnwind(workInProgress2) {
    if (didScheduleRenderPhaseUpdate) {
      for (workInProgress2 = workInProgress2.memoizedState; null !== workInProgress2; ) {
        var queue = workInProgress2.queue;
        null !== queue && (queue.pending = null);
        workInProgress2 = workInProgress2.next;
      }
      didScheduleRenderPhaseUpdate = false;
    }
    renderLanes = 0;
    workInProgressHook = currentHook = currentlyRenderingFiber = null;
    didScheduleRenderPhaseUpdateDuringThisPass = false;
    thenableIndexCounter$1 = localIdCounter = 0;
    thenableState$1 = null;
  }
  function mountWorkInProgressHook() {
    var hook = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    null === workInProgressHook ? currentlyRenderingFiber.memoizedState = workInProgressHook = hook : workInProgressHook = workInProgressHook.next = hook;
    return workInProgressHook;
  }
  function updateWorkInProgressHook() {
    if (null === currentHook) {
      var nextCurrentHook = currentlyRenderingFiber.alternate;
      nextCurrentHook = null !== nextCurrentHook ? nextCurrentHook.memoizedState : null;
    } else nextCurrentHook = currentHook.next;
    var nextWorkInProgressHook = null === workInProgressHook ? currentlyRenderingFiber.memoizedState : workInProgressHook.next;
    if (null !== nextWorkInProgressHook)
      workInProgressHook = nextWorkInProgressHook, currentHook = nextCurrentHook;
    else {
      if (null === nextCurrentHook) {
        if (null === currentlyRenderingFiber.alternate)
          throw Error(formatProdErrorMessage(467));
        throw Error(formatProdErrorMessage(310));
      }
      currentHook = nextCurrentHook;
      nextCurrentHook = {
        memoizedState: currentHook.memoizedState,
        baseState: currentHook.baseState,
        baseQueue: currentHook.baseQueue,
        queue: currentHook.queue,
        next: null
      };
      null === workInProgressHook ? currentlyRenderingFiber.memoizedState = workInProgressHook = nextCurrentHook : workInProgressHook = workInProgressHook.next = nextCurrentHook;
    }
    return workInProgressHook;
  }
  function createFunctionComponentUpdateQueue() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function useThenable(thenable) {
    var index2 = thenableIndexCounter$1;
    thenableIndexCounter$1 += 1;
    null === thenableState$1 && (thenableState$1 = []);
    thenable = trackUsedThenable(thenableState$1, thenable, index2);
    index2 = currentlyRenderingFiber;
    null === (null === workInProgressHook ? index2.memoizedState : workInProgressHook.next) && (index2 = index2.alternate, ReactSharedInternals.H = null === index2 || null === index2.memoizedState ? HooksDispatcherOnMount : HooksDispatcherOnUpdate);
    return thenable;
  }
  function use(usable) {
    if (null !== usable && "object" === typeof usable) {
      if ("function" === typeof usable.then) return useThenable(usable);
      if (usable.$$typeof === REACT_CONTEXT_TYPE) return readContext(usable);
    }
    throw Error(formatProdErrorMessage(438, String(usable)));
  }
  function useMemoCache(size) {
    var memoCache = null, updateQueue = currentlyRenderingFiber.updateQueue;
    null !== updateQueue && (memoCache = updateQueue.memoCache);
    if (null == memoCache) {
      var current = currentlyRenderingFiber.alternate;
      null !== current && (current = current.updateQueue, null !== current && (current = current.memoCache, null != current && (memoCache = {
        data: current.data.map(function(array) {
          return array.slice();
        }),
        index: 0
      })));
    }
    null == memoCache && (memoCache = { data: [], index: 0 });
    null === updateQueue && (updateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = updateQueue);
    updateQueue.memoCache = memoCache;
    updateQueue = memoCache.data[memoCache.index];
    if (void 0 === updateQueue)
      for (updateQueue = memoCache.data[memoCache.index] = Array(size), current = 0; current < size; current++)
        updateQueue[current] = REACT_MEMO_CACHE_SENTINEL;
    memoCache.index++;
    return updateQueue;
  }
  function basicStateReducer(state2, action) {
    return "function" === typeof action ? action(state2) : action;
  }
  function updateReducer(reducer) {
    var hook = updateWorkInProgressHook();
    return updateReducerImpl(hook, currentHook, reducer);
  }
  function updateReducerImpl(hook, current, reducer) {
    var queue = hook.queue;
    if (null === queue) throw Error(formatProdErrorMessage(311));
    queue.lastRenderedReducer = reducer;
    var baseQueue = hook.baseQueue, pendingQueue = queue.pending;
    if (null !== pendingQueue) {
      if (null !== baseQueue) {
        var baseFirst = baseQueue.next;
        baseQueue.next = pendingQueue.next;
        pendingQueue.next = baseFirst;
      }
      current.baseQueue = baseQueue = pendingQueue;
      queue.pending = null;
    }
    pendingQueue = hook.baseState;
    if (null === baseQueue) hook.memoizedState = pendingQueue;
    else {
      current = baseQueue.next;
      var newBaseQueueFirst = baseFirst = null, newBaseQueueLast = null, update = current, didReadFromEntangledAsyncAction$32 = false;
      do {
        var updateLane = update.lane & -536870913;
        if (updateLane !== update.lane ? (workInProgressRootRenderLanes & updateLane) === updateLane : (renderLanes & updateLane) === updateLane) {
          var revertLane = update.revertLane;
          if (0 === revertLane)
            null !== newBaseQueueLast && (newBaseQueueLast = newBaseQueueLast.next = {
              lane: 0,
              revertLane: 0,
              action: update.action,
              hasEagerState: update.hasEagerState,
              eagerState: update.eagerState,
              next: null
            }), updateLane === currentEntangledLane && (didReadFromEntangledAsyncAction$32 = true);
          else if ((renderLanes & revertLane) === revertLane) {
            update = update.next;
            revertLane === currentEntangledLane && (didReadFromEntangledAsyncAction$32 = true);
            continue;
          } else
            updateLane = {
              lane: 0,
              revertLane: update.revertLane,
              action: update.action,
              hasEagerState: update.hasEagerState,
              eagerState: update.eagerState,
              next: null
            }, null === newBaseQueueLast ? (newBaseQueueFirst = newBaseQueueLast = updateLane, baseFirst = pendingQueue) : newBaseQueueLast = newBaseQueueLast.next = updateLane, currentlyRenderingFiber.lanes |= revertLane, workInProgressRootSkippedLanes |= revertLane;
          updateLane = update.action;
          shouldDoubleInvokeUserFnsInHooksDEV && reducer(pendingQueue, updateLane);
          pendingQueue = update.hasEagerState ? update.eagerState : reducer(pendingQueue, updateLane);
        } else
          revertLane = {
            lane: updateLane,
            revertLane: update.revertLane,
            action: update.action,
            hasEagerState: update.hasEagerState,
            eagerState: update.eagerState,
            next: null
          }, null === newBaseQueueLast ? (newBaseQueueFirst = newBaseQueueLast = revertLane, baseFirst = pendingQueue) : newBaseQueueLast = newBaseQueueLast.next = revertLane, currentlyRenderingFiber.lanes |= updateLane, workInProgressRootSkippedLanes |= updateLane;
        update = update.next;
      } while (null !== update && update !== current);
      null === newBaseQueueLast ? baseFirst = pendingQueue : newBaseQueueLast.next = newBaseQueueFirst;
      if (!objectIs(pendingQueue, hook.memoizedState) && (didReceiveUpdate = true, didReadFromEntangledAsyncAction$32 && (reducer = currentEntangledActionThenable, null !== reducer)))
        throw reducer;
      hook.memoizedState = pendingQueue;
      hook.baseState = baseFirst;
      hook.baseQueue = newBaseQueueLast;
      queue.lastRenderedState = pendingQueue;
    }
    null === baseQueue && (queue.lanes = 0);
    return [hook.memoizedState, queue.dispatch];
  }
  function rerenderReducer(reducer) {
    var hook = updateWorkInProgressHook(), queue = hook.queue;
    if (null === queue) throw Error(formatProdErrorMessage(311));
    queue.lastRenderedReducer = reducer;
    var dispatch = queue.dispatch, lastRenderPhaseUpdate = queue.pending, newState = hook.memoizedState;
    if (null !== lastRenderPhaseUpdate) {
      queue.pending = null;
      var update = lastRenderPhaseUpdate = lastRenderPhaseUpdate.next;
      do
        newState = reducer(newState, update.action), update = update.next;
      while (update !== lastRenderPhaseUpdate);
      objectIs(newState, hook.memoizedState) || (didReceiveUpdate = true);
      hook.memoizedState = newState;
      null === hook.baseQueue && (hook.baseState = newState);
      queue.lastRenderedState = newState;
    }
    return [newState, dispatch];
  }
  function updateSyncExternalStore(subscribe, getSnapshot, getServerSnapshot) {
    var fiber = currentlyRenderingFiber, hook = updateWorkInProgressHook(), isHydrating$jscomp$0 = isHydrating;
    if (isHydrating$jscomp$0) {
      if (void 0 === getServerSnapshot) throw Error(formatProdErrorMessage(407));
      getServerSnapshot = getServerSnapshot();
    } else getServerSnapshot = getSnapshot();
    var snapshotChanged = !objectIs(
      (currentHook || hook).memoizedState,
      getServerSnapshot
    );
    snapshotChanged && (hook.memoizedState = getServerSnapshot, didReceiveUpdate = true);
    hook = hook.queue;
    var create = subscribeToStore.bind(null, fiber, hook, subscribe);
    updateEffectImpl(2048, 8, create, [subscribe]);
    if (hook.getSnapshot !== getSnapshot || snapshotChanged || null !== workInProgressHook && workInProgressHook.memoizedState.tag & 1) {
      fiber.flags |= 2048;
      pushSimpleEffect(
        9,
        createEffectInstance(),
        updateStoreInstance.bind(
          null,
          fiber,
          hook,
          getServerSnapshot,
          getSnapshot
        ),
        null
      );
      if (null === workInProgressRoot) throw Error(formatProdErrorMessage(349));
      isHydrating$jscomp$0 || 0 !== (renderLanes & 124) || pushStoreConsistencyCheck(fiber, getSnapshot, getServerSnapshot);
    }
    return getServerSnapshot;
  }
  function pushStoreConsistencyCheck(fiber, getSnapshot, renderedSnapshot) {
    fiber.flags |= 16384;
    fiber = { getSnapshot, value: renderedSnapshot };
    getSnapshot = currentlyRenderingFiber.updateQueue;
    null === getSnapshot ? (getSnapshot = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = getSnapshot, getSnapshot.stores = [fiber]) : (renderedSnapshot = getSnapshot.stores, null === renderedSnapshot ? getSnapshot.stores = [fiber] : renderedSnapshot.push(fiber));
  }
  function updateStoreInstance(fiber, inst, nextSnapshot, getSnapshot) {
    inst.value = nextSnapshot;
    inst.getSnapshot = getSnapshot;
    checkIfSnapshotChanged(inst) && forceStoreRerender(fiber);
  }
  function subscribeToStore(fiber, inst, subscribe) {
    return subscribe(function() {
      checkIfSnapshotChanged(inst) && forceStoreRerender(fiber);
    });
  }
  function checkIfSnapshotChanged(inst) {
    var latestGetSnapshot = inst.getSnapshot;
    inst = inst.value;
    try {
      var nextValue = latestGetSnapshot();
      return !objectIs(inst, nextValue);
    } catch (error) {
      return true;
    }
  }
  function forceStoreRerender(fiber) {
    var root2 = enqueueConcurrentRenderForLane(fiber, 2);
    null !== root2 && scheduleUpdateOnFiber(root2, fiber, 2);
  }
  function mountStateImpl(initialState) {
    var hook = mountWorkInProgressHook();
    if ("function" === typeof initialState) {
      var initialStateInitializer = initialState;
      initialState = initialStateInitializer();
      if (shouldDoubleInvokeUserFnsInHooksDEV) {
        setIsStrictModeForDevtools(true);
        try {
          initialStateInitializer();
        } finally {
          setIsStrictModeForDevtools(false);
        }
      }
    }
    hook.memoizedState = hook.baseState = initialState;
    hook.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: basicStateReducer,
      lastRenderedState: initialState
    };
    return hook;
  }
  function updateOptimisticImpl(hook, current, passthrough, reducer) {
    hook.baseState = passthrough;
    return updateReducerImpl(
      hook,
      currentHook,
      "function" === typeof reducer ? reducer : basicStateReducer
    );
  }
  function dispatchActionState(fiber, actionQueue, setPendingState, setState, payload) {
    if (isRenderPhaseUpdate(fiber)) throw Error(formatProdErrorMessage(485));
    fiber = actionQueue.action;
    if (null !== fiber) {
      var actionNode = {
        payload,
        action: fiber,
        next: null,
        isTransition: true,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(listener) {
          actionNode.listeners.push(listener);
        }
      };
      null !== ReactSharedInternals.T ? setPendingState(true) : actionNode.isTransition = false;
      setState(actionNode);
      setPendingState = actionQueue.pending;
      null === setPendingState ? (actionNode.next = actionQueue.pending = actionNode, runActionStateAction(actionQueue, actionNode)) : (actionNode.next = setPendingState.next, actionQueue.pending = setPendingState.next = actionNode);
    }
  }
  function runActionStateAction(actionQueue, node) {
    var action = node.action, payload = node.payload, prevState = actionQueue.state;
    if (node.isTransition) {
      var prevTransition = ReactSharedInternals.T, currentTransition = {};
      ReactSharedInternals.T = currentTransition;
      try {
        var returnValue = action(prevState, payload), onStartTransitionFinish = ReactSharedInternals.S;
        null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
        handleActionReturnValue(actionQueue, node, returnValue);
      } catch (error) {
        onActionError(actionQueue, node, error);
      } finally {
        ReactSharedInternals.T = prevTransition;
      }
    } else
      try {
        prevTransition = action(prevState, payload), handleActionReturnValue(actionQueue, node, prevTransition);
      } catch (error$38) {
        onActionError(actionQueue, node, error$38);
      }
  }
  function handleActionReturnValue(actionQueue, node, returnValue) {
    null !== returnValue && "object" === typeof returnValue && "function" === typeof returnValue.then ? returnValue.then(
      function(nextState) {
        onActionSuccess(actionQueue, node, nextState);
      },
      function(error) {
        return onActionError(actionQueue, node, error);
      }
    ) : onActionSuccess(actionQueue, node, returnValue);
  }
  function onActionSuccess(actionQueue, actionNode, nextState) {
    actionNode.status = "fulfilled";
    actionNode.value = nextState;
    notifyActionListeners(actionNode);
    actionQueue.state = nextState;
    actionNode = actionQueue.pending;
    null !== actionNode && (nextState = actionNode.next, nextState === actionNode ? actionQueue.pending = null : (nextState = nextState.next, actionNode.next = nextState, runActionStateAction(actionQueue, nextState)));
  }
  function onActionError(actionQueue, actionNode, error) {
    var last = actionQueue.pending;
    actionQueue.pending = null;
    if (null !== last) {
      last = last.next;
      do
        actionNode.status = "rejected", actionNode.reason = error, notifyActionListeners(actionNode), actionNode = actionNode.next;
      while (actionNode !== last);
    }
    actionQueue.action = null;
  }
  function notifyActionListeners(actionNode) {
    actionNode = actionNode.listeners;
    for (var i = 0; i < actionNode.length; i++) (0, actionNode[i])();
  }
  function actionStateReducer(oldState, newState) {
    return newState;
  }
  function mountActionState(action, initialStateProp) {
    if (isHydrating) {
      var ssrFormState = workInProgressRoot.formState;
      if (null !== ssrFormState) {
        a: {
          var JSCompiler_inline_result = currentlyRenderingFiber;
          if (isHydrating) {
            if (nextHydratableInstance) {
              b: {
                var JSCompiler_inline_result$jscomp$0 = nextHydratableInstance;
                for (var inRootOrSingleton = rootOrSingletonContext; 8 !== JSCompiler_inline_result$jscomp$0.nodeType; ) {
                  if (!inRootOrSingleton) {
                    JSCompiler_inline_result$jscomp$0 = null;
                    break b;
                  }
                  JSCompiler_inline_result$jscomp$0 = getNextHydratable(
                    JSCompiler_inline_result$jscomp$0.nextSibling
                  );
                  if (null === JSCompiler_inline_result$jscomp$0) {
                    JSCompiler_inline_result$jscomp$0 = null;
                    break b;
                  }
                }
                inRootOrSingleton = JSCompiler_inline_result$jscomp$0.data;
                JSCompiler_inline_result$jscomp$0 = "F!" === inRootOrSingleton || "F" === inRootOrSingleton ? JSCompiler_inline_result$jscomp$0 : null;
              }
              if (JSCompiler_inline_result$jscomp$0) {
                nextHydratableInstance = getNextHydratable(
                  JSCompiler_inline_result$jscomp$0.nextSibling
                );
                JSCompiler_inline_result = "F!" === JSCompiler_inline_result$jscomp$0.data;
                break a;
              }
            }
            throwOnHydrationMismatch(JSCompiler_inline_result);
          }
          JSCompiler_inline_result = false;
        }
        JSCompiler_inline_result && (initialStateProp = ssrFormState[0]);
      }
    }
    ssrFormState = mountWorkInProgressHook();
    ssrFormState.memoizedState = ssrFormState.baseState = initialStateProp;
    JSCompiler_inline_result = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: actionStateReducer,
      lastRenderedState: initialStateProp
    };
    ssrFormState.queue = JSCompiler_inline_result;
    ssrFormState = dispatchSetState.bind(
      null,
      currentlyRenderingFiber,
      JSCompiler_inline_result
    );
    JSCompiler_inline_result.dispatch = ssrFormState;
    JSCompiler_inline_result = mountStateImpl(false);
    inRootOrSingleton = dispatchOptimisticSetState.bind(
      null,
      currentlyRenderingFiber,
      false,
      JSCompiler_inline_result.queue
    );
    JSCompiler_inline_result = mountWorkInProgressHook();
    JSCompiler_inline_result$jscomp$0 = {
      state: initialStateProp,
      dispatch: null,
      action,
      pending: null
    };
    JSCompiler_inline_result.queue = JSCompiler_inline_result$jscomp$0;
    ssrFormState = dispatchActionState.bind(
      null,
      currentlyRenderingFiber,
      JSCompiler_inline_result$jscomp$0,
      inRootOrSingleton,
      ssrFormState
    );
    JSCompiler_inline_result$jscomp$0.dispatch = ssrFormState;
    JSCompiler_inline_result.memoizedState = action;
    return [initialStateProp, ssrFormState, false];
  }
  function updateActionState(action) {
    var stateHook = updateWorkInProgressHook();
    return updateActionStateImpl(stateHook, currentHook, action);
  }
  function updateActionStateImpl(stateHook, currentStateHook, action) {
    currentStateHook = updateReducerImpl(
      stateHook,
      currentStateHook,
      actionStateReducer
    )[0];
    stateHook = updateReducer(basicStateReducer)[0];
    if ("object" === typeof currentStateHook && null !== currentStateHook && "function" === typeof currentStateHook.then)
      try {
        var state2 = useThenable(currentStateHook);
      } catch (x) {
        if (x === SuspenseException) throw SuspenseActionException;
        throw x;
      }
    else state2 = currentStateHook;
    currentStateHook = updateWorkInProgressHook();
    var actionQueue = currentStateHook.queue, dispatch = actionQueue.dispatch;
    action !== currentStateHook.memoizedState && (currentlyRenderingFiber.flags |= 2048, pushSimpleEffect(
      9,
      createEffectInstance(),
      actionStateActionEffect.bind(null, actionQueue, action),
      null
    ));
    return [state2, dispatch, stateHook];
  }
  function actionStateActionEffect(actionQueue, action) {
    actionQueue.action = action;
  }
  function rerenderActionState(action) {
    var stateHook = updateWorkInProgressHook(), currentStateHook = currentHook;
    if (null !== currentStateHook)
      return updateActionStateImpl(stateHook, currentStateHook, action);
    updateWorkInProgressHook();
    stateHook = stateHook.memoizedState;
    currentStateHook = updateWorkInProgressHook();
    var dispatch = currentStateHook.queue.dispatch;
    currentStateHook.memoizedState = action;
    return [stateHook, dispatch, false];
  }
  function pushSimpleEffect(tag, inst, create, createDeps) {
    tag = { tag, create, deps: createDeps, inst, next: null };
    inst = currentlyRenderingFiber.updateQueue;
    null === inst && (inst = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = inst);
    create = inst.lastEffect;
    null === create ? inst.lastEffect = tag.next = tag : (createDeps = create.next, create.next = tag, tag.next = createDeps, inst.lastEffect = tag);
    return tag;
  }
  function createEffectInstance() {
    return { destroy: void 0, resource: void 0 };
  }
  function updateRef() {
    return updateWorkInProgressHook().memoizedState;
  }
  function mountEffectImpl(fiberFlags, hookFlags, create, createDeps) {
    var hook = mountWorkInProgressHook();
    createDeps = void 0 === createDeps ? null : createDeps;
    currentlyRenderingFiber.flags |= fiberFlags;
    hook.memoizedState = pushSimpleEffect(
      1 | hookFlags,
      createEffectInstance(),
      create,
      createDeps
    );
  }
  function updateEffectImpl(fiberFlags, hookFlags, create, deps) {
    var hook = updateWorkInProgressHook();
    deps = void 0 === deps ? null : deps;
    var inst = hook.memoizedState.inst;
    null !== currentHook && null !== deps && areHookInputsEqual(deps, currentHook.memoizedState.deps) ? hook.memoizedState = pushSimpleEffect(hookFlags, inst, create, deps) : (currentlyRenderingFiber.flags |= fiberFlags, hook.memoizedState = pushSimpleEffect(
      1 | hookFlags,
      inst,
      create,
      deps
    ));
  }
  function mountEffect(create, createDeps) {
    mountEffectImpl(8390656, 8, create, createDeps);
  }
  function updateEffect(create, createDeps) {
    updateEffectImpl(2048, 8, create, createDeps);
  }
  function updateInsertionEffect(create, deps) {
    return updateEffectImpl(4, 2, create, deps);
  }
  function updateLayoutEffect(create, deps) {
    return updateEffectImpl(4, 4, create, deps);
  }
  function imperativeHandleEffect(create, ref) {
    if ("function" === typeof ref) {
      create = create();
      var refCleanup = ref(create);
      return function() {
        "function" === typeof refCleanup ? refCleanup() : ref(null);
      };
    }
    if (null !== ref && void 0 !== ref)
      return create = create(), ref.current = create, function() {
        ref.current = null;
      };
  }
  function updateImperativeHandle(ref, create, deps) {
    deps = null !== deps && void 0 !== deps ? deps.concat([ref]) : null;
    updateEffectImpl(4, 4, imperativeHandleEffect.bind(null, create, ref), deps);
  }
  function mountDebugValue() {
  }
  function updateCallback(callback, deps) {
    var hook = updateWorkInProgressHook();
    deps = void 0 === deps ? null : deps;
    var prevState = hook.memoizedState;
    if (null !== deps && areHookInputsEqual(deps, prevState[1]))
      return prevState[0];
    hook.memoizedState = [callback, deps];
    return callback;
  }
  function updateMemo(nextCreate, deps) {
    var hook = updateWorkInProgressHook();
    deps = void 0 === deps ? null : deps;
    var prevState = hook.memoizedState;
    if (null !== deps && areHookInputsEqual(deps, prevState[1]))
      return prevState[0];
    prevState = nextCreate();
    if (shouldDoubleInvokeUserFnsInHooksDEV) {
      setIsStrictModeForDevtools(true);
      try {
        nextCreate();
      } finally {
        setIsStrictModeForDevtools(false);
      }
    }
    hook.memoizedState = [prevState, deps];
    return prevState;
  }
  function mountDeferredValueImpl(hook, value, initialValue) {
    if (void 0 === initialValue || 0 !== (renderLanes & 1073741824))
      return hook.memoizedState = value;
    hook.memoizedState = initialValue;
    hook = requestDeferredLane();
    currentlyRenderingFiber.lanes |= hook;
    workInProgressRootSkippedLanes |= hook;
    return initialValue;
  }
  function updateDeferredValueImpl(hook, prevValue, value, initialValue) {
    if (objectIs(value, prevValue)) return value;
    if (null !== currentTreeHiddenStackCursor.current)
      return hook = mountDeferredValueImpl(hook, value, initialValue), objectIs(hook, prevValue) || (didReceiveUpdate = true), hook;
    if (0 === (renderLanes & 42))
      return didReceiveUpdate = true, hook.memoizedState = value;
    hook = requestDeferredLane();
    currentlyRenderingFiber.lanes |= hook;
    workInProgressRootSkippedLanes |= hook;
    return prevValue;
  }
  function startTransition(fiber, queue, pendingState, finishedState, callback) {
    var previousPriority = ReactDOMSharedInternals.p;
    ReactDOMSharedInternals.p = 0 !== previousPriority && 8 > previousPriority ? previousPriority : 8;
    var prevTransition = ReactSharedInternals.T, currentTransition = {};
    ReactSharedInternals.T = currentTransition;
    dispatchOptimisticSetState(fiber, false, queue, pendingState);
    try {
      var returnValue = callback(), onStartTransitionFinish = ReactSharedInternals.S;
      null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
      if (null !== returnValue && "object" === typeof returnValue && "function" === typeof returnValue.then) {
        var thenableForFinishedState = chainThenableValue(
          returnValue,
          finishedState
        );
        dispatchSetStateInternal(
          fiber,
          queue,
          thenableForFinishedState,
          requestUpdateLane(fiber)
        );
      } else
        dispatchSetStateInternal(
          fiber,
          queue,
          finishedState,
          requestUpdateLane(fiber)
        );
    } catch (error) {
      dispatchSetStateInternal(
        fiber,
        queue,
        { then: function() {
        }, status: "rejected", reason: error },
        requestUpdateLane()
      );
    } finally {
      ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition;
    }
  }
  function noop$2() {
  }
  function startHostTransition(formFiber, pendingState, action, formData) {
    if (5 !== formFiber.tag) throw Error(formatProdErrorMessage(476));
    var queue = ensureFormComponentIsStateful(formFiber).queue;
    startTransition(
      formFiber,
      queue,
      pendingState,
      sharedNotPendingObject,
      null === action ? noop$2 : function() {
        requestFormReset$1(formFiber);
        return action(formData);
      }
    );
  }
  function ensureFormComponentIsStateful(formFiber) {
    var existingStateHook = formFiber.memoizedState;
    if (null !== existingStateHook) return existingStateHook;
    existingStateHook = {
      memoizedState: sharedNotPendingObject,
      baseState: sharedNotPendingObject,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: basicStateReducer,
        lastRenderedState: sharedNotPendingObject
      },
      next: null
    };
    var initialResetState = {};
    existingStateHook.next = {
      memoizedState: initialResetState,
      baseState: initialResetState,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: basicStateReducer,
        lastRenderedState: initialResetState
      },
      next: null
    };
    formFiber.memoizedState = existingStateHook;
    formFiber = formFiber.alternate;
    null !== formFiber && (formFiber.memoizedState = existingStateHook);
    return existingStateHook;
  }
  function requestFormReset$1(formFiber) {
    var resetStateQueue = ensureFormComponentIsStateful(formFiber).next.queue;
    dispatchSetStateInternal(formFiber, resetStateQueue, {}, requestUpdateLane());
  }
  function useHostTransitionStatus() {
    return readContext(HostTransitionContext);
  }
  function updateId() {
    return updateWorkInProgressHook().memoizedState;
  }
  function updateRefresh() {
    return updateWorkInProgressHook().memoizedState;
  }
  function refreshCache(fiber) {
    for (var provider = fiber.return; null !== provider; ) {
      switch (provider.tag) {
        case 24:
        case 3:
          var lane = requestUpdateLane();
          fiber = createUpdate(lane);
          var root$41 = enqueueUpdate(provider, fiber, lane);
          null !== root$41 && (scheduleUpdateOnFiber(root$41, provider, lane), entangleTransitions(root$41, provider, lane));
          provider = { cache: createCache() };
          fiber.payload = provider;
          return;
      }
      provider = provider.return;
    }
  }
  function dispatchReducerAction(fiber, queue, action) {
    var lane = requestUpdateLane();
    action = {
      lane,
      revertLane: 0,
      action,
      hasEagerState: false,
      eagerState: null,
      next: null
    };
    isRenderPhaseUpdate(fiber) ? enqueueRenderPhaseUpdate(queue, action) : (action = enqueueConcurrentHookUpdate(fiber, queue, action, lane), null !== action && (scheduleUpdateOnFiber(action, fiber, lane), entangleTransitionUpdate(action, queue, lane)));
  }
  function dispatchSetState(fiber, queue, action) {
    var lane = requestUpdateLane();
    dispatchSetStateInternal(fiber, queue, action, lane);
  }
  function dispatchSetStateInternal(fiber, queue, action, lane) {
    var update = {
      lane,
      revertLane: 0,
      action,
      hasEagerState: false,
      eagerState: null,
      next: null
    };
    if (isRenderPhaseUpdate(fiber)) enqueueRenderPhaseUpdate(queue, update);
    else {
      var alternate = fiber.alternate;
      if (0 === fiber.lanes && (null === alternate || 0 === alternate.lanes) && (alternate = queue.lastRenderedReducer, null !== alternate))
        try {
          var currentState = queue.lastRenderedState, eagerState = alternate(currentState, action);
          update.hasEagerState = true;
          update.eagerState = eagerState;
          if (objectIs(eagerState, currentState))
            return enqueueUpdate$1(fiber, queue, update, 0), null === workInProgressRoot && finishQueueingConcurrentUpdates(), false;
        } catch (error) {
        } finally {
        }
      action = enqueueConcurrentHookUpdate(fiber, queue, update, lane);
      if (null !== action)
        return scheduleUpdateOnFiber(action, fiber, lane), entangleTransitionUpdate(action, queue, lane), true;
    }
    return false;
  }
  function dispatchOptimisticSetState(fiber, throwIfDuringRender, queue, action) {
    action = {
      lane: 2,
      revertLane: requestTransitionLane(),
      action,
      hasEagerState: false,
      eagerState: null,
      next: null
    };
    if (isRenderPhaseUpdate(fiber)) {
      if (throwIfDuringRender) throw Error(formatProdErrorMessage(479));
    } else
      throwIfDuringRender = enqueueConcurrentHookUpdate(
        fiber,
        queue,
        action,
        2
      ), null !== throwIfDuringRender && scheduleUpdateOnFiber(throwIfDuringRender, fiber, 2);
  }
  function isRenderPhaseUpdate(fiber) {
    var alternate = fiber.alternate;
    return fiber === currentlyRenderingFiber || null !== alternate && alternate === currentlyRenderingFiber;
  }
  function enqueueRenderPhaseUpdate(queue, update) {
    didScheduleRenderPhaseUpdateDuringThisPass = didScheduleRenderPhaseUpdate = true;
    var pending = queue.pending;
    null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
    queue.pending = update;
  }
  function entangleTransitionUpdate(root2, queue, lane) {
    if (0 !== (lane & 4194048)) {
      var queueLanes = queue.lanes;
      queueLanes &= root2.pendingLanes;
      lane |= queueLanes;
      queue.lanes = lane;
      markRootEntangled(root2, lane);
    }
  }
  var ContextOnlyDispatcher = {
    readContext,
    use,
    useCallback: throwInvalidHookError,
    useContext: throwInvalidHookError,
    useEffect: throwInvalidHookError,
    useImperativeHandle: throwInvalidHookError,
    useLayoutEffect: throwInvalidHookError,
    useInsertionEffect: throwInvalidHookError,
    useMemo: throwInvalidHookError,
    useReducer: throwInvalidHookError,
    useRef: throwInvalidHookError,
    useState: throwInvalidHookError,
    useDebugValue: throwInvalidHookError,
    useDeferredValue: throwInvalidHookError,
    useTransition: throwInvalidHookError,
    useSyncExternalStore: throwInvalidHookError,
    useId: throwInvalidHookError,
    useHostTransitionStatus: throwInvalidHookError,
    useFormState: throwInvalidHookError,
    useActionState: throwInvalidHookError,
    useOptimistic: throwInvalidHookError,
    useMemoCache: throwInvalidHookError,
    useCacheRefresh: throwInvalidHookError
  }, HooksDispatcherOnMount = {
    readContext,
    use,
    useCallback: function(callback, deps) {
      mountWorkInProgressHook().memoizedState = [
        callback,
        void 0 === deps ? null : deps
      ];
      return callback;
    },
    useContext: readContext,
    useEffect: mountEffect,
    useImperativeHandle: function(ref, create, deps) {
      deps = null !== deps && void 0 !== deps ? deps.concat([ref]) : null;
      mountEffectImpl(
        4194308,
        4,
        imperativeHandleEffect.bind(null, create, ref),
        deps
      );
    },
    useLayoutEffect: function(create, deps) {
      return mountEffectImpl(4194308, 4, create, deps);
    },
    useInsertionEffect: function(create, deps) {
      mountEffectImpl(4, 2, create, deps);
    },
    useMemo: function(nextCreate, deps) {
      var hook = mountWorkInProgressHook();
      deps = void 0 === deps ? null : deps;
      var nextValue = nextCreate();
      if (shouldDoubleInvokeUserFnsInHooksDEV) {
        setIsStrictModeForDevtools(true);
        try {
          nextCreate();
        } finally {
          setIsStrictModeForDevtools(false);
        }
      }
      hook.memoizedState = [nextValue, deps];
      return nextValue;
    },
    useReducer: function(reducer, initialArg, init) {
      var hook = mountWorkInProgressHook();
      if (void 0 !== init) {
        var initialState = init(initialArg);
        if (shouldDoubleInvokeUserFnsInHooksDEV) {
          setIsStrictModeForDevtools(true);
          try {
            init(initialArg);
          } finally {
            setIsStrictModeForDevtools(false);
          }
        }
      } else initialState = initialArg;
      hook.memoizedState = hook.baseState = initialState;
      reducer = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: reducer,
        lastRenderedState: initialState
      };
      hook.queue = reducer;
      reducer = reducer.dispatch = dispatchReducerAction.bind(
        null,
        currentlyRenderingFiber,
        reducer
      );
      return [hook.memoizedState, reducer];
    },
    useRef: function(initialValue) {
      var hook = mountWorkInProgressHook();
      initialValue = { current: initialValue };
      return hook.memoizedState = initialValue;
    },
    useState: function(initialState) {
      initialState = mountStateImpl(initialState);
      var queue = initialState.queue, dispatch = dispatchSetState.bind(null, currentlyRenderingFiber, queue);
      queue.dispatch = dispatch;
      return [initialState.memoizedState, dispatch];
    },
    useDebugValue: mountDebugValue,
    useDeferredValue: function(value, initialValue) {
      var hook = mountWorkInProgressHook();
      return mountDeferredValueImpl(hook, value, initialValue);
    },
    useTransition: function() {
      var stateHook = mountStateImpl(false);
      stateHook = startTransition.bind(
        null,
        currentlyRenderingFiber,
        stateHook.queue,
        true,
        false
      );
      mountWorkInProgressHook().memoizedState = stateHook;
      return [false, stateHook];
    },
    useSyncExternalStore: function(subscribe, getSnapshot, getServerSnapshot) {
      var fiber = currentlyRenderingFiber, hook = mountWorkInProgressHook();
      if (isHydrating) {
        if (void 0 === getServerSnapshot)
          throw Error(formatProdErrorMessage(407));
        getServerSnapshot = getServerSnapshot();
      } else {
        getServerSnapshot = getSnapshot();
        if (null === workInProgressRoot)
          throw Error(formatProdErrorMessage(349));
        0 !== (workInProgressRootRenderLanes & 124) || pushStoreConsistencyCheck(fiber, getSnapshot, getServerSnapshot);
      }
      hook.memoizedState = getServerSnapshot;
      var inst = { value: getServerSnapshot, getSnapshot };
      hook.queue = inst;
      mountEffect(subscribeToStore.bind(null, fiber, inst, subscribe), [
        subscribe
      ]);
      fiber.flags |= 2048;
      pushSimpleEffect(
        9,
        createEffectInstance(),
        updateStoreInstance.bind(
          null,
          fiber,
          inst,
          getServerSnapshot,
          getSnapshot
        ),
        null
      );
      return getServerSnapshot;
    },
    useId: function() {
      var hook = mountWorkInProgressHook(), identifierPrefix = workInProgressRoot.identifierPrefix;
      if (isHydrating) {
        var JSCompiler_inline_result = treeContextOverflow;
        var idWithLeadingBit = treeContextId;
        JSCompiler_inline_result = (idWithLeadingBit & ~(1 << 32 - clz32(idWithLeadingBit) - 1)).toString(32) + JSCompiler_inline_result;
        identifierPrefix = "«" + identifierPrefix + "R" + JSCompiler_inline_result;
        JSCompiler_inline_result = localIdCounter++;
        0 < JSCompiler_inline_result && (identifierPrefix += "H" + JSCompiler_inline_result.toString(32));
        identifierPrefix += "»";
      } else
        JSCompiler_inline_result = globalClientIdCounter++, identifierPrefix = "«" + identifierPrefix + "r" + JSCompiler_inline_result.toString(32) + "»";
      return hook.memoizedState = identifierPrefix;
    },
    useHostTransitionStatus,
    useFormState: mountActionState,
    useActionState: mountActionState,
    useOptimistic: function(passthrough) {
      var hook = mountWorkInProgressHook();
      hook.memoizedState = hook.baseState = passthrough;
      var queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      hook.queue = queue;
      hook = dispatchOptimisticSetState.bind(
        null,
        currentlyRenderingFiber,
        true,
        queue
      );
      queue.dispatch = hook;
      return [passthrough, hook];
    },
    useMemoCache,
    useCacheRefresh: function() {
      return mountWorkInProgressHook().memoizedState = refreshCache.bind(
        null,
        currentlyRenderingFiber
      );
    }
  }, HooksDispatcherOnUpdate = {
    readContext,
    use,
    useCallback: updateCallback,
    useContext: readContext,
    useEffect: updateEffect,
    useImperativeHandle: updateImperativeHandle,
    useInsertionEffect: updateInsertionEffect,
    useLayoutEffect: updateLayoutEffect,
    useMemo: updateMemo,
    useReducer: updateReducer,
    useRef: updateRef,
    useState: function() {
      return updateReducer(basicStateReducer);
    },
    useDebugValue: mountDebugValue,
    useDeferredValue: function(value, initialValue) {
      var hook = updateWorkInProgressHook();
      return updateDeferredValueImpl(
        hook,
        currentHook.memoizedState,
        value,
        initialValue
      );
    },
    useTransition: function() {
      var booleanOrThenable = updateReducer(basicStateReducer)[0], start = updateWorkInProgressHook().memoizedState;
      return [
        "boolean" === typeof booleanOrThenable ? booleanOrThenable : useThenable(booleanOrThenable),
        start
      ];
    },
    useSyncExternalStore: updateSyncExternalStore,
    useId: updateId,
    useHostTransitionStatus,
    useFormState: updateActionState,
    useActionState: updateActionState,
    useOptimistic: function(passthrough, reducer) {
      var hook = updateWorkInProgressHook();
      return updateOptimisticImpl(hook, currentHook, passthrough, reducer);
    },
    useMemoCache,
    useCacheRefresh: updateRefresh
  }, HooksDispatcherOnRerender = {
    readContext,
    use,
    useCallback: updateCallback,
    useContext: readContext,
    useEffect: updateEffect,
    useImperativeHandle: updateImperativeHandle,
    useInsertionEffect: updateInsertionEffect,
    useLayoutEffect: updateLayoutEffect,
    useMemo: updateMemo,
    useReducer: rerenderReducer,
    useRef: updateRef,
    useState: function() {
      return rerenderReducer(basicStateReducer);
    },
    useDebugValue: mountDebugValue,
    useDeferredValue: function(value, initialValue) {
      var hook = updateWorkInProgressHook();
      return null === currentHook ? mountDeferredValueImpl(hook, value, initialValue) : updateDeferredValueImpl(
        hook,
        currentHook.memoizedState,
        value,
        initialValue
      );
    },
    useTransition: function() {
      var booleanOrThenable = rerenderReducer(basicStateReducer)[0], start = updateWorkInProgressHook().memoizedState;
      return [
        "boolean" === typeof booleanOrThenable ? booleanOrThenable : useThenable(booleanOrThenable),
        start
      ];
    },
    useSyncExternalStore: updateSyncExternalStore,
    useId: updateId,
    useHostTransitionStatus,
    useFormState: rerenderActionState,
    useActionState: rerenderActionState,
    useOptimistic: function(passthrough, reducer) {
      var hook = updateWorkInProgressHook();
      if (null !== currentHook)
        return updateOptimisticImpl(hook, currentHook, passthrough, reducer);
      hook.baseState = passthrough;
      return [passthrough, hook.queue.dispatch];
    },
    useMemoCache,
    useCacheRefresh: updateRefresh
  }, thenableState = null, thenableIndexCounter = 0;
  function unwrapThenable(thenable) {
    var index2 = thenableIndexCounter;
    thenableIndexCounter += 1;
    null === thenableState && (thenableState = []);
    return trackUsedThenable(thenableState, thenable, index2);
  }
  function coerceRef(workInProgress2, element) {
    element = element.props.ref;
    workInProgress2.ref = void 0 !== element ? element : null;
  }
  function throwOnInvalidObjectType(returnFiber, newChild) {
    if (newChild.$$typeof === REACT_LEGACY_ELEMENT_TYPE)
      throw Error(formatProdErrorMessage(525));
    returnFiber = Object.prototype.toString.call(newChild);
    throw Error(
      formatProdErrorMessage(
        31,
        "[object Object]" === returnFiber ? "object with keys {" + Object.keys(newChild).join(", ") + "}" : returnFiber
      )
    );
  }
  function resolveLazy(lazyType) {
    var init = lazyType._init;
    return init(lazyType._payload);
  }
  function createChildReconciler(shouldTrackSideEffects) {
    function deleteChild(returnFiber, childToDelete) {
      if (shouldTrackSideEffects) {
        var deletions = returnFiber.deletions;
        null === deletions ? (returnFiber.deletions = [childToDelete], returnFiber.flags |= 16) : deletions.push(childToDelete);
      }
    }
    function deleteRemainingChildren(returnFiber, currentFirstChild) {
      if (!shouldTrackSideEffects) return null;
      for (; null !== currentFirstChild; )
        deleteChild(returnFiber, currentFirstChild), currentFirstChild = currentFirstChild.sibling;
      return null;
    }
    function mapRemainingChildren(currentFirstChild) {
      for (var existingChildren = /* @__PURE__ */ new Map(); null !== currentFirstChild; )
        null !== currentFirstChild.key ? existingChildren.set(currentFirstChild.key, currentFirstChild) : existingChildren.set(currentFirstChild.index, currentFirstChild), currentFirstChild = currentFirstChild.sibling;
      return existingChildren;
    }
    function useFiber(fiber, pendingProps) {
      fiber = createWorkInProgress(fiber, pendingProps);
      fiber.index = 0;
      fiber.sibling = null;
      return fiber;
    }
    function placeChild(newFiber, lastPlacedIndex, newIndex) {
      newFiber.index = newIndex;
      if (!shouldTrackSideEffects)
        return newFiber.flags |= 1048576, lastPlacedIndex;
      newIndex = newFiber.alternate;
      if (null !== newIndex)
        return newIndex = newIndex.index, newIndex < lastPlacedIndex ? (newFiber.flags |= 67108866, lastPlacedIndex) : newIndex;
      newFiber.flags |= 67108866;
      return lastPlacedIndex;
    }
    function placeSingleChild(newFiber) {
      shouldTrackSideEffects && null === newFiber.alternate && (newFiber.flags |= 67108866);
      return newFiber;
    }
    function updateTextNode(returnFiber, current, textContent, lanes) {
      if (null === current || 6 !== current.tag)
        return current = createFiberFromText(textContent, returnFiber.mode, lanes), current.return = returnFiber, current;
      current = useFiber(current, textContent);
      current.return = returnFiber;
      return current;
    }
    function updateElement(returnFiber, current, element, lanes) {
      var elementType = element.type;
      if (elementType === REACT_FRAGMENT_TYPE)
        return updateFragment(
          returnFiber,
          current,
          element.props.children,
          lanes,
          element.key
        );
      if (null !== current && (current.elementType === elementType || "object" === typeof elementType && null !== elementType && elementType.$$typeof === REACT_LAZY_TYPE && resolveLazy(elementType) === current.type))
        return current = useFiber(current, element.props), coerceRef(current, element), current.return = returnFiber, current;
      current = createFiberFromTypeAndProps(
        element.type,
        element.key,
        element.props,
        null,
        returnFiber.mode,
        lanes
      );
      coerceRef(current, element);
      current.return = returnFiber;
      return current;
    }
    function updatePortal(returnFiber, current, portal, lanes) {
      if (null === current || 4 !== current.tag || current.stateNode.containerInfo !== portal.containerInfo || current.stateNode.implementation !== portal.implementation)
        return current = createFiberFromPortal(portal, returnFiber.mode, lanes), current.return = returnFiber, current;
      current = useFiber(current, portal.children || []);
      current.return = returnFiber;
      return current;
    }
    function updateFragment(returnFiber, current, fragment, lanes, key) {
      if (null === current || 7 !== current.tag)
        return current = createFiberFromFragment(
          fragment,
          returnFiber.mode,
          lanes,
          key
        ), current.return = returnFiber, current;
      current = useFiber(current, fragment);
      current.return = returnFiber;
      return current;
    }
    function createChild(returnFiber, newChild, lanes) {
      if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild)
        return newChild = createFiberFromText(
          "" + newChild,
          returnFiber.mode,
          lanes
        ), newChild.return = returnFiber, newChild;
      if ("object" === typeof newChild && null !== newChild) {
        switch (newChild.$$typeof) {
          case REACT_ELEMENT_TYPE:
            return lanes = createFiberFromTypeAndProps(
              newChild.type,
              newChild.key,
              newChild.props,
              null,
              returnFiber.mode,
              lanes
            ), coerceRef(lanes, newChild), lanes.return = returnFiber, lanes;
          case REACT_PORTAL_TYPE:
            return newChild = createFiberFromPortal(
              newChild,
              returnFiber.mode,
              lanes
            ), newChild.return = returnFiber, newChild;
          case REACT_LAZY_TYPE:
            var init = newChild._init;
            newChild = init(newChild._payload);
            return createChild(returnFiber, newChild, lanes);
        }
        if (isArrayImpl(newChild) || getIteratorFn(newChild))
          return newChild = createFiberFromFragment(
            newChild,
            returnFiber.mode,
            lanes,
            null
          ), newChild.return = returnFiber, newChild;
        if ("function" === typeof newChild.then)
          return createChild(returnFiber, unwrapThenable(newChild), lanes);
        if (newChild.$$typeof === REACT_CONTEXT_TYPE)
          return createChild(
            returnFiber,
            readContextDuringReconciliation(returnFiber, newChild),
            lanes
          );
        throwOnInvalidObjectType(returnFiber, newChild);
      }
      return null;
    }
    function updateSlot(returnFiber, oldFiber, newChild, lanes) {
      var key = null !== oldFiber ? oldFiber.key : null;
      if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild)
        return null !== key ? null : updateTextNode(returnFiber, oldFiber, "" + newChild, lanes);
      if ("object" === typeof newChild && null !== newChild) {
        switch (newChild.$$typeof) {
          case REACT_ELEMENT_TYPE:
            return newChild.key === key ? updateElement(returnFiber, oldFiber, newChild, lanes) : null;
          case REACT_PORTAL_TYPE:
            return newChild.key === key ? updatePortal(returnFiber, oldFiber, newChild, lanes) : null;
          case REACT_LAZY_TYPE:
            return key = newChild._init, newChild = key(newChild._payload), updateSlot(returnFiber, oldFiber, newChild, lanes);
        }
        if (isArrayImpl(newChild) || getIteratorFn(newChild))
          return null !== key ? null : updateFragment(returnFiber, oldFiber, newChild, lanes, null);
        if ("function" === typeof newChild.then)
          return updateSlot(
            returnFiber,
            oldFiber,
            unwrapThenable(newChild),
            lanes
          );
        if (newChild.$$typeof === REACT_CONTEXT_TYPE)
          return updateSlot(
            returnFiber,
            oldFiber,
            readContextDuringReconciliation(returnFiber, newChild),
            lanes
          );
        throwOnInvalidObjectType(returnFiber, newChild);
      }
      return null;
    }
    function updateFromMap(existingChildren, returnFiber, newIdx, newChild, lanes) {
      if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild)
        return existingChildren = existingChildren.get(newIdx) || null, updateTextNode(returnFiber, existingChildren, "" + newChild, lanes);
      if ("object" === typeof newChild && null !== newChild) {
        switch (newChild.$$typeof) {
          case REACT_ELEMENT_TYPE:
            return existingChildren = existingChildren.get(
              null === newChild.key ? newIdx : newChild.key
            ) || null, updateElement(returnFiber, existingChildren, newChild, lanes);
          case REACT_PORTAL_TYPE:
            return existingChildren = existingChildren.get(
              null === newChild.key ? newIdx : newChild.key
            ) || null, updatePortal(returnFiber, existingChildren, newChild, lanes);
          case REACT_LAZY_TYPE:
            var init = newChild._init;
            newChild = init(newChild._payload);
            return updateFromMap(
              existingChildren,
              returnFiber,
              newIdx,
              newChild,
              lanes
            );
        }
        if (isArrayImpl(newChild) || getIteratorFn(newChild))
          return existingChildren = existingChildren.get(newIdx) || null, updateFragment(returnFiber, existingChildren, newChild, lanes, null);
        if ("function" === typeof newChild.then)
          return updateFromMap(
            existingChildren,
            returnFiber,
            newIdx,
            unwrapThenable(newChild),
            lanes
          );
        if (newChild.$$typeof === REACT_CONTEXT_TYPE)
          return updateFromMap(
            existingChildren,
            returnFiber,
            newIdx,
            readContextDuringReconciliation(returnFiber, newChild),
            lanes
          );
        throwOnInvalidObjectType(returnFiber, newChild);
      }
      return null;
    }
    function reconcileChildrenArray(returnFiber, currentFirstChild, newChildren, lanes) {
      for (var resultingFirstChild = null, previousNewFiber = null, oldFiber = currentFirstChild, newIdx = currentFirstChild = 0, nextOldFiber = null; null !== oldFiber && newIdx < newChildren.length; newIdx++) {
        oldFiber.index > newIdx ? (nextOldFiber = oldFiber, oldFiber = null) : nextOldFiber = oldFiber.sibling;
        var newFiber = updateSlot(
          returnFiber,
          oldFiber,
          newChildren[newIdx],
          lanes
        );
        if (null === newFiber) {
          null === oldFiber && (oldFiber = nextOldFiber);
          break;
        }
        shouldTrackSideEffects && oldFiber && null === newFiber.alternate && deleteChild(returnFiber, oldFiber);
        currentFirstChild = placeChild(newFiber, currentFirstChild, newIdx);
        null === previousNewFiber ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber;
        previousNewFiber = newFiber;
        oldFiber = nextOldFiber;
      }
      if (newIdx === newChildren.length)
        return deleteRemainingChildren(returnFiber, oldFiber), isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
      if (null === oldFiber) {
        for (; newIdx < newChildren.length; newIdx++)
          oldFiber = createChild(returnFiber, newChildren[newIdx], lanes), null !== oldFiber && (currentFirstChild = placeChild(
            oldFiber,
            currentFirstChild,
            newIdx
          ), null === previousNewFiber ? resultingFirstChild = oldFiber : previousNewFiber.sibling = oldFiber, previousNewFiber = oldFiber);
        isHydrating && pushTreeFork(returnFiber, newIdx);
        return resultingFirstChild;
      }
      for (oldFiber = mapRemainingChildren(oldFiber); newIdx < newChildren.length; newIdx++)
        nextOldFiber = updateFromMap(
          oldFiber,
          returnFiber,
          newIdx,
          newChildren[newIdx],
          lanes
        ), null !== nextOldFiber && (shouldTrackSideEffects && null !== nextOldFiber.alternate && oldFiber.delete(
          null === nextOldFiber.key ? newIdx : nextOldFiber.key
        ), currentFirstChild = placeChild(
          nextOldFiber,
          currentFirstChild,
          newIdx
        ), null === previousNewFiber ? resultingFirstChild = nextOldFiber : previousNewFiber.sibling = nextOldFiber, previousNewFiber = nextOldFiber);
      shouldTrackSideEffects && oldFiber.forEach(function(child) {
        return deleteChild(returnFiber, child);
      });
      isHydrating && pushTreeFork(returnFiber, newIdx);
      return resultingFirstChild;
    }
    function reconcileChildrenIterator(returnFiber, currentFirstChild, newChildren, lanes) {
      if (null == newChildren) throw Error(formatProdErrorMessage(151));
      for (var resultingFirstChild = null, previousNewFiber = null, oldFiber = currentFirstChild, newIdx = currentFirstChild = 0, nextOldFiber = null, step = newChildren.next(); null !== oldFiber && !step.done; newIdx++, step = newChildren.next()) {
        oldFiber.index > newIdx ? (nextOldFiber = oldFiber, oldFiber = null) : nextOldFiber = oldFiber.sibling;
        var newFiber = updateSlot(returnFiber, oldFiber, step.value, lanes);
        if (null === newFiber) {
          null === oldFiber && (oldFiber = nextOldFiber);
          break;
        }
        shouldTrackSideEffects && oldFiber && null === newFiber.alternate && deleteChild(returnFiber, oldFiber);
        currentFirstChild = placeChild(newFiber, currentFirstChild, newIdx);
        null === previousNewFiber ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber;
        previousNewFiber = newFiber;
        oldFiber = nextOldFiber;
      }
      if (step.done)
        return deleteRemainingChildren(returnFiber, oldFiber), isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
      if (null === oldFiber) {
        for (; !step.done; newIdx++, step = newChildren.next())
          step = createChild(returnFiber, step.value, lanes), null !== step && (currentFirstChild = placeChild(step, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = step : previousNewFiber.sibling = step, previousNewFiber = step);
        isHydrating && pushTreeFork(returnFiber, newIdx);
        return resultingFirstChild;
      }
      for (oldFiber = mapRemainingChildren(oldFiber); !step.done; newIdx++, step = newChildren.next())
        step = updateFromMap(oldFiber, returnFiber, newIdx, step.value, lanes), null !== step && (shouldTrackSideEffects && null !== step.alternate && oldFiber.delete(null === step.key ? newIdx : step.key), currentFirstChild = placeChild(step, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = step : previousNewFiber.sibling = step, previousNewFiber = step);
      shouldTrackSideEffects && oldFiber.forEach(function(child) {
        return deleteChild(returnFiber, child);
      });
      isHydrating && pushTreeFork(returnFiber, newIdx);
      return resultingFirstChild;
    }
    function reconcileChildFibersImpl(returnFiber, currentFirstChild, newChild, lanes) {
      "object" === typeof newChild && null !== newChild && newChild.type === REACT_FRAGMENT_TYPE && null === newChild.key && (newChild = newChild.props.children);
      if ("object" === typeof newChild && null !== newChild) {
        switch (newChild.$$typeof) {
          case REACT_ELEMENT_TYPE:
            a: {
              for (var key = newChild.key; null !== currentFirstChild; ) {
                if (currentFirstChild.key === key) {
                  key = newChild.type;
                  if (key === REACT_FRAGMENT_TYPE) {
                    if (7 === currentFirstChild.tag) {
                      deleteRemainingChildren(
                        returnFiber,
                        currentFirstChild.sibling
                      );
                      lanes = useFiber(
                        currentFirstChild,
                        newChild.props.children
                      );
                      lanes.return = returnFiber;
                      returnFiber = lanes;
                      break a;
                    }
                  } else if (currentFirstChild.elementType === key || "object" === typeof key && null !== key && key.$$typeof === REACT_LAZY_TYPE && resolveLazy(key) === currentFirstChild.type) {
                    deleteRemainingChildren(
                      returnFiber,
                      currentFirstChild.sibling
                    );
                    lanes = useFiber(currentFirstChild, newChild.props);
                    coerceRef(lanes, newChild);
                    lanes.return = returnFiber;
                    returnFiber = lanes;
                    break a;
                  }
                  deleteRemainingChildren(returnFiber, currentFirstChild);
                  break;
                } else deleteChild(returnFiber, currentFirstChild);
                currentFirstChild = currentFirstChild.sibling;
              }
              newChild.type === REACT_FRAGMENT_TYPE ? (lanes = createFiberFromFragment(
                newChild.props.children,
                returnFiber.mode,
                lanes,
                newChild.key
              ), lanes.return = returnFiber, returnFiber = lanes) : (lanes = createFiberFromTypeAndProps(
                newChild.type,
                newChild.key,
                newChild.props,
                null,
                returnFiber.mode,
                lanes
              ), coerceRef(lanes, newChild), lanes.return = returnFiber, returnFiber = lanes);
            }
            return placeSingleChild(returnFiber);
          case REACT_PORTAL_TYPE:
            a: {
              for (key = newChild.key; null !== currentFirstChild; ) {
                if (currentFirstChild.key === key)
                  if (4 === currentFirstChild.tag && currentFirstChild.stateNode.containerInfo === newChild.containerInfo && currentFirstChild.stateNode.implementation === newChild.implementation) {
                    deleteRemainingChildren(
                      returnFiber,
                      currentFirstChild.sibling
                    );
                    lanes = useFiber(currentFirstChild, newChild.children || []);
                    lanes.return = returnFiber;
                    returnFiber = lanes;
                    break a;
                  } else {
                    deleteRemainingChildren(returnFiber, currentFirstChild);
                    break;
                  }
                else deleteChild(returnFiber, currentFirstChild);
                currentFirstChild = currentFirstChild.sibling;
              }
              lanes = createFiberFromPortal(newChild, returnFiber.mode, lanes);
              lanes.return = returnFiber;
              returnFiber = lanes;
            }
            return placeSingleChild(returnFiber);
          case REACT_LAZY_TYPE:
            return key = newChild._init, newChild = key(newChild._payload), reconcileChildFibersImpl(
              returnFiber,
              currentFirstChild,
              newChild,
              lanes
            );
        }
        if (isArrayImpl(newChild))
          return reconcileChildrenArray(
            returnFiber,
            currentFirstChild,
            newChild,
            lanes
          );
        if (getIteratorFn(newChild)) {
          key = getIteratorFn(newChild);
          if ("function" !== typeof key) throw Error(formatProdErrorMessage(150));
          newChild = key.call(newChild);
          return reconcileChildrenIterator(
            returnFiber,
            currentFirstChild,
            newChild,
            lanes
          );
        }
        if ("function" === typeof newChild.then)
          return reconcileChildFibersImpl(
            returnFiber,
            currentFirstChild,
            unwrapThenable(newChild),
            lanes
          );
        if (newChild.$$typeof === REACT_CONTEXT_TYPE)
          return reconcileChildFibersImpl(
            returnFiber,
            currentFirstChild,
            readContextDuringReconciliation(returnFiber, newChild),
            lanes
          );
        throwOnInvalidObjectType(returnFiber, newChild);
      }
      return "string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild ? (newChild = "" + newChild, null !== currentFirstChild && 6 === currentFirstChild.tag ? (deleteRemainingChildren(returnFiber, currentFirstChild.sibling), lanes = useFiber(currentFirstChild, newChild), lanes.return = returnFiber, returnFiber = lanes) : (deleteRemainingChildren(returnFiber, currentFirstChild), lanes = createFiberFromText(newChild, returnFiber.mode, lanes), lanes.return = returnFiber, returnFiber = lanes), placeSingleChild(returnFiber)) : deleteRemainingChildren(returnFiber, currentFirstChild);
    }
    return function(returnFiber, currentFirstChild, newChild, lanes) {
      try {
        thenableIndexCounter = 0;
        var firstChildFiber = reconcileChildFibersImpl(
          returnFiber,
          currentFirstChild,
          newChild,
          lanes
        );
        thenableState = null;
        return firstChildFiber;
      } catch (x) {
        if (x === SuspenseException || x === SuspenseActionException) throw x;
        var fiber = createFiberImplClass(29, x, null, returnFiber.mode);
        fiber.lanes = lanes;
        fiber.return = returnFiber;
        return fiber;
      } finally {
      }
    };
  }
  var reconcileChildFibers = createChildReconciler(true), mountChildFibers = createChildReconciler(false), suspenseHandlerStackCursor = createCursor(null), shellBoundary = null;
  function pushPrimaryTreeSuspenseHandler(handler) {
    var current = handler.alternate;
    push(suspenseStackCursor, suspenseStackCursor.current & 1);
    push(suspenseHandlerStackCursor, handler);
    null === shellBoundary && (null === current || null !== currentTreeHiddenStackCursor.current ? shellBoundary = handler : null !== current.memoizedState && (shellBoundary = handler));
  }
  function pushOffscreenSuspenseHandler(fiber) {
    if (22 === fiber.tag) {
      if (push(suspenseStackCursor, suspenseStackCursor.current), push(suspenseHandlerStackCursor, fiber), null === shellBoundary) {
        var current = fiber.alternate;
        null !== current && null !== current.memoizedState && (shellBoundary = fiber);
      }
    } else reuseSuspenseHandlerOnStack();
  }
  function reuseSuspenseHandlerOnStack() {
    push(suspenseStackCursor, suspenseStackCursor.current);
    push(suspenseHandlerStackCursor, suspenseHandlerStackCursor.current);
  }
  function popSuspenseHandler(fiber) {
    pop(suspenseHandlerStackCursor);
    shellBoundary === fiber && (shellBoundary = null);
    pop(suspenseStackCursor);
  }
  var suspenseStackCursor = createCursor(0);
  function findFirstSuspended(row) {
    for (var node = row; null !== node; ) {
      if (13 === node.tag) {
        var state2 = node.memoizedState;
        if (null !== state2 && (state2 = state2.dehydrated, null === state2 || "$?" === state2.data || isSuspenseInstanceFallback(state2)))
          return node;
      } else if (19 === node.tag && void 0 !== node.memoizedProps.revealOrder) {
        if (0 !== (node.flags & 128)) return node;
      } else if (null !== node.child) {
        node.child.return = node;
        node = node.child;
        continue;
      }
      if (node === row) break;
      for (; null === node.sibling; ) {
        if (null === node.return || node.return === row) return null;
        node = node.return;
      }
      node.sibling.return = node.return;
      node = node.sibling;
    }
    return null;
  }
  function applyDerivedStateFromProps(workInProgress2, ctor, getDerivedStateFromProps, nextProps) {
    ctor = workInProgress2.memoizedState;
    getDerivedStateFromProps = getDerivedStateFromProps(nextProps, ctor);
    getDerivedStateFromProps = null === getDerivedStateFromProps || void 0 === getDerivedStateFromProps ? ctor : assign({}, ctor, getDerivedStateFromProps);
    workInProgress2.memoizedState = getDerivedStateFromProps;
    0 === workInProgress2.lanes && (workInProgress2.updateQueue.baseState = getDerivedStateFromProps);
  }
  var classComponentUpdater = {
    enqueueSetState: function(inst, payload, callback) {
      inst = inst._reactInternals;
      var lane = requestUpdateLane(), update = createUpdate(lane);
      update.payload = payload;
      void 0 !== callback && null !== callback && (update.callback = callback);
      payload = enqueueUpdate(inst, update, lane);
      null !== payload && (scheduleUpdateOnFiber(payload, inst, lane), entangleTransitions(payload, inst, lane));
    },
    enqueueReplaceState: function(inst, payload, callback) {
      inst = inst._reactInternals;
      var lane = requestUpdateLane(), update = createUpdate(lane);
      update.tag = 1;
      update.payload = payload;
      void 0 !== callback && null !== callback && (update.callback = callback);
      payload = enqueueUpdate(inst, update, lane);
      null !== payload && (scheduleUpdateOnFiber(payload, inst, lane), entangleTransitions(payload, inst, lane));
    },
    enqueueForceUpdate: function(inst, callback) {
      inst = inst._reactInternals;
      var lane = requestUpdateLane(), update = createUpdate(lane);
      update.tag = 2;
      void 0 !== callback && null !== callback && (update.callback = callback);
      callback = enqueueUpdate(inst, update, lane);
      null !== callback && (scheduleUpdateOnFiber(callback, inst, lane), entangleTransitions(callback, inst, lane));
    }
  };
  function checkShouldComponentUpdate(workInProgress2, ctor, oldProps, newProps, oldState, newState, nextContext) {
    workInProgress2 = workInProgress2.stateNode;
    return "function" === typeof workInProgress2.shouldComponentUpdate ? workInProgress2.shouldComponentUpdate(newProps, newState, nextContext) : ctor.prototype && ctor.prototype.isPureReactComponent ? !shallowEqual(oldProps, newProps) || !shallowEqual(oldState, newState) : true;
  }
  function callComponentWillReceiveProps(workInProgress2, instance, newProps, nextContext) {
    workInProgress2 = instance.state;
    "function" === typeof instance.componentWillReceiveProps && instance.componentWillReceiveProps(newProps, nextContext);
    "function" === typeof instance.UNSAFE_componentWillReceiveProps && instance.UNSAFE_componentWillReceiveProps(newProps, nextContext);
    instance.state !== workInProgress2 && classComponentUpdater.enqueueReplaceState(instance, instance.state, null);
  }
  function resolveClassComponentProps(Component, baseProps) {
    var newProps = baseProps;
    if ("ref" in baseProps) {
      newProps = {};
      for (var propName in baseProps)
        "ref" !== propName && (newProps[propName] = baseProps[propName]);
    }
    if (Component = Component.defaultProps) {
      newProps === baseProps && (newProps = assign({}, newProps));
      for (var propName$73 in Component)
        void 0 === newProps[propName$73] && (newProps[propName$73] = Component[propName$73]);
    }
    return newProps;
  }
  var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
    if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
      var event = new window.ErrorEvent("error", {
        bubbles: true,
        cancelable: true,
        message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
        error
      });
      if (!window.dispatchEvent(event)) return;
    } else if ("object" === typeof process && "function" === typeof process.emit) {
      process.emit("uncaughtException", error);
      return;
    }
    console.error(error);
  };
  function defaultOnUncaughtError(error) {
    reportGlobalError(error);
  }
  function defaultOnCaughtError(error) {
    console.error(error);
  }
  function defaultOnRecoverableError(error) {
    reportGlobalError(error);
  }
  function logUncaughtError(root2, errorInfo) {
    try {
      var onUncaughtError = root2.onUncaughtError;
      onUncaughtError(errorInfo.value, { componentStack: errorInfo.stack });
    } catch (e$74) {
      setTimeout(function() {
        throw e$74;
      });
    }
  }
  function logCaughtError(root2, boundary, errorInfo) {
    try {
      var onCaughtError = root2.onCaughtError;
      onCaughtError(errorInfo.value, {
        componentStack: errorInfo.stack,
        errorBoundary: 1 === boundary.tag ? boundary.stateNode : null
      });
    } catch (e$75) {
      setTimeout(function() {
        throw e$75;
      });
    }
  }
  function createRootErrorUpdate(root2, errorInfo, lane) {
    lane = createUpdate(lane);
    lane.tag = 3;
    lane.payload = { element: null };
    lane.callback = function() {
      logUncaughtError(root2, errorInfo);
    };
    return lane;
  }
  function createClassErrorUpdate(lane) {
    lane = createUpdate(lane);
    lane.tag = 3;
    return lane;
  }
  function initializeClassErrorUpdate(update, root2, fiber, errorInfo) {
    var getDerivedStateFromError = fiber.type.getDerivedStateFromError;
    if ("function" === typeof getDerivedStateFromError) {
      var error = errorInfo.value;
      update.payload = function() {
        return getDerivedStateFromError(error);
      };
      update.callback = function() {
        logCaughtError(root2, fiber, errorInfo);
      };
    }
    var inst = fiber.stateNode;
    null !== inst && "function" === typeof inst.componentDidCatch && (update.callback = function() {
      logCaughtError(root2, fiber, errorInfo);
      "function" !== typeof getDerivedStateFromError && (null === legacyErrorBoundariesThatAlreadyFailed ? legacyErrorBoundariesThatAlreadyFailed = /* @__PURE__ */ new Set([this]) : legacyErrorBoundariesThatAlreadyFailed.add(this));
      var stack = errorInfo.stack;
      this.componentDidCatch(errorInfo.value, {
        componentStack: null !== stack ? stack : ""
      });
    });
  }
  function throwException(root2, returnFiber, sourceFiber, value, rootRenderLanes) {
    sourceFiber.flags |= 32768;
    if (null !== value && "object" === typeof value && "function" === typeof value.then) {
      returnFiber = sourceFiber.alternate;
      null !== returnFiber && propagateParentContextChanges(
        returnFiber,
        sourceFiber,
        rootRenderLanes,
        true
      );
      sourceFiber = suspenseHandlerStackCursor.current;
      if (null !== sourceFiber) {
        switch (sourceFiber.tag) {
          case 13:
            return null === shellBoundary ? renderDidSuspendDelayIfPossible() : null === sourceFiber.alternate && 0 === workInProgressRootExitStatus && (workInProgressRootExitStatus = 3), sourceFiber.flags &= -257, sourceFiber.flags |= 65536, sourceFiber.lanes = rootRenderLanes, value === noopSuspenseyCommitThenable ? sourceFiber.flags |= 16384 : (returnFiber = sourceFiber.updateQueue, null === returnFiber ? sourceFiber.updateQueue = /* @__PURE__ */ new Set([value]) : returnFiber.add(value), attachPingListener(root2, value, rootRenderLanes)), false;
          case 22:
            return sourceFiber.flags |= 65536, value === noopSuspenseyCommitThenable ? sourceFiber.flags |= 16384 : (returnFiber = sourceFiber.updateQueue, null === returnFiber ? (returnFiber = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([value])
            }, sourceFiber.updateQueue = returnFiber) : (sourceFiber = returnFiber.retryQueue, null === sourceFiber ? returnFiber.retryQueue = /* @__PURE__ */ new Set([value]) : sourceFiber.add(value)), attachPingListener(root2, value, rootRenderLanes)), false;
        }
        throw Error(formatProdErrorMessage(435, sourceFiber.tag));
      }
      attachPingListener(root2, value, rootRenderLanes);
      renderDidSuspendDelayIfPossible();
      return false;
    }
    if (isHydrating)
      return returnFiber = suspenseHandlerStackCursor.current, null !== returnFiber ? (0 === (returnFiber.flags & 65536) && (returnFiber.flags |= 256), returnFiber.flags |= 65536, returnFiber.lanes = rootRenderLanes, value !== HydrationMismatchException && (root2 = Error(formatProdErrorMessage(422), { cause: value }), queueHydrationError(createCapturedValueAtFiber(root2, sourceFiber)))) : (value !== HydrationMismatchException && (returnFiber = Error(formatProdErrorMessage(423), {
        cause: value
      }), queueHydrationError(
        createCapturedValueAtFiber(returnFiber, sourceFiber)
      )), root2 = root2.current.alternate, root2.flags |= 65536, rootRenderLanes &= -rootRenderLanes, root2.lanes |= rootRenderLanes, value = createCapturedValueAtFiber(value, sourceFiber), rootRenderLanes = createRootErrorUpdate(
        root2.stateNode,
        value,
        rootRenderLanes
      ), enqueueCapturedUpdate(root2, rootRenderLanes), 4 !== workInProgressRootExitStatus && (workInProgressRootExitStatus = 2)), false;
    var wrapperError = Error(formatProdErrorMessage(520), { cause: value });
    wrapperError = createCapturedValueAtFiber(wrapperError, sourceFiber);
    null === workInProgressRootConcurrentErrors ? workInProgressRootConcurrentErrors = [wrapperError] : workInProgressRootConcurrentErrors.push(wrapperError);
    4 !== workInProgressRootExitStatus && (workInProgressRootExitStatus = 2);
    if (null === returnFiber) return true;
    value = createCapturedValueAtFiber(value, sourceFiber);
    sourceFiber = returnFiber;
    do {
      switch (sourceFiber.tag) {
        case 3:
          return sourceFiber.flags |= 65536, root2 = rootRenderLanes & -rootRenderLanes, sourceFiber.lanes |= root2, root2 = createRootErrorUpdate(sourceFiber.stateNode, value, root2), enqueueCapturedUpdate(sourceFiber, root2), false;
        case 1:
          if (returnFiber = sourceFiber.type, wrapperError = sourceFiber.stateNode, 0 === (sourceFiber.flags & 128) && ("function" === typeof returnFiber.getDerivedStateFromError || null !== wrapperError && "function" === typeof wrapperError.componentDidCatch && (null === legacyErrorBoundariesThatAlreadyFailed || !legacyErrorBoundariesThatAlreadyFailed.has(wrapperError))))
            return sourceFiber.flags |= 65536, rootRenderLanes &= -rootRenderLanes, sourceFiber.lanes |= rootRenderLanes, rootRenderLanes = createClassErrorUpdate(rootRenderLanes), initializeClassErrorUpdate(
              rootRenderLanes,
              root2,
              sourceFiber,
              value
            ), enqueueCapturedUpdate(sourceFiber, rootRenderLanes), false;
      }
      sourceFiber = sourceFiber.return;
    } while (null !== sourceFiber);
    return false;
  }
  var SelectiveHydrationException = Error(formatProdErrorMessage(461)), didReceiveUpdate = false;
  function reconcileChildren(current, workInProgress2, nextChildren, renderLanes2) {
    workInProgress2.child = null === current ? mountChildFibers(workInProgress2, null, nextChildren, renderLanes2) : reconcileChildFibers(
      workInProgress2,
      current.child,
      nextChildren,
      renderLanes2
    );
  }
  function updateForwardRef(current, workInProgress2, Component, nextProps, renderLanes2) {
    Component = Component.render;
    var ref = workInProgress2.ref;
    if ("ref" in nextProps) {
      var propsWithoutRef = {};
      for (var key in nextProps)
        "ref" !== key && (propsWithoutRef[key] = nextProps[key]);
    } else propsWithoutRef = nextProps;
    prepareToReadContext(workInProgress2);
    nextProps = renderWithHooks(
      current,
      workInProgress2,
      Component,
      propsWithoutRef,
      ref,
      renderLanes2
    );
    key = checkDidRenderIdHook();
    if (null !== current && !didReceiveUpdate)
      return bailoutHooks(current, workInProgress2, renderLanes2), bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
    isHydrating && key && pushMaterializedTreeId(workInProgress2);
    workInProgress2.flags |= 1;
    reconcileChildren(current, workInProgress2, nextProps, renderLanes2);
    return workInProgress2.child;
  }
  function updateMemoComponent(current, workInProgress2, Component, nextProps, renderLanes2) {
    if (null === current) {
      var type = Component.type;
      if ("function" === typeof type && !shouldConstruct(type) && void 0 === type.defaultProps && null === Component.compare)
        return workInProgress2.tag = 15, workInProgress2.type = type, updateSimpleMemoComponent(
          current,
          workInProgress2,
          type,
          nextProps,
          renderLanes2
        );
      current = createFiberFromTypeAndProps(
        Component.type,
        null,
        nextProps,
        workInProgress2,
        workInProgress2.mode,
        renderLanes2
      );
      current.ref = workInProgress2.ref;
      current.return = workInProgress2;
      return workInProgress2.child = current;
    }
    type = current.child;
    if (!checkScheduledUpdateOrContext(current, renderLanes2)) {
      var prevProps = type.memoizedProps;
      Component = Component.compare;
      Component = null !== Component ? Component : shallowEqual;
      if (Component(prevProps, nextProps) && current.ref === workInProgress2.ref)
        return bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
    }
    workInProgress2.flags |= 1;
    current = createWorkInProgress(type, nextProps);
    current.ref = workInProgress2.ref;
    current.return = workInProgress2;
    return workInProgress2.child = current;
  }
  function updateSimpleMemoComponent(current, workInProgress2, Component, nextProps, renderLanes2) {
    if (null !== current) {
      var prevProps = current.memoizedProps;
      if (shallowEqual(prevProps, nextProps) && current.ref === workInProgress2.ref)
        if (didReceiveUpdate = false, workInProgress2.pendingProps = nextProps = prevProps, checkScheduledUpdateOrContext(current, renderLanes2))
          0 !== (current.flags & 131072) && (didReceiveUpdate = true);
        else
          return workInProgress2.lanes = current.lanes, bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
    }
    return updateFunctionComponent(
      current,
      workInProgress2,
      Component,
      nextProps,
      renderLanes2
    );
  }
  function updateOffscreenComponent(current, workInProgress2, renderLanes2) {
    var nextProps = workInProgress2.pendingProps, nextChildren = nextProps.children, prevState = null !== current ? current.memoizedState : null;
    if ("hidden" === nextProps.mode) {
      if (0 !== (workInProgress2.flags & 128)) {
        nextProps = null !== prevState ? prevState.baseLanes | renderLanes2 : renderLanes2;
        if (null !== current) {
          nextChildren = workInProgress2.child = current.child;
          for (prevState = 0; null !== nextChildren; )
            prevState = prevState | nextChildren.lanes | nextChildren.childLanes, nextChildren = nextChildren.sibling;
          workInProgress2.childLanes = prevState & ~nextProps;
        } else workInProgress2.childLanes = 0, workInProgress2.child = null;
        return deferHiddenOffscreenComponent(
          current,
          workInProgress2,
          nextProps,
          renderLanes2
        );
      }
      if (0 !== (renderLanes2 & 536870912))
        workInProgress2.memoizedState = { baseLanes: 0, cachePool: null }, null !== current && pushTransition(
          workInProgress2,
          null !== prevState ? prevState.cachePool : null
        ), null !== prevState ? pushHiddenContext(workInProgress2, prevState) : reuseHiddenContextOnStack(), pushOffscreenSuspenseHandler(workInProgress2);
      else
        return workInProgress2.lanes = workInProgress2.childLanes = 536870912, deferHiddenOffscreenComponent(
          current,
          workInProgress2,
          null !== prevState ? prevState.baseLanes | renderLanes2 : renderLanes2,
          renderLanes2
        );
    } else
      null !== prevState ? (pushTransition(workInProgress2, prevState.cachePool), pushHiddenContext(workInProgress2, prevState), reuseSuspenseHandlerOnStack(), workInProgress2.memoizedState = null) : (null !== current && pushTransition(workInProgress2, null), reuseHiddenContextOnStack(), reuseSuspenseHandlerOnStack());
    reconcileChildren(current, workInProgress2, nextChildren, renderLanes2);
    return workInProgress2.child;
  }
  function deferHiddenOffscreenComponent(current, workInProgress2, nextBaseLanes, renderLanes2) {
    var JSCompiler_inline_result = peekCacheFromPool();
    JSCompiler_inline_result = null === JSCompiler_inline_result ? null : { parent: CacheContext._currentValue, pool: JSCompiler_inline_result };
    workInProgress2.memoizedState = {
      baseLanes: nextBaseLanes,
      cachePool: JSCompiler_inline_result
    };
    null !== current && pushTransition(workInProgress2, null);
    reuseHiddenContextOnStack();
    pushOffscreenSuspenseHandler(workInProgress2);
    null !== current && propagateParentContextChanges(current, workInProgress2, renderLanes2, true);
    return null;
  }
  function markRef(current, workInProgress2) {
    var ref = workInProgress2.ref;
    if (null === ref)
      null !== current && null !== current.ref && (workInProgress2.flags |= 4194816);
    else {
      if ("function" !== typeof ref && "object" !== typeof ref)
        throw Error(formatProdErrorMessage(284));
      if (null === current || current.ref !== ref)
        workInProgress2.flags |= 4194816;
    }
  }
  function updateFunctionComponent(current, workInProgress2, Component, nextProps, renderLanes2) {
    prepareToReadContext(workInProgress2);
    Component = renderWithHooks(
      current,
      workInProgress2,
      Component,
      nextProps,
      void 0,
      renderLanes2
    );
    nextProps = checkDidRenderIdHook();
    if (null !== current && !didReceiveUpdate)
      return bailoutHooks(current, workInProgress2, renderLanes2), bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
    isHydrating && nextProps && pushMaterializedTreeId(workInProgress2);
    workInProgress2.flags |= 1;
    reconcileChildren(current, workInProgress2, Component, renderLanes2);
    return workInProgress2.child;
  }
  function replayFunctionComponent(current, workInProgress2, nextProps, Component, secondArg, renderLanes2) {
    prepareToReadContext(workInProgress2);
    workInProgress2.updateQueue = null;
    nextProps = renderWithHooksAgain(
      workInProgress2,
      Component,
      nextProps,
      secondArg
    );
    finishRenderingHooks(current);
    Component = checkDidRenderIdHook();
    if (null !== current && !didReceiveUpdate)
      return bailoutHooks(current, workInProgress2, renderLanes2), bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
    isHydrating && Component && pushMaterializedTreeId(workInProgress2);
    workInProgress2.flags |= 1;
    reconcileChildren(current, workInProgress2, nextProps, renderLanes2);
    return workInProgress2.child;
  }
  function updateClassComponent(current, workInProgress2, Component, nextProps, renderLanes2) {
    prepareToReadContext(workInProgress2);
    if (null === workInProgress2.stateNode) {
      var context = emptyContextObject, contextType = Component.contextType;
      "object" === typeof contextType && null !== contextType && (context = readContext(contextType));
      context = new Component(nextProps, context);
      workInProgress2.memoizedState = null !== context.state && void 0 !== context.state ? context.state : null;
      context.updater = classComponentUpdater;
      workInProgress2.stateNode = context;
      context._reactInternals = workInProgress2;
      context = workInProgress2.stateNode;
      context.props = nextProps;
      context.state = workInProgress2.memoizedState;
      context.refs = {};
      initializeUpdateQueue(workInProgress2);
      contextType = Component.contextType;
      context.context = "object" === typeof contextType && null !== contextType ? readContext(contextType) : emptyContextObject;
      context.state = workInProgress2.memoizedState;
      contextType = Component.getDerivedStateFromProps;
      "function" === typeof contextType && (applyDerivedStateFromProps(
        workInProgress2,
        Component,
        contextType,
        nextProps
      ), context.state = workInProgress2.memoizedState);
      "function" === typeof Component.getDerivedStateFromProps || "function" === typeof context.getSnapshotBeforeUpdate || "function" !== typeof context.UNSAFE_componentWillMount && "function" !== typeof context.componentWillMount || (contextType = context.state, "function" === typeof context.componentWillMount && context.componentWillMount(), "function" === typeof context.UNSAFE_componentWillMount && context.UNSAFE_componentWillMount(), contextType !== context.state && classComponentUpdater.enqueueReplaceState(context, context.state, null), processUpdateQueue(workInProgress2, nextProps, context, renderLanes2), suspendIfUpdateReadFromEntangledAsyncAction(), context.state = workInProgress2.memoizedState);
      "function" === typeof context.componentDidMount && (workInProgress2.flags |= 4194308);
      nextProps = true;
    } else if (null === current) {
      context = workInProgress2.stateNode;
      var unresolvedOldProps = workInProgress2.memoizedProps, oldProps = resolveClassComponentProps(Component, unresolvedOldProps);
      context.props = oldProps;
      var oldContext = context.context, contextType$jscomp$0 = Component.contextType;
      contextType = emptyContextObject;
      "object" === typeof contextType$jscomp$0 && null !== contextType$jscomp$0 && (contextType = readContext(contextType$jscomp$0));
      var getDerivedStateFromProps = Component.getDerivedStateFromProps;
      contextType$jscomp$0 = "function" === typeof getDerivedStateFromProps || "function" === typeof context.getSnapshotBeforeUpdate;
      unresolvedOldProps = workInProgress2.pendingProps !== unresolvedOldProps;
      contextType$jscomp$0 || "function" !== typeof context.UNSAFE_componentWillReceiveProps && "function" !== typeof context.componentWillReceiveProps || (unresolvedOldProps || oldContext !== contextType) && callComponentWillReceiveProps(
        workInProgress2,
        context,
        nextProps,
        contextType
      );
      hasForceUpdate = false;
      var oldState = workInProgress2.memoizedState;
      context.state = oldState;
      processUpdateQueue(workInProgress2, nextProps, context, renderLanes2);
      suspendIfUpdateReadFromEntangledAsyncAction();
      oldContext = workInProgress2.memoizedState;
      unresolvedOldProps || oldState !== oldContext || hasForceUpdate ? ("function" === typeof getDerivedStateFromProps && (applyDerivedStateFromProps(
        workInProgress2,
        Component,
        getDerivedStateFromProps,
        nextProps
      ), oldContext = workInProgress2.memoizedState), (oldProps = hasForceUpdate || checkShouldComponentUpdate(
        workInProgress2,
        Component,
        oldProps,
        nextProps,
        oldState,
        oldContext,
        contextType
      )) ? (contextType$jscomp$0 || "function" !== typeof context.UNSAFE_componentWillMount && "function" !== typeof context.componentWillMount || ("function" === typeof context.componentWillMount && context.componentWillMount(), "function" === typeof context.UNSAFE_componentWillMount && context.UNSAFE_componentWillMount()), "function" === typeof context.componentDidMount && (workInProgress2.flags |= 4194308)) : ("function" === typeof context.componentDidMount && (workInProgress2.flags |= 4194308), workInProgress2.memoizedProps = nextProps, workInProgress2.memoizedState = oldContext), context.props = nextProps, context.state = oldContext, context.context = contextType, nextProps = oldProps) : ("function" === typeof context.componentDidMount && (workInProgress2.flags |= 4194308), nextProps = false);
    } else {
      context = workInProgress2.stateNode;
      cloneUpdateQueue(current, workInProgress2);
      contextType = workInProgress2.memoizedProps;
      contextType$jscomp$0 = resolveClassComponentProps(Component, contextType);
      context.props = contextType$jscomp$0;
      getDerivedStateFromProps = workInProgress2.pendingProps;
      oldState = context.context;
      oldContext = Component.contextType;
      oldProps = emptyContextObject;
      "object" === typeof oldContext && null !== oldContext && (oldProps = readContext(oldContext));
      unresolvedOldProps = Component.getDerivedStateFromProps;
      (oldContext = "function" === typeof unresolvedOldProps || "function" === typeof context.getSnapshotBeforeUpdate) || "function" !== typeof context.UNSAFE_componentWillReceiveProps && "function" !== typeof context.componentWillReceiveProps || (contextType !== getDerivedStateFromProps || oldState !== oldProps) && callComponentWillReceiveProps(
        workInProgress2,
        context,
        nextProps,
        oldProps
      );
      hasForceUpdate = false;
      oldState = workInProgress2.memoizedState;
      context.state = oldState;
      processUpdateQueue(workInProgress2, nextProps, context, renderLanes2);
      suspendIfUpdateReadFromEntangledAsyncAction();
      var newState = workInProgress2.memoizedState;
      contextType !== getDerivedStateFromProps || oldState !== newState || hasForceUpdate || null !== current && null !== current.dependencies && checkIfContextChanged(current.dependencies) ? ("function" === typeof unresolvedOldProps && (applyDerivedStateFromProps(
        workInProgress2,
        Component,
        unresolvedOldProps,
        nextProps
      ), newState = workInProgress2.memoizedState), (contextType$jscomp$0 = hasForceUpdate || checkShouldComponentUpdate(
        workInProgress2,
        Component,
        contextType$jscomp$0,
        nextProps,
        oldState,
        newState,
        oldProps
      ) || null !== current && null !== current.dependencies && checkIfContextChanged(current.dependencies)) ? (oldContext || "function" !== typeof context.UNSAFE_componentWillUpdate && "function" !== typeof context.componentWillUpdate || ("function" === typeof context.componentWillUpdate && context.componentWillUpdate(nextProps, newState, oldProps), "function" === typeof context.UNSAFE_componentWillUpdate && context.UNSAFE_componentWillUpdate(
        nextProps,
        newState,
        oldProps
      )), "function" === typeof context.componentDidUpdate && (workInProgress2.flags |= 4), "function" === typeof context.getSnapshotBeforeUpdate && (workInProgress2.flags |= 1024)) : ("function" !== typeof context.componentDidUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress2.flags |= 4), "function" !== typeof context.getSnapshotBeforeUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress2.flags |= 1024), workInProgress2.memoizedProps = nextProps, workInProgress2.memoizedState = newState), context.props = nextProps, context.state = newState, context.context = oldProps, nextProps = contextType$jscomp$0) : ("function" !== typeof context.componentDidUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress2.flags |= 4), "function" !== typeof context.getSnapshotBeforeUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress2.flags |= 1024), nextProps = false);
    }
    context = nextProps;
    markRef(current, workInProgress2);
    nextProps = 0 !== (workInProgress2.flags & 128);
    context || nextProps ? (context = workInProgress2.stateNode, Component = nextProps && "function" !== typeof Component.getDerivedStateFromError ? null : context.render(), workInProgress2.flags |= 1, null !== current && nextProps ? (workInProgress2.child = reconcileChildFibers(
      workInProgress2,
      current.child,
      null,
      renderLanes2
    ), workInProgress2.child = reconcileChildFibers(
      workInProgress2,
      null,
      Component,
      renderLanes2
    )) : reconcileChildren(current, workInProgress2, Component, renderLanes2), workInProgress2.memoizedState = context.state, current = workInProgress2.child) : current = bailoutOnAlreadyFinishedWork(
      current,
      workInProgress2,
      renderLanes2
    );
    return current;
  }
  function mountHostRootWithoutHydrating(current, workInProgress2, nextChildren, renderLanes2) {
    resetHydrationState();
    workInProgress2.flags |= 256;
    reconcileChildren(current, workInProgress2, nextChildren, renderLanes2);
    return workInProgress2.child;
  }
  var SUSPENDED_MARKER = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function mountSuspenseOffscreenState(renderLanes2) {
    return { baseLanes: renderLanes2, cachePool: getSuspendedCache() };
  }
  function getRemainingWorkInPrimaryTree(current, primaryTreeDidDefer, renderLanes2) {
    current = null !== current ? current.childLanes & ~renderLanes2 : 0;
    primaryTreeDidDefer && (current |= workInProgressDeferredLane);
    return current;
  }
  function updateSuspenseComponent(current, workInProgress2, renderLanes2) {
    var nextProps = workInProgress2.pendingProps, showFallback = false, didSuspend = 0 !== (workInProgress2.flags & 128), JSCompiler_temp;
    (JSCompiler_temp = didSuspend) || (JSCompiler_temp = null !== current && null === current.memoizedState ? false : 0 !== (suspenseStackCursor.current & 2));
    JSCompiler_temp && (showFallback = true, workInProgress2.flags &= -129);
    JSCompiler_temp = 0 !== (workInProgress2.flags & 32);
    workInProgress2.flags &= -33;
    if (null === current) {
      if (isHydrating) {
        showFallback ? pushPrimaryTreeSuspenseHandler(workInProgress2) : reuseSuspenseHandlerOnStack();
        if (isHydrating) {
          var nextInstance = nextHydratableInstance, JSCompiler_temp$jscomp$0;
          if (JSCompiler_temp$jscomp$0 = nextInstance) {
            c: {
              JSCompiler_temp$jscomp$0 = nextInstance;
              for (nextInstance = rootOrSingletonContext; 8 !== JSCompiler_temp$jscomp$0.nodeType; ) {
                if (!nextInstance) {
                  nextInstance = null;
                  break c;
                }
                JSCompiler_temp$jscomp$0 = getNextHydratable(
                  JSCompiler_temp$jscomp$0.nextSibling
                );
                if (null === JSCompiler_temp$jscomp$0) {
                  nextInstance = null;
                  break c;
                }
              }
              nextInstance = JSCompiler_temp$jscomp$0;
            }
            null !== nextInstance ? (workInProgress2.memoizedState = {
              dehydrated: nextInstance,
              treeContext: null !== treeContextProvider ? { id: treeContextId, overflow: treeContextOverflow } : null,
              retryLane: 536870912,
              hydrationErrors: null
            }, JSCompiler_temp$jscomp$0 = createFiberImplClass(
              18,
              null,
              null,
              0
            ), JSCompiler_temp$jscomp$0.stateNode = nextInstance, JSCompiler_temp$jscomp$0.return = workInProgress2, workInProgress2.child = JSCompiler_temp$jscomp$0, hydrationParentFiber = workInProgress2, nextHydratableInstance = null, JSCompiler_temp$jscomp$0 = true) : JSCompiler_temp$jscomp$0 = false;
          }
          JSCompiler_temp$jscomp$0 || throwOnHydrationMismatch(workInProgress2);
        }
        nextInstance = workInProgress2.memoizedState;
        if (null !== nextInstance && (nextInstance = nextInstance.dehydrated, null !== nextInstance))
          return isSuspenseInstanceFallback(nextInstance) ? workInProgress2.lanes = 32 : workInProgress2.lanes = 536870912, null;
        popSuspenseHandler(workInProgress2);
      }
      nextInstance = nextProps.children;
      nextProps = nextProps.fallback;
      if (showFallback)
        return reuseSuspenseHandlerOnStack(), showFallback = workInProgress2.mode, nextInstance = mountWorkInProgressOffscreenFiber(
          { mode: "hidden", children: nextInstance },
          showFallback
        ), nextProps = createFiberFromFragment(
          nextProps,
          showFallback,
          renderLanes2,
          null
        ), nextInstance.return = workInProgress2, nextProps.return = workInProgress2, nextInstance.sibling = nextProps, workInProgress2.child = nextInstance, showFallback = workInProgress2.child, showFallback.memoizedState = mountSuspenseOffscreenState(renderLanes2), showFallback.childLanes = getRemainingWorkInPrimaryTree(
          current,
          JSCompiler_temp,
          renderLanes2
        ), workInProgress2.memoizedState = SUSPENDED_MARKER, nextProps;
      pushPrimaryTreeSuspenseHandler(workInProgress2);
      return mountSuspensePrimaryChildren(workInProgress2, nextInstance);
    }
    JSCompiler_temp$jscomp$0 = current.memoizedState;
    if (null !== JSCompiler_temp$jscomp$0 && (nextInstance = JSCompiler_temp$jscomp$0.dehydrated, null !== nextInstance)) {
      if (didSuspend)
        workInProgress2.flags & 256 ? (pushPrimaryTreeSuspenseHandler(workInProgress2), workInProgress2.flags &= -257, workInProgress2 = retrySuspenseComponentWithoutHydrating(
          current,
          workInProgress2,
          renderLanes2
        )) : null !== workInProgress2.memoizedState ? (reuseSuspenseHandlerOnStack(), workInProgress2.child = current.child, workInProgress2.flags |= 128, workInProgress2 = null) : (reuseSuspenseHandlerOnStack(), showFallback = nextProps.fallback, nextInstance = workInProgress2.mode, nextProps = mountWorkInProgressOffscreenFiber(
          { mode: "visible", children: nextProps.children },
          nextInstance
        ), showFallback = createFiberFromFragment(
          showFallback,
          nextInstance,
          renderLanes2,
          null
        ), showFallback.flags |= 2, nextProps.return = workInProgress2, showFallback.return = workInProgress2, nextProps.sibling = showFallback, workInProgress2.child = nextProps, reconcileChildFibers(
          workInProgress2,
          current.child,
          null,
          renderLanes2
        ), nextProps = workInProgress2.child, nextProps.memoizedState = mountSuspenseOffscreenState(renderLanes2), nextProps.childLanes = getRemainingWorkInPrimaryTree(
          current,
          JSCompiler_temp,
          renderLanes2
        ), workInProgress2.memoizedState = SUSPENDED_MARKER, workInProgress2 = showFallback);
      else if (pushPrimaryTreeSuspenseHandler(workInProgress2), isSuspenseInstanceFallback(nextInstance)) {
        JSCompiler_temp = nextInstance.nextSibling && nextInstance.nextSibling.dataset;
        if (JSCompiler_temp) var digest = JSCompiler_temp.dgst;
        JSCompiler_temp = digest;
        nextProps = Error(formatProdErrorMessage(419));
        nextProps.stack = "";
        nextProps.digest = JSCompiler_temp;
        queueHydrationError({ value: nextProps, source: null, stack: null });
        workInProgress2 = retrySuspenseComponentWithoutHydrating(
          current,
          workInProgress2,
          renderLanes2
        );
      } else if (didReceiveUpdate || propagateParentContextChanges(current, workInProgress2, renderLanes2, false), JSCompiler_temp = 0 !== (renderLanes2 & current.childLanes), didReceiveUpdate || JSCompiler_temp) {
        JSCompiler_temp = workInProgressRoot;
        if (null !== JSCompiler_temp && (nextProps = renderLanes2 & -renderLanes2, nextProps = 0 !== (nextProps & 42) ? 1 : getBumpedLaneForHydrationByLane(nextProps), nextProps = 0 !== (nextProps & (JSCompiler_temp.suspendedLanes | renderLanes2)) ? 0 : nextProps, 0 !== nextProps && nextProps !== JSCompiler_temp$jscomp$0.retryLane))
          throw JSCompiler_temp$jscomp$0.retryLane = nextProps, enqueueConcurrentRenderForLane(current, nextProps), scheduleUpdateOnFiber(JSCompiler_temp, current, nextProps), SelectiveHydrationException;
        "$?" === nextInstance.data || renderDidSuspendDelayIfPossible();
        workInProgress2 = retrySuspenseComponentWithoutHydrating(
          current,
          workInProgress2,
          renderLanes2
        );
      } else
        "$?" === nextInstance.data ? (workInProgress2.flags |= 192, workInProgress2.child = current.child, workInProgress2 = null) : (current = JSCompiler_temp$jscomp$0.treeContext, nextHydratableInstance = getNextHydratable(
          nextInstance.nextSibling
        ), hydrationParentFiber = workInProgress2, isHydrating = true, hydrationErrors = null, rootOrSingletonContext = false, null !== current && (idStack[idStackIndex++] = treeContextId, idStack[idStackIndex++] = treeContextOverflow, idStack[idStackIndex++] = treeContextProvider, treeContextId = current.id, treeContextOverflow = current.overflow, treeContextProvider = workInProgress2), workInProgress2 = mountSuspensePrimaryChildren(
          workInProgress2,
          nextProps.children
        ), workInProgress2.flags |= 4096);
      return workInProgress2;
    }
    if (showFallback)
      return reuseSuspenseHandlerOnStack(), showFallback = nextProps.fallback, nextInstance = workInProgress2.mode, JSCompiler_temp$jscomp$0 = current.child, digest = JSCompiler_temp$jscomp$0.sibling, nextProps = createWorkInProgress(JSCompiler_temp$jscomp$0, {
        mode: "hidden",
        children: nextProps.children
      }), nextProps.subtreeFlags = JSCompiler_temp$jscomp$0.subtreeFlags & 65011712, null !== digest ? showFallback = createWorkInProgress(digest, showFallback) : (showFallback = createFiberFromFragment(
        showFallback,
        nextInstance,
        renderLanes2,
        null
      ), showFallback.flags |= 2), showFallback.return = workInProgress2, nextProps.return = workInProgress2, nextProps.sibling = showFallback, workInProgress2.child = nextProps, nextProps = showFallback, showFallback = workInProgress2.child, nextInstance = current.child.memoizedState, null === nextInstance ? nextInstance = mountSuspenseOffscreenState(renderLanes2) : (JSCompiler_temp$jscomp$0 = nextInstance.cachePool, null !== JSCompiler_temp$jscomp$0 ? (digest = CacheContext._currentValue, JSCompiler_temp$jscomp$0 = JSCompiler_temp$jscomp$0.parent !== digest ? { parent: digest, pool: digest } : JSCompiler_temp$jscomp$0) : JSCompiler_temp$jscomp$0 = getSuspendedCache(), nextInstance = {
        baseLanes: nextInstance.baseLanes | renderLanes2,
        cachePool: JSCompiler_temp$jscomp$0
      }), showFallback.memoizedState = nextInstance, showFallback.childLanes = getRemainingWorkInPrimaryTree(
        current,
        JSCompiler_temp,
        renderLanes2
      ), workInProgress2.memoizedState = SUSPENDED_MARKER, nextProps;
    pushPrimaryTreeSuspenseHandler(workInProgress2);
    renderLanes2 = current.child;
    current = renderLanes2.sibling;
    renderLanes2 = createWorkInProgress(renderLanes2, {
      mode: "visible",
      children: nextProps.children
    });
    renderLanes2.return = workInProgress2;
    renderLanes2.sibling = null;
    null !== current && (JSCompiler_temp = workInProgress2.deletions, null === JSCompiler_temp ? (workInProgress2.deletions = [current], workInProgress2.flags |= 16) : JSCompiler_temp.push(current));
    workInProgress2.child = renderLanes2;
    workInProgress2.memoizedState = null;
    return renderLanes2;
  }
  function mountSuspensePrimaryChildren(workInProgress2, primaryChildren) {
    primaryChildren = mountWorkInProgressOffscreenFiber(
      { mode: "visible", children: primaryChildren },
      workInProgress2.mode
    );
    primaryChildren.return = workInProgress2;
    return workInProgress2.child = primaryChildren;
  }
  function mountWorkInProgressOffscreenFiber(offscreenProps, mode) {
    offscreenProps = createFiberImplClass(22, offscreenProps, null, mode);
    offscreenProps.lanes = 0;
    offscreenProps.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    };
    return offscreenProps;
  }
  function retrySuspenseComponentWithoutHydrating(current, workInProgress2, renderLanes2) {
    reconcileChildFibers(workInProgress2, current.child, null, renderLanes2);
    current = mountSuspensePrimaryChildren(
      workInProgress2,
      workInProgress2.pendingProps.children
    );
    current.flags |= 2;
    workInProgress2.memoizedState = null;
    return current;
  }
  function scheduleSuspenseWorkOnFiber(fiber, renderLanes2, propagationRoot) {
    fiber.lanes |= renderLanes2;
    var alternate = fiber.alternate;
    null !== alternate && (alternate.lanes |= renderLanes2);
    scheduleContextWorkOnParentPath(fiber.return, renderLanes2, propagationRoot);
  }
  function initSuspenseListRenderState(workInProgress2, isBackwards, tail, lastContentRow, tailMode) {
    var renderState = workInProgress2.memoizedState;
    null === renderState ? workInProgress2.memoizedState = {
      isBackwards,
      rendering: null,
      renderingStartTime: 0,
      last: lastContentRow,
      tail,
      tailMode
    } : (renderState.isBackwards = isBackwards, renderState.rendering = null, renderState.renderingStartTime = 0, renderState.last = lastContentRow, renderState.tail = tail, renderState.tailMode = tailMode);
  }
  function updateSuspenseListComponent(current, workInProgress2, renderLanes2) {
    var nextProps = workInProgress2.pendingProps, revealOrder = nextProps.revealOrder, tailMode = nextProps.tail;
    reconcileChildren(current, workInProgress2, nextProps.children, renderLanes2);
    nextProps = suspenseStackCursor.current;
    if (0 !== (nextProps & 2))
      nextProps = nextProps & 1 | 2, workInProgress2.flags |= 128;
    else {
      if (null !== current && 0 !== (current.flags & 128))
        a: for (current = workInProgress2.child; null !== current; ) {
          if (13 === current.tag)
            null !== current.memoizedState && scheduleSuspenseWorkOnFiber(current, renderLanes2, workInProgress2);
          else if (19 === current.tag)
            scheduleSuspenseWorkOnFiber(current, renderLanes2, workInProgress2);
          else if (null !== current.child) {
            current.child.return = current;
            current = current.child;
            continue;
          }
          if (current === workInProgress2) break a;
          for (; null === current.sibling; ) {
            if (null === current.return || current.return === workInProgress2)
              break a;
            current = current.return;
          }
          current.sibling.return = current.return;
          current = current.sibling;
        }
      nextProps &= 1;
    }
    push(suspenseStackCursor, nextProps);
    switch (revealOrder) {
      case "forwards":
        renderLanes2 = workInProgress2.child;
        for (revealOrder = null; null !== renderLanes2; )
          current = renderLanes2.alternate, null !== current && null === findFirstSuspended(current) && (revealOrder = renderLanes2), renderLanes2 = renderLanes2.sibling;
        renderLanes2 = revealOrder;
        null === renderLanes2 ? (revealOrder = workInProgress2.child, workInProgress2.child = null) : (revealOrder = renderLanes2.sibling, renderLanes2.sibling = null);
        initSuspenseListRenderState(
          workInProgress2,
          false,
          revealOrder,
          renderLanes2,
          tailMode
        );
        break;
      case "backwards":
        renderLanes2 = null;
        revealOrder = workInProgress2.child;
        for (workInProgress2.child = null; null !== revealOrder; ) {
          current = revealOrder.alternate;
          if (null !== current && null === findFirstSuspended(current)) {
            workInProgress2.child = revealOrder;
            break;
          }
          current = revealOrder.sibling;
          revealOrder.sibling = renderLanes2;
          renderLanes2 = revealOrder;
          revealOrder = current;
        }
        initSuspenseListRenderState(
          workInProgress2,
          true,
          renderLanes2,
          null,
          tailMode
        );
        break;
      case "together":
        initSuspenseListRenderState(workInProgress2, false, null, null, void 0);
        break;
      default:
        workInProgress2.memoizedState = null;
    }
    return workInProgress2.child;
  }
  function bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2) {
    null !== current && (workInProgress2.dependencies = current.dependencies);
    workInProgressRootSkippedLanes |= workInProgress2.lanes;
    if (0 === (renderLanes2 & workInProgress2.childLanes))
      if (null !== current) {
        if (propagateParentContextChanges(
          current,
          workInProgress2,
          renderLanes2,
          false
        ), 0 === (renderLanes2 & workInProgress2.childLanes))
          return null;
      } else return null;
    if (null !== current && workInProgress2.child !== current.child)
      throw Error(formatProdErrorMessage(153));
    if (null !== workInProgress2.child) {
      current = workInProgress2.child;
      renderLanes2 = createWorkInProgress(current, current.pendingProps);
      workInProgress2.child = renderLanes2;
      for (renderLanes2.return = workInProgress2; null !== current.sibling; )
        current = current.sibling, renderLanes2 = renderLanes2.sibling = createWorkInProgress(current, current.pendingProps), renderLanes2.return = workInProgress2;
      renderLanes2.sibling = null;
    }
    return workInProgress2.child;
  }
  function checkScheduledUpdateOrContext(current, renderLanes2) {
    if (0 !== (current.lanes & renderLanes2)) return true;
    current = current.dependencies;
    return null !== current && checkIfContextChanged(current) ? true : false;
  }
  function attemptEarlyBailoutIfNoScheduledUpdate(current, workInProgress2, renderLanes2) {
    switch (workInProgress2.tag) {
      case 3:
        pushHostContainer(workInProgress2, workInProgress2.stateNode.containerInfo);
        pushProvider(workInProgress2, CacheContext, current.memoizedState.cache);
        resetHydrationState();
        break;
      case 27:
      case 5:
        pushHostContext(workInProgress2);
        break;
      case 4:
        pushHostContainer(workInProgress2, workInProgress2.stateNode.containerInfo);
        break;
      case 10:
        pushProvider(
          workInProgress2,
          workInProgress2.type,
          workInProgress2.memoizedProps.value
        );
        break;
      case 13:
        var state2 = workInProgress2.memoizedState;
        if (null !== state2) {
          if (null !== state2.dehydrated)
            return pushPrimaryTreeSuspenseHandler(workInProgress2), workInProgress2.flags |= 128, null;
          if (0 !== (renderLanes2 & workInProgress2.child.childLanes))
            return updateSuspenseComponent(current, workInProgress2, renderLanes2);
          pushPrimaryTreeSuspenseHandler(workInProgress2);
          current = bailoutOnAlreadyFinishedWork(
            current,
            workInProgress2,
            renderLanes2
          );
          return null !== current ? current.sibling : null;
        }
        pushPrimaryTreeSuspenseHandler(workInProgress2);
        break;
      case 19:
        var didSuspendBefore = 0 !== (current.flags & 128);
        state2 = 0 !== (renderLanes2 & workInProgress2.childLanes);
        state2 || (propagateParentContextChanges(
          current,
          workInProgress2,
          renderLanes2,
          false
        ), state2 = 0 !== (renderLanes2 & workInProgress2.childLanes));
        if (didSuspendBefore) {
          if (state2)
            return updateSuspenseListComponent(
              current,
              workInProgress2,
              renderLanes2
            );
          workInProgress2.flags |= 128;
        }
        didSuspendBefore = workInProgress2.memoizedState;
        null !== didSuspendBefore && (didSuspendBefore.rendering = null, didSuspendBefore.tail = null, didSuspendBefore.lastEffect = null);
        push(suspenseStackCursor, suspenseStackCursor.current);
        if (state2) break;
        else return null;
      case 22:
      case 23:
        return workInProgress2.lanes = 0, updateOffscreenComponent(current, workInProgress2, renderLanes2);
      case 24:
        pushProvider(workInProgress2, CacheContext, current.memoizedState.cache);
    }
    return bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
  }
  function beginWork(current, workInProgress2, renderLanes2) {
    if (null !== current)
      if (current.memoizedProps !== workInProgress2.pendingProps)
        didReceiveUpdate = true;
      else {
        if (!checkScheduledUpdateOrContext(current, renderLanes2) && 0 === (workInProgress2.flags & 128))
          return didReceiveUpdate = false, attemptEarlyBailoutIfNoScheduledUpdate(
            current,
            workInProgress2,
            renderLanes2
          );
        didReceiveUpdate = 0 !== (current.flags & 131072) ? true : false;
      }
    else
      didReceiveUpdate = false, isHydrating && 0 !== (workInProgress2.flags & 1048576) && pushTreeId(workInProgress2, treeForkCount, workInProgress2.index);
    workInProgress2.lanes = 0;
    switch (workInProgress2.tag) {
      case 16:
        a: {
          current = workInProgress2.pendingProps;
          var lazyComponent = workInProgress2.elementType, init = lazyComponent._init;
          lazyComponent = init(lazyComponent._payload);
          workInProgress2.type = lazyComponent;
          if ("function" === typeof lazyComponent)
            shouldConstruct(lazyComponent) ? (current = resolveClassComponentProps(lazyComponent, current), workInProgress2.tag = 1, workInProgress2 = updateClassComponent(
              null,
              workInProgress2,
              lazyComponent,
              current,
              renderLanes2
            )) : (workInProgress2.tag = 0, workInProgress2 = updateFunctionComponent(
              null,
              workInProgress2,
              lazyComponent,
              current,
              renderLanes2
            ));
          else {
            if (void 0 !== lazyComponent && null !== lazyComponent) {
              if (init = lazyComponent.$$typeof, init === REACT_FORWARD_REF_TYPE) {
                workInProgress2.tag = 11;
                workInProgress2 = updateForwardRef(
                  null,
                  workInProgress2,
                  lazyComponent,
                  current,
                  renderLanes2
                );
                break a;
              } else if (init === REACT_MEMO_TYPE) {
                workInProgress2.tag = 14;
                workInProgress2 = updateMemoComponent(
                  null,
                  workInProgress2,
                  lazyComponent,
                  current,
                  renderLanes2
                );
                break a;
              }
            }
            workInProgress2 = getComponentNameFromType(lazyComponent) || lazyComponent;
            throw Error(formatProdErrorMessage(306, workInProgress2, ""));
          }
        }
        return workInProgress2;
      case 0:
        return updateFunctionComponent(
          current,
          workInProgress2,
          workInProgress2.type,
          workInProgress2.pendingProps,
          renderLanes2
        );
      case 1:
        return lazyComponent = workInProgress2.type, init = resolveClassComponentProps(
          lazyComponent,
          workInProgress2.pendingProps
        ), updateClassComponent(
          current,
          workInProgress2,
          lazyComponent,
          init,
          renderLanes2
        );
      case 3:
        a: {
          pushHostContainer(
            workInProgress2,
            workInProgress2.stateNode.containerInfo
          );
          if (null === current) throw Error(formatProdErrorMessage(387));
          lazyComponent = workInProgress2.pendingProps;
          var prevState = workInProgress2.memoizedState;
          init = prevState.element;
          cloneUpdateQueue(current, workInProgress2);
          processUpdateQueue(workInProgress2, lazyComponent, null, renderLanes2);
          var nextState = workInProgress2.memoizedState;
          lazyComponent = nextState.cache;
          pushProvider(workInProgress2, CacheContext, lazyComponent);
          lazyComponent !== prevState.cache && propagateContextChanges(
            workInProgress2,
            [CacheContext],
            renderLanes2,
            true
          );
          suspendIfUpdateReadFromEntangledAsyncAction();
          lazyComponent = nextState.element;
          if (prevState.isDehydrated)
            if (prevState = {
              element: lazyComponent,
              isDehydrated: false,
              cache: nextState.cache
            }, workInProgress2.updateQueue.baseState = prevState, workInProgress2.memoizedState = prevState, workInProgress2.flags & 256) {
              workInProgress2 = mountHostRootWithoutHydrating(
                current,
                workInProgress2,
                lazyComponent,
                renderLanes2
              );
              break a;
            } else if (lazyComponent !== init) {
              init = createCapturedValueAtFiber(
                Error(formatProdErrorMessage(424)),
                workInProgress2
              );
              queueHydrationError(init);
              workInProgress2 = mountHostRootWithoutHydrating(
                current,
                workInProgress2,
                lazyComponent,
                renderLanes2
              );
              break a;
            } else {
              current = workInProgress2.stateNode.containerInfo;
              switch (current.nodeType) {
                case 9:
                  current = current.body;
                  break;
                default:
                  current = "HTML" === current.nodeName ? current.ownerDocument.body : current;
              }
              nextHydratableInstance = getNextHydratable(current.firstChild);
              hydrationParentFiber = workInProgress2;
              isHydrating = true;
              hydrationErrors = null;
              rootOrSingletonContext = true;
              renderLanes2 = mountChildFibers(
                workInProgress2,
                null,
                lazyComponent,
                renderLanes2
              );
              for (workInProgress2.child = renderLanes2; renderLanes2; )
                renderLanes2.flags = renderLanes2.flags & -3 | 4096, renderLanes2 = renderLanes2.sibling;
            }
          else {
            resetHydrationState();
            if (lazyComponent === init) {
              workInProgress2 = bailoutOnAlreadyFinishedWork(
                current,
                workInProgress2,
                renderLanes2
              );
              break a;
            }
            reconcileChildren(
              current,
              workInProgress2,
              lazyComponent,
              renderLanes2
            );
          }
          workInProgress2 = workInProgress2.child;
        }
        return workInProgress2;
      case 26:
        return markRef(current, workInProgress2), null === current ? (renderLanes2 = getResource(
          workInProgress2.type,
          null,
          workInProgress2.pendingProps,
          null
        )) ? workInProgress2.memoizedState = renderLanes2 : isHydrating || (renderLanes2 = workInProgress2.type, current = workInProgress2.pendingProps, lazyComponent = getOwnerDocumentFromRootContainer(
          rootInstanceStackCursor.current
        ).createElement(renderLanes2), lazyComponent[internalInstanceKey] = workInProgress2, lazyComponent[internalPropsKey] = current, setInitialProperties(lazyComponent, renderLanes2, current), markNodeAsHoistable(lazyComponent), workInProgress2.stateNode = lazyComponent) : workInProgress2.memoizedState = getResource(
          workInProgress2.type,
          current.memoizedProps,
          workInProgress2.pendingProps,
          current.memoizedState
        ), null;
      case 27:
        return pushHostContext(workInProgress2), null === current && isHydrating && (lazyComponent = workInProgress2.stateNode = resolveSingletonInstance(
          workInProgress2.type,
          workInProgress2.pendingProps,
          rootInstanceStackCursor.current
        ), hydrationParentFiber = workInProgress2, rootOrSingletonContext = true, init = nextHydratableInstance, isSingletonScope(workInProgress2.type) ? (previousHydratableOnEnteringScopedSingleton = init, nextHydratableInstance = getNextHydratable(
          lazyComponent.firstChild
        )) : nextHydratableInstance = init), reconcileChildren(
          current,
          workInProgress2,
          workInProgress2.pendingProps.children,
          renderLanes2
        ), markRef(current, workInProgress2), null === current && (workInProgress2.flags |= 4194304), workInProgress2.child;
      case 5:
        if (null === current && isHydrating) {
          if (init = lazyComponent = nextHydratableInstance)
            lazyComponent = canHydrateInstance(
              lazyComponent,
              workInProgress2.type,
              workInProgress2.pendingProps,
              rootOrSingletonContext
            ), null !== lazyComponent ? (workInProgress2.stateNode = lazyComponent, hydrationParentFiber = workInProgress2, nextHydratableInstance = getNextHydratable(
              lazyComponent.firstChild
            ), rootOrSingletonContext = false, init = true) : init = false;
          init || throwOnHydrationMismatch(workInProgress2);
        }
        pushHostContext(workInProgress2);
        init = workInProgress2.type;
        prevState = workInProgress2.pendingProps;
        nextState = null !== current ? current.memoizedProps : null;
        lazyComponent = prevState.children;
        shouldSetTextContent(init, prevState) ? lazyComponent = null : null !== nextState && shouldSetTextContent(init, nextState) && (workInProgress2.flags |= 32);
        null !== workInProgress2.memoizedState && (init = renderWithHooks(
          current,
          workInProgress2,
          TransitionAwareHostComponent,
          null,
          null,
          renderLanes2
        ), HostTransitionContext._currentValue = init);
        markRef(current, workInProgress2);
        reconcileChildren(current, workInProgress2, lazyComponent, renderLanes2);
        return workInProgress2.child;
      case 6:
        if (null === current && isHydrating) {
          if (current = renderLanes2 = nextHydratableInstance)
            renderLanes2 = canHydrateTextInstance(
              renderLanes2,
              workInProgress2.pendingProps,
              rootOrSingletonContext
            ), null !== renderLanes2 ? (workInProgress2.stateNode = renderLanes2, hydrationParentFiber = workInProgress2, nextHydratableInstance = null, current = true) : current = false;
          current || throwOnHydrationMismatch(workInProgress2);
        }
        return null;
      case 13:
        return updateSuspenseComponent(current, workInProgress2, renderLanes2);
      case 4:
        return pushHostContainer(
          workInProgress2,
          workInProgress2.stateNode.containerInfo
        ), lazyComponent = workInProgress2.pendingProps, null === current ? workInProgress2.child = reconcileChildFibers(
          workInProgress2,
          null,
          lazyComponent,
          renderLanes2
        ) : reconcileChildren(
          current,
          workInProgress2,
          lazyComponent,
          renderLanes2
        ), workInProgress2.child;
      case 11:
        return updateForwardRef(
          current,
          workInProgress2,
          workInProgress2.type,
          workInProgress2.pendingProps,
          renderLanes2
        );
      case 7:
        return reconcileChildren(
          current,
          workInProgress2,
          workInProgress2.pendingProps,
          renderLanes2
        ), workInProgress2.child;
      case 8:
        return reconcileChildren(
          current,
          workInProgress2,
          workInProgress2.pendingProps.children,
          renderLanes2
        ), workInProgress2.child;
      case 12:
        return reconcileChildren(
          current,
          workInProgress2,
          workInProgress2.pendingProps.children,
          renderLanes2
        ), workInProgress2.child;
      case 10:
        return lazyComponent = workInProgress2.pendingProps, pushProvider(workInProgress2, workInProgress2.type, lazyComponent.value), reconcileChildren(
          current,
          workInProgress2,
          lazyComponent.children,
          renderLanes2
        ), workInProgress2.child;
      case 9:
        return init = workInProgress2.type._context, lazyComponent = workInProgress2.pendingProps.children, prepareToReadContext(workInProgress2), init = readContext(init), lazyComponent = lazyComponent(init), workInProgress2.flags |= 1, reconcileChildren(current, workInProgress2, lazyComponent, renderLanes2), workInProgress2.child;
      case 14:
        return updateMemoComponent(
          current,
          workInProgress2,
          workInProgress2.type,
          workInProgress2.pendingProps,
          renderLanes2
        );
      case 15:
        return updateSimpleMemoComponent(
          current,
          workInProgress2,
          workInProgress2.type,
          workInProgress2.pendingProps,
          renderLanes2
        );
      case 19:
        return updateSuspenseListComponent(current, workInProgress2, renderLanes2);
      case 31:
        return lazyComponent = workInProgress2.pendingProps, renderLanes2 = workInProgress2.mode, lazyComponent = {
          mode: lazyComponent.mode,
          children: lazyComponent.children
        }, null === current ? (renderLanes2 = mountWorkInProgressOffscreenFiber(
          lazyComponent,
          renderLanes2
        ), renderLanes2.ref = workInProgress2.ref, workInProgress2.child = renderLanes2, renderLanes2.return = workInProgress2, workInProgress2 = renderLanes2) : (renderLanes2 = createWorkInProgress(current.child, lazyComponent), renderLanes2.ref = workInProgress2.ref, workInProgress2.child = renderLanes2, renderLanes2.return = workInProgress2, workInProgress2 = renderLanes2), workInProgress2;
      case 22:
        return updateOffscreenComponent(current, workInProgress2, renderLanes2);
      case 24:
        return prepareToReadContext(workInProgress2), lazyComponent = readContext(CacheContext), null === current ? (init = peekCacheFromPool(), null === init && (init = workInProgressRoot, prevState = createCache(), init.pooledCache = prevState, prevState.refCount++, null !== prevState && (init.pooledCacheLanes |= renderLanes2), init = prevState), workInProgress2.memoizedState = {
          parent: lazyComponent,
          cache: init
        }, initializeUpdateQueue(workInProgress2), pushProvider(workInProgress2, CacheContext, init)) : (0 !== (current.lanes & renderLanes2) && (cloneUpdateQueue(current, workInProgress2), processUpdateQueue(workInProgress2, null, null, renderLanes2), suspendIfUpdateReadFromEntangledAsyncAction()), init = current.memoizedState, prevState = workInProgress2.memoizedState, init.parent !== lazyComponent ? (init = { parent: lazyComponent, cache: lazyComponent }, workInProgress2.memoizedState = init, 0 === workInProgress2.lanes && (workInProgress2.memoizedState = workInProgress2.updateQueue.baseState = init), pushProvider(workInProgress2, CacheContext, lazyComponent)) : (lazyComponent = prevState.cache, pushProvider(workInProgress2, CacheContext, lazyComponent), lazyComponent !== init.cache && propagateContextChanges(
          workInProgress2,
          [CacheContext],
          renderLanes2,
          true
        ))), reconcileChildren(
          current,
          workInProgress2,
          workInProgress2.pendingProps.children,
          renderLanes2
        ), workInProgress2.child;
      case 29:
        throw workInProgress2.pendingProps;
    }
    throw Error(formatProdErrorMessage(156, workInProgress2.tag));
  }
  function markUpdate(workInProgress2) {
    workInProgress2.flags |= 4;
  }
  function preloadResourceAndSuspendIfNeeded(workInProgress2, resource) {
    if ("stylesheet" !== resource.type || 0 !== (resource.state.loading & 4))
      workInProgress2.flags &= -16777217;
    else if (workInProgress2.flags |= 16777216, !preloadResource(resource)) {
      resource = suspenseHandlerStackCursor.current;
      if (null !== resource && ((workInProgressRootRenderLanes & 4194048) === workInProgressRootRenderLanes ? null !== shellBoundary : (workInProgressRootRenderLanes & 62914560) !== workInProgressRootRenderLanes && 0 === (workInProgressRootRenderLanes & 536870912) || resource !== shellBoundary))
        throw suspendedThenable = noopSuspenseyCommitThenable, SuspenseyCommitException;
      workInProgress2.flags |= 8192;
    }
  }
  function scheduleRetryEffect(workInProgress2, retryQueue) {
    null !== retryQueue && (workInProgress2.flags |= 4);
    workInProgress2.flags & 16384 && (retryQueue = 22 !== workInProgress2.tag ? claimNextRetryLane() : 536870912, workInProgress2.lanes |= retryQueue, workInProgressSuspendedRetryLanes |= retryQueue);
  }
  function cutOffTailIfNeeded(renderState, hasRenderedATailFallback) {
    if (!isHydrating)
      switch (renderState.tailMode) {
        case "hidden":
          hasRenderedATailFallback = renderState.tail;
          for (var lastTailNode = null; null !== hasRenderedATailFallback; )
            null !== hasRenderedATailFallback.alternate && (lastTailNode = hasRenderedATailFallback), hasRenderedATailFallback = hasRenderedATailFallback.sibling;
          null === lastTailNode ? renderState.tail = null : lastTailNode.sibling = null;
          break;
        case "collapsed":
          lastTailNode = renderState.tail;
          for (var lastTailNode$113 = null; null !== lastTailNode; )
            null !== lastTailNode.alternate && (lastTailNode$113 = lastTailNode), lastTailNode = lastTailNode.sibling;
          null === lastTailNode$113 ? hasRenderedATailFallback || null === renderState.tail ? renderState.tail = null : renderState.tail.sibling = null : lastTailNode$113.sibling = null;
      }
  }
  function bubbleProperties(completedWork) {
    var didBailout = null !== completedWork.alternate && completedWork.alternate.child === completedWork.child, newChildLanes = 0, subtreeFlags = 0;
    if (didBailout)
      for (var child$114 = completedWork.child; null !== child$114; )
        newChildLanes |= child$114.lanes | child$114.childLanes, subtreeFlags |= child$114.subtreeFlags & 65011712, subtreeFlags |= child$114.flags & 65011712, child$114.return = completedWork, child$114 = child$114.sibling;
    else
      for (child$114 = completedWork.child; null !== child$114; )
        newChildLanes |= child$114.lanes | child$114.childLanes, subtreeFlags |= child$114.subtreeFlags, subtreeFlags |= child$114.flags, child$114.return = completedWork, child$114 = child$114.sibling;
    completedWork.subtreeFlags |= subtreeFlags;
    completedWork.childLanes = newChildLanes;
    return didBailout;
  }
  function completeWork(current, workInProgress2, renderLanes2) {
    var newProps = workInProgress2.pendingProps;
    popTreeContext(workInProgress2);
    switch (workInProgress2.tag) {
      case 31:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return bubbleProperties(workInProgress2), null;
      case 1:
        return bubbleProperties(workInProgress2), null;
      case 3:
        renderLanes2 = workInProgress2.stateNode;
        newProps = null;
        null !== current && (newProps = current.memoizedState.cache);
        workInProgress2.memoizedState.cache !== newProps && (workInProgress2.flags |= 2048);
        popProvider(CacheContext);
        popHostContainer();
        renderLanes2.pendingContext && (renderLanes2.context = renderLanes2.pendingContext, renderLanes2.pendingContext = null);
        if (null === current || null === current.child)
          popHydrationState(workInProgress2) ? markUpdate(workInProgress2) : null === current || current.memoizedState.isDehydrated && 0 === (workInProgress2.flags & 256) || (workInProgress2.flags |= 1024, upgradeHydrationErrorsToRecoverable());
        bubbleProperties(workInProgress2);
        return null;
      case 26:
        return renderLanes2 = workInProgress2.memoizedState, null === current ? (markUpdate(workInProgress2), null !== renderLanes2 ? (bubbleProperties(workInProgress2), preloadResourceAndSuspendIfNeeded(workInProgress2, renderLanes2)) : (bubbleProperties(workInProgress2), workInProgress2.flags &= -16777217)) : renderLanes2 ? renderLanes2 !== current.memoizedState ? (markUpdate(workInProgress2), bubbleProperties(workInProgress2), preloadResourceAndSuspendIfNeeded(workInProgress2, renderLanes2)) : (bubbleProperties(workInProgress2), workInProgress2.flags &= -16777217) : (current.memoizedProps !== newProps && markUpdate(workInProgress2), bubbleProperties(workInProgress2), workInProgress2.flags &= -16777217), null;
      case 27:
        popHostContext(workInProgress2);
        renderLanes2 = rootInstanceStackCursor.current;
        var type = workInProgress2.type;
        if (null !== current && null != workInProgress2.stateNode)
          current.memoizedProps !== newProps && markUpdate(workInProgress2);
        else {
          if (!newProps) {
            if (null === workInProgress2.stateNode)
              throw Error(formatProdErrorMessage(166));
            bubbleProperties(workInProgress2);
            return null;
          }
          current = contextStackCursor.current;
          popHydrationState(workInProgress2) ? prepareToHydrateHostInstance(workInProgress2) : (current = resolveSingletonInstance(type, newProps, renderLanes2), workInProgress2.stateNode = current, markUpdate(workInProgress2));
        }
        bubbleProperties(workInProgress2);
        return null;
      case 5:
        popHostContext(workInProgress2);
        renderLanes2 = workInProgress2.type;
        if (null !== current && null != workInProgress2.stateNode)
          current.memoizedProps !== newProps && markUpdate(workInProgress2);
        else {
          if (!newProps) {
            if (null === workInProgress2.stateNode)
              throw Error(formatProdErrorMessage(166));
            bubbleProperties(workInProgress2);
            return null;
          }
          current = contextStackCursor.current;
          if (popHydrationState(workInProgress2))
            prepareToHydrateHostInstance(workInProgress2);
          else {
            type = getOwnerDocumentFromRootContainer(
              rootInstanceStackCursor.current
            );
            switch (current) {
              case 1:
                current = type.createElementNS(
                  "http://www.w3.org/2000/svg",
                  renderLanes2
                );
                break;
              case 2:
                current = type.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  renderLanes2
                );
                break;
              default:
                switch (renderLanes2) {
                  case "svg":
                    current = type.createElementNS(
                      "http://www.w3.org/2000/svg",
                      renderLanes2
                    );
                    break;
                  case "math":
                    current = type.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      renderLanes2
                    );
                    break;
                  case "script":
                    current = type.createElement("div");
                    current.innerHTML = "<script><\/script>";
                    current = current.removeChild(current.firstChild);
                    break;
                  case "select":
                    current = "string" === typeof newProps.is ? type.createElement("select", { is: newProps.is }) : type.createElement("select");
                    newProps.multiple ? current.multiple = true : newProps.size && (current.size = newProps.size);
                    break;
                  default:
                    current = "string" === typeof newProps.is ? type.createElement(renderLanes2, { is: newProps.is }) : type.createElement(renderLanes2);
                }
            }
            current[internalInstanceKey] = workInProgress2;
            current[internalPropsKey] = newProps;
            a: for (type = workInProgress2.child; null !== type; ) {
              if (5 === type.tag || 6 === type.tag)
                current.appendChild(type.stateNode);
              else if (4 !== type.tag && 27 !== type.tag && null !== type.child) {
                type.child.return = type;
                type = type.child;
                continue;
              }
              if (type === workInProgress2) break a;
              for (; null === type.sibling; ) {
                if (null === type.return || type.return === workInProgress2)
                  break a;
                type = type.return;
              }
              type.sibling.return = type.return;
              type = type.sibling;
            }
            workInProgress2.stateNode = current;
            a: switch (setInitialProperties(current, renderLanes2, newProps), renderLanes2) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                current = !!newProps.autoFocus;
                break a;
              case "img":
                current = true;
                break a;
              default:
                current = false;
            }
            current && markUpdate(workInProgress2);
          }
        }
        bubbleProperties(workInProgress2);
        workInProgress2.flags &= -16777217;
        return null;
      case 6:
        if (current && null != workInProgress2.stateNode)
          current.memoizedProps !== newProps && markUpdate(workInProgress2);
        else {
          if ("string" !== typeof newProps && null === workInProgress2.stateNode)
            throw Error(formatProdErrorMessage(166));
          current = rootInstanceStackCursor.current;
          if (popHydrationState(workInProgress2)) {
            current = workInProgress2.stateNode;
            renderLanes2 = workInProgress2.memoizedProps;
            newProps = null;
            type = hydrationParentFiber;
            if (null !== type)
              switch (type.tag) {
                case 27:
                case 5:
                  newProps = type.memoizedProps;
              }
            current[internalInstanceKey] = workInProgress2;
            current = current.nodeValue === renderLanes2 || null !== newProps && true === newProps.suppressHydrationWarning || checkForUnmatchedText(current.nodeValue, renderLanes2) ? true : false;
            current || throwOnHydrationMismatch(workInProgress2);
          } else
            current = getOwnerDocumentFromRootContainer(current).createTextNode(
              newProps
            ), current[internalInstanceKey] = workInProgress2, workInProgress2.stateNode = current;
        }
        bubbleProperties(workInProgress2);
        return null;
      case 13:
        newProps = workInProgress2.memoizedState;
        if (null === current || null !== current.memoizedState && null !== current.memoizedState.dehydrated) {
          type = popHydrationState(workInProgress2);
          if (null !== newProps && null !== newProps.dehydrated) {
            if (null === current) {
              if (!type) throw Error(formatProdErrorMessage(318));
              type = workInProgress2.memoizedState;
              type = null !== type ? type.dehydrated : null;
              if (!type) throw Error(formatProdErrorMessage(317));
              type[internalInstanceKey] = workInProgress2;
            } else
              resetHydrationState(), 0 === (workInProgress2.flags & 128) && (workInProgress2.memoizedState = null), workInProgress2.flags |= 4;
            bubbleProperties(workInProgress2);
            type = false;
          } else
            type = upgradeHydrationErrorsToRecoverable(), null !== current && null !== current.memoizedState && (current.memoizedState.hydrationErrors = type), type = true;
          if (!type) {
            if (workInProgress2.flags & 256)
              return popSuspenseHandler(workInProgress2), workInProgress2;
            popSuspenseHandler(workInProgress2);
            return null;
          }
        }
        popSuspenseHandler(workInProgress2);
        if (0 !== (workInProgress2.flags & 128))
          return workInProgress2.lanes = renderLanes2, workInProgress2;
        renderLanes2 = null !== newProps;
        current = null !== current && null !== current.memoizedState;
        if (renderLanes2) {
          newProps = workInProgress2.child;
          type = null;
          null !== newProps.alternate && null !== newProps.alternate.memoizedState && null !== newProps.alternate.memoizedState.cachePool && (type = newProps.alternate.memoizedState.cachePool.pool);
          var cache$127 = null;
          null !== newProps.memoizedState && null !== newProps.memoizedState.cachePool && (cache$127 = newProps.memoizedState.cachePool.pool);
          cache$127 !== type && (newProps.flags |= 2048);
        }
        renderLanes2 !== current && renderLanes2 && (workInProgress2.child.flags |= 8192);
        scheduleRetryEffect(workInProgress2, workInProgress2.updateQueue);
        bubbleProperties(workInProgress2);
        return null;
      case 4:
        return popHostContainer(), null === current && listenToAllSupportedEvents(workInProgress2.stateNode.containerInfo), bubbleProperties(workInProgress2), null;
      case 10:
        return popProvider(workInProgress2.type), bubbleProperties(workInProgress2), null;
      case 19:
        pop(suspenseStackCursor);
        type = workInProgress2.memoizedState;
        if (null === type) return bubbleProperties(workInProgress2), null;
        newProps = 0 !== (workInProgress2.flags & 128);
        cache$127 = type.rendering;
        if (null === cache$127)
          if (newProps) cutOffTailIfNeeded(type, false);
          else {
            if (0 !== workInProgressRootExitStatus || null !== current && 0 !== (current.flags & 128))
              for (current = workInProgress2.child; null !== current; ) {
                cache$127 = findFirstSuspended(current);
                if (null !== cache$127) {
                  workInProgress2.flags |= 128;
                  cutOffTailIfNeeded(type, false);
                  current = cache$127.updateQueue;
                  workInProgress2.updateQueue = current;
                  scheduleRetryEffect(workInProgress2, current);
                  workInProgress2.subtreeFlags = 0;
                  current = renderLanes2;
                  for (renderLanes2 = workInProgress2.child; null !== renderLanes2; )
                    resetWorkInProgress(renderLanes2, current), renderLanes2 = renderLanes2.sibling;
                  push(
                    suspenseStackCursor,
                    suspenseStackCursor.current & 1 | 2
                  );
                  return workInProgress2.child;
                }
                current = current.sibling;
              }
            null !== type.tail && now() > workInProgressRootRenderTargetTime && (workInProgress2.flags |= 128, newProps = true, cutOffTailIfNeeded(type, false), workInProgress2.lanes = 4194304);
          }
        else {
          if (!newProps)
            if (current = findFirstSuspended(cache$127), null !== current) {
              if (workInProgress2.flags |= 128, newProps = true, current = current.updateQueue, workInProgress2.updateQueue = current, scheduleRetryEffect(workInProgress2, current), cutOffTailIfNeeded(type, true), null === type.tail && "hidden" === type.tailMode && !cache$127.alternate && !isHydrating)
                return bubbleProperties(workInProgress2), null;
            } else
              2 * now() - type.renderingStartTime > workInProgressRootRenderTargetTime && 536870912 !== renderLanes2 && (workInProgress2.flags |= 128, newProps = true, cutOffTailIfNeeded(type, false), workInProgress2.lanes = 4194304);
          type.isBackwards ? (cache$127.sibling = workInProgress2.child, workInProgress2.child = cache$127) : (current = type.last, null !== current ? current.sibling = cache$127 : workInProgress2.child = cache$127, type.last = cache$127);
        }
        if (null !== type.tail)
          return workInProgress2 = type.tail, type.rendering = workInProgress2, type.tail = workInProgress2.sibling, type.renderingStartTime = now(), workInProgress2.sibling = null, current = suspenseStackCursor.current, push(suspenseStackCursor, newProps ? current & 1 | 2 : current & 1), workInProgress2;
        bubbleProperties(workInProgress2);
        return null;
      case 22:
      case 23:
        return popSuspenseHandler(workInProgress2), popHiddenContext(), newProps = null !== workInProgress2.memoizedState, null !== current ? null !== current.memoizedState !== newProps && (workInProgress2.flags |= 8192) : newProps && (workInProgress2.flags |= 8192), newProps ? 0 !== (renderLanes2 & 536870912) && 0 === (workInProgress2.flags & 128) && (bubbleProperties(workInProgress2), workInProgress2.subtreeFlags & 6 && (workInProgress2.flags |= 8192)) : bubbleProperties(workInProgress2), renderLanes2 = workInProgress2.updateQueue, null !== renderLanes2 && scheduleRetryEffect(workInProgress2, renderLanes2.retryQueue), renderLanes2 = null, null !== current && null !== current.memoizedState && null !== current.memoizedState.cachePool && (renderLanes2 = current.memoizedState.cachePool.pool), newProps = null, null !== workInProgress2.memoizedState && null !== workInProgress2.memoizedState.cachePool && (newProps = workInProgress2.memoizedState.cachePool.pool), newProps !== renderLanes2 && (workInProgress2.flags |= 2048), null !== current && pop(resumedCache), null;
      case 24:
        return renderLanes2 = null, null !== current && (renderLanes2 = current.memoizedState.cache), workInProgress2.memoizedState.cache !== renderLanes2 && (workInProgress2.flags |= 2048), popProvider(CacheContext), bubbleProperties(workInProgress2), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(formatProdErrorMessage(156, workInProgress2.tag));
  }
  function unwindWork(current, workInProgress2) {
    popTreeContext(workInProgress2);
    switch (workInProgress2.tag) {
      case 1:
        return current = workInProgress2.flags, current & 65536 ? (workInProgress2.flags = current & -65537 | 128, workInProgress2) : null;
      case 3:
        return popProvider(CacheContext), popHostContainer(), current = workInProgress2.flags, 0 !== (current & 65536) && 0 === (current & 128) ? (workInProgress2.flags = current & -65537 | 128, workInProgress2) : null;
      case 26:
      case 27:
      case 5:
        return popHostContext(workInProgress2), null;
      case 13:
        popSuspenseHandler(workInProgress2);
        current = workInProgress2.memoizedState;
        if (null !== current && null !== current.dehydrated) {
          if (null === workInProgress2.alternate)
            throw Error(formatProdErrorMessage(340));
          resetHydrationState();
        }
        current = workInProgress2.flags;
        return current & 65536 ? (workInProgress2.flags = current & -65537 | 128, workInProgress2) : null;
      case 19:
        return pop(suspenseStackCursor), null;
      case 4:
        return popHostContainer(), null;
      case 10:
        return popProvider(workInProgress2.type), null;
      case 22:
      case 23:
        return popSuspenseHandler(workInProgress2), popHiddenContext(), null !== current && pop(resumedCache), current = workInProgress2.flags, current & 65536 ? (workInProgress2.flags = current & -65537 | 128, workInProgress2) : null;
      case 24:
        return popProvider(CacheContext), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function unwindInterruptedWork(current, interruptedWork) {
    popTreeContext(interruptedWork);
    switch (interruptedWork.tag) {
      case 3:
        popProvider(CacheContext);
        popHostContainer();
        break;
      case 26:
      case 27:
      case 5:
        popHostContext(interruptedWork);
        break;
      case 4:
        popHostContainer();
        break;
      case 13:
        popSuspenseHandler(interruptedWork);
        break;
      case 19:
        pop(suspenseStackCursor);
        break;
      case 10:
        popProvider(interruptedWork.type);
        break;
      case 22:
      case 23:
        popSuspenseHandler(interruptedWork);
        popHiddenContext();
        null !== current && pop(resumedCache);
        break;
      case 24:
        popProvider(CacheContext);
    }
  }
  function commitHookEffectListMount(flags, finishedWork) {
    try {
      var updateQueue = finishedWork.updateQueue, lastEffect = null !== updateQueue ? updateQueue.lastEffect : null;
      if (null !== lastEffect) {
        var firstEffect = lastEffect.next;
        updateQueue = firstEffect;
        do {
          if ((updateQueue.tag & flags) === flags) {
            lastEffect = void 0;
            var create = updateQueue.create, inst = updateQueue.inst;
            lastEffect = create();
            inst.destroy = lastEffect;
          }
          updateQueue = updateQueue.next;
        } while (updateQueue !== firstEffect);
      }
    } catch (error) {
      captureCommitPhaseError(finishedWork, finishedWork.return, error);
    }
  }
  function commitHookEffectListUnmount(flags, finishedWork, nearestMountedAncestor$jscomp$0) {
    try {
      var updateQueue = finishedWork.updateQueue, lastEffect = null !== updateQueue ? updateQueue.lastEffect : null;
      if (null !== lastEffect) {
        var firstEffect = lastEffect.next;
        updateQueue = firstEffect;
        do {
          if ((updateQueue.tag & flags) === flags) {
            var inst = updateQueue.inst, destroy = inst.destroy;
            if (void 0 !== destroy) {
              inst.destroy = void 0;
              lastEffect = finishedWork;
              var nearestMountedAncestor = nearestMountedAncestor$jscomp$0, destroy_ = destroy;
              try {
                destroy_();
              } catch (error) {
                captureCommitPhaseError(
                  lastEffect,
                  nearestMountedAncestor,
                  error
                );
              }
            }
          }
          updateQueue = updateQueue.next;
        } while (updateQueue !== firstEffect);
      }
    } catch (error) {
      captureCommitPhaseError(finishedWork, finishedWork.return, error);
    }
  }
  function commitClassCallbacks(finishedWork) {
    var updateQueue = finishedWork.updateQueue;
    if (null !== updateQueue) {
      var instance = finishedWork.stateNode;
      try {
        commitCallbacks(updateQueue, instance);
      } catch (error) {
        captureCommitPhaseError(finishedWork, finishedWork.return, error);
      }
    }
  }
  function safelyCallComponentWillUnmount(current, nearestMountedAncestor, instance) {
    instance.props = resolveClassComponentProps(
      current.type,
      current.memoizedProps
    );
    instance.state = current.memoizedState;
    try {
      instance.componentWillUnmount();
    } catch (error) {
      captureCommitPhaseError(current, nearestMountedAncestor, error);
    }
  }
  function safelyAttachRef(current, nearestMountedAncestor) {
    try {
      var ref = current.ref;
      if (null !== ref) {
        switch (current.tag) {
          case 26:
          case 27:
          case 5:
            var instanceToUse = current.stateNode;
            break;
          case 30:
            instanceToUse = current.stateNode;
            break;
          default:
            instanceToUse = current.stateNode;
        }
        "function" === typeof ref ? current.refCleanup = ref(instanceToUse) : ref.current = instanceToUse;
      }
    } catch (error) {
      captureCommitPhaseError(current, nearestMountedAncestor, error);
    }
  }
  function safelyDetachRef(current, nearestMountedAncestor) {
    var ref = current.ref, refCleanup = current.refCleanup;
    if (null !== ref)
      if ("function" === typeof refCleanup)
        try {
          refCleanup();
        } catch (error) {
          captureCommitPhaseError(current, nearestMountedAncestor, error);
        } finally {
          current.refCleanup = null, current = current.alternate, null != current && (current.refCleanup = null);
        }
      else if ("function" === typeof ref)
        try {
          ref(null);
        } catch (error$143) {
          captureCommitPhaseError(current, nearestMountedAncestor, error$143);
        }
      else ref.current = null;
  }
  function commitHostMount(finishedWork) {
    var type = finishedWork.type, props = finishedWork.memoizedProps, instance = finishedWork.stateNode;
    try {
      a: switch (type) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          props.autoFocus && instance.focus();
          break a;
        case "img":
          props.src ? instance.src = props.src : props.srcSet && (instance.srcset = props.srcSet);
      }
    } catch (error) {
      captureCommitPhaseError(finishedWork, finishedWork.return, error);
    }
  }
  function commitHostUpdate(finishedWork, newProps, oldProps) {
    try {
      var domElement = finishedWork.stateNode;
      updateProperties(domElement, finishedWork.type, oldProps, newProps);
      domElement[internalPropsKey] = newProps;
    } catch (error) {
      captureCommitPhaseError(finishedWork, finishedWork.return, error);
    }
  }
  function isHostParent(fiber) {
    return 5 === fiber.tag || 3 === fiber.tag || 26 === fiber.tag || 27 === fiber.tag && isSingletonScope(fiber.type) || 4 === fiber.tag;
  }
  function getHostSibling(fiber) {
    a: for (; ; ) {
      for (; null === fiber.sibling; ) {
        if (null === fiber.return || isHostParent(fiber.return)) return null;
        fiber = fiber.return;
      }
      fiber.sibling.return = fiber.return;
      for (fiber = fiber.sibling; 5 !== fiber.tag && 6 !== fiber.tag && 18 !== fiber.tag; ) {
        if (27 === fiber.tag && isSingletonScope(fiber.type)) continue a;
        if (fiber.flags & 2) continue a;
        if (null === fiber.child || 4 === fiber.tag) continue a;
        else fiber.child.return = fiber, fiber = fiber.child;
      }
      if (!(fiber.flags & 2)) return fiber.stateNode;
    }
  }
  function insertOrAppendPlacementNodeIntoContainer(node, before, parent) {
    var tag = node.tag;
    if (5 === tag || 6 === tag)
      node = node.stateNode, before ? (9 === parent.nodeType ? parent.body : "HTML" === parent.nodeName ? parent.ownerDocument.body : parent).insertBefore(node, before) : (before = 9 === parent.nodeType ? parent.body : "HTML" === parent.nodeName ? parent.ownerDocument.body : parent, before.appendChild(node), parent = parent._reactRootContainer, null !== parent && void 0 !== parent || null !== before.onclick || (before.onclick = noop$1));
    else if (4 !== tag && (27 === tag && isSingletonScope(node.type) && (parent = node.stateNode, before = null), node = node.child, null !== node))
      for (insertOrAppendPlacementNodeIntoContainer(node, before, parent), node = node.sibling; null !== node; )
        insertOrAppendPlacementNodeIntoContainer(node, before, parent), node = node.sibling;
  }
  function insertOrAppendPlacementNode(node, before, parent) {
    var tag = node.tag;
    if (5 === tag || 6 === tag)
      node = node.stateNode, before ? parent.insertBefore(node, before) : parent.appendChild(node);
    else if (4 !== tag && (27 === tag && isSingletonScope(node.type) && (parent = node.stateNode), node = node.child, null !== node))
      for (insertOrAppendPlacementNode(node, before, parent), node = node.sibling; null !== node; )
        insertOrAppendPlacementNode(node, before, parent), node = node.sibling;
  }
  function commitHostSingletonAcquisition(finishedWork) {
    var singleton = finishedWork.stateNode, props = finishedWork.memoizedProps;
    try {
      for (var type = finishedWork.type, attributes = singleton.attributes; attributes.length; )
        singleton.removeAttributeNode(attributes[0]);
      setInitialProperties(singleton, type, props);
      singleton[internalInstanceKey] = finishedWork;
      singleton[internalPropsKey] = props;
    } catch (error) {
      captureCommitPhaseError(finishedWork, finishedWork.return, error);
    }
  }
  var offscreenSubtreeIsHidden = false, offscreenSubtreeWasHidden = false, needsFormReset = false, PossiblyWeakSet = "function" === typeof WeakSet ? WeakSet : Set, nextEffect = null;
  function commitBeforeMutationEffects(root2, firstChild) {
    root2 = root2.containerInfo;
    eventsEnabled = _enabled;
    root2 = getActiveElementDeep(root2);
    if (hasSelectionCapabilities(root2)) {
      if ("selectionStart" in root2)
        var JSCompiler_temp = {
          start: root2.selectionStart,
          end: root2.selectionEnd
        };
      else
        a: {
          JSCompiler_temp = (JSCompiler_temp = root2.ownerDocument) && JSCompiler_temp.defaultView || window;
          var selection = JSCompiler_temp.getSelection && JSCompiler_temp.getSelection();
          if (selection && 0 !== selection.rangeCount) {
            JSCompiler_temp = selection.anchorNode;
            var anchorOffset = selection.anchorOffset, focusNode = selection.focusNode;
            selection = selection.focusOffset;
            try {
              JSCompiler_temp.nodeType, focusNode.nodeType;
            } catch (e$20) {
              JSCompiler_temp = null;
              break a;
            }
            var length = 0, start = -1, end = -1, indexWithinAnchor = 0, indexWithinFocus = 0, node = root2, parentNode = null;
            b: for (; ; ) {
              for (var next; ; ) {
                node !== JSCompiler_temp || 0 !== anchorOffset && 3 !== node.nodeType || (start = length + anchorOffset);
                node !== focusNode || 0 !== selection && 3 !== node.nodeType || (end = length + selection);
                3 === node.nodeType && (length += node.nodeValue.length);
                if (null === (next = node.firstChild)) break;
                parentNode = node;
                node = next;
              }
              for (; ; ) {
                if (node === root2) break b;
                parentNode === JSCompiler_temp && ++indexWithinAnchor === anchorOffset && (start = length);
                parentNode === focusNode && ++indexWithinFocus === selection && (end = length);
                if (null !== (next = node.nextSibling)) break;
                node = parentNode;
                parentNode = node.parentNode;
              }
              node = next;
            }
            JSCompiler_temp = -1 === start || -1 === end ? null : { start, end };
          } else JSCompiler_temp = null;
        }
      JSCompiler_temp = JSCompiler_temp || { start: 0, end: 0 };
    } else JSCompiler_temp = null;
    selectionInformation = { focusedElem: root2, selectionRange: JSCompiler_temp };
    _enabled = false;
    for (nextEffect = firstChild; null !== nextEffect; )
      if (firstChild = nextEffect, root2 = firstChild.child, 0 !== (firstChild.subtreeFlags & 1024) && null !== root2)
        root2.return = firstChild, nextEffect = root2;
      else
        for (; null !== nextEffect; ) {
          firstChild = nextEffect;
          focusNode = firstChild.alternate;
          root2 = firstChild.flags;
          switch (firstChild.tag) {
            case 0:
              break;
            case 11:
            case 15:
              break;
            case 1:
              if (0 !== (root2 & 1024) && null !== focusNode) {
                root2 = void 0;
                JSCompiler_temp = firstChild;
                anchorOffset = focusNode.memoizedProps;
                focusNode = focusNode.memoizedState;
                selection = JSCompiler_temp.stateNode;
                try {
                  var resolvedPrevProps = resolveClassComponentProps(
                    JSCompiler_temp.type,
                    anchorOffset,
                    JSCompiler_temp.elementType === JSCompiler_temp.type
                  );
                  root2 = selection.getSnapshotBeforeUpdate(
                    resolvedPrevProps,
                    focusNode
                  );
                  selection.__reactInternalSnapshotBeforeUpdate = root2;
                } catch (error) {
                  captureCommitPhaseError(
                    JSCompiler_temp,
                    JSCompiler_temp.return,
                    error
                  );
                }
              }
              break;
            case 3:
              if (0 !== (root2 & 1024)) {
                if (root2 = firstChild.stateNode.containerInfo, JSCompiler_temp = root2.nodeType, 9 === JSCompiler_temp)
                  clearContainerSparingly(root2);
                else if (1 === JSCompiler_temp)
                  switch (root2.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      clearContainerSparingly(root2);
                      break;
                    default:
                      root2.textContent = "";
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
              if (0 !== (root2 & 1024)) throw Error(formatProdErrorMessage(163));
          }
          root2 = firstChild.sibling;
          if (null !== root2) {
            root2.return = firstChild.return;
            nextEffect = root2;
            break;
          }
          nextEffect = firstChild.return;
        }
  }
  function commitLayoutEffectOnFiber(finishedRoot, current, finishedWork) {
    var flags = finishedWork.flags;
    switch (finishedWork.tag) {
      case 0:
      case 11:
      case 15:
        recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
        flags & 4 && commitHookEffectListMount(5, finishedWork);
        break;
      case 1:
        recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
        if (flags & 4)
          if (finishedRoot = finishedWork.stateNode, null === current)
            try {
              finishedRoot.componentDidMount();
            } catch (error) {
              captureCommitPhaseError(finishedWork, finishedWork.return, error);
            }
          else {
            var prevProps = resolveClassComponentProps(
              finishedWork.type,
              current.memoizedProps
            );
            current = current.memoizedState;
            try {
              finishedRoot.componentDidUpdate(
                prevProps,
                current,
                finishedRoot.__reactInternalSnapshotBeforeUpdate
              );
            } catch (error$142) {
              captureCommitPhaseError(
                finishedWork,
                finishedWork.return,
                error$142
              );
            }
          }
        flags & 64 && commitClassCallbacks(finishedWork);
        flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
        break;
      case 3:
        recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
        if (flags & 64 && (finishedRoot = finishedWork.updateQueue, null !== finishedRoot)) {
          current = null;
          if (null !== finishedWork.child)
            switch (finishedWork.child.tag) {
              case 27:
              case 5:
                current = finishedWork.child.stateNode;
                break;
              case 1:
                current = finishedWork.child.stateNode;
            }
          try {
            commitCallbacks(finishedRoot, current);
          } catch (error) {
            captureCommitPhaseError(finishedWork, finishedWork.return, error);
          }
        }
        break;
      case 27:
        null === current && flags & 4 && commitHostSingletonAcquisition(finishedWork);
      case 26:
      case 5:
        recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
        null === current && flags & 4 && commitHostMount(finishedWork);
        flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
        break;
      case 12:
        recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
        break;
      case 13:
        recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
        flags & 4 && commitSuspenseHydrationCallbacks(finishedRoot, finishedWork);
        flags & 64 && (finishedRoot = finishedWork.memoizedState, null !== finishedRoot && (finishedRoot = finishedRoot.dehydrated, null !== finishedRoot && (finishedWork = retryDehydratedSuspenseBoundary.bind(
          null,
          finishedWork
        ), registerSuspenseInstanceRetry(finishedRoot, finishedWork))));
        break;
      case 22:
        flags = null !== finishedWork.memoizedState || offscreenSubtreeIsHidden;
        if (!flags) {
          current = null !== current && null !== current.memoizedState || offscreenSubtreeWasHidden;
          prevProps = offscreenSubtreeIsHidden;
          var prevOffscreenSubtreeWasHidden = offscreenSubtreeWasHidden;
          offscreenSubtreeIsHidden = flags;
          (offscreenSubtreeWasHidden = current) && !prevOffscreenSubtreeWasHidden ? recursivelyTraverseReappearLayoutEffects(
            finishedRoot,
            finishedWork,
            0 !== (finishedWork.subtreeFlags & 8772)
          ) : recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
          offscreenSubtreeIsHidden = prevProps;
          offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden;
        }
        break;
      case 30:
        break;
      default:
        recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
    }
  }
  function detachFiberAfterEffects(fiber) {
    var alternate = fiber.alternate;
    null !== alternate && (fiber.alternate = null, detachFiberAfterEffects(alternate));
    fiber.child = null;
    fiber.deletions = null;
    fiber.sibling = null;
    5 === fiber.tag && (alternate = fiber.stateNode, null !== alternate && detachDeletedInstance(alternate));
    fiber.stateNode = null;
    fiber.return = null;
    fiber.dependencies = null;
    fiber.memoizedProps = null;
    fiber.memoizedState = null;
    fiber.pendingProps = null;
    fiber.stateNode = null;
    fiber.updateQueue = null;
  }
  var hostParent = null, hostParentIsContainer = false;
  function recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, parent) {
    for (parent = parent.child; null !== parent; )
      commitDeletionEffectsOnFiber(finishedRoot, nearestMountedAncestor, parent), parent = parent.sibling;
  }
  function commitDeletionEffectsOnFiber(finishedRoot, nearestMountedAncestor, deletedFiber) {
    if (injectedHook && "function" === typeof injectedHook.onCommitFiberUnmount)
      try {
        injectedHook.onCommitFiberUnmount(rendererID, deletedFiber);
      } catch (err) {
      }
    switch (deletedFiber.tag) {
      case 26:
        offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
        deletedFiber.memoizedState ? deletedFiber.memoizedState.count-- : deletedFiber.stateNode && (deletedFiber = deletedFiber.stateNode, deletedFiber.parentNode.removeChild(deletedFiber));
        break;
      case 27:
        offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
        var prevHostParent = hostParent, prevHostParentIsContainer = hostParentIsContainer;
        isSingletonScope(deletedFiber.type) && (hostParent = deletedFiber.stateNode, hostParentIsContainer = false);
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
        releaseSingletonInstance(deletedFiber.stateNode);
        hostParent = prevHostParent;
        hostParentIsContainer = prevHostParentIsContainer;
        break;
      case 5:
        offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
      case 6:
        prevHostParent = hostParent;
        prevHostParentIsContainer = hostParentIsContainer;
        hostParent = null;
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
        hostParent = prevHostParent;
        hostParentIsContainer = prevHostParentIsContainer;
        if (null !== hostParent)
          if (hostParentIsContainer)
            try {
              (9 === hostParent.nodeType ? hostParent.body : "HTML" === hostParent.nodeName ? hostParent.ownerDocument.body : hostParent).removeChild(deletedFiber.stateNode);
            } catch (error) {
              captureCommitPhaseError(
                deletedFiber,
                nearestMountedAncestor,
                error
              );
            }
          else
            try {
              hostParent.removeChild(deletedFiber.stateNode);
            } catch (error) {
              captureCommitPhaseError(
                deletedFiber,
                nearestMountedAncestor,
                error
              );
            }
        break;
      case 18:
        null !== hostParent && (hostParentIsContainer ? (finishedRoot = hostParent, clearSuspenseBoundary(
          9 === finishedRoot.nodeType ? finishedRoot.body : "HTML" === finishedRoot.nodeName ? finishedRoot.ownerDocument.body : finishedRoot,
          deletedFiber.stateNode
        ), retryIfBlockedOn(finishedRoot)) : clearSuspenseBoundary(hostParent, deletedFiber.stateNode));
        break;
      case 4:
        prevHostParent = hostParent;
        prevHostParentIsContainer = hostParentIsContainer;
        hostParent = deletedFiber.stateNode.containerInfo;
        hostParentIsContainer = true;
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
        hostParent = prevHostParent;
        hostParentIsContainer = prevHostParentIsContainer;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        offscreenSubtreeWasHidden || commitHookEffectListUnmount(2, deletedFiber, nearestMountedAncestor);
        offscreenSubtreeWasHidden || commitHookEffectListUnmount(4, deletedFiber, nearestMountedAncestor);
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
        break;
      case 1:
        offscreenSubtreeWasHidden || (safelyDetachRef(deletedFiber, nearestMountedAncestor), prevHostParent = deletedFiber.stateNode, "function" === typeof prevHostParent.componentWillUnmount && safelyCallComponentWillUnmount(
          deletedFiber,
          nearestMountedAncestor,
          prevHostParent
        ));
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
        break;
      case 21:
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
        break;
      case 22:
        offscreenSubtreeWasHidden = (prevHostParent = offscreenSubtreeWasHidden) || null !== deletedFiber.memoizedState;
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
        offscreenSubtreeWasHidden = prevHostParent;
        break;
      default:
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
    }
  }
  function commitSuspenseHydrationCallbacks(finishedRoot, finishedWork) {
    if (null === finishedWork.memoizedState && (finishedRoot = finishedWork.alternate, null !== finishedRoot && (finishedRoot = finishedRoot.memoizedState, null !== finishedRoot && (finishedRoot = finishedRoot.dehydrated, null !== finishedRoot))))
      try {
        retryIfBlockedOn(finishedRoot);
      } catch (error) {
        captureCommitPhaseError(finishedWork, finishedWork.return, error);
      }
  }
  function getRetryCache(finishedWork) {
    switch (finishedWork.tag) {
      case 13:
      case 19:
        var retryCache = finishedWork.stateNode;
        null === retryCache && (retryCache = finishedWork.stateNode = new PossiblyWeakSet());
        return retryCache;
      case 22:
        return finishedWork = finishedWork.stateNode, retryCache = finishedWork._retryCache, null === retryCache && (retryCache = finishedWork._retryCache = new PossiblyWeakSet()), retryCache;
      default:
        throw Error(formatProdErrorMessage(435, finishedWork.tag));
    }
  }
  function attachSuspenseRetryListeners(finishedWork, wakeables) {
    var retryCache = getRetryCache(finishedWork);
    wakeables.forEach(function(wakeable) {
      var retry = resolveRetryWakeable.bind(null, finishedWork, wakeable);
      retryCache.has(wakeable) || (retryCache.add(wakeable), wakeable.then(retry, retry));
    });
  }
  function recursivelyTraverseMutationEffects(root$jscomp$0, parentFiber) {
    var deletions = parentFiber.deletions;
    if (null !== deletions)
      for (var i = 0; i < deletions.length; i++) {
        var childToDelete = deletions[i], root2 = root$jscomp$0, returnFiber = parentFiber, parent = returnFiber;
        a: for (; null !== parent; ) {
          switch (parent.tag) {
            case 27:
              if (isSingletonScope(parent.type)) {
                hostParent = parent.stateNode;
                hostParentIsContainer = false;
                break a;
              }
              break;
            case 5:
              hostParent = parent.stateNode;
              hostParentIsContainer = false;
              break a;
            case 3:
            case 4:
              hostParent = parent.stateNode.containerInfo;
              hostParentIsContainer = true;
              break a;
          }
          parent = parent.return;
        }
        if (null === hostParent) throw Error(formatProdErrorMessage(160));
        commitDeletionEffectsOnFiber(root2, returnFiber, childToDelete);
        hostParent = null;
        hostParentIsContainer = false;
        root2 = childToDelete.alternate;
        null !== root2 && (root2.return = null);
        childToDelete.return = null;
      }
    if (parentFiber.subtreeFlags & 13878)
      for (parentFiber = parentFiber.child; null !== parentFiber; )
        commitMutationEffectsOnFiber(parentFiber, root$jscomp$0), parentFiber = parentFiber.sibling;
  }
  var currentHoistableRoot = null;
  function commitMutationEffectsOnFiber(finishedWork, root2) {
    var current = finishedWork.alternate, flags = finishedWork.flags;
    switch (finishedWork.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        recursivelyTraverseMutationEffects(root2, finishedWork);
        commitReconciliationEffects(finishedWork);
        flags & 4 && (commitHookEffectListUnmount(3, finishedWork, finishedWork.return), commitHookEffectListMount(3, finishedWork), commitHookEffectListUnmount(5, finishedWork, finishedWork.return));
        break;
      case 1:
        recursivelyTraverseMutationEffects(root2, finishedWork);
        commitReconciliationEffects(finishedWork);
        flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
        flags & 64 && offscreenSubtreeIsHidden && (finishedWork = finishedWork.updateQueue, null !== finishedWork && (flags = finishedWork.callbacks, null !== flags && (current = finishedWork.shared.hiddenCallbacks, finishedWork.shared.hiddenCallbacks = null === current ? flags : current.concat(flags))));
        break;
      case 26:
        var hoistableRoot = currentHoistableRoot;
        recursivelyTraverseMutationEffects(root2, finishedWork);
        commitReconciliationEffects(finishedWork);
        flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
        if (flags & 4) {
          var currentResource = null !== current ? current.memoizedState : null;
          flags = finishedWork.memoizedState;
          if (null === current)
            if (null === flags)
              if (null === finishedWork.stateNode) {
                a: {
                  flags = finishedWork.type;
                  current = finishedWork.memoizedProps;
                  hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot;
                  b: switch (flags) {
                    case "title":
                      currentResource = hoistableRoot.getElementsByTagName("title")[0];
                      if (!currentResource || currentResource[internalHoistableMarker] || currentResource[internalInstanceKey] || "http://www.w3.org/2000/svg" === currentResource.namespaceURI || currentResource.hasAttribute("itemprop"))
                        currentResource = hoistableRoot.createElement(flags), hoistableRoot.head.insertBefore(
                          currentResource,
                          hoistableRoot.querySelector("head > title")
                        );
                      setInitialProperties(currentResource, flags, current);
                      currentResource[internalInstanceKey] = finishedWork;
                      markNodeAsHoistable(currentResource);
                      flags = currentResource;
                      break a;
                    case "link":
                      var maybeNodes = getHydratableHoistableCache(
                        "link",
                        "href",
                        hoistableRoot
                      ).get(flags + (current.href || ""));
                      if (maybeNodes) {
                        for (var i = 0; i < maybeNodes.length; i++)
                          if (currentResource = maybeNodes[i], currentResource.getAttribute("href") === (null == current.href || "" === current.href ? null : current.href) && currentResource.getAttribute("rel") === (null == current.rel ? null : current.rel) && currentResource.getAttribute("title") === (null == current.title ? null : current.title) && currentResource.getAttribute("crossorigin") === (null == current.crossOrigin ? null : current.crossOrigin)) {
                            maybeNodes.splice(i, 1);
                            break b;
                          }
                      }
                      currentResource = hoistableRoot.createElement(flags);
                      setInitialProperties(currentResource, flags, current);
                      hoistableRoot.head.appendChild(currentResource);
                      break;
                    case "meta":
                      if (maybeNodes = getHydratableHoistableCache(
                        "meta",
                        "content",
                        hoistableRoot
                      ).get(flags + (current.content || ""))) {
                        for (i = 0; i < maybeNodes.length; i++)
                          if (currentResource = maybeNodes[i], currentResource.getAttribute("content") === (null == current.content ? null : "" + current.content) && currentResource.getAttribute("name") === (null == current.name ? null : current.name) && currentResource.getAttribute("property") === (null == current.property ? null : current.property) && currentResource.getAttribute("http-equiv") === (null == current.httpEquiv ? null : current.httpEquiv) && currentResource.getAttribute("charset") === (null == current.charSet ? null : current.charSet)) {
                            maybeNodes.splice(i, 1);
                            break b;
                          }
                      }
                      currentResource = hoistableRoot.createElement(flags);
                      setInitialProperties(currentResource, flags, current);
                      hoistableRoot.head.appendChild(currentResource);
                      break;
                    default:
                      throw Error(formatProdErrorMessage(468, flags));
                  }
                  currentResource[internalInstanceKey] = finishedWork;
                  markNodeAsHoistable(currentResource);
                  flags = currentResource;
                }
                finishedWork.stateNode = flags;
              } else
                mountHoistable(
                  hoistableRoot,
                  finishedWork.type,
                  finishedWork.stateNode
                );
            else
              finishedWork.stateNode = acquireResource(
                hoistableRoot,
                flags,
                finishedWork.memoizedProps
              );
          else
            currentResource !== flags ? (null === currentResource ? null !== current.stateNode && (current = current.stateNode, current.parentNode.removeChild(current)) : currentResource.count--, null === flags ? mountHoistable(
              hoistableRoot,
              finishedWork.type,
              finishedWork.stateNode
            ) : acquireResource(
              hoistableRoot,
              flags,
              finishedWork.memoizedProps
            )) : null === flags && null !== finishedWork.stateNode && commitHostUpdate(
              finishedWork,
              finishedWork.memoizedProps,
              current.memoizedProps
            );
        }
        break;
      case 27:
        recursivelyTraverseMutationEffects(root2, finishedWork);
        commitReconciliationEffects(finishedWork);
        flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
        null !== current && flags & 4 && commitHostUpdate(
          finishedWork,
          finishedWork.memoizedProps,
          current.memoizedProps
        );
        break;
      case 5:
        recursivelyTraverseMutationEffects(root2, finishedWork);
        commitReconciliationEffects(finishedWork);
        flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
        if (finishedWork.flags & 32) {
          hoistableRoot = finishedWork.stateNode;
          try {
            setTextContent(hoistableRoot, "");
          } catch (error) {
            captureCommitPhaseError(finishedWork, finishedWork.return, error);
          }
        }
        flags & 4 && null != finishedWork.stateNode && (hoistableRoot = finishedWork.memoizedProps, commitHostUpdate(
          finishedWork,
          hoistableRoot,
          null !== current ? current.memoizedProps : hoistableRoot
        ));
        flags & 1024 && (needsFormReset = true);
        break;
      case 6:
        recursivelyTraverseMutationEffects(root2, finishedWork);
        commitReconciliationEffects(finishedWork);
        if (flags & 4) {
          if (null === finishedWork.stateNode)
            throw Error(formatProdErrorMessage(162));
          flags = finishedWork.memoizedProps;
          current = finishedWork.stateNode;
          try {
            current.nodeValue = flags;
          } catch (error) {
            captureCommitPhaseError(finishedWork, finishedWork.return, error);
          }
        }
        break;
      case 3:
        tagCaches = null;
        hoistableRoot = currentHoistableRoot;
        currentHoistableRoot = getHoistableRoot(root2.containerInfo);
        recursivelyTraverseMutationEffects(root2, finishedWork);
        currentHoistableRoot = hoistableRoot;
        commitReconciliationEffects(finishedWork);
        if (flags & 4 && null !== current && current.memoizedState.isDehydrated)
          try {
            retryIfBlockedOn(root2.containerInfo);
          } catch (error) {
            captureCommitPhaseError(finishedWork, finishedWork.return, error);
          }
        needsFormReset && (needsFormReset = false, recursivelyResetForms(finishedWork));
        break;
      case 4:
        flags = currentHoistableRoot;
        currentHoistableRoot = getHoistableRoot(
          finishedWork.stateNode.containerInfo
        );
        recursivelyTraverseMutationEffects(root2, finishedWork);
        commitReconciliationEffects(finishedWork);
        currentHoistableRoot = flags;
        break;
      case 12:
        recursivelyTraverseMutationEffects(root2, finishedWork);
        commitReconciliationEffects(finishedWork);
        break;
      case 13:
        recursivelyTraverseMutationEffects(root2, finishedWork);
        commitReconciliationEffects(finishedWork);
        finishedWork.child.flags & 8192 && null !== finishedWork.memoizedState !== (null !== current && null !== current.memoizedState) && (globalMostRecentFallbackTime = now());
        flags & 4 && (flags = finishedWork.updateQueue, null !== flags && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, flags)));
        break;
      case 22:
        hoistableRoot = null !== finishedWork.memoizedState;
        var wasHidden = null !== current && null !== current.memoizedState, prevOffscreenSubtreeIsHidden = offscreenSubtreeIsHidden, prevOffscreenSubtreeWasHidden = offscreenSubtreeWasHidden;
        offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden || hoistableRoot;
        offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden || wasHidden;
        recursivelyTraverseMutationEffects(root2, finishedWork);
        offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden;
        offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden;
        commitReconciliationEffects(finishedWork);
        if (flags & 8192)
          a: for (root2 = finishedWork.stateNode, root2._visibility = hoistableRoot ? root2._visibility & -2 : root2._visibility | 1, hoistableRoot && (null === current || wasHidden || offscreenSubtreeIsHidden || offscreenSubtreeWasHidden || recursivelyTraverseDisappearLayoutEffects(finishedWork)), current = null, root2 = finishedWork; ; ) {
            if (5 === root2.tag || 26 === root2.tag) {
              if (null === current) {
                wasHidden = current = root2;
                try {
                  if (currentResource = wasHidden.stateNode, hoistableRoot)
                    maybeNodes = currentResource.style, "function" === typeof maybeNodes.setProperty ? maybeNodes.setProperty("display", "none", "important") : maybeNodes.display = "none";
                  else {
                    i = wasHidden.stateNode;
                    var styleProp = wasHidden.memoizedProps.style, display = void 0 !== styleProp && null !== styleProp && styleProp.hasOwnProperty("display") ? styleProp.display : null;
                    i.style.display = null == display || "boolean" === typeof display ? "" : ("" + display).trim();
                  }
                } catch (error) {
                  captureCommitPhaseError(wasHidden, wasHidden.return, error);
                }
              }
            } else if (6 === root2.tag) {
              if (null === current) {
                wasHidden = root2;
                try {
                  wasHidden.stateNode.nodeValue = hoistableRoot ? "" : wasHidden.memoizedProps;
                } catch (error) {
                  captureCommitPhaseError(wasHidden, wasHidden.return, error);
                }
              }
            } else if ((22 !== root2.tag && 23 !== root2.tag || null === root2.memoizedState || root2 === finishedWork) && null !== root2.child) {
              root2.child.return = root2;
              root2 = root2.child;
              continue;
            }
            if (root2 === finishedWork) break a;
            for (; null === root2.sibling; ) {
              if (null === root2.return || root2.return === finishedWork) break a;
              current === root2 && (current = null);
              root2 = root2.return;
            }
            current === root2 && (current = null);
            root2.sibling.return = root2.return;
            root2 = root2.sibling;
          }
        flags & 4 && (flags = finishedWork.updateQueue, null !== flags && (current = flags.retryQueue, null !== current && (flags.retryQueue = null, attachSuspenseRetryListeners(finishedWork, current))));
        break;
      case 19:
        recursivelyTraverseMutationEffects(root2, finishedWork);
        commitReconciliationEffects(finishedWork);
        flags & 4 && (flags = finishedWork.updateQueue, null !== flags && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, flags)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        recursivelyTraverseMutationEffects(root2, finishedWork), commitReconciliationEffects(finishedWork);
    }
  }
  function commitReconciliationEffects(finishedWork) {
    var flags = finishedWork.flags;
    if (flags & 2) {
      try {
        for (var hostParentFiber, parentFiber = finishedWork.return; null !== parentFiber; ) {
          if (isHostParent(parentFiber)) {
            hostParentFiber = parentFiber;
            break;
          }
          parentFiber = parentFiber.return;
        }
        if (null == hostParentFiber) throw Error(formatProdErrorMessage(160));
        switch (hostParentFiber.tag) {
          case 27:
            var parent = hostParentFiber.stateNode, before = getHostSibling(finishedWork);
            insertOrAppendPlacementNode(finishedWork, before, parent);
            break;
          case 5:
            var parent$144 = hostParentFiber.stateNode;
            hostParentFiber.flags & 32 && (setTextContent(parent$144, ""), hostParentFiber.flags &= -33);
            var before$145 = getHostSibling(finishedWork);
            insertOrAppendPlacementNode(finishedWork, before$145, parent$144);
            break;
          case 3:
          case 4:
            var parent$146 = hostParentFiber.stateNode.containerInfo, before$147 = getHostSibling(finishedWork);
            insertOrAppendPlacementNodeIntoContainer(
              finishedWork,
              before$147,
              parent$146
            );
            break;
          default:
            throw Error(formatProdErrorMessage(161));
        }
      } catch (error) {
        captureCommitPhaseError(finishedWork, finishedWork.return, error);
      }
      finishedWork.flags &= -3;
    }
    flags & 4096 && (finishedWork.flags &= -4097);
  }
  function recursivelyResetForms(parentFiber) {
    if (parentFiber.subtreeFlags & 1024)
      for (parentFiber = parentFiber.child; null !== parentFiber; ) {
        var fiber = parentFiber;
        recursivelyResetForms(fiber);
        5 === fiber.tag && fiber.flags & 1024 && fiber.stateNode.reset();
        parentFiber = parentFiber.sibling;
      }
  }
  function recursivelyTraverseLayoutEffects(root2, parentFiber) {
    if (parentFiber.subtreeFlags & 8772)
      for (parentFiber = parentFiber.child; null !== parentFiber; )
        commitLayoutEffectOnFiber(root2, parentFiber.alternate, parentFiber), parentFiber = parentFiber.sibling;
  }
  function recursivelyTraverseDisappearLayoutEffects(parentFiber) {
    for (parentFiber = parentFiber.child; null !== parentFiber; ) {
      var finishedWork = parentFiber;
      switch (finishedWork.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          commitHookEffectListUnmount(4, finishedWork, finishedWork.return);
          recursivelyTraverseDisappearLayoutEffects(finishedWork);
          break;
        case 1:
          safelyDetachRef(finishedWork, finishedWork.return);
          var instance = finishedWork.stateNode;
          "function" === typeof instance.componentWillUnmount && safelyCallComponentWillUnmount(
            finishedWork,
            finishedWork.return,
            instance
          );
          recursivelyTraverseDisappearLayoutEffects(finishedWork);
          break;
        case 27:
          releaseSingletonInstance(finishedWork.stateNode);
        case 26:
        case 5:
          safelyDetachRef(finishedWork, finishedWork.return);
          recursivelyTraverseDisappearLayoutEffects(finishedWork);
          break;
        case 22:
          null === finishedWork.memoizedState && recursivelyTraverseDisappearLayoutEffects(finishedWork);
          break;
        case 30:
          recursivelyTraverseDisappearLayoutEffects(finishedWork);
          break;
        default:
          recursivelyTraverseDisappearLayoutEffects(finishedWork);
      }
      parentFiber = parentFiber.sibling;
    }
  }
  function recursivelyTraverseReappearLayoutEffects(finishedRoot$jscomp$0, parentFiber, includeWorkInProgressEffects) {
    includeWorkInProgressEffects = includeWorkInProgressEffects && 0 !== (parentFiber.subtreeFlags & 8772);
    for (parentFiber = parentFiber.child; null !== parentFiber; ) {
      var current = parentFiber.alternate, finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, flags = finishedWork.flags;
      switch (finishedWork.tag) {
        case 0:
        case 11:
        case 15:
          recursivelyTraverseReappearLayoutEffects(
            finishedRoot,
            finishedWork,
            includeWorkInProgressEffects
          );
          commitHookEffectListMount(4, finishedWork);
          break;
        case 1:
          recursivelyTraverseReappearLayoutEffects(
            finishedRoot,
            finishedWork,
            includeWorkInProgressEffects
          );
          current = finishedWork;
          finishedRoot = current.stateNode;
          if ("function" === typeof finishedRoot.componentDidMount)
            try {
              finishedRoot.componentDidMount();
            } catch (error) {
              captureCommitPhaseError(current, current.return, error);
            }
          current = finishedWork;
          finishedRoot = current.updateQueue;
          if (null !== finishedRoot) {
            var instance = current.stateNode;
            try {
              var hiddenCallbacks = finishedRoot.shared.hiddenCallbacks;
              if (null !== hiddenCallbacks)
                for (finishedRoot.shared.hiddenCallbacks = null, finishedRoot = 0; finishedRoot < hiddenCallbacks.length; finishedRoot++)
                  callCallback(hiddenCallbacks[finishedRoot], instance);
            } catch (error) {
              captureCommitPhaseError(current, current.return, error);
            }
          }
          includeWorkInProgressEffects && flags & 64 && commitClassCallbacks(finishedWork);
          safelyAttachRef(finishedWork, finishedWork.return);
          break;
        case 27:
          commitHostSingletonAcquisition(finishedWork);
        case 26:
        case 5:
          recursivelyTraverseReappearLayoutEffects(
            finishedRoot,
            finishedWork,
            includeWorkInProgressEffects
          );
          includeWorkInProgressEffects && null === current && flags & 4 && commitHostMount(finishedWork);
          safelyAttachRef(finishedWork, finishedWork.return);
          break;
        case 12:
          recursivelyTraverseReappearLayoutEffects(
            finishedRoot,
            finishedWork,
            includeWorkInProgressEffects
          );
          break;
        case 13:
          recursivelyTraverseReappearLayoutEffects(
            finishedRoot,
            finishedWork,
            includeWorkInProgressEffects
          );
          includeWorkInProgressEffects && flags & 4 && commitSuspenseHydrationCallbacks(finishedRoot, finishedWork);
          break;
        case 22:
          null === finishedWork.memoizedState && recursivelyTraverseReappearLayoutEffects(
            finishedRoot,
            finishedWork,
            includeWorkInProgressEffects
          );
          safelyAttachRef(finishedWork, finishedWork.return);
          break;
        case 30:
          break;
        default:
          recursivelyTraverseReappearLayoutEffects(
            finishedRoot,
            finishedWork,
            includeWorkInProgressEffects
          );
      }
      parentFiber = parentFiber.sibling;
    }
  }
  function commitOffscreenPassiveMountEffects(current, finishedWork) {
    var previousCache = null;
    null !== current && null !== current.memoizedState && null !== current.memoizedState.cachePool && (previousCache = current.memoizedState.cachePool.pool);
    current = null;
    null !== finishedWork.memoizedState && null !== finishedWork.memoizedState.cachePool && (current = finishedWork.memoizedState.cachePool.pool);
    current !== previousCache && (null != current && current.refCount++, null != previousCache && releaseCache(previousCache));
  }
  function commitCachePassiveMountEffect(current, finishedWork) {
    current = null;
    null !== finishedWork.alternate && (current = finishedWork.alternate.memoizedState.cache);
    finishedWork = finishedWork.memoizedState.cache;
    finishedWork !== current && (finishedWork.refCount++, null != current && releaseCache(current));
  }
  function recursivelyTraversePassiveMountEffects(root2, parentFiber, committedLanes, committedTransitions) {
    if (parentFiber.subtreeFlags & 10256)
      for (parentFiber = parentFiber.child; null !== parentFiber; )
        commitPassiveMountOnFiber(
          root2,
          parentFiber,
          committedLanes,
          committedTransitions
        ), parentFiber = parentFiber.sibling;
  }
  function commitPassiveMountOnFiber(finishedRoot, finishedWork, committedLanes, committedTransitions) {
    var flags = finishedWork.flags;
    switch (finishedWork.tag) {
      case 0:
      case 11:
      case 15:
        recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions
        );
        flags & 2048 && commitHookEffectListMount(9, finishedWork);
        break;
      case 1:
        recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions
        );
        break;
      case 3:
        recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions
        );
        flags & 2048 && (finishedRoot = null, null !== finishedWork.alternate && (finishedRoot = finishedWork.alternate.memoizedState.cache), finishedWork = finishedWork.memoizedState.cache, finishedWork !== finishedRoot && (finishedWork.refCount++, null != finishedRoot && releaseCache(finishedRoot)));
        break;
      case 12:
        if (flags & 2048) {
          recursivelyTraversePassiveMountEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions
          );
          finishedRoot = finishedWork.stateNode;
          try {
            var _finishedWork$memoize2 = finishedWork.memoizedProps, id = _finishedWork$memoize2.id, onPostCommit = _finishedWork$memoize2.onPostCommit;
            "function" === typeof onPostCommit && onPostCommit(
              id,
              null === finishedWork.alternate ? "mount" : "update",
              finishedRoot.passiveEffectDuration,
              -0
            );
          } catch (error) {
            captureCommitPhaseError(finishedWork, finishedWork.return, error);
          }
        } else
          recursivelyTraversePassiveMountEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions
          );
        break;
      case 13:
        recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions
        );
        break;
      case 23:
        break;
      case 22:
        _finishedWork$memoize2 = finishedWork.stateNode;
        id = finishedWork.alternate;
        null !== finishedWork.memoizedState ? _finishedWork$memoize2._visibility & 2 ? recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions
        ) : recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork) : _finishedWork$memoize2._visibility & 2 ? recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions
        ) : (_finishedWork$memoize2._visibility |= 2, recursivelyTraverseReconnectPassiveEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions,
          0 !== (finishedWork.subtreeFlags & 10256)
        ));
        flags & 2048 && commitOffscreenPassiveMountEffects(id, finishedWork);
        break;
      case 24:
        recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions
        );
        flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
        break;
      default:
        recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions
        );
    }
  }
  function recursivelyTraverseReconnectPassiveEffects(finishedRoot$jscomp$0, parentFiber, committedLanes$jscomp$0, committedTransitions$jscomp$0, includeWorkInProgressEffects) {
    includeWorkInProgressEffects = includeWorkInProgressEffects && 0 !== (parentFiber.subtreeFlags & 10256);
    for (parentFiber = parentFiber.child; null !== parentFiber; ) {
      var finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, committedLanes = committedLanes$jscomp$0, committedTransitions = committedTransitions$jscomp$0, flags = finishedWork.flags;
      switch (finishedWork.tag) {
        case 0:
        case 11:
        case 15:
          recursivelyTraverseReconnectPassiveEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions,
            includeWorkInProgressEffects
          );
          commitHookEffectListMount(8, finishedWork);
          break;
        case 23:
          break;
        case 22:
          var instance = finishedWork.stateNode;
          null !== finishedWork.memoizedState ? instance._visibility & 2 ? recursivelyTraverseReconnectPassiveEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions,
            includeWorkInProgressEffects
          ) : recursivelyTraverseAtomicPassiveEffects(
            finishedRoot,
            finishedWork
          ) : (instance._visibility |= 2, recursivelyTraverseReconnectPassiveEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions,
            includeWorkInProgressEffects
          ));
          includeWorkInProgressEffects && flags & 2048 && commitOffscreenPassiveMountEffects(
            finishedWork.alternate,
            finishedWork
          );
          break;
        case 24:
          recursivelyTraverseReconnectPassiveEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions,
            includeWorkInProgressEffects
          );
          includeWorkInProgressEffects && flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
          break;
        default:
          recursivelyTraverseReconnectPassiveEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions,
            includeWorkInProgressEffects
          );
      }
      parentFiber = parentFiber.sibling;
    }
  }
  function recursivelyTraverseAtomicPassiveEffects(finishedRoot$jscomp$0, parentFiber) {
    if (parentFiber.subtreeFlags & 10256)
      for (parentFiber = parentFiber.child; null !== parentFiber; ) {
        var finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, flags = finishedWork.flags;
        switch (finishedWork.tag) {
          case 22:
            recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
            flags & 2048 && commitOffscreenPassiveMountEffects(
              finishedWork.alternate,
              finishedWork
            );
            break;
          case 24:
            recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
            flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
            break;
          default:
            recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
        }
        parentFiber = parentFiber.sibling;
      }
  }
  var suspenseyCommitFlag = 8192;
  function recursivelyAccumulateSuspenseyCommit(parentFiber) {
    if (parentFiber.subtreeFlags & suspenseyCommitFlag)
      for (parentFiber = parentFiber.child; null !== parentFiber; )
        accumulateSuspenseyCommitOnFiber(parentFiber), parentFiber = parentFiber.sibling;
  }
  function accumulateSuspenseyCommitOnFiber(fiber) {
    switch (fiber.tag) {
      case 26:
        recursivelyAccumulateSuspenseyCommit(fiber);
        fiber.flags & suspenseyCommitFlag && null !== fiber.memoizedState && suspendResource(
          currentHoistableRoot,
          fiber.memoizedState,
          fiber.memoizedProps
        );
        break;
      case 5:
        recursivelyAccumulateSuspenseyCommit(fiber);
        break;
      case 3:
      case 4:
        var previousHoistableRoot = currentHoistableRoot;
        currentHoistableRoot = getHoistableRoot(fiber.stateNode.containerInfo);
        recursivelyAccumulateSuspenseyCommit(fiber);
        currentHoistableRoot = previousHoistableRoot;
        break;
      case 22:
        null === fiber.memoizedState && (previousHoistableRoot = fiber.alternate, null !== previousHoistableRoot && null !== previousHoistableRoot.memoizedState ? (previousHoistableRoot = suspenseyCommitFlag, suspenseyCommitFlag = 16777216, recursivelyAccumulateSuspenseyCommit(fiber), suspenseyCommitFlag = previousHoistableRoot) : recursivelyAccumulateSuspenseyCommit(fiber));
        break;
      default:
        recursivelyAccumulateSuspenseyCommit(fiber);
    }
  }
  function detachAlternateSiblings(parentFiber) {
    var previousFiber = parentFiber.alternate;
    if (null !== previousFiber && (parentFiber = previousFiber.child, null !== parentFiber)) {
      previousFiber.child = null;
      do
        previousFiber = parentFiber.sibling, parentFiber.sibling = null, parentFiber = previousFiber;
      while (null !== parentFiber);
    }
  }
  function recursivelyTraversePassiveUnmountEffects(parentFiber) {
    var deletions = parentFiber.deletions;
    if (0 !== (parentFiber.flags & 16)) {
      if (null !== deletions)
        for (var i = 0; i < deletions.length; i++) {
          var childToDelete = deletions[i];
          nextEffect = childToDelete;
          commitPassiveUnmountEffectsInsideOfDeletedTree_begin(
            childToDelete,
            parentFiber
          );
        }
      detachAlternateSiblings(parentFiber);
    }
    if (parentFiber.subtreeFlags & 10256)
      for (parentFiber = parentFiber.child; null !== parentFiber; )
        commitPassiveUnmountOnFiber(parentFiber), parentFiber = parentFiber.sibling;
  }
  function commitPassiveUnmountOnFiber(finishedWork) {
    switch (finishedWork.tag) {
      case 0:
      case 11:
      case 15:
        recursivelyTraversePassiveUnmountEffects(finishedWork);
        finishedWork.flags & 2048 && commitHookEffectListUnmount(9, finishedWork, finishedWork.return);
        break;
      case 3:
        recursivelyTraversePassiveUnmountEffects(finishedWork);
        break;
      case 12:
        recursivelyTraversePassiveUnmountEffects(finishedWork);
        break;
      case 22:
        var instance = finishedWork.stateNode;
        null !== finishedWork.memoizedState && instance._visibility & 2 && (null === finishedWork.return || 13 !== finishedWork.return.tag) ? (instance._visibility &= -3, recursivelyTraverseDisconnectPassiveEffects(finishedWork)) : recursivelyTraversePassiveUnmountEffects(finishedWork);
        break;
      default:
        recursivelyTraversePassiveUnmountEffects(finishedWork);
    }
  }
  function recursivelyTraverseDisconnectPassiveEffects(parentFiber) {
    var deletions = parentFiber.deletions;
    if (0 !== (parentFiber.flags & 16)) {
      if (null !== deletions)
        for (var i = 0; i < deletions.length; i++) {
          var childToDelete = deletions[i];
          nextEffect = childToDelete;
          commitPassiveUnmountEffectsInsideOfDeletedTree_begin(
            childToDelete,
            parentFiber
          );
        }
      detachAlternateSiblings(parentFiber);
    }
    for (parentFiber = parentFiber.child; null !== parentFiber; ) {
      deletions = parentFiber;
      switch (deletions.tag) {
        case 0:
        case 11:
        case 15:
          commitHookEffectListUnmount(8, deletions, deletions.return);
          recursivelyTraverseDisconnectPassiveEffects(deletions);
          break;
        case 22:
          i = deletions.stateNode;
          i._visibility & 2 && (i._visibility &= -3, recursivelyTraverseDisconnectPassiveEffects(deletions));
          break;
        default:
          recursivelyTraverseDisconnectPassiveEffects(deletions);
      }
      parentFiber = parentFiber.sibling;
    }
  }
  function commitPassiveUnmountEffectsInsideOfDeletedTree_begin(deletedSubtreeRoot, nearestMountedAncestor) {
    for (; null !== nextEffect; ) {
      var fiber = nextEffect;
      switch (fiber.tag) {
        case 0:
        case 11:
        case 15:
          commitHookEffectListUnmount(8, fiber, nearestMountedAncestor);
          break;
        case 23:
        case 22:
          if (null !== fiber.memoizedState && null !== fiber.memoizedState.cachePool) {
            var cache = fiber.memoizedState.cachePool.pool;
            null != cache && cache.refCount++;
          }
          break;
        case 24:
          releaseCache(fiber.memoizedState.cache);
      }
      cache = fiber.child;
      if (null !== cache) cache.return = fiber, nextEffect = cache;
      else
        a: for (fiber = deletedSubtreeRoot; null !== nextEffect; ) {
          cache = nextEffect;
          var sibling = cache.sibling, returnFiber = cache.return;
          detachFiberAfterEffects(cache);
          if (cache === fiber) {
            nextEffect = null;
            break a;
          }
          if (null !== sibling) {
            sibling.return = returnFiber;
            nextEffect = sibling;
            break a;
          }
          nextEffect = returnFiber;
        }
    }
  }
  var DefaultAsyncDispatcher = {
    getCacheForType: function(resourceType) {
      var cache = readContext(CacheContext), cacheForType = cache.data.get(resourceType);
      void 0 === cacheForType && (cacheForType = resourceType(), cache.data.set(resourceType, cacheForType));
      return cacheForType;
    }
  }, PossiblyWeakMap = "function" === typeof WeakMap ? WeakMap : Map, executionContext = 0, workInProgressRoot = null, workInProgress = null, workInProgressRootRenderLanes = 0, workInProgressSuspendedReason = 0, workInProgressThrownValue = null, workInProgressRootDidSkipSuspendedSiblings = false, workInProgressRootIsPrerendering = false, workInProgressRootDidAttachPingListener = false, entangledRenderLanes = 0, workInProgressRootExitStatus = 0, workInProgressRootSkippedLanes = 0, workInProgressRootInterleavedUpdatedLanes = 0, workInProgressRootPingedLanes = 0, workInProgressDeferredLane = 0, workInProgressSuspendedRetryLanes = 0, workInProgressRootConcurrentErrors = null, workInProgressRootRecoverableErrors = null, workInProgressRootDidIncludeRecursiveRenderUpdate = false, globalMostRecentFallbackTime = 0, workInProgressRootRenderTargetTime = Infinity, workInProgressTransitions = null, legacyErrorBoundariesThatAlreadyFailed = null, pendingEffectsStatus = 0, pendingEffectsRoot = null, pendingFinishedWork = null, pendingEffectsLanes = 0, pendingEffectsRemainingLanes = 0, pendingPassiveTransitions = null, pendingRecoverableErrors = null, nestedUpdateCount = 0, rootWithNestedUpdates = null;
  function requestUpdateLane() {
    if (0 !== (executionContext & 2) && 0 !== workInProgressRootRenderLanes)
      return workInProgressRootRenderLanes & -workInProgressRootRenderLanes;
    if (null !== ReactSharedInternals.T) {
      var actionScopeLane = currentEntangledLane;
      return 0 !== actionScopeLane ? actionScopeLane : requestTransitionLane();
    }
    return resolveUpdatePriority();
  }
  function requestDeferredLane() {
    0 === workInProgressDeferredLane && (workInProgressDeferredLane = 0 === (workInProgressRootRenderLanes & 536870912) || isHydrating ? claimNextTransitionLane() : 536870912);
    var suspenseHandler = suspenseHandlerStackCursor.current;
    null !== suspenseHandler && (suspenseHandler.flags |= 32);
    return workInProgressDeferredLane;
  }
  function scheduleUpdateOnFiber(root2, fiber, lane) {
    if (root2 === workInProgressRoot && (2 === workInProgressSuspendedReason || 9 === workInProgressSuspendedReason) || null !== root2.cancelPendingCommit)
      prepareFreshStack(root2, 0), markRootSuspended(
        root2,
        workInProgressRootRenderLanes,
        workInProgressDeferredLane,
        false
      );
    markRootUpdated$1(root2, lane);
    if (0 === (executionContext & 2) || root2 !== workInProgressRoot)
      root2 === workInProgressRoot && (0 === (executionContext & 2) && (workInProgressRootInterleavedUpdatedLanes |= lane), 4 === workInProgressRootExitStatus && markRootSuspended(
        root2,
        workInProgressRootRenderLanes,
        workInProgressDeferredLane,
        false
      )), ensureRootIsScheduled(root2);
  }
  function performWorkOnRoot(root$jscomp$0, lanes, forceSync) {
    if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(327));
    var shouldTimeSlice = !forceSync && 0 === (lanes & 124) && 0 === (lanes & root$jscomp$0.expiredLanes) || checkIfRootIsPrerendering(root$jscomp$0, lanes), exitStatus = shouldTimeSlice ? renderRootConcurrent(root$jscomp$0, lanes) : renderRootSync(root$jscomp$0, lanes, true), renderWasConcurrent = shouldTimeSlice;
    do {
      if (0 === exitStatus) {
        workInProgressRootIsPrerendering && !shouldTimeSlice && markRootSuspended(root$jscomp$0, lanes, 0, false);
        break;
      } else {
        forceSync = root$jscomp$0.current.alternate;
        if (renderWasConcurrent && !isRenderConsistentWithExternalStores(forceSync)) {
          exitStatus = renderRootSync(root$jscomp$0, lanes, false);
          renderWasConcurrent = false;
          continue;
        }
        if (2 === exitStatus) {
          renderWasConcurrent = lanes;
          if (root$jscomp$0.errorRecoveryDisabledLanes & renderWasConcurrent)
            var JSCompiler_inline_result = 0;
          else
            JSCompiler_inline_result = root$jscomp$0.pendingLanes & -536870913, JSCompiler_inline_result = 0 !== JSCompiler_inline_result ? JSCompiler_inline_result : JSCompiler_inline_result & 536870912 ? 536870912 : 0;
          if (0 !== JSCompiler_inline_result) {
            lanes = JSCompiler_inline_result;
            a: {
              var root2 = root$jscomp$0;
              exitStatus = workInProgressRootConcurrentErrors;
              var wasRootDehydrated = root2.current.memoizedState.isDehydrated;
              wasRootDehydrated && (prepareFreshStack(root2, JSCompiler_inline_result).flags |= 256);
              JSCompiler_inline_result = renderRootSync(
                root2,
                JSCompiler_inline_result,
                false
              );
              if (2 !== JSCompiler_inline_result) {
                if (workInProgressRootDidAttachPingListener && !wasRootDehydrated) {
                  root2.errorRecoveryDisabledLanes |= renderWasConcurrent;
                  workInProgressRootInterleavedUpdatedLanes |= renderWasConcurrent;
                  exitStatus = 4;
                  break a;
                }
                renderWasConcurrent = workInProgressRootRecoverableErrors;
                workInProgressRootRecoverableErrors = exitStatus;
                null !== renderWasConcurrent && (null === workInProgressRootRecoverableErrors ? workInProgressRootRecoverableErrors = renderWasConcurrent : workInProgressRootRecoverableErrors.push.apply(
                  workInProgressRootRecoverableErrors,
                  renderWasConcurrent
                ));
              }
              exitStatus = JSCompiler_inline_result;
            }
            renderWasConcurrent = false;
            if (2 !== exitStatus) continue;
          }
        }
        if (1 === exitStatus) {
          prepareFreshStack(root$jscomp$0, 0);
          markRootSuspended(root$jscomp$0, lanes, 0, true);
          break;
        }
        a: {
          shouldTimeSlice = root$jscomp$0;
          renderWasConcurrent = exitStatus;
          switch (renderWasConcurrent) {
            case 0:
            case 1:
              throw Error(formatProdErrorMessage(345));
            case 4:
              if ((lanes & 4194048) !== lanes) break;
            case 6:
              markRootSuspended(
                shouldTimeSlice,
                lanes,
                workInProgressDeferredLane,
                !workInProgressRootDidSkipSuspendedSiblings
              );
              break a;
            case 2:
              workInProgressRootRecoverableErrors = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(formatProdErrorMessage(329));
          }
          if ((lanes & 62914560) === lanes && (exitStatus = globalMostRecentFallbackTime + 300 - now(), 10 < exitStatus)) {
            markRootSuspended(
              shouldTimeSlice,
              lanes,
              workInProgressDeferredLane,
              !workInProgressRootDidSkipSuspendedSiblings
            );
            if (0 !== getNextLanes(shouldTimeSlice, 0, true)) break a;
            shouldTimeSlice.timeoutHandle = scheduleTimeout(
              commitRootWhenReady.bind(
                null,
                shouldTimeSlice,
                forceSync,
                workInProgressRootRecoverableErrors,
                workInProgressTransitions,
                workInProgressRootDidIncludeRecursiveRenderUpdate,
                lanes,
                workInProgressDeferredLane,
                workInProgressRootInterleavedUpdatedLanes,
                workInProgressSuspendedRetryLanes,
                workInProgressRootDidSkipSuspendedSiblings,
                renderWasConcurrent,
                2,
                -0,
                0
              ),
              exitStatus
            );
            break a;
          }
          commitRootWhenReady(
            shouldTimeSlice,
            forceSync,
            workInProgressRootRecoverableErrors,
            workInProgressTransitions,
            workInProgressRootDidIncludeRecursiveRenderUpdate,
            lanes,
            workInProgressDeferredLane,
            workInProgressRootInterleavedUpdatedLanes,
            workInProgressSuspendedRetryLanes,
            workInProgressRootDidSkipSuspendedSiblings,
            renderWasConcurrent,
            0,
            -0,
            0
          );
        }
      }
      break;
    } while (1);
    ensureRootIsScheduled(root$jscomp$0);
  }
  function commitRootWhenReady(root2, finishedWork, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedCommitReason, completedRenderStartTime, completedRenderEndTime) {
    root2.timeoutHandle = -1;
    suspendedCommitReason = finishedWork.subtreeFlags;
    if (suspendedCommitReason & 8192 || 16785408 === (suspendedCommitReason & 16785408)) {
      if (suspendedState = { stylesheets: null, count: 0, unsuspend: noop }, accumulateSuspenseyCommitOnFiber(finishedWork), suspendedCommitReason = waitForCommitToBeReady(), null !== suspendedCommitReason) {
        root2.cancelPendingCommit = suspendedCommitReason(
          commitRoot.bind(
            null,
            root2,
            finishedWork,
            lanes,
            recoverableErrors,
            transitions,
            didIncludeRenderPhaseUpdate,
            spawnedLane,
            updatedLanes,
            suspendedRetryLanes,
            exitStatus,
            1,
            completedRenderStartTime,
            completedRenderEndTime
          )
        );
        markRootSuspended(root2, lanes, spawnedLane, !didSkipSuspendedSiblings);
        return;
      }
    }
    commitRoot(
      root2,
      finishedWork,
      lanes,
      recoverableErrors,
      transitions,
      didIncludeRenderPhaseUpdate,
      spawnedLane,
      updatedLanes,
      suspendedRetryLanes
    );
  }
  function isRenderConsistentWithExternalStores(finishedWork) {
    for (var node = finishedWork; ; ) {
      var tag = node.tag;
      if ((0 === tag || 11 === tag || 15 === tag) && node.flags & 16384 && (tag = node.updateQueue, null !== tag && (tag = tag.stores, null !== tag)))
        for (var i = 0; i < tag.length; i++) {
          var check2 = tag[i], getSnapshot = check2.getSnapshot;
          check2 = check2.value;
          try {
            if (!objectIs(getSnapshot(), check2)) return false;
          } catch (error) {
            return false;
          }
        }
      tag = node.child;
      if (node.subtreeFlags & 16384 && null !== tag)
        tag.return = node, node = tag;
      else {
        if (node === finishedWork) break;
        for (; null === node.sibling; ) {
          if (null === node.return || node.return === finishedWork) return true;
          node = node.return;
        }
        node.sibling.return = node.return;
        node = node.sibling;
      }
    }
    return true;
  }
  function markRootSuspended(root2, suspendedLanes, spawnedLane, didAttemptEntireTree) {
    suspendedLanes &= ~workInProgressRootPingedLanes;
    suspendedLanes &= ~workInProgressRootInterleavedUpdatedLanes;
    root2.suspendedLanes |= suspendedLanes;
    root2.pingedLanes &= ~suspendedLanes;
    didAttemptEntireTree && (root2.warmLanes |= suspendedLanes);
    didAttemptEntireTree = root2.expirationTimes;
    for (var lanes = suspendedLanes; 0 < lanes; ) {
      var index$4 = 31 - clz32(lanes), lane = 1 << index$4;
      didAttemptEntireTree[index$4] = -1;
      lanes &= ~lane;
    }
    0 !== spawnedLane && markSpawnedDeferredLane(root2, spawnedLane, suspendedLanes);
  }
  function flushSyncWork$1() {
    return 0 === (executionContext & 6) ? (flushSyncWorkAcrossRoots_impl(0), false) : true;
  }
  function resetWorkInProgressStack() {
    if (null !== workInProgress) {
      if (0 === workInProgressSuspendedReason)
        var interruptedWork = workInProgress.return;
      else
        interruptedWork = workInProgress, lastContextDependency = currentlyRenderingFiber$1 = null, resetHooksOnUnwind(interruptedWork), thenableState = null, thenableIndexCounter = 0, interruptedWork = workInProgress;
      for (; null !== interruptedWork; )
        unwindInterruptedWork(interruptedWork.alternate, interruptedWork), interruptedWork = interruptedWork.return;
      workInProgress = null;
    }
  }
  function prepareFreshStack(root2, lanes) {
    var timeoutHandle = root2.timeoutHandle;
    -1 !== timeoutHandle && (root2.timeoutHandle = -1, cancelTimeout(timeoutHandle));
    timeoutHandle = root2.cancelPendingCommit;
    null !== timeoutHandle && (root2.cancelPendingCommit = null, timeoutHandle());
    resetWorkInProgressStack();
    workInProgressRoot = root2;
    workInProgress = timeoutHandle = createWorkInProgress(root2.current, null);
    workInProgressRootRenderLanes = lanes;
    workInProgressSuspendedReason = 0;
    workInProgressThrownValue = null;
    workInProgressRootDidSkipSuspendedSiblings = false;
    workInProgressRootIsPrerendering = checkIfRootIsPrerendering(root2, lanes);
    workInProgressRootDidAttachPingListener = false;
    workInProgressSuspendedRetryLanes = workInProgressDeferredLane = workInProgressRootPingedLanes = workInProgressRootInterleavedUpdatedLanes = workInProgressRootSkippedLanes = workInProgressRootExitStatus = 0;
    workInProgressRootRecoverableErrors = workInProgressRootConcurrentErrors = null;
    workInProgressRootDidIncludeRecursiveRenderUpdate = false;
    0 !== (lanes & 8) && (lanes |= lanes & 32);
    var allEntangledLanes = root2.entangledLanes;
    if (0 !== allEntangledLanes)
      for (root2 = root2.entanglements, allEntangledLanes &= lanes; 0 < allEntangledLanes; ) {
        var index$2 = 31 - clz32(allEntangledLanes), lane = 1 << index$2;
        lanes |= root2[index$2];
        allEntangledLanes &= ~lane;
      }
    entangledRenderLanes = lanes;
    finishQueueingConcurrentUpdates();
    return timeoutHandle;
  }
  function handleThrow(root2, thrownValue) {
    currentlyRenderingFiber = null;
    ReactSharedInternals.H = ContextOnlyDispatcher;
    thrownValue === SuspenseException || thrownValue === SuspenseActionException ? (thrownValue = getSuspendedThenable(), workInProgressSuspendedReason = 3) : thrownValue === SuspenseyCommitException ? (thrownValue = getSuspendedThenable(), workInProgressSuspendedReason = 4) : workInProgressSuspendedReason = thrownValue === SelectiveHydrationException ? 8 : null !== thrownValue && "object" === typeof thrownValue && "function" === typeof thrownValue.then ? 6 : 1;
    workInProgressThrownValue = thrownValue;
    null === workInProgress && (workInProgressRootExitStatus = 1, logUncaughtError(
      root2,
      createCapturedValueAtFiber(thrownValue, root2.current)
    ));
  }
  function pushDispatcher() {
    var prevDispatcher = ReactSharedInternals.H;
    ReactSharedInternals.H = ContextOnlyDispatcher;
    return null === prevDispatcher ? ContextOnlyDispatcher : prevDispatcher;
  }
  function pushAsyncDispatcher() {
    var prevAsyncDispatcher = ReactSharedInternals.A;
    ReactSharedInternals.A = DefaultAsyncDispatcher;
    return prevAsyncDispatcher;
  }
  function renderDidSuspendDelayIfPossible() {
    workInProgressRootExitStatus = 4;
    workInProgressRootDidSkipSuspendedSiblings || (workInProgressRootRenderLanes & 4194048) !== workInProgressRootRenderLanes && null !== suspenseHandlerStackCursor.current || (workInProgressRootIsPrerendering = true);
    0 === (workInProgressRootSkippedLanes & 134217727) && 0 === (workInProgressRootInterleavedUpdatedLanes & 134217727) || null === workInProgressRoot || markRootSuspended(
      workInProgressRoot,
      workInProgressRootRenderLanes,
      workInProgressDeferredLane,
      false
    );
  }
  function renderRootSync(root2, lanes, shouldYieldForPrerendering) {
    var prevExecutionContext = executionContext;
    executionContext |= 2;
    var prevDispatcher = pushDispatcher(), prevAsyncDispatcher = pushAsyncDispatcher();
    if (workInProgressRoot !== root2 || workInProgressRootRenderLanes !== lanes)
      workInProgressTransitions = null, prepareFreshStack(root2, lanes);
    lanes = false;
    var exitStatus = workInProgressRootExitStatus;
    a: do
      try {
        if (0 !== workInProgressSuspendedReason && null !== workInProgress) {
          var unitOfWork = workInProgress, thrownValue = workInProgressThrownValue;
          switch (workInProgressSuspendedReason) {
            case 8:
              resetWorkInProgressStack();
              exitStatus = 6;
              break a;
            case 3:
            case 2:
            case 9:
            case 6:
              null === suspenseHandlerStackCursor.current && (lanes = true);
              var reason = workInProgressSuspendedReason;
              workInProgressSuspendedReason = 0;
              workInProgressThrownValue = null;
              throwAndUnwindWorkLoop(root2, unitOfWork, thrownValue, reason);
              if (shouldYieldForPrerendering && workInProgressRootIsPrerendering) {
                exitStatus = 0;
                break a;
              }
              break;
            default:
              reason = workInProgressSuspendedReason, workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root2, unitOfWork, thrownValue, reason);
          }
        }
        workLoopSync();
        exitStatus = workInProgressRootExitStatus;
        break;
      } catch (thrownValue$167) {
        handleThrow(root2, thrownValue$167);
      }
    while (1);
    lanes && root2.shellSuspendCounter++;
    lastContextDependency = currentlyRenderingFiber$1 = null;
    executionContext = prevExecutionContext;
    ReactSharedInternals.H = prevDispatcher;
    ReactSharedInternals.A = prevAsyncDispatcher;
    null === workInProgress && (workInProgressRoot = null, workInProgressRootRenderLanes = 0, finishQueueingConcurrentUpdates());
    return exitStatus;
  }
  function workLoopSync() {
    for (; null !== workInProgress; ) performUnitOfWork(workInProgress);
  }
  function renderRootConcurrent(root2, lanes) {
    var prevExecutionContext = executionContext;
    executionContext |= 2;
    var prevDispatcher = pushDispatcher(), prevAsyncDispatcher = pushAsyncDispatcher();
    workInProgressRoot !== root2 || workInProgressRootRenderLanes !== lanes ? (workInProgressTransitions = null, workInProgressRootRenderTargetTime = now() + 500, prepareFreshStack(root2, lanes)) : workInProgressRootIsPrerendering = checkIfRootIsPrerendering(
      root2,
      lanes
    );
    a: do
      try {
        if (0 !== workInProgressSuspendedReason && null !== workInProgress) {
          lanes = workInProgress;
          var thrownValue = workInProgressThrownValue;
          b: switch (workInProgressSuspendedReason) {
            case 1:
              workInProgressSuspendedReason = 0;
              workInProgressThrownValue = null;
              throwAndUnwindWorkLoop(root2, lanes, thrownValue, 1);
              break;
            case 2:
            case 9:
              if (isThenableResolved(thrownValue)) {
                workInProgressSuspendedReason = 0;
                workInProgressThrownValue = null;
                replaySuspendedUnitOfWork(lanes);
                break;
              }
              lanes = function() {
                2 !== workInProgressSuspendedReason && 9 !== workInProgressSuspendedReason || workInProgressRoot !== root2 || (workInProgressSuspendedReason = 7);
                ensureRootIsScheduled(root2);
              };
              thrownValue.then(lanes, lanes);
              break a;
            case 3:
              workInProgressSuspendedReason = 7;
              break a;
            case 4:
              workInProgressSuspendedReason = 5;
              break a;
            case 7:
              isThenableResolved(thrownValue) ? (workInProgressSuspendedReason = 0, workInProgressThrownValue = null, replaySuspendedUnitOfWork(lanes)) : (workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root2, lanes, thrownValue, 7));
              break;
            case 5:
              var resource = null;
              switch (workInProgress.tag) {
                case 26:
                  resource = workInProgress.memoizedState;
                case 5:
                case 27:
                  var hostFiber = workInProgress;
                  if (resource ? preloadResource(resource) : 1) {
                    workInProgressSuspendedReason = 0;
                    workInProgressThrownValue = null;
                    var sibling = hostFiber.sibling;
                    if (null !== sibling) workInProgress = sibling;
                    else {
                      var returnFiber = hostFiber.return;
                      null !== returnFiber ? (workInProgress = returnFiber, completeUnitOfWork(returnFiber)) : workInProgress = null;
                    }
                    break b;
                  }
              }
              workInProgressSuspendedReason = 0;
              workInProgressThrownValue = null;
              throwAndUnwindWorkLoop(root2, lanes, thrownValue, 5);
              break;
            case 6:
              workInProgressSuspendedReason = 0;
              workInProgressThrownValue = null;
              throwAndUnwindWorkLoop(root2, lanes, thrownValue, 6);
              break;
            case 8:
              resetWorkInProgressStack();
              workInProgressRootExitStatus = 6;
              break a;
            default:
              throw Error(formatProdErrorMessage(462));
          }
        }
        workLoopConcurrentByScheduler();
        break;
      } catch (thrownValue$169) {
        handleThrow(root2, thrownValue$169);
      }
    while (1);
    lastContextDependency = currentlyRenderingFiber$1 = null;
    ReactSharedInternals.H = prevDispatcher;
    ReactSharedInternals.A = prevAsyncDispatcher;
    executionContext = prevExecutionContext;
    if (null !== workInProgress) return 0;
    workInProgressRoot = null;
    workInProgressRootRenderLanes = 0;
    finishQueueingConcurrentUpdates();
    return workInProgressRootExitStatus;
  }
  function workLoopConcurrentByScheduler() {
    for (; null !== workInProgress && !shouldYield(); )
      performUnitOfWork(workInProgress);
  }
  function performUnitOfWork(unitOfWork) {
    var next = beginWork(unitOfWork.alternate, unitOfWork, entangledRenderLanes);
    unitOfWork.memoizedProps = unitOfWork.pendingProps;
    null === next ? completeUnitOfWork(unitOfWork) : workInProgress = next;
  }
  function replaySuspendedUnitOfWork(unitOfWork) {
    var next = unitOfWork;
    var current = next.alternate;
    switch (next.tag) {
      case 15:
      case 0:
        next = replayFunctionComponent(
          current,
          next,
          next.pendingProps,
          next.type,
          void 0,
          workInProgressRootRenderLanes
        );
        break;
      case 11:
        next = replayFunctionComponent(
          current,
          next,
          next.pendingProps,
          next.type.render,
          next.ref,
          workInProgressRootRenderLanes
        );
        break;
      case 5:
        resetHooksOnUnwind(next);
      default:
        unwindInterruptedWork(current, next), next = workInProgress = resetWorkInProgress(next, entangledRenderLanes), next = beginWork(current, next, entangledRenderLanes);
    }
    unitOfWork.memoizedProps = unitOfWork.pendingProps;
    null === next ? completeUnitOfWork(unitOfWork) : workInProgress = next;
  }
  function throwAndUnwindWorkLoop(root2, unitOfWork, thrownValue, suspendedReason) {
    lastContextDependency = currentlyRenderingFiber$1 = null;
    resetHooksOnUnwind(unitOfWork);
    thenableState = null;
    thenableIndexCounter = 0;
    var returnFiber = unitOfWork.return;
    try {
      if (throwException(
        root2,
        returnFiber,
        unitOfWork,
        thrownValue,
        workInProgressRootRenderLanes
      )) {
        workInProgressRootExitStatus = 1;
        logUncaughtError(
          root2,
          createCapturedValueAtFiber(thrownValue, root2.current)
        );
        workInProgress = null;
        return;
      }
    } catch (error) {
      if (null !== returnFiber) throw workInProgress = returnFiber, error;
      workInProgressRootExitStatus = 1;
      logUncaughtError(
        root2,
        createCapturedValueAtFiber(thrownValue, root2.current)
      );
      workInProgress = null;
      return;
    }
    if (unitOfWork.flags & 32768) {
      if (isHydrating || 1 === suspendedReason) root2 = true;
      else if (workInProgressRootIsPrerendering || 0 !== (workInProgressRootRenderLanes & 536870912))
        root2 = false;
      else if (workInProgressRootDidSkipSuspendedSiblings = root2 = true, 2 === suspendedReason || 9 === suspendedReason || 3 === suspendedReason || 6 === suspendedReason)
        suspendedReason = suspenseHandlerStackCursor.current, null !== suspendedReason && 13 === suspendedReason.tag && (suspendedReason.flags |= 16384);
      unwindUnitOfWork(unitOfWork, root2);
    } else completeUnitOfWork(unitOfWork);
  }
  function completeUnitOfWork(unitOfWork) {
    var completedWork = unitOfWork;
    do {
      if (0 !== (completedWork.flags & 32768)) {
        unwindUnitOfWork(
          completedWork,
          workInProgressRootDidSkipSuspendedSiblings
        );
        return;
      }
      unitOfWork = completedWork.return;
      var next = completeWork(
        completedWork.alternate,
        completedWork,
        entangledRenderLanes
      );
      if (null !== next) {
        workInProgress = next;
        return;
      }
      completedWork = completedWork.sibling;
      if (null !== completedWork) {
        workInProgress = completedWork;
        return;
      }
      workInProgress = completedWork = unitOfWork;
    } while (null !== completedWork);
    0 === workInProgressRootExitStatus && (workInProgressRootExitStatus = 5);
  }
  function unwindUnitOfWork(unitOfWork, skipSiblings) {
    do {
      var next = unwindWork(unitOfWork.alternate, unitOfWork);
      if (null !== next) {
        next.flags &= 32767;
        workInProgress = next;
        return;
      }
      next = unitOfWork.return;
      null !== next && (next.flags |= 32768, next.subtreeFlags = 0, next.deletions = null);
      if (!skipSiblings && (unitOfWork = unitOfWork.sibling, null !== unitOfWork)) {
        workInProgress = unitOfWork;
        return;
      }
      workInProgress = unitOfWork = next;
    } while (null !== unitOfWork);
    workInProgressRootExitStatus = 6;
    workInProgress = null;
  }
  function commitRoot(root2, finishedWork, lanes, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes) {
    root2.cancelPendingCommit = null;
    do
      flushPendingEffects();
    while (0 !== pendingEffectsStatus);
    if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(327));
    if (null !== finishedWork) {
      if (finishedWork === root2.current) throw Error(formatProdErrorMessage(177));
      didIncludeRenderPhaseUpdate = finishedWork.lanes | finishedWork.childLanes;
      didIncludeRenderPhaseUpdate |= concurrentlyUpdatedLanes;
      markRootFinished(
        root2,
        lanes,
        didIncludeRenderPhaseUpdate,
        spawnedLane,
        updatedLanes,
        suspendedRetryLanes
      );
      root2 === workInProgressRoot && (workInProgress = workInProgressRoot = null, workInProgressRootRenderLanes = 0);
      pendingFinishedWork = finishedWork;
      pendingEffectsRoot = root2;
      pendingEffectsLanes = lanes;
      pendingEffectsRemainingLanes = didIncludeRenderPhaseUpdate;
      pendingPassiveTransitions = transitions;
      pendingRecoverableErrors = recoverableErrors;
      0 !== (finishedWork.subtreeFlags & 10256) || 0 !== (finishedWork.flags & 10256) ? (root2.callbackNode = null, root2.callbackPriority = 0, scheduleCallback$1(NormalPriority$1, function() {
        flushPassiveEffects();
        return null;
      })) : (root2.callbackNode = null, root2.callbackPriority = 0);
      recoverableErrors = 0 !== (finishedWork.flags & 13878);
      if (0 !== (finishedWork.subtreeFlags & 13878) || recoverableErrors) {
        recoverableErrors = ReactSharedInternals.T;
        ReactSharedInternals.T = null;
        transitions = ReactDOMSharedInternals.p;
        ReactDOMSharedInternals.p = 2;
        spawnedLane = executionContext;
        executionContext |= 4;
        try {
          commitBeforeMutationEffects(root2, finishedWork, lanes);
        } finally {
          executionContext = spawnedLane, ReactDOMSharedInternals.p = transitions, ReactSharedInternals.T = recoverableErrors;
        }
      }
      pendingEffectsStatus = 1;
      flushMutationEffects();
      flushLayoutEffects();
      flushSpawnedWork();
    }
  }
  function flushMutationEffects() {
    if (1 === pendingEffectsStatus) {
      pendingEffectsStatus = 0;
      var root2 = pendingEffectsRoot, finishedWork = pendingFinishedWork, rootMutationHasEffect = 0 !== (finishedWork.flags & 13878);
      if (0 !== (finishedWork.subtreeFlags & 13878) || rootMutationHasEffect) {
        rootMutationHasEffect = ReactSharedInternals.T;
        ReactSharedInternals.T = null;
        var previousPriority = ReactDOMSharedInternals.p;
        ReactDOMSharedInternals.p = 2;
        var prevExecutionContext = executionContext;
        executionContext |= 4;
        try {
          commitMutationEffectsOnFiber(finishedWork, root2);
          var priorSelectionInformation = selectionInformation, curFocusedElem = getActiveElementDeep(root2.containerInfo), priorFocusedElem = priorSelectionInformation.focusedElem, priorSelectionRange = priorSelectionInformation.selectionRange;
          if (curFocusedElem !== priorFocusedElem && priorFocusedElem && priorFocusedElem.ownerDocument && containsNode(
            priorFocusedElem.ownerDocument.documentElement,
            priorFocusedElem
          )) {
            if (null !== priorSelectionRange && hasSelectionCapabilities(priorFocusedElem)) {
              var start = priorSelectionRange.start, end = priorSelectionRange.end;
              void 0 === end && (end = start);
              if ("selectionStart" in priorFocusedElem)
                priorFocusedElem.selectionStart = start, priorFocusedElem.selectionEnd = Math.min(
                  end,
                  priorFocusedElem.value.length
                );
              else {
                var doc = priorFocusedElem.ownerDocument || document, win = doc && doc.defaultView || window;
                if (win.getSelection) {
                  var selection = win.getSelection(), length = priorFocusedElem.textContent.length, start$jscomp$0 = Math.min(priorSelectionRange.start, length), end$jscomp$0 = void 0 === priorSelectionRange.end ? start$jscomp$0 : Math.min(priorSelectionRange.end, length);
                  !selection.extend && start$jscomp$0 > end$jscomp$0 && (curFocusedElem = end$jscomp$0, end$jscomp$0 = start$jscomp$0, start$jscomp$0 = curFocusedElem);
                  var startMarker = getNodeForCharacterOffset(
                    priorFocusedElem,
                    start$jscomp$0
                  ), endMarker = getNodeForCharacterOffset(
                    priorFocusedElem,
                    end$jscomp$0
                  );
                  if (startMarker && endMarker && (1 !== selection.rangeCount || selection.anchorNode !== startMarker.node || selection.anchorOffset !== startMarker.offset || selection.focusNode !== endMarker.node || selection.focusOffset !== endMarker.offset)) {
                    var range = doc.createRange();
                    range.setStart(startMarker.node, startMarker.offset);
                    selection.removeAllRanges();
                    start$jscomp$0 > end$jscomp$0 ? (selection.addRange(range), selection.extend(endMarker.node, endMarker.offset)) : (range.setEnd(endMarker.node, endMarker.offset), selection.addRange(range));
                  }
                }
              }
            }
            doc = [];
            for (selection = priorFocusedElem; selection = selection.parentNode; )
              1 === selection.nodeType && doc.push({
                element: selection,
                left: selection.scrollLeft,
                top: selection.scrollTop
              });
            "function" === typeof priorFocusedElem.focus && priorFocusedElem.focus();
            for (priorFocusedElem = 0; priorFocusedElem < doc.length; priorFocusedElem++) {
              var info = doc[priorFocusedElem];
              info.element.scrollLeft = info.left;
              info.element.scrollTop = info.top;
            }
          }
          _enabled = !!eventsEnabled;
          selectionInformation = eventsEnabled = null;
        } finally {
          executionContext = prevExecutionContext, ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = rootMutationHasEffect;
        }
      }
      root2.current = finishedWork;
      pendingEffectsStatus = 2;
    }
  }
  function flushLayoutEffects() {
    if (2 === pendingEffectsStatus) {
      pendingEffectsStatus = 0;
      var root2 = pendingEffectsRoot, finishedWork = pendingFinishedWork, rootHasLayoutEffect = 0 !== (finishedWork.flags & 8772);
      if (0 !== (finishedWork.subtreeFlags & 8772) || rootHasLayoutEffect) {
        rootHasLayoutEffect = ReactSharedInternals.T;
        ReactSharedInternals.T = null;
        var previousPriority = ReactDOMSharedInternals.p;
        ReactDOMSharedInternals.p = 2;
        var prevExecutionContext = executionContext;
        executionContext |= 4;
        try {
          commitLayoutEffectOnFiber(root2, finishedWork.alternate, finishedWork);
        } finally {
          executionContext = prevExecutionContext, ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = rootHasLayoutEffect;
        }
      }
      pendingEffectsStatus = 3;
    }
  }
  function flushSpawnedWork() {
    if (4 === pendingEffectsStatus || 3 === pendingEffectsStatus) {
      pendingEffectsStatus = 0;
      requestPaint();
      var root2 = pendingEffectsRoot, finishedWork = pendingFinishedWork, lanes = pendingEffectsLanes, recoverableErrors = pendingRecoverableErrors;
      0 !== (finishedWork.subtreeFlags & 10256) || 0 !== (finishedWork.flags & 10256) ? pendingEffectsStatus = 5 : (pendingEffectsStatus = 0, pendingFinishedWork = pendingEffectsRoot = null, releaseRootPooledCache(root2, root2.pendingLanes));
      var remainingLanes = root2.pendingLanes;
      0 === remainingLanes && (legacyErrorBoundariesThatAlreadyFailed = null);
      lanesToEventPriority(lanes);
      finishedWork = finishedWork.stateNode;
      if (injectedHook && "function" === typeof injectedHook.onCommitFiberRoot)
        try {
          injectedHook.onCommitFiberRoot(
            rendererID,
            finishedWork,
            void 0,
            128 === (finishedWork.current.flags & 128)
          );
        } catch (err) {
        }
      if (null !== recoverableErrors) {
        finishedWork = ReactSharedInternals.T;
        remainingLanes = ReactDOMSharedInternals.p;
        ReactDOMSharedInternals.p = 2;
        ReactSharedInternals.T = null;
        try {
          for (var onRecoverableError = root2.onRecoverableError, i = 0; i < recoverableErrors.length; i++) {
            var recoverableError = recoverableErrors[i];
            onRecoverableError(recoverableError.value, {
              componentStack: recoverableError.stack
            });
          }
        } finally {
          ReactSharedInternals.T = finishedWork, ReactDOMSharedInternals.p = remainingLanes;
        }
      }
      0 !== (pendingEffectsLanes & 3) && flushPendingEffects();
      ensureRootIsScheduled(root2);
      remainingLanes = root2.pendingLanes;
      0 !== (lanes & 4194090) && 0 !== (remainingLanes & 42) ? root2 === rootWithNestedUpdates ? nestedUpdateCount++ : (nestedUpdateCount = 0, rootWithNestedUpdates = root2) : nestedUpdateCount = 0;
      flushSyncWorkAcrossRoots_impl(0);
    }
  }
  function releaseRootPooledCache(root2, remainingLanes) {
    0 === (root2.pooledCacheLanes &= remainingLanes) && (remainingLanes = root2.pooledCache, null != remainingLanes && (root2.pooledCache = null, releaseCache(remainingLanes)));
  }
  function flushPendingEffects(wasDelayedCommit) {
    flushMutationEffects();
    flushLayoutEffects();
    flushSpawnedWork();
    return flushPassiveEffects();
  }
  function flushPassiveEffects() {
    if (5 !== pendingEffectsStatus) return false;
    var root2 = pendingEffectsRoot, remainingLanes = pendingEffectsRemainingLanes;
    pendingEffectsRemainingLanes = 0;
    var renderPriority = lanesToEventPriority(pendingEffectsLanes), prevTransition = ReactSharedInternals.T, previousPriority = ReactDOMSharedInternals.p;
    try {
      ReactDOMSharedInternals.p = 32 > renderPriority ? 32 : renderPriority;
      ReactSharedInternals.T = null;
      renderPriority = pendingPassiveTransitions;
      pendingPassiveTransitions = null;
      var root$jscomp$0 = pendingEffectsRoot, lanes = pendingEffectsLanes;
      pendingEffectsStatus = 0;
      pendingFinishedWork = pendingEffectsRoot = null;
      pendingEffectsLanes = 0;
      if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(331));
      var prevExecutionContext = executionContext;
      executionContext |= 4;
      commitPassiveUnmountOnFiber(root$jscomp$0.current);
      commitPassiveMountOnFiber(
        root$jscomp$0,
        root$jscomp$0.current,
        lanes,
        renderPriority
      );
      executionContext = prevExecutionContext;
      flushSyncWorkAcrossRoots_impl(0, false);
      if (injectedHook && "function" === typeof injectedHook.onPostCommitFiberRoot)
        try {
          injectedHook.onPostCommitFiberRoot(rendererID, root$jscomp$0);
        } catch (err) {
        }
      return true;
    } finally {
      ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition, releaseRootPooledCache(root2, remainingLanes);
    }
  }
  function captureCommitPhaseErrorOnRoot(rootFiber, sourceFiber, error) {
    sourceFiber = createCapturedValueAtFiber(error, sourceFiber);
    sourceFiber = createRootErrorUpdate(rootFiber.stateNode, sourceFiber, 2);
    rootFiber = enqueueUpdate(rootFiber, sourceFiber, 2);
    null !== rootFiber && (markRootUpdated$1(rootFiber, 2), ensureRootIsScheduled(rootFiber));
  }
  function captureCommitPhaseError(sourceFiber, nearestMountedAncestor, error) {
    if (3 === sourceFiber.tag)
      captureCommitPhaseErrorOnRoot(sourceFiber, sourceFiber, error);
    else
      for (; null !== nearestMountedAncestor; ) {
        if (3 === nearestMountedAncestor.tag) {
          captureCommitPhaseErrorOnRoot(
            nearestMountedAncestor,
            sourceFiber,
            error
          );
          break;
        } else if (1 === nearestMountedAncestor.tag) {
          var instance = nearestMountedAncestor.stateNode;
          if ("function" === typeof nearestMountedAncestor.type.getDerivedStateFromError || "function" === typeof instance.componentDidCatch && (null === legacyErrorBoundariesThatAlreadyFailed || !legacyErrorBoundariesThatAlreadyFailed.has(instance))) {
            sourceFiber = createCapturedValueAtFiber(error, sourceFiber);
            error = createClassErrorUpdate(2);
            instance = enqueueUpdate(nearestMountedAncestor, error, 2);
            null !== instance && (initializeClassErrorUpdate(
              error,
              instance,
              nearestMountedAncestor,
              sourceFiber
            ), markRootUpdated$1(instance, 2), ensureRootIsScheduled(instance));
            break;
          }
        }
        nearestMountedAncestor = nearestMountedAncestor.return;
      }
  }
  function attachPingListener(root2, wakeable, lanes) {
    var pingCache = root2.pingCache;
    if (null === pingCache) {
      pingCache = root2.pingCache = new PossiblyWeakMap();
      var threadIDs = /* @__PURE__ */ new Set();
      pingCache.set(wakeable, threadIDs);
    } else
      threadIDs = pingCache.get(wakeable), void 0 === threadIDs && (threadIDs = /* @__PURE__ */ new Set(), pingCache.set(wakeable, threadIDs));
    threadIDs.has(lanes) || (workInProgressRootDidAttachPingListener = true, threadIDs.add(lanes), root2 = pingSuspendedRoot.bind(null, root2, wakeable, lanes), wakeable.then(root2, root2));
  }
  function pingSuspendedRoot(root2, wakeable, pingedLanes) {
    var pingCache = root2.pingCache;
    null !== pingCache && pingCache.delete(wakeable);
    root2.pingedLanes |= root2.suspendedLanes & pingedLanes;
    root2.warmLanes &= ~pingedLanes;
    workInProgressRoot === root2 && (workInProgressRootRenderLanes & pingedLanes) === pingedLanes && (4 === workInProgressRootExitStatus || 3 === workInProgressRootExitStatus && (workInProgressRootRenderLanes & 62914560) === workInProgressRootRenderLanes && 300 > now() - globalMostRecentFallbackTime ? 0 === (executionContext & 2) && prepareFreshStack(root2, 0) : workInProgressRootPingedLanes |= pingedLanes, workInProgressSuspendedRetryLanes === workInProgressRootRenderLanes && (workInProgressSuspendedRetryLanes = 0));
    ensureRootIsScheduled(root2);
  }
  function retryTimedOutBoundary(boundaryFiber, retryLane) {
    0 === retryLane && (retryLane = claimNextRetryLane());
    boundaryFiber = enqueueConcurrentRenderForLane(boundaryFiber, retryLane);
    null !== boundaryFiber && (markRootUpdated$1(boundaryFiber, retryLane), ensureRootIsScheduled(boundaryFiber));
  }
  function retryDehydratedSuspenseBoundary(boundaryFiber) {
    var suspenseState = boundaryFiber.memoizedState, retryLane = 0;
    null !== suspenseState && (retryLane = suspenseState.retryLane);
    retryTimedOutBoundary(boundaryFiber, retryLane);
  }
  function resolveRetryWakeable(boundaryFiber, wakeable) {
    var retryLane = 0;
    switch (boundaryFiber.tag) {
      case 13:
        var retryCache = boundaryFiber.stateNode;
        var suspenseState = boundaryFiber.memoizedState;
        null !== suspenseState && (retryLane = suspenseState.retryLane);
        break;
      case 19:
        retryCache = boundaryFiber.stateNode;
        break;
      case 22:
        retryCache = boundaryFiber.stateNode._retryCache;
        break;
      default:
        throw Error(formatProdErrorMessage(314));
    }
    null !== retryCache && retryCache.delete(wakeable);
    retryTimedOutBoundary(boundaryFiber, retryLane);
  }
  function scheduleCallback$1(priorityLevel, callback) {
    return scheduleCallback$3(priorityLevel, callback);
  }
  var firstScheduledRoot = null, lastScheduledRoot = null, didScheduleMicrotask = false, mightHavePendingSyncWork = false, isFlushingWork = false, currentEventTransitionLane = 0;
  function ensureRootIsScheduled(root2) {
    root2 !== lastScheduledRoot && null === root2.next && (null === lastScheduledRoot ? firstScheduledRoot = lastScheduledRoot = root2 : lastScheduledRoot = lastScheduledRoot.next = root2);
    mightHavePendingSyncWork = true;
    didScheduleMicrotask || (didScheduleMicrotask = true, scheduleImmediateRootScheduleTask());
  }
  function flushSyncWorkAcrossRoots_impl(syncTransitionLanes, onlyLegacy) {
    if (!isFlushingWork && mightHavePendingSyncWork) {
      isFlushingWork = true;
      do {
        var didPerformSomeWork = false;
        for (var root$174 = firstScheduledRoot; null !== root$174; ) {
          if (0 !== syncTransitionLanes) {
            var pendingLanes = root$174.pendingLanes;
            if (0 === pendingLanes) var JSCompiler_inline_result = 0;
            else {
              var suspendedLanes = root$174.suspendedLanes, pingedLanes = root$174.pingedLanes;
              JSCompiler_inline_result = (1 << 31 - clz32(42 | syncTransitionLanes) + 1) - 1;
              JSCompiler_inline_result &= pendingLanes & ~(suspendedLanes & ~pingedLanes);
              JSCompiler_inline_result = JSCompiler_inline_result & 201326741 ? JSCompiler_inline_result & 201326741 | 1 : JSCompiler_inline_result ? JSCompiler_inline_result | 2 : 0;
            }
            0 !== JSCompiler_inline_result && (didPerformSomeWork = true, performSyncWorkOnRoot(root$174, JSCompiler_inline_result));
          } else
            JSCompiler_inline_result = workInProgressRootRenderLanes, JSCompiler_inline_result = getNextLanes(
              root$174,
              root$174 === workInProgressRoot ? JSCompiler_inline_result : 0,
              null !== root$174.cancelPendingCommit || -1 !== root$174.timeoutHandle
            ), 0 === (JSCompiler_inline_result & 3) || checkIfRootIsPrerendering(root$174, JSCompiler_inline_result) || (didPerformSomeWork = true, performSyncWorkOnRoot(root$174, JSCompiler_inline_result));
          root$174 = root$174.next;
        }
      } while (didPerformSomeWork);
      isFlushingWork = false;
    }
  }
  function processRootScheduleInImmediateTask() {
    processRootScheduleInMicrotask();
  }
  function processRootScheduleInMicrotask() {
    mightHavePendingSyncWork = didScheduleMicrotask = false;
    var syncTransitionLanes = 0;
    0 !== currentEventTransitionLane && (shouldAttemptEagerTransition() && (syncTransitionLanes = currentEventTransitionLane), currentEventTransitionLane = 0);
    for (var currentTime = now(), prev = null, root2 = firstScheduledRoot; null !== root2; ) {
      var next = root2.next, nextLanes = scheduleTaskForRootDuringMicrotask(root2, currentTime);
      if (0 === nextLanes)
        root2.next = null, null === prev ? firstScheduledRoot = next : prev.next = next, null === next && (lastScheduledRoot = prev);
      else if (prev = root2, 0 !== syncTransitionLanes || 0 !== (nextLanes & 3))
        mightHavePendingSyncWork = true;
      root2 = next;
    }
    flushSyncWorkAcrossRoots_impl(syncTransitionLanes);
  }
  function scheduleTaskForRootDuringMicrotask(root2, currentTime) {
    for (var suspendedLanes = root2.suspendedLanes, pingedLanes = root2.pingedLanes, expirationTimes = root2.expirationTimes, lanes = root2.pendingLanes & -62914561; 0 < lanes; ) {
      var index$3 = 31 - clz32(lanes), lane = 1 << index$3, expirationTime = expirationTimes[index$3];
      if (-1 === expirationTime) {
        if (0 === (lane & suspendedLanes) || 0 !== (lane & pingedLanes))
          expirationTimes[index$3] = computeExpirationTime(lane, currentTime);
      } else expirationTime <= currentTime && (root2.expiredLanes |= lane);
      lanes &= ~lane;
    }
    currentTime = workInProgressRoot;
    suspendedLanes = workInProgressRootRenderLanes;
    suspendedLanes = getNextLanes(
      root2,
      root2 === currentTime ? suspendedLanes : 0,
      null !== root2.cancelPendingCommit || -1 !== root2.timeoutHandle
    );
    pingedLanes = root2.callbackNode;
    if (0 === suspendedLanes || root2 === currentTime && (2 === workInProgressSuspendedReason || 9 === workInProgressSuspendedReason) || null !== root2.cancelPendingCommit)
      return null !== pingedLanes && null !== pingedLanes && cancelCallback$1(pingedLanes), root2.callbackNode = null, root2.callbackPriority = 0;
    if (0 === (suspendedLanes & 3) || checkIfRootIsPrerendering(root2, suspendedLanes)) {
      currentTime = suspendedLanes & -suspendedLanes;
      if (currentTime === root2.callbackPriority) return currentTime;
      null !== pingedLanes && cancelCallback$1(pingedLanes);
      switch (lanesToEventPriority(suspendedLanes)) {
        case 2:
        case 8:
          suspendedLanes = UserBlockingPriority;
          break;
        case 32:
          suspendedLanes = NormalPriority$1;
          break;
        case 268435456:
          suspendedLanes = IdlePriority;
          break;
        default:
          suspendedLanes = NormalPriority$1;
      }
      pingedLanes = performWorkOnRootViaSchedulerTask.bind(null, root2);
      suspendedLanes = scheduleCallback$3(suspendedLanes, pingedLanes);
      root2.callbackPriority = currentTime;
      root2.callbackNode = suspendedLanes;
      return currentTime;
    }
    null !== pingedLanes && null !== pingedLanes && cancelCallback$1(pingedLanes);
    root2.callbackPriority = 2;
    root2.callbackNode = null;
    return 2;
  }
  function performWorkOnRootViaSchedulerTask(root2, didTimeout) {
    if (0 !== pendingEffectsStatus && 5 !== pendingEffectsStatus)
      return root2.callbackNode = null, root2.callbackPriority = 0, null;
    var originalCallbackNode = root2.callbackNode;
    if (flushPendingEffects() && root2.callbackNode !== originalCallbackNode)
      return null;
    var workInProgressRootRenderLanes$jscomp$0 = workInProgressRootRenderLanes;
    workInProgressRootRenderLanes$jscomp$0 = getNextLanes(
      root2,
      root2 === workInProgressRoot ? workInProgressRootRenderLanes$jscomp$0 : 0,
      null !== root2.cancelPendingCommit || -1 !== root2.timeoutHandle
    );
    if (0 === workInProgressRootRenderLanes$jscomp$0) return null;
    performWorkOnRoot(root2, workInProgressRootRenderLanes$jscomp$0, didTimeout);
    scheduleTaskForRootDuringMicrotask(root2, now());
    return null != root2.callbackNode && root2.callbackNode === originalCallbackNode ? performWorkOnRootViaSchedulerTask.bind(null, root2) : null;
  }
  function performSyncWorkOnRoot(root2, lanes) {
    if (flushPendingEffects()) return null;
    performWorkOnRoot(root2, lanes, true);
  }
  function scheduleImmediateRootScheduleTask() {
    scheduleMicrotask(function() {
      0 !== (executionContext & 6) ? scheduleCallback$3(
        ImmediatePriority,
        processRootScheduleInImmediateTask
      ) : processRootScheduleInMicrotask();
    });
  }
  function requestTransitionLane() {
    0 === currentEventTransitionLane && (currentEventTransitionLane = claimNextTransitionLane());
    return currentEventTransitionLane;
  }
  function coerceFormActionProp(actionProp) {
    return null == actionProp || "symbol" === typeof actionProp || "boolean" === typeof actionProp ? null : "function" === typeof actionProp ? actionProp : sanitizeURL("" + actionProp);
  }
  function createFormDataWithSubmitter(form, submitter) {
    var temp = submitter.ownerDocument.createElement("input");
    temp.name = submitter.name;
    temp.value = submitter.value;
    form.id && temp.setAttribute("form", form.id);
    submitter.parentNode.insertBefore(temp, submitter);
    form = new FormData(form);
    temp.parentNode.removeChild(temp);
    return form;
  }
  function extractEvents$1(dispatchQueue, domEventName, maybeTargetInst, nativeEvent, nativeEventTarget) {
    if ("submit" === domEventName && maybeTargetInst && maybeTargetInst.stateNode === nativeEventTarget) {
      var action = coerceFormActionProp(
        (nativeEventTarget[internalPropsKey] || null).action
      ), submitter = nativeEvent.submitter;
      submitter && (domEventName = (domEventName = submitter[internalPropsKey] || null) ? coerceFormActionProp(domEventName.formAction) : submitter.getAttribute("formAction"), null !== domEventName && (action = domEventName, submitter = null));
      var event = new SyntheticEvent(
        "action",
        "action",
        null,
        nativeEvent,
        nativeEventTarget
      );
      dispatchQueue.push({
        event,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (nativeEvent.defaultPrevented) {
                if (0 !== currentEventTransitionLane) {
                  var formData = submitter ? createFormDataWithSubmitter(nativeEventTarget, submitter) : new FormData(nativeEventTarget);
                  startHostTransition(
                    maybeTargetInst,
                    {
                      pending: true,
                      data: formData,
                      method: nativeEventTarget.method,
                      action
                    },
                    null,
                    formData
                  );
                }
              } else
                "function" === typeof action && (event.preventDefault(), formData = submitter ? createFormDataWithSubmitter(nativeEventTarget, submitter) : new FormData(nativeEventTarget), startHostTransition(
                  maybeTargetInst,
                  {
                    pending: true,
                    data: formData,
                    method: nativeEventTarget.method,
                    action
                  },
                  action,
                  formData
                ));
            },
            currentTarget: nativeEventTarget
          }
        ]
      });
    }
  }
  for (var i$jscomp$inline_1528 = 0; i$jscomp$inline_1528 < simpleEventPluginEvents.length; i$jscomp$inline_1528++) {
    var eventName$jscomp$inline_1529 = simpleEventPluginEvents[i$jscomp$inline_1528], domEventName$jscomp$inline_1530 = eventName$jscomp$inline_1529.toLowerCase(), capitalizedEvent$jscomp$inline_1531 = eventName$jscomp$inline_1529[0].toUpperCase() + eventName$jscomp$inline_1529.slice(1);
    registerSimpleEvent(
      domEventName$jscomp$inline_1530,
      "on" + capitalizedEvent$jscomp$inline_1531
    );
  }
  registerSimpleEvent(ANIMATION_END, "onAnimationEnd");
  registerSimpleEvent(ANIMATION_ITERATION, "onAnimationIteration");
  registerSimpleEvent(ANIMATION_START, "onAnimationStart");
  registerSimpleEvent("dblclick", "onDoubleClick");
  registerSimpleEvent("focusin", "onFocus");
  registerSimpleEvent("focusout", "onBlur");
  registerSimpleEvent(TRANSITION_RUN, "onTransitionRun");
  registerSimpleEvent(TRANSITION_START, "onTransitionStart");
  registerSimpleEvent(TRANSITION_CANCEL, "onTransitionCancel");
  registerSimpleEvent(TRANSITION_END, "onTransitionEnd");
  registerDirectEvent("onMouseEnter", ["mouseout", "mouseover"]);
  registerDirectEvent("onMouseLeave", ["mouseout", "mouseover"]);
  registerDirectEvent("onPointerEnter", ["pointerout", "pointerover"]);
  registerDirectEvent("onPointerLeave", ["pointerout", "pointerover"]);
  registerTwoPhaseEvent(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  );
  registerTwoPhaseEvent(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  );
  registerTwoPhaseEvent("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]);
  registerTwoPhaseEvent(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  );
  registerTwoPhaseEvent(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  );
  registerTwoPhaseEvent(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var mediaEventTypes = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), nonDelegatedEvents = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(mediaEventTypes)
  );
  function processDispatchQueue(dispatchQueue, eventSystemFlags) {
    eventSystemFlags = 0 !== (eventSystemFlags & 4);
    for (var i = 0; i < dispatchQueue.length; i++) {
      var _dispatchQueue$i = dispatchQueue[i], event = _dispatchQueue$i.event;
      _dispatchQueue$i = _dispatchQueue$i.listeners;
      a: {
        var previousInstance = void 0;
        if (eventSystemFlags)
          for (var i$jscomp$0 = _dispatchQueue$i.length - 1; 0 <= i$jscomp$0; i$jscomp$0--) {
            var _dispatchListeners$i = _dispatchQueue$i[i$jscomp$0], instance = _dispatchListeners$i.instance, currentTarget = _dispatchListeners$i.currentTarget;
            _dispatchListeners$i = _dispatchListeners$i.listener;
            if (instance !== previousInstance && event.isPropagationStopped())
              break a;
            previousInstance = _dispatchListeners$i;
            event.currentTarget = currentTarget;
            try {
              previousInstance(event);
            } catch (error) {
              reportGlobalError(error);
            }
            event.currentTarget = null;
            previousInstance = instance;
          }
        else
          for (i$jscomp$0 = 0; i$jscomp$0 < _dispatchQueue$i.length; i$jscomp$0++) {
            _dispatchListeners$i = _dispatchQueue$i[i$jscomp$0];
            instance = _dispatchListeners$i.instance;
            currentTarget = _dispatchListeners$i.currentTarget;
            _dispatchListeners$i = _dispatchListeners$i.listener;
            if (instance !== previousInstance && event.isPropagationStopped())
              break a;
            previousInstance = _dispatchListeners$i;
            event.currentTarget = currentTarget;
            try {
              previousInstance(event);
            } catch (error) {
              reportGlobalError(error);
            }
            event.currentTarget = null;
            previousInstance = instance;
          }
      }
    }
  }
  function listenToNonDelegatedEvent(domEventName, targetElement) {
    var JSCompiler_inline_result = targetElement[internalEventHandlersKey];
    void 0 === JSCompiler_inline_result && (JSCompiler_inline_result = targetElement[internalEventHandlersKey] = /* @__PURE__ */ new Set());
    var listenerSetKey = domEventName + "__bubble";
    JSCompiler_inline_result.has(listenerSetKey) || (addTrappedEventListener(targetElement, domEventName, 2, false), JSCompiler_inline_result.add(listenerSetKey));
  }
  function listenToNativeEvent(domEventName, isCapturePhaseListener, target) {
    var eventSystemFlags = 0;
    isCapturePhaseListener && (eventSystemFlags |= 4);
    addTrappedEventListener(
      target,
      domEventName,
      eventSystemFlags,
      isCapturePhaseListener
    );
  }
  var listeningMarker = "_reactListening" + Math.random().toString(36).slice(2);
  function listenToAllSupportedEvents(rootContainerElement) {
    if (!rootContainerElement[listeningMarker]) {
      rootContainerElement[listeningMarker] = true;
      allNativeEvents.forEach(function(domEventName) {
        "selectionchange" !== domEventName && (nonDelegatedEvents.has(domEventName) || listenToNativeEvent(domEventName, false, rootContainerElement), listenToNativeEvent(domEventName, true, rootContainerElement));
      });
      var ownerDocument = 9 === rootContainerElement.nodeType ? rootContainerElement : rootContainerElement.ownerDocument;
      null === ownerDocument || ownerDocument[listeningMarker] || (ownerDocument[listeningMarker] = true, listenToNativeEvent("selectionchange", false, ownerDocument));
    }
  }
  function addTrappedEventListener(targetContainer, domEventName, eventSystemFlags, isCapturePhaseListener) {
    switch (getEventPriority(domEventName)) {
      case 2:
        var listenerWrapper = dispatchDiscreteEvent;
        break;
      case 8:
        listenerWrapper = dispatchContinuousEvent;
        break;
      default:
        listenerWrapper = dispatchEvent;
    }
    eventSystemFlags = listenerWrapper.bind(
      null,
      domEventName,
      eventSystemFlags,
      targetContainer
    );
    listenerWrapper = void 0;
    !passiveBrowserEventsSupported || "touchstart" !== domEventName && "touchmove" !== domEventName && "wheel" !== domEventName || (listenerWrapper = true);
    isCapturePhaseListener ? void 0 !== listenerWrapper ? targetContainer.addEventListener(domEventName, eventSystemFlags, {
      capture: true,
      passive: listenerWrapper
    }) : targetContainer.addEventListener(domEventName, eventSystemFlags, true) : void 0 !== listenerWrapper ? targetContainer.addEventListener(domEventName, eventSystemFlags, {
      passive: listenerWrapper
    }) : targetContainer.addEventListener(domEventName, eventSystemFlags, false);
  }
  function dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, targetInst$jscomp$0, targetContainer) {
    var ancestorInst = targetInst$jscomp$0;
    if (0 === (eventSystemFlags & 1) && 0 === (eventSystemFlags & 2) && null !== targetInst$jscomp$0)
      a: for (; ; ) {
        if (null === targetInst$jscomp$0) return;
        var nodeTag = targetInst$jscomp$0.tag;
        if (3 === nodeTag || 4 === nodeTag) {
          var container = targetInst$jscomp$0.stateNode.containerInfo;
          if (container === targetContainer) break;
          if (4 === nodeTag)
            for (nodeTag = targetInst$jscomp$0.return; null !== nodeTag; ) {
              var grandTag = nodeTag.tag;
              if ((3 === grandTag || 4 === grandTag) && nodeTag.stateNode.containerInfo === targetContainer)
                return;
              nodeTag = nodeTag.return;
            }
          for (; null !== container; ) {
            nodeTag = getClosestInstanceFromNode(container);
            if (null === nodeTag) return;
            grandTag = nodeTag.tag;
            if (5 === grandTag || 6 === grandTag || 26 === grandTag || 27 === grandTag) {
              targetInst$jscomp$0 = ancestorInst = nodeTag;
              continue a;
            }
            container = container.parentNode;
          }
        }
        targetInst$jscomp$0 = targetInst$jscomp$0.return;
      }
    batchedUpdates$1(function() {
      var targetInst = ancestorInst, nativeEventTarget = getEventTarget(nativeEvent), dispatchQueue = [];
      a: {
        var reactName = topLevelEventsToReactNames.get(domEventName);
        if (void 0 !== reactName) {
          var SyntheticEventCtor = SyntheticEvent, reactEventType = domEventName;
          switch (domEventName) {
            case "keypress":
              if (0 === getEventCharCode(nativeEvent)) break a;
            case "keydown":
            case "keyup":
              SyntheticEventCtor = SyntheticKeyboardEvent;
              break;
            case "focusin":
              reactEventType = "focus";
              SyntheticEventCtor = SyntheticFocusEvent;
              break;
            case "focusout":
              reactEventType = "blur";
              SyntheticEventCtor = SyntheticFocusEvent;
              break;
            case "beforeblur":
            case "afterblur":
              SyntheticEventCtor = SyntheticFocusEvent;
              break;
            case "click":
              if (2 === nativeEvent.button) break a;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              SyntheticEventCtor = SyntheticMouseEvent;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              SyntheticEventCtor = SyntheticDragEvent;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              SyntheticEventCtor = SyntheticTouchEvent;
              break;
            case ANIMATION_END:
            case ANIMATION_ITERATION:
            case ANIMATION_START:
              SyntheticEventCtor = SyntheticAnimationEvent;
              break;
            case TRANSITION_END:
              SyntheticEventCtor = SyntheticTransitionEvent;
              break;
            case "scroll":
            case "scrollend":
              SyntheticEventCtor = SyntheticUIEvent;
              break;
            case "wheel":
              SyntheticEventCtor = SyntheticWheelEvent;
              break;
            case "copy":
            case "cut":
            case "paste":
              SyntheticEventCtor = SyntheticClipboardEvent;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              SyntheticEventCtor = SyntheticPointerEvent;
              break;
            case "toggle":
            case "beforetoggle":
              SyntheticEventCtor = SyntheticToggleEvent;
          }
          var inCapturePhase = 0 !== (eventSystemFlags & 4), accumulateTargetOnly = !inCapturePhase && ("scroll" === domEventName || "scrollend" === domEventName), reactEventName = inCapturePhase ? null !== reactName ? reactName + "Capture" : null : reactName;
          inCapturePhase = [];
          for (var instance = targetInst, lastHostComponent; null !== instance; ) {
            var _instance = instance;
            lastHostComponent = _instance.stateNode;
            _instance = _instance.tag;
            5 !== _instance && 26 !== _instance && 27 !== _instance || null === lastHostComponent || null === reactEventName || (_instance = getListener(instance, reactEventName), null != _instance && inCapturePhase.push(
              createDispatchListener(instance, _instance, lastHostComponent)
            ));
            if (accumulateTargetOnly) break;
            instance = instance.return;
          }
          0 < inCapturePhase.length && (reactName = new SyntheticEventCtor(
            reactName,
            reactEventType,
            null,
            nativeEvent,
            nativeEventTarget
          ), dispatchQueue.push({ event: reactName, listeners: inCapturePhase }));
        }
      }
      if (0 === (eventSystemFlags & 7)) {
        a: {
          reactName = "mouseover" === domEventName || "pointerover" === domEventName;
          SyntheticEventCtor = "mouseout" === domEventName || "pointerout" === domEventName;
          if (reactName && nativeEvent !== currentReplayingEvent && (reactEventType = nativeEvent.relatedTarget || nativeEvent.fromElement) && (getClosestInstanceFromNode(reactEventType) || reactEventType[internalContainerInstanceKey]))
            break a;
          if (SyntheticEventCtor || reactName) {
            reactName = nativeEventTarget.window === nativeEventTarget ? nativeEventTarget : (reactName = nativeEventTarget.ownerDocument) ? reactName.defaultView || reactName.parentWindow : window;
            if (SyntheticEventCtor) {
              if (reactEventType = nativeEvent.relatedTarget || nativeEvent.toElement, SyntheticEventCtor = targetInst, reactEventType = reactEventType ? getClosestInstanceFromNode(reactEventType) : null, null !== reactEventType && (accumulateTargetOnly = getNearestMountedFiber(reactEventType), inCapturePhase = reactEventType.tag, reactEventType !== accumulateTargetOnly || 5 !== inCapturePhase && 27 !== inCapturePhase && 6 !== inCapturePhase))
                reactEventType = null;
            } else SyntheticEventCtor = null, reactEventType = targetInst;
            if (SyntheticEventCtor !== reactEventType) {
              inCapturePhase = SyntheticMouseEvent;
              _instance = "onMouseLeave";
              reactEventName = "onMouseEnter";
              instance = "mouse";
              if ("pointerout" === domEventName || "pointerover" === domEventName)
                inCapturePhase = SyntheticPointerEvent, _instance = "onPointerLeave", reactEventName = "onPointerEnter", instance = "pointer";
              accumulateTargetOnly = null == SyntheticEventCtor ? reactName : getNodeFromInstance(SyntheticEventCtor);
              lastHostComponent = null == reactEventType ? reactName : getNodeFromInstance(reactEventType);
              reactName = new inCapturePhase(
                _instance,
                instance + "leave",
                SyntheticEventCtor,
                nativeEvent,
                nativeEventTarget
              );
              reactName.target = accumulateTargetOnly;
              reactName.relatedTarget = lastHostComponent;
              _instance = null;
              getClosestInstanceFromNode(nativeEventTarget) === targetInst && (inCapturePhase = new inCapturePhase(
                reactEventName,
                instance + "enter",
                reactEventType,
                nativeEvent,
                nativeEventTarget
              ), inCapturePhase.target = lastHostComponent, inCapturePhase.relatedTarget = accumulateTargetOnly, _instance = inCapturePhase);
              accumulateTargetOnly = _instance;
              if (SyntheticEventCtor && reactEventType)
                b: {
                  inCapturePhase = SyntheticEventCtor;
                  reactEventName = reactEventType;
                  instance = 0;
                  for (lastHostComponent = inCapturePhase; lastHostComponent; lastHostComponent = getParent(lastHostComponent))
                    instance++;
                  lastHostComponent = 0;
                  for (_instance = reactEventName; _instance; _instance = getParent(_instance))
                    lastHostComponent++;
                  for (; 0 < instance - lastHostComponent; )
                    inCapturePhase = getParent(inCapturePhase), instance--;
                  for (; 0 < lastHostComponent - instance; )
                    reactEventName = getParent(reactEventName), lastHostComponent--;
                  for (; instance--; ) {
                    if (inCapturePhase === reactEventName || null !== reactEventName && inCapturePhase === reactEventName.alternate)
                      break b;
                    inCapturePhase = getParent(inCapturePhase);
                    reactEventName = getParent(reactEventName);
                  }
                  inCapturePhase = null;
                }
              else inCapturePhase = null;
              null !== SyntheticEventCtor && accumulateEnterLeaveListenersForEvent(
                dispatchQueue,
                reactName,
                SyntheticEventCtor,
                inCapturePhase,
                false
              );
              null !== reactEventType && null !== accumulateTargetOnly && accumulateEnterLeaveListenersForEvent(
                dispatchQueue,
                accumulateTargetOnly,
                reactEventType,
                inCapturePhase,
                true
              );
            }
          }
        }
        a: {
          reactName = targetInst ? getNodeFromInstance(targetInst) : window;
          SyntheticEventCtor = reactName.nodeName && reactName.nodeName.toLowerCase();
          if ("select" === SyntheticEventCtor || "input" === SyntheticEventCtor && "file" === reactName.type)
            var getTargetInstFunc = getTargetInstForChangeEvent;
          else if (isTextInputElement(reactName))
            if (isInputEventSupported)
              getTargetInstFunc = getTargetInstForInputOrChangeEvent;
            else {
              getTargetInstFunc = getTargetInstForInputEventPolyfill;
              var handleEventFunc = handleEventsForInputEventPolyfill;
            }
          else
            SyntheticEventCtor = reactName.nodeName, !SyntheticEventCtor || "input" !== SyntheticEventCtor.toLowerCase() || "checkbox" !== reactName.type && "radio" !== reactName.type ? targetInst && isCustomElement(targetInst.elementType) && (getTargetInstFunc = getTargetInstForChangeEvent) : getTargetInstFunc = getTargetInstForClickEvent;
          if (getTargetInstFunc && (getTargetInstFunc = getTargetInstFunc(domEventName, targetInst))) {
            createAndAccumulateChangeEvent(
              dispatchQueue,
              getTargetInstFunc,
              nativeEvent,
              nativeEventTarget
            );
            break a;
          }
          handleEventFunc && handleEventFunc(domEventName, reactName, targetInst);
          "focusout" === domEventName && targetInst && "number" === reactName.type && null != targetInst.memoizedProps.value && setDefaultValue(reactName, "number", reactName.value);
        }
        handleEventFunc = targetInst ? getNodeFromInstance(targetInst) : window;
        switch (domEventName) {
          case "focusin":
            if (isTextInputElement(handleEventFunc) || "true" === handleEventFunc.contentEditable)
              activeElement = handleEventFunc, activeElementInst = targetInst, lastSelection = null;
            break;
          case "focusout":
            lastSelection = activeElementInst = activeElement = null;
            break;
          case "mousedown":
            mouseDown = true;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            mouseDown = false;
            constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget);
            break;
          case "selectionchange":
            if (skipSelectionChangeEvent) break;
          case "keydown":
          case "keyup":
            constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget);
        }
        var fallbackData;
        if (canUseCompositionEvent)
          b: {
            switch (domEventName) {
              case "compositionstart":
                var eventType = "onCompositionStart";
                break b;
              case "compositionend":
                eventType = "onCompositionEnd";
                break b;
              case "compositionupdate":
                eventType = "onCompositionUpdate";
                break b;
            }
            eventType = void 0;
          }
        else
          isComposing ? isFallbackCompositionEnd(domEventName, nativeEvent) && (eventType = "onCompositionEnd") : "keydown" === domEventName && 229 === nativeEvent.keyCode && (eventType = "onCompositionStart");
        eventType && (useFallbackCompositionData && "ko" !== nativeEvent.locale && (isComposing || "onCompositionStart" !== eventType ? "onCompositionEnd" === eventType && isComposing && (fallbackData = getData()) : (root = nativeEventTarget, startText = "value" in root ? root.value : root.textContent, isComposing = true)), handleEventFunc = accumulateTwoPhaseListeners(targetInst, eventType), 0 < handleEventFunc.length && (eventType = new SyntheticCompositionEvent(
          eventType,
          domEventName,
          null,
          nativeEvent,
          nativeEventTarget
        ), dispatchQueue.push({ event: eventType, listeners: handleEventFunc }), fallbackData ? eventType.data = fallbackData : (fallbackData = getDataFromCustomEvent(nativeEvent), null !== fallbackData && (eventType.data = fallbackData))));
        if (fallbackData = canUseTextInputEvent ? getNativeBeforeInputChars(domEventName, nativeEvent) : getFallbackBeforeInputChars(domEventName, nativeEvent))
          eventType = accumulateTwoPhaseListeners(targetInst, "onBeforeInput"), 0 < eventType.length && (handleEventFunc = new SyntheticCompositionEvent(
            "onBeforeInput",
            "beforeinput",
            null,
            nativeEvent,
            nativeEventTarget
          ), dispatchQueue.push({
            event: handleEventFunc,
            listeners: eventType
          }), handleEventFunc.data = fallbackData);
        extractEvents$1(
          dispatchQueue,
          domEventName,
          targetInst,
          nativeEvent,
          nativeEventTarget
        );
      }
      processDispatchQueue(dispatchQueue, eventSystemFlags);
    });
  }
  function createDispatchListener(instance, listener, currentTarget) {
    return {
      instance,
      listener,
      currentTarget
    };
  }
  function accumulateTwoPhaseListeners(targetFiber, reactName) {
    for (var captureName = reactName + "Capture", listeners2 = []; null !== targetFiber; ) {
      var _instance2 = targetFiber, stateNode = _instance2.stateNode;
      _instance2 = _instance2.tag;
      5 !== _instance2 && 26 !== _instance2 && 27 !== _instance2 || null === stateNode || (_instance2 = getListener(targetFiber, captureName), null != _instance2 && listeners2.unshift(
        createDispatchListener(targetFiber, _instance2, stateNode)
      ), _instance2 = getListener(targetFiber, reactName), null != _instance2 && listeners2.push(
        createDispatchListener(targetFiber, _instance2, stateNode)
      ));
      if (3 === targetFiber.tag) return listeners2;
      targetFiber = targetFiber.return;
    }
    return [];
  }
  function getParent(inst) {
    if (null === inst) return null;
    do
      inst = inst.return;
    while (inst && 5 !== inst.tag && 27 !== inst.tag);
    return inst ? inst : null;
  }
  function accumulateEnterLeaveListenersForEvent(dispatchQueue, event, target, common, inCapturePhase) {
    for (var registrationName = event._reactName, listeners2 = []; null !== target && target !== common; ) {
      var _instance3 = target, alternate = _instance3.alternate, stateNode = _instance3.stateNode;
      _instance3 = _instance3.tag;
      if (null !== alternate && alternate === common) break;
      5 !== _instance3 && 26 !== _instance3 && 27 !== _instance3 || null === stateNode || (alternate = stateNode, inCapturePhase ? (stateNode = getListener(target, registrationName), null != stateNode && listeners2.unshift(
        createDispatchListener(target, stateNode, alternate)
      )) : inCapturePhase || (stateNode = getListener(target, registrationName), null != stateNode && listeners2.push(
        createDispatchListener(target, stateNode, alternate)
      )));
      target = target.return;
    }
    0 !== listeners2.length && dispatchQueue.push({ event, listeners: listeners2 });
  }
  var NORMALIZE_NEWLINES_REGEX = /\r\n?/g, NORMALIZE_NULL_AND_REPLACEMENT_REGEX = /\u0000|\uFFFD/g;
  function normalizeMarkupForTextOrAttribute(markup) {
    return ("string" === typeof markup ? markup : "" + markup).replace(NORMALIZE_NEWLINES_REGEX, "\n").replace(NORMALIZE_NULL_AND_REPLACEMENT_REGEX, "");
  }
  function checkForUnmatchedText(serverText, clientText) {
    clientText = normalizeMarkupForTextOrAttribute(clientText);
    return normalizeMarkupForTextOrAttribute(serverText) === clientText ? true : false;
  }
  function noop$1() {
  }
  function setProp(domElement, tag, key, value, props, prevValue) {
    switch (key) {
      case "children":
        "string" === typeof value ? "body" === tag || "textarea" === tag && "" === value || setTextContent(domElement, value) : ("number" === typeof value || "bigint" === typeof value) && "body" !== tag && setTextContent(domElement, "" + value);
        break;
      case "className":
        setValueForKnownAttribute(domElement, "class", value);
        break;
      case "tabIndex":
        setValueForKnownAttribute(domElement, "tabindex", value);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        setValueForKnownAttribute(domElement, key, value);
        break;
      case "style":
        setValueForStyles(domElement, value, prevValue);
        break;
      case "data":
        if ("object" !== tag) {
          setValueForKnownAttribute(domElement, "data", value);
          break;
        }
      case "src":
      case "href":
        if ("" === value && ("a" !== tag || "href" !== key)) {
          domElement.removeAttribute(key);
          break;
        }
        if (null == value || "function" === typeof value || "symbol" === typeof value || "boolean" === typeof value) {
          domElement.removeAttribute(key);
          break;
        }
        value = sanitizeURL("" + value);
        domElement.setAttribute(key, value);
        break;
      case "action":
      case "formAction":
        if ("function" === typeof value) {
          domElement.setAttribute(
            key,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          "function" === typeof prevValue && ("formAction" === key ? ("input" !== tag && setProp(domElement, tag, "name", props.name, props, null), setProp(
            domElement,
            tag,
            "formEncType",
            props.formEncType,
            props,
            null
          ), setProp(
            domElement,
            tag,
            "formMethod",
            props.formMethod,
            props,
            null
          ), setProp(
            domElement,
            tag,
            "formTarget",
            props.formTarget,
            props,
            null
          )) : (setProp(domElement, tag, "encType", props.encType, props, null), setProp(domElement, tag, "method", props.method, props, null), setProp(domElement, tag, "target", props.target, props, null)));
        if (null == value || "symbol" === typeof value || "boolean" === typeof value) {
          domElement.removeAttribute(key);
          break;
        }
        value = sanitizeURL("" + value);
        domElement.setAttribute(key, value);
        break;
      case "onClick":
        null != value && (domElement.onclick = noop$1);
        break;
      case "onScroll":
        null != value && listenToNonDelegatedEvent("scroll", domElement);
        break;
      case "onScrollEnd":
        null != value && listenToNonDelegatedEvent("scrollend", domElement);
        break;
      case "dangerouslySetInnerHTML":
        if (null != value) {
          if ("object" !== typeof value || !("__html" in value))
            throw Error(formatProdErrorMessage(61));
          key = value.__html;
          if (null != key) {
            if (null != props.children) throw Error(formatProdErrorMessage(60));
            domElement.innerHTML = key;
          }
        }
        break;
      case "multiple":
        domElement.multiple = value && "function" !== typeof value && "symbol" !== typeof value;
        break;
      case "muted":
        domElement.muted = value && "function" !== typeof value && "symbol" !== typeof value;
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
        if (null == value || "function" === typeof value || "boolean" === typeof value || "symbol" === typeof value) {
          domElement.removeAttribute("xlink:href");
          break;
        }
        key = sanitizeURL("" + value);
        domElement.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          key
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        null != value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, "" + value) : domElement.removeAttribute(key);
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
        value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, "") : domElement.removeAttribute(key);
        break;
      case "capture":
      case "download":
        true === value ? domElement.setAttribute(key, "") : false !== value && null != value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        null != value && "function" !== typeof value && "symbol" !== typeof value && !isNaN(value) && 1 <= value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
        break;
      case "rowSpan":
      case "start":
        null == value || "function" === typeof value || "symbol" === typeof value || isNaN(value) ? domElement.removeAttribute(key) : domElement.setAttribute(key, value);
        break;
      case "popover":
        listenToNonDelegatedEvent("beforetoggle", domElement);
        listenToNonDelegatedEvent("toggle", domElement);
        setValueForAttribute(domElement, "popover", value);
        break;
      case "xlinkActuate":
        setValueForNamespacedAttribute(
          domElement,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          value
        );
        break;
      case "xlinkArcrole":
        setValueForNamespacedAttribute(
          domElement,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          value
        );
        break;
      case "xlinkRole":
        setValueForNamespacedAttribute(
          domElement,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          value
        );
        break;
      case "xlinkShow":
        setValueForNamespacedAttribute(
          domElement,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          value
        );
        break;
      case "xlinkTitle":
        setValueForNamespacedAttribute(
          domElement,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          value
        );
        break;
      case "xlinkType":
        setValueForNamespacedAttribute(
          domElement,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          value
        );
        break;
      case "xmlBase":
        setValueForNamespacedAttribute(
          domElement,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          value
        );
        break;
      case "xmlLang":
        setValueForNamespacedAttribute(
          domElement,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          value
        );
        break;
      case "xmlSpace":
        setValueForNamespacedAttribute(
          domElement,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          value
        );
        break;
      case "is":
        setValueForAttribute(domElement, "is", value);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!(2 < key.length) || "o" !== key[0] && "O" !== key[0] || "n" !== key[1] && "N" !== key[1])
          key = aliases.get(key) || key, setValueForAttribute(domElement, key, value);
    }
  }
  function setPropOnCustomElement(domElement, tag, key, value, props, prevValue) {
    switch (key) {
      case "style":
        setValueForStyles(domElement, value, prevValue);
        break;
      case "dangerouslySetInnerHTML":
        if (null != value) {
          if ("object" !== typeof value || !("__html" in value))
            throw Error(formatProdErrorMessage(61));
          key = value.__html;
          if (null != key) {
            if (null != props.children) throw Error(formatProdErrorMessage(60));
            domElement.innerHTML = key;
          }
        }
        break;
      case "children":
        "string" === typeof value ? setTextContent(domElement, value) : ("number" === typeof value || "bigint" === typeof value) && setTextContent(domElement, "" + value);
        break;
      case "onScroll":
        null != value && listenToNonDelegatedEvent("scroll", domElement);
        break;
      case "onScrollEnd":
        null != value && listenToNonDelegatedEvent("scrollend", domElement);
        break;
      case "onClick":
        null != value && (domElement.onclick = noop$1);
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
        if (!registrationNameDependencies.hasOwnProperty(key))
          a: {
            if ("o" === key[0] && "n" === key[1] && (props = key.endsWith("Capture"), tag = key.slice(2, props ? key.length - 7 : void 0), prevValue = domElement[internalPropsKey] || null, prevValue = null != prevValue ? prevValue[key] : null, "function" === typeof prevValue && domElement.removeEventListener(tag, prevValue, props), "function" === typeof value)) {
              "function" !== typeof prevValue && null !== prevValue && (key in domElement ? domElement[key] = null : domElement.hasAttribute(key) && domElement.removeAttribute(key));
              domElement.addEventListener(tag, value, props);
              break a;
            }
            key in domElement ? domElement[key] = value : true === value ? domElement.setAttribute(key, "") : setValueForAttribute(domElement, key, value);
          }
    }
  }
  function setInitialProperties(domElement, tag, props) {
    switch (tag) {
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
        listenToNonDelegatedEvent("error", domElement);
        listenToNonDelegatedEvent("load", domElement);
        var hasSrc = false, hasSrcSet = false, propKey;
        for (propKey in props)
          if (props.hasOwnProperty(propKey)) {
            var propValue = props[propKey];
            if (null != propValue)
              switch (propKey) {
                case "src":
                  hasSrc = true;
                  break;
                case "srcSet":
                  hasSrcSet = true;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(formatProdErrorMessage(137, tag));
                default:
                  setProp(domElement, tag, propKey, propValue, props, null);
              }
          }
        hasSrcSet && setProp(domElement, tag, "srcSet", props.srcSet, props, null);
        hasSrc && setProp(domElement, tag, "src", props.src, props, null);
        return;
      case "input":
        listenToNonDelegatedEvent("invalid", domElement);
        var defaultValue = propKey = propValue = hasSrcSet = null, checked = null, defaultChecked = null;
        for (hasSrc in props)
          if (props.hasOwnProperty(hasSrc)) {
            var propValue$188 = props[hasSrc];
            if (null != propValue$188)
              switch (hasSrc) {
                case "name":
                  hasSrcSet = propValue$188;
                  break;
                case "type":
                  propValue = propValue$188;
                  break;
                case "checked":
                  checked = propValue$188;
                  break;
                case "defaultChecked":
                  defaultChecked = propValue$188;
                  break;
                case "value":
                  propKey = propValue$188;
                  break;
                case "defaultValue":
                  defaultValue = propValue$188;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (null != propValue$188)
                    throw Error(formatProdErrorMessage(137, tag));
                  break;
                default:
                  setProp(domElement, tag, hasSrc, propValue$188, props, null);
              }
          }
        initInput(
          domElement,
          propKey,
          defaultValue,
          checked,
          defaultChecked,
          propValue,
          hasSrcSet,
          false
        );
        track(domElement);
        return;
      case "select":
        listenToNonDelegatedEvent("invalid", domElement);
        hasSrc = propValue = propKey = null;
        for (hasSrcSet in props)
          if (props.hasOwnProperty(hasSrcSet) && (defaultValue = props[hasSrcSet], null != defaultValue))
            switch (hasSrcSet) {
              case "value":
                propKey = defaultValue;
                break;
              case "defaultValue":
                propValue = defaultValue;
                break;
              case "multiple":
                hasSrc = defaultValue;
              default:
                setProp(domElement, tag, hasSrcSet, defaultValue, props, null);
            }
        tag = propKey;
        props = propValue;
        domElement.multiple = !!hasSrc;
        null != tag ? updateOptions(domElement, !!hasSrc, tag, false) : null != props && updateOptions(domElement, !!hasSrc, props, true);
        return;
      case "textarea":
        listenToNonDelegatedEvent("invalid", domElement);
        propKey = hasSrcSet = hasSrc = null;
        for (propValue in props)
          if (props.hasOwnProperty(propValue) && (defaultValue = props[propValue], null != defaultValue))
            switch (propValue) {
              case "value":
                hasSrc = defaultValue;
                break;
              case "defaultValue":
                hasSrcSet = defaultValue;
                break;
              case "children":
                propKey = defaultValue;
                break;
              case "dangerouslySetInnerHTML":
                if (null != defaultValue) throw Error(formatProdErrorMessage(91));
                break;
              default:
                setProp(domElement, tag, propValue, defaultValue, props, null);
            }
        initTextarea(domElement, hasSrc, hasSrcSet, propKey);
        track(domElement);
        return;
      case "option":
        for (checked in props)
          if (props.hasOwnProperty(checked) && (hasSrc = props[checked], null != hasSrc))
            switch (checked) {
              case "selected":
                domElement.selected = hasSrc && "function" !== typeof hasSrc && "symbol" !== typeof hasSrc;
                break;
              default:
                setProp(domElement, tag, checked, hasSrc, props, null);
            }
        return;
      case "dialog":
        listenToNonDelegatedEvent("beforetoggle", domElement);
        listenToNonDelegatedEvent("toggle", domElement);
        listenToNonDelegatedEvent("cancel", domElement);
        listenToNonDelegatedEvent("close", domElement);
        break;
      case "iframe":
      case "object":
        listenToNonDelegatedEvent("load", domElement);
        break;
      case "video":
      case "audio":
        for (hasSrc = 0; hasSrc < mediaEventTypes.length; hasSrc++)
          listenToNonDelegatedEvent(mediaEventTypes[hasSrc], domElement);
        break;
      case "image":
        listenToNonDelegatedEvent("error", domElement);
        listenToNonDelegatedEvent("load", domElement);
        break;
      case "details":
        listenToNonDelegatedEvent("toggle", domElement);
        break;
      case "embed":
      case "source":
      case "link":
        listenToNonDelegatedEvent("error", domElement), listenToNonDelegatedEvent("load", domElement);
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
        for (defaultChecked in props)
          if (props.hasOwnProperty(defaultChecked) && (hasSrc = props[defaultChecked], null != hasSrc))
            switch (defaultChecked) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(formatProdErrorMessage(137, tag));
              default:
                setProp(domElement, tag, defaultChecked, hasSrc, props, null);
            }
        return;
      default:
        if (isCustomElement(tag)) {
          for (propValue$188 in props)
            props.hasOwnProperty(propValue$188) && (hasSrc = props[propValue$188], void 0 !== hasSrc && setPropOnCustomElement(
              domElement,
              tag,
              propValue$188,
              hasSrc,
              props,
              void 0
            ));
          return;
        }
    }
    for (defaultValue in props)
      props.hasOwnProperty(defaultValue) && (hasSrc = props[defaultValue], null != hasSrc && setProp(domElement, tag, defaultValue, hasSrc, props, null));
  }
  function updateProperties(domElement, tag, lastProps, nextProps) {
    switch (tag) {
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
        var name = null, type = null, value = null, defaultValue = null, lastDefaultValue = null, checked = null, defaultChecked = null;
        for (propKey in lastProps) {
          var lastProp = lastProps[propKey];
          if (lastProps.hasOwnProperty(propKey) && null != lastProp)
            switch (propKey) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                lastDefaultValue = lastProp;
              default:
                nextProps.hasOwnProperty(propKey) || setProp(domElement, tag, propKey, null, nextProps, lastProp);
            }
        }
        for (var propKey$205 in nextProps) {
          var propKey = nextProps[propKey$205];
          lastProp = lastProps[propKey$205];
          if (nextProps.hasOwnProperty(propKey$205) && (null != propKey || null != lastProp))
            switch (propKey$205) {
              case "type":
                type = propKey;
                break;
              case "name":
                name = propKey;
                break;
              case "checked":
                checked = propKey;
                break;
              case "defaultChecked":
                defaultChecked = propKey;
                break;
              case "value":
                value = propKey;
                break;
              case "defaultValue":
                defaultValue = propKey;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (null != propKey)
                  throw Error(formatProdErrorMessage(137, tag));
                break;
              default:
                propKey !== lastProp && setProp(
                  domElement,
                  tag,
                  propKey$205,
                  propKey,
                  nextProps,
                  lastProp
                );
            }
        }
        updateInput(
          domElement,
          value,
          defaultValue,
          lastDefaultValue,
          checked,
          defaultChecked,
          type,
          name
        );
        return;
      case "select":
        propKey = value = defaultValue = propKey$205 = null;
        for (type in lastProps)
          if (lastDefaultValue = lastProps[type], lastProps.hasOwnProperty(type) && null != lastDefaultValue)
            switch (type) {
              case "value":
                break;
              case "multiple":
                propKey = lastDefaultValue;
              default:
                nextProps.hasOwnProperty(type) || setProp(
                  domElement,
                  tag,
                  type,
                  null,
                  nextProps,
                  lastDefaultValue
                );
            }
        for (name in nextProps)
          if (type = nextProps[name], lastDefaultValue = lastProps[name], nextProps.hasOwnProperty(name) && (null != type || null != lastDefaultValue))
            switch (name) {
              case "value":
                propKey$205 = type;
                break;
              case "defaultValue":
                defaultValue = type;
                break;
              case "multiple":
                value = type;
              default:
                type !== lastDefaultValue && setProp(
                  domElement,
                  tag,
                  name,
                  type,
                  nextProps,
                  lastDefaultValue
                );
            }
        tag = defaultValue;
        lastProps = value;
        nextProps = propKey;
        null != propKey$205 ? updateOptions(domElement, !!lastProps, propKey$205, false) : !!nextProps !== !!lastProps && (null != tag ? updateOptions(domElement, !!lastProps, tag, true) : updateOptions(domElement, !!lastProps, lastProps ? [] : "", false));
        return;
      case "textarea":
        propKey = propKey$205 = null;
        for (defaultValue in lastProps)
          if (name = lastProps[defaultValue], lastProps.hasOwnProperty(defaultValue) && null != name && !nextProps.hasOwnProperty(defaultValue))
            switch (defaultValue) {
              case "value":
                break;
              case "children":
                break;
              default:
                setProp(domElement, tag, defaultValue, null, nextProps, name);
            }
        for (value in nextProps)
          if (name = nextProps[value], type = lastProps[value], nextProps.hasOwnProperty(value) && (null != name || null != type))
            switch (value) {
              case "value":
                propKey$205 = name;
                break;
              case "defaultValue":
                propKey = name;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (null != name) throw Error(formatProdErrorMessage(91));
                break;
              default:
                name !== type && setProp(domElement, tag, value, name, nextProps, type);
            }
        updateTextarea(domElement, propKey$205, propKey);
        return;
      case "option":
        for (var propKey$221 in lastProps)
          if (propKey$205 = lastProps[propKey$221], lastProps.hasOwnProperty(propKey$221) && null != propKey$205 && !nextProps.hasOwnProperty(propKey$221))
            switch (propKey$221) {
              case "selected":
                domElement.selected = false;
                break;
              default:
                setProp(
                  domElement,
                  tag,
                  propKey$221,
                  null,
                  nextProps,
                  propKey$205
                );
            }
        for (lastDefaultValue in nextProps)
          if (propKey$205 = nextProps[lastDefaultValue], propKey = lastProps[lastDefaultValue], nextProps.hasOwnProperty(lastDefaultValue) && propKey$205 !== propKey && (null != propKey$205 || null != propKey))
            switch (lastDefaultValue) {
              case "selected":
                domElement.selected = propKey$205 && "function" !== typeof propKey$205 && "symbol" !== typeof propKey$205;
                break;
              default:
                setProp(
                  domElement,
                  tag,
                  lastDefaultValue,
                  propKey$205,
                  nextProps,
                  propKey
                );
            }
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
        for (var propKey$226 in lastProps)
          propKey$205 = lastProps[propKey$226], lastProps.hasOwnProperty(propKey$226) && null != propKey$205 && !nextProps.hasOwnProperty(propKey$226) && setProp(domElement, tag, propKey$226, null, nextProps, propKey$205);
        for (checked in nextProps)
          if (propKey$205 = nextProps[checked], propKey = lastProps[checked], nextProps.hasOwnProperty(checked) && propKey$205 !== propKey && (null != propKey$205 || null != propKey))
            switch (checked) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (null != propKey$205)
                  throw Error(formatProdErrorMessage(137, tag));
                break;
              default:
                setProp(
                  domElement,
                  tag,
                  checked,
                  propKey$205,
                  nextProps,
                  propKey
                );
            }
        return;
      default:
        if (isCustomElement(tag)) {
          for (var propKey$231 in lastProps)
            propKey$205 = lastProps[propKey$231], lastProps.hasOwnProperty(propKey$231) && void 0 !== propKey$205 && !nextProps.hasOwnProperty(propKey$231) && setPropOnCustomElement(
              domElement,
              tag,
              propKey$231,
              void 0,
              nextProps,
              propKey$205
            );
          for (defaultChecked in nextProps)
            propKey$205 = nextProps[defaultChecked], propKey = lastProps[defaultChecked], !nextProps.hasOwnProperty(defaultChecked) || propKey$205 === propKey || void 0 === propKey$205 && void 0 === propKey || setPropOnCustomElement(
              domElement,
              tag,
              defaultChecked,
              propKey$205,
              nextProps,
              propKey
            );
          return;
        }
    }
    for (var propKey$236 in lastProps)
      propKey$205 = lastProps[propKey$236], lastProps.hasOwnProperty(propKey$236) && null != propKey$205 && !nextProps.hasOwnProperty(propKey$236) && setProp(domElement, tag, propKey$236, null, nextProps, propKey$205);
    for (lastProp in nextProps)
      propKey$205 = nextProps[lastProp], propKey = lastProps[lastProp], !nextProps.hasOwnProperty(lastProp) || propKey$205 === propKey || null == propKey$205 && null == propKey || setProp(domElement, tag, lastProp, propKey$205, nextProps, propKey);
  }
  var eventsEnabled = null, selectionInformation = null;
  function getOwnerDocumentFromRootContainer(rootContainerElement) {
    return 9 === rootContainerElement.nodeType ? rootContainerElement : rootContainerElement.ownerDocument;
  }
  function getOwnHostContext(namespaceURI) {
    switch (namespaceURI) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function getChildHostContextProd(parentNamespace, type) {
    if (0 === parentNamespace)
      switch (type) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return 1 === parentNamespace && "foreignObject" === type ? 0 : parentNamespace;
  }
  function shouldSetTextContent(type, props) {
    return "textarea" === type || "noscript" === type || "string" === typeof props.children || "number" === typeof props.children || "bigint" === typeof props.children || "object" === typeof props.dangerouslySetInnerHTML && null !== props.dangerouslySetInnerHTML && null != props.dangerouslySetInnerHTML.__html;
  }
  var currentPopstateTransitionEvent = null;
  function shouldAttemptEagerTransition() {
    var event = window.event;
    if (event && "popstate" === event.type) {
      if (event === currentPopstateTransitionEvent) return false;
      currentPopstateTransitionEvent = event;
      return true;
    }
    currentPopstateTransitionEvent = null;
    return false;
  }
  var scheduleTimeout = "function" === typeof setTimeout ? setTimeout : void 0, cancelTimeout = "function" === typeof clearTimeout ? clearTimeout : void 0, localPromise = "function" === typeof Promise ? Promise : void 0, scheduleMicrotask = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof localPromise ? function(callback) {
    return localPromise.resolve(null).then(callback).catch(handleErrorInNextTick);
  } : scheduleTimeout;
  function handleErrorInNextTick(error) {
    setTimeout(function() {
      throw error;
    });
  }
  function isSingletonScope(type) {
    return "head" === type;
  }
  function clearSuspenseBoundary(parentInstance, suspenseInstance) {
    var node = suspenseInstance, possiblePreambleContribution = 0, depth = 0;
    do {
      var nextNode = node.nextSibling;
      parentInstance.removeChild(node);
      if (nextNode && 8 === nextNode.nodeType)
        if (node = nextNode.data, "/$" === node) {
          if (0 < possiblePreambleContribution && 8 > possiblePreambleContribution) {
            node = possiblePreambleContribution;
            var ownerDocument = parentInstance.ownerDocument;
            node & 1 && releaseSingletonInstance(ownerDocument.documentElement);
            node & 2 && releaseSingletonInstance(ownerDocument.body);
            if (node & 4)
              for (node = ownerDocument.head, releaseSingletonInstance(node), ownerDocument = node.firstChild; ownerDocument; ) {
                var nextNode$jscomp$0 = ownerDocument.nextSibling, nodeName = ownerDocument.nodeName;
                ownerDocument[internalHoistableMarker] || "SCRIPT" === nodeName || "STYLE" === nodeName || "LINK" === nodeName && "stylesheet" === ownerDocument.rel.toLowerCase() || node.removeChild(ownerDocument);
                ownerDocument = nextNode$jscomp$0;
              }
          }
          if (0 === depth) {
            parentInstance.removeChild(nextNode);
            retryIfBlockedOn(suspenseInstance);
            return;
          }
          depth--;
        } else
          "$" === node || "$?" === node || "$!" === node ? depth++ : possiblePreambleContribution = node.charCodeAt(0) - 48;
      else possiblePreambleContribution = 0;
      node = nextNode;
    } while (node);
    retryIfBlockedOn(suspenseInstance);
  }
  function clearContainerSparingly(container) {
    var nextNode = container.firstChild;
    nextNode && 10 === nextNode.nodeType && (nextNode = nextNode.nextSibling);
    for (; nextNode; ) {
      var node = nextNode;
      nextNode = nextNode.nextSibling;
      switch (node.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          clearContainerSparingly(node);
          detachDeletedInstance(node);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if ("stylesheet" === node.rel.toLowerCase()) continue;
      }
      container.removeChild(node);
    }
  }
  function canHydrateInstance(instance, type, props, inRootOrSingleton) {
    for (; 1 === instance.nodeType; ) {
      var anyProps = props;
      if (instance.nodeName.toLowerCase() !== type.toLowerCase()) {
        if (!inRootOrSingleton && ("INPUT" !== instance.nodeName || "hidden" !== instance.type))
          break;
      } else if (!inRootOrSingleton)
        if ("input" === type && "hidden" === instance.type) {
          var name = null == anyProps.name ? null : "" + anyProps.name;
          if ("hidden" === anyProps.type && instance.getAttribute("name") === name)
            return instance;
        } else return instance;
      else if (!instance[internalHoistableMarker])
        switch (type) {
          case "meta":
            if (!instance.hasAttribute("itemprop")) break;
            return instance;
          case "link":
            name = instance.getAttribute("rel");
            if ("stylesheet" === name && instance.hasAttribute("data-precedence"))
              break;
            else if (name !== anyProps.rel || instance.getAttribute("href") !== (null == anyProps.href || "" === anyProps.href ? null : anyProps.href) || instance.getAttribute("crossorigin") !== (null == anyProps.crossOrigin ? null : anyProps.crossOrigin) || instance.getAttribute("title") !== (null == anyProps.title ? null : anyProps.title))
              break;
            return instance;
          case "style":
            if (instance.hasAttribute("data-precedence")) break;
            return instance;
          case "script":
            name = instance.getAttribute("src");
            if ((name !== (null == anyProps.src ? null : anyProps.src) || instance.getAttribute("type") !== (null == anyProps.type ? null : anyProps.type) || instance.getAttribute("crossorigin") !== (null == anyProps.crossOrigin ? null : anyProps.crossOrigin)) && name && instance.hasAttribute("async") && !instance.hasAttribute("itemprop"))
              break;
            return instance;
          default:
            return instance;
        }
      instance = getNextHydratable(instance.nextSibling);
      if (null === instance) break;
    }
    return null;
  }
  function canHydrateTextInstance(instance, text, inRootOrSingleton) {
    if ("" === text) return null;
    for (; 3 !== instance.nodeType; ) {
      if ((1 !== instance.nodeType || "INPUT" !== instance.nodeName || "hidden" !== instance.type) && !inRootOrSingleton)
        return null;
      instance = getNextHydratable(instance.nextSibling);
      if (null === instance) return null;
    }
    return instance;
  }
  function isSuspenseInstanceFallback(instance) {
    return "$!" === instance.data || "$?" === instance.data && "complete" === instance.ownerDocument.readyState;
  }
  function registerSuspenseInstanceRetry(instance, callback) {
    var ownerDocument = instance.ownerDocument;
    if ("$?" !== instance.data || "complete" === ownerDocument.readyState)
      callback();
    else {
      var listener = function() {
        callback();
        ownerDocument.removeEventListener("DOMContentLoaded", listener);
      };
      ownerDocument.addEventListener("DOMContentLoaded", listener);
      instance._reactRetry = listener;
    }
  }
  function getNextHydratable(node) {
    for (; null != node; node = node.nextSibling) {
      var nodeType = node.nodeType;
      if (1 === nodeType || 3 === nodeType) break;
      if (8 === nodeType) {
        nodeType = node.data;
        if ("$" === nodeType || "$!" === nodeType || "$?" === nodeType || "F!" === nodeType || "F" === nodeType)
          break;
        if ("/$" === nodeType) return null;
      }
    }
    return node;
  }
  var previousHydratableOnEnteringScopedSingleton = null;
  function getParentSuspenseInstance(targetInstance) {
    targetInstance = targetInstance.previousSibling;
    for (var depth = 0; targetInstance; ) {
      if (8 === targetInstance.nodeType) {
        var data = targetInstance.data;
        if ("$" === data || "$!" === data || "$?" === data) {
          if (0 === depth) return targetInstance;
          depth--;
        } else "/$" === data && depth++;
      }
      targetInstance = targetInstance.previousSibling;
    }
    return null;
  }
  function resolveSingletonInstance(type, props, rootContainerInstance) {
    props = getOwnerDocumentFromRootContainer(rootContainerInstance);
    switch (type) {
      case "html":
        type = props.documentElement;
        if (!type) throw Error(formatProdErrorMessage(452));
        return type;
      case "head":
        type = props.head;
        if (!type) throw Error(formatProdErrorMessage(453));
        return type;
      case "body":
        type = props.body;
        if (!type) throw Error(formatProdErrorMessage(454));
        return type;
      default:
        throw Error(formatProdErrorMessage(451));
    }
  }
  function releaseSingletonInstance(instance) {
    for (var attributes = instance.attributes; attributes.length; )
      instance.removeAttributeNode(attributes[0]);
    detachDeletedInstance(instance);
  }
  var preloadPropsMap = /* @__PURE__ */ new Map(), preconnectsSet = /* @__PURE__ */ new Set();
  function getHoistableRoot(container) {
    return "function" === typeof container.getRootNode ? container.getRootNode() : 9 === container.nodeType ? container : container.ownerDocument;
  }
  var previousDispatcher = ReactDOMSharedInternals.d;
  ReactDOMSharedInternals.d = {
    f: flushSyncWork,
    r: requestFormReset,
    D: prefetchDNS,
    C: preconnect,
    L: preload,
    m: preloadModule,
    X: preinitScript,
    S: preinitStyle,
    M: preinitModuleScript
  };
  function flushSyncWork() {
    var previousWasRendering = previousDispatcher.f(), wasRendering = flushSyncWork$1();
    return previousWasRendering || wasRendering;
  }
  function requestFormReset(form) {
    var formInst = getInstanceFromNode(form);
    null !== formInst && 5 === formInst.tag && "form" === formInst.type ? requestFormReset$1(formInst) : previousDispatcher.r(form);
  }
  var globalDocument = "undefined" === typeof document ? null : document;
  function preconnectAs(rel, href, crossOrigin) {
    var ownerDocument = globalDocument;
    if (ownerDocument && "string" === typeof href && href) {
      var limitedEscapedHref = escapeSelectorAttributeValueInsideDoubleQuotes(href);
      limitedEscapedHref = 'link[rel="' + rel + '"][href="' + limitedEscapedHref + '"]';
      "string" === typeof crossOrigin && (limitedEscapedHref += '[crossorigin="' + crossOrigin + '"]');
      preconnectsSet.has(limitedEscapedHref) || (preconnectsSet.add(limitedEscapedHref), rel = { rel, crossOrigin, href }, null === ownerDocument.querySelector(limitedEscapedHref) && (href = ownerDocument.createElement("link"), setInitialProperties(href, "link", rel), markNodeAsHoistable(href), ownerDocument.head.appendChild(href)));
    }
  }
  function prefetchDNS(href) {
    previousDispatcher.D(href);
    preconnectAs("dns-prefetch", href, null);
  }
  function preconnect(href, crossOrigin) {
    previousDispatcher.C(href, crossOrigin);
    preconnectAs("preconnect", href, crossOrigin);
  }
  function preload(href, as, options2) {
    previousDispatcher.L(href, as, options2);
    var ownerDocument = globalDocument;
    if (ownerDocument && href && as) {
      var preloadSelector = 'link[rel="preload"][as="' + escapeSelectorAttributeValueInsideDoubleQuotes(as) + '"]';
      "image" === as ? options2 && options2.imageSrcSet ? (preloadSelector += '[imagesrcset="' + escapeSelectorAttributeValueInsideDoubleQuotes(
        options2.imageSrcSet
      ) + '"]', "string" === typeof options2.imageSizes && (preloadSelector += '[imagesizes="' + escapeSelectorAttributeValueInsideDoubleQuotes(
        options2.imageSizes
      ) + '"]')) : preloadSelector += '[href="' + escapeSelectorAttributeValueInsideDoubleQuotes(href) + '"]' : preloadSelector += '[href="' + escapeSelectorAttributeValueInsideDoubleQuotes(href) + '"]';
      var key = preloadSelector;
      switch (as) {
        case "style":
          key = getStyleKey(href);
          break;
        case "script":
          key = getScriptKey(href);
      }
      preloadPropsMap.has(key) || (href = assign(
        {
          rel: "preload",
          href: "image" === as && options2 && options2.imageSrcSet ? void 0 : href,
          as
        },
        options2
      ), preloadPropsMap.set(key, href), null !== ownerDocument.querySelector(preloadSelector) || "style" === as && ownerDocument.querySelector(getStylesheetSelectorFromKey(key)) || "script" === as && ownerDocument.querySelector(getScriptSelectorFromKey(key)) || (as = ownerDocument.createElement("link"), setInitialProperties(as, "link", href), markNodeAsHoistable(as), ownerDocument.head.appendChild(as)));
    }
  }
  function preloadModule(href, options2) {
    previousDispatcher.m(href, options2);
    var ownerDocument = globalDocument;
    if (ownerDocument && href) {
      var as = options2 && "string" === typeof options2.as ? options2.as : "script", preloadSelector = 'link[rel="modulepreload"][as="' + escapeSelectorAttributeValueInsideDoubleQuotes(as) + '"][href="' + escapeSelectorAttributeValueInsideDoubleQuotes(href) + '"]', key = preloadSelector;
      switch (as) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          key = getScriptKey(href);
      }
      if (!preloadPropsMap.has(key) && (href = assign({ rel: "modulepreload", href }, options2), preloadPropsMap.set(key, href), null === ownerDocument.querySelector(preloadSelector))) {
        switch (as) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (ownerDocument.querySelector(getScriptSelectorFromKey(key)))
              return;
        }
        as = ownerDocument.createElement("link");
        setInitialProperties(as, "link", href);
        markNodeAsHoistable(as);
        ownerDocument.head.appendChild(as);
      }
    }
  }
  function preinitStyle(href, precedence, options2) {
    previousDispatcher.S(href, precedence, options2);
    var ownerDocument = globalDocument;
    if (ownerDocument && href) {
      var styles = getResourcesFromRoot(ownerDocument).hoistableStyles, key = getStyleKey(href);
      precedence = precedence || "default";
      var resource = styles.get(key);
      if (!resource) {
        var state2 = { loading: 0, preload: null };
        if (resource = ownerDocument.querySelector(
          getStylesheetSelectorFromKey(key)
        ))
          state2.loading = 5;
        else {
          href = assign(
            { rel: "stylesheet", href, "data-precedence": precedence },
            options2
          );
          (options2 = preloadPropsMap.get(key)) && adoptPreloadPropsForStylesheet(href, options2);
          var link = resource = ownerDocument.createElement("link");
          markNodeAsHoistable(link);
          setInitialProperties(link, "link", href);
          link._p = new Promise(function(resolve, reject) {
            link.onload = resolve;
            link.onerror = reject;
          });
          link.addEventListener("load", function() {
            state2.loading |= 1;
          });
          link.addEventListener("error", function() {
            state2.loading |= 2;
          });
          state2.loading |= 4;
          insertStylesheet(resource, precedence, ownerDocument);
        }
        resource = {
          type: "stylesheet",
          instance: resource,
          count: 1,
          state: state2
        };
        styles.set(key, resource);
      }
    }
  }
  function preinitScript(src, options2) {
    previousDispatcher.X(src, options2);
    var ownerDocument = globalDocument;
    if (ownerDocument && src) {
      var scripts = getResourcesFromRoot(ownerDocument).hoistableScripts, key = getScriptKey(src), resource = scripts.get(key);
      resource || (resource = ownerDocument.querySelector(getScriptSelectorFromKey(key)), resource || (src = assign({ src, async: true }, options2), (options2 = preloadPropsMap.get(key)) && adoptPreloadPropsForScript(src, options2), resource = ownerDocument.createElement("script"), markNodeAsHoistable(resource), setInitialProperties(resource, "link", src), ownerDocument.head.appendChild(resource)), resource = {
        type: "script",
        instance: resource,
        count: 1,
        state: null
      }, scripts.set(key, resource));
    }
  }
  function preinitModuleScript(src, options2) {
    previousDispatcher.M(src, options2);
    var ownerDocument = globalDocument;
    if (ownerDocument && src) {
      var scripts = getResourcesFromRoot(ownerDocument).hoistableScripts, key = getScriptKey(src), resource = scripts.get(key);
      resource || (resource = ownerDocument.querySelector(getScriptSelectorFromKey(key)), resource || (src = assign({ src, async: true, type: "module" }, options2), (options2 = preloadPropsMap.get(key)) && adoptPreloadPropsForScript(src, options2), resource = ownerDocument.createElement("script"), markNodeAsHoistable(resource), setInitialProperties(resource, "link", src), ownerDocument.head.appendChild(resource)), resource = {
        type: "script",
        instance: resource,
        count: 1,
        state: null
      }, scripts.set(key, resource));
    }
  }
  function getResource(type, currentProps, pendingProps, currentResource) {
    var JSCompiler_inline_result = (JSCompiler_inline_result = rootInstanceStackCursor.current) ? getHoistableRoot(JSCompiler_inline_result) : null;
    if (!JSCompiler_inline_result) throw Error(formatProdErrorMessage(446));
    switch (type) {
      case "meta":
      case "title":
        return null;
      case "style":
        return "string" === typeof pendingProps.precedence && "string" === typeof pendingProps.href ? (currentProps = getStyleKey(pendingProps.href), pendingProps = getResourcesFromRoot(
          JSCompiler_inline_result
        ).hoistableStyles, currentResource = pendingProps.get(currentProps), currentResource || (currentResource = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, pendingProps.set(currentProps, currentResource)), currentResource) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if ("stylesheet" === pendingProps.rel && "string" === typeof pendingProps.href && "string" === typeof pendingProps.precedence) {
          type = getStyleKey(pendingProps.href);
          var styles$244 = getResourcesFromRoot(
            JSCompiler_inline_result
          ).hoistableStyles, resource$245 = styles$244.get(type);
          resource$245 || (JSCompiler_inline_result = JSCompiler_inline_result.ownerDocument || JSCompiler_inline_result, resource$245 = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, styles$244.set(type, resource$245), (styles$244 = JSCompiler_inline_result.querySelector(
            getStylesheetSelectorFromKey(type)
          )) && !styles$244._p && (resource$245.instance = styles$244, resource$245.state.loading = 5), preloadPropsMap.has(type) || (pendingProps = {
            rel: "preload",
            as: "style",
            href: pendingProps.href,
            crossOrigin: pendingProps.crossOrigin,
            integrity: pendingProps.integrity,
            media: pendingProps.media,
            hrefLang: pendingProps.hrefLang,
            referrerPolicy: pendingProps.referrerPolicy
          }, preloadPropsMap.set(type, pendingProps), styles$244 || preloadStylesheet(
            JSCompiler_inline_result,
            type,
            pendingProps,
            resource$245.state
          )));
          if (currentProps && null === currentResource)
            throw Error(formatProdErrorMessage(528, ""));
          return resource$245;
        }
        if (currentProps && null !== currentResource)
          throw Error(formatProdErrorMessage(529, ""));
        return null;
      case "script":
        return currentProps = pendingProps.async, pendingProps = pendingProps.src, "string" === typeof pendingProps && currentProps && "function" !== typeof currentProps && "symbol" !== typeof currentProps ? (currentProps = getScriptKey(pendingProps), pendingProps = getResourcesFromRoot(
          JSCompiler_inline_result
        ).hoistableScripts, currentResource = pendingProps.get(currentProps), currentResource || (currentResource = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, pendingProps.set(currentProps, currentResource)), currentResource) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(formatProdErrorMessage(444, type));
    }
  }
  function getStyleKey(href) {
    return 'href="' + escapeSelectorAttributeValueInsideDoubleQuotes(href) + '"';
  }
  function getStylesheetSelectorFromKey(key) {
    return 'link[rel="stylesheet"][' + key + "]";
  }
  function stylesheetPropsFromRawProps(rawProps) {
    return assign({}, rawProps, {
      "data-precedence": rawProps.precedence,
      precedence: null
    });
  }
  function preloadStylesheet(ownerDocument, key, preloadProps, state2) {
    ownerDocument.querySelector('link[rel="preload"][as="style"][' + key + "]") ? state2.loading = 1 : (key = ownerDocument.createElement("link"), state2.preload = key, key.addEventListener("load", function() {
      return state2.loading |= 1;
    }), key.addEventListener("error", function() {
      return state2.loading |= 2;
    }), setInitialProperties(key, "link", preloadProps), markNodeAsHoistable(key), ownerDocument.head.appendChild(key));
  }
  function getScriptKey(src) {
    return '[src="' + escapeSelectorAttributeValueInsideDoubleQuotes(src) + '"]';
  }
  function getScriptSelectorFromKey(key) {
    return "script[async]" + key;
  }
  function acquireResource(hoistableRoot, resource, props) {
    resource.count++;
    if (null === resource.instance)
      switch (resource.type) {
        case "style":
          var instance = hoistableRoot.querySelector(
            'style[data-href~="' + escapeSelectorAttributeValueInsideDoubleQuotes(props.href) + '"]'
          );
          if (instance)
            return resource.instance = instance, markNodeAsHoistable(instance), instance;
          var styleProps = assign({}, props, {
            "data-href": props.href,
            "data-precedence": props.precedence,
            href: null,
            precedence: null
          });
          instance = (hoistableRoot.ownerDocument || hoistableRoot).createElement(
            "style"
          );
          markNodeAsHoistable(instance);
          setInitialProperties(instance, "style", styleProps);
          insertStylesheet(instance, props.precedence, hoistableRoot);
          return resource.instance = instance;
        case "stylesheet":
          styleProps = getStyleKey(props.href);
          var instance$250 = hoistableRoot.querySelector(
            getStylesheetSelectorFromKey(styleProps)
          );
          if (instance$250)
            return resource.state.loading |= 4, resource.instance = instance$250, markNodeAsHoistable(instance$250), instance$250;
          instance = stylesheetPropsFromRawProps(props);
          (styleProps = preloadPropsMap.get(styleProps)) && adoptPreloadPropsForStylesheet(instance, styleProps);
          instance$250 = (hoistableRoot.ownerDocument || hoistableRoot).createElement("link");
          markNodeAsHoistable(instance$250);
          var linkInstance = instance$250;
          linkInstance._p = new Promise(function(resolve, reject) {
            linkInstance.onload = resolve;
            linkInstance.onerror = reject;
          });
          setInitialProperties(instance$250, "link", instance);
          resource.state.loading |= 4;
          insertStylesheet(instance$250, props.precedence, hoistableRoot);
          return resource.instance = instance$250;
        case "script":
          instance$250 = getScriptKey(props.src);
          if (styleProps = hoistableRoot.querySelector(
            getScriptSelectorFromKey(instance$250)
          ))
            return resource.instance = styleProps, markNodeAsHoistable(styleProps), styleProps;
          instance = props;
          if (styleProps = preloadPropsMap.get(instance$250))
            instance = assign({}, props), adoptPreloadPropsForScript(instance, styleProps);
          hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot;
          styleProps = hoistableRoot.createElement("script");
          markNodeAsHoistable(styleProps);
          setInitialProperties(styleProps, "link", instance);
          hoistableRoot.head.appendChild(styleProps);
          return resource.instance = styleProps;
        case "void":
          return null;
        default:
          throw Error(formatProdErrorMessage(443, resource.type));
      }
    else
      "stylesheet" === resource.type && 0 === (resource.state.loading & 4) && (instance = resource.instance, resource.state.loading |= 4, insertStylesheet(instance, props.precedence, hoistableRoot));
    return resource.instance;
  }
  function insertStylesheet(instance, precedence, root2) {
    for (var nodes = root2.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), last = nodes.length ? nodes[nodes.length - 1] : null, prior = last, i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      if (node.dataset.precedence === precedence) prior = node;
      else if (prior !== last) break;
    }
    prior ? prior.parentNode.insertBefore(instance, prior.nextSibling) : (precedence = 9 === root2.nodeType ? root2.head : root2, precedence.insertBefore(instance, precedence.firstChild));
  }
  function adoptPreloadPropsForStylesheet(stylesheetProps, preloadProps) {
    null == stylesheetProps.crossOrigin && (stylesheetProps.crossOrigin = preloadProps.crossOrigin);
    null == stylesheetProps.referrerPolicy && (stylesheetProps.referrerPolicy = preloadProps.referrerPolicy);
    null == stylesheetProps.title && (stylesheetProps.title = preloadProps.title);
  }
  function adoptPreloadPropsForScript(scriptProps, preloadProps) {
    null == scriptProps.crossOrigin && (scriptProps.crossOrigin = preloadProps.crossOrigin);
    null == scriptProps.referrerPolicy && (scriptProps.referrerPolicy = preloadProps.referrerPolicy);
    null == scriptProps.integrity && (scriptProps.integrity = preloadProps.integrity);
  }
  var tagCaches = null;
  function getHydratableHoistableCache(type, keyAttribute, ownerDocument) {
    if (null === tagCaches) {
      var cache = /* @__PURE__ */ new Map();
      var caches = tagCaches = /* @__PURE__ */ new Map();
      caches.set(ownerDocument, cache);
    } else
      caches = tagCaches, cache = caches.get(ownerDocument), cache || (cache = /* @__PURE__ */ new Map(), caches.set(ownerDocument, cache));
    if (cache.has(type)) return cache;
    cache.set(type, null);
    ownerDocument = ownerDocument.getElementsByTagName(type);
    for (caches = 0; caches < ownerDocument.length; caches++) {
      var node = ownerDocument[caches];
      if (!(node[internalHoistableMarker] || node[internalInstanceKey] || "link" === type && "stylesheet" === node.getAttribute("rel")) && "http://www.w3.org/2000/svg" !== node.namespaceURI) {
        var nodeKey = node.getAttribute(keyAttribute) || "";
        nodeKey = type + nodeKey;
        var existing = cache.get(nodeKey);
        existing ? existing.push(node) : cache.set(nodeKey, [node]);
      }
    }
    return cache;
  }
  function mountHoistable(hoistableRoot, type, instance) {
    hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot;
    hoistableRoot.head.insertBefore(
      instance,
      "title" === type ? hoistableRoot.querySelector("head > title") : null
    );
  }
  function isHostHoistableType(type, props, hostContext) {
    if (1 === hostContext || null != props.itemProp) return false;
    switch (type) {
      case "meta":
      case "title":
        return true;
      case "style":
        if ("string" !== typeof props.precedence || "string" !== typeof props.href || "" === props.href)
          break;
        return true;
      case "link":
        if ("string" !== typeof props.rel || "string" !== typeof props.href || "" === props.href || props.onLoad || props.onError)
          break;
        switch (props.rel) {
          case "stylesheet":
            return type = props.disabled, "string" === typeof props.precedence && null == type;
          default:
            return true;
        }
      case "script":
        if (props.async && "function" !== typeof props.async && "symbol" !== typeof props.async && !props.onLoad && !props.onError && props.src && "string" === typeof props.src)
          return true;
    }
    return false;
  }
  function preloadResource(resource) {
    return "stylesheet" === resource.type && 0 === (resource.state.loading & 3) ? false : true;
  }
  var suspendedState = null;
  function noop() {
  }
  function suspendResource(hoistableRoot, resource, props) {
    if (null === suspendedState) throw Error(formatProdErrorMessage(475));
    var state2 = suspendedState;
    if ("stylesheet" === resource.type && ("string" !== typeof props.media || false !== matchMedia(props.media).matches) && 0 === (resource.state.loading & 4)) {
      if (null === resource.instance) {
        var key = getStyleKey(props.href), instance = hoistableRoot.querySelector(
          getStylesheetSelectorFromKey(key)
        );
        if (instance) {
          hoistableRoot = instance._p;
          null !== hoistableRoot && "object" === typeof hoistableRoot && "function" === typeof hoistableRoot.then && (state2.count++, state2 = onUnsuspend.bind(state2), hoistableRoot.then(state2, state2));
          resource.state.loading |= 4;
          resource.instance = instance;
          markNodeAsHoistable(instance);
          return;
        }
        instance = hoistableRoot.ownerDocument || hoistableRoot;
        props = stylesheetPropsFromRawProps(props);
        (key = preloadPropsMap.get(key)) && adoptPreloadPropsForStylesheet(props, key);
        instance = instance.createElement("link");
        markNodeAsHoistable(instance);
        var linkInstance = instance;
        linkInstance._p = new Promise(function(resolve, reject) {
          linkInstance.onload = resolve;
          linkInstance.onerror = reject;
        });
        setInitialProperties(instance, "link", props);
        resource.instance = instance;
      }
      null === state2.stylesheets && (state2.stylesheets = /* @__PURE__ */ new Map());
      state2.stylesheets.set(resource, hoistableRoot);
      (hoistableRoot = resource.state.preload) && 0 === (resource.state.loading & 3) && (state2.count++, resource = onUnsuspend.bind(state2), hoistableRoot.addEventListener("load", resource), hoistableRoot.addEventListener("error", resource));
    }
  }
  function waitForCommitToBeReady() {
    if (null === suspendedState) throw Error(formatProdErrorMessage(475));
    var state2 = suspendedState;
    state2.stylesheets && 0 === state2.count && insertSuspendedStylesheets(state2, state2.stylesheets);
    return 0 < state2.count ? function(commit) {
      var stylesheetTimer = setTimeout(function() {
        state2.stylesheets && insertSuspendedStylesheets(state2, state2.stylesheets);
        if (state2.unsuspend) {
          var unsuspend = state2.unsuspend;
          state2.unsuspend = null;
          unsuspend();
        }
      }, 6e4);
      state2.unsuspend = commit;
      return function() {
        state2.unsuspend = null;
        clearTimeout(stylesheetTimer);
      };
    } : null;
  }
  function onUnsuspend() {
    this.count--;
    if (0 === this.count) {
      if (this.stylesheets) insertSuspendedStylesheets(this, this.stylesheets);
      else if (this.unsuspend) {
        var unsuspend = this.unsuspend;
        this.unsuspend = null;
        unsuspend();
      }
    }
  }
  var precedencesByRoot = null;
  function insertSuspendedStylesheets(state2, resources) {
    state2.stylesheets = null;
    null !== state2.unsuspend && (state2.count++, precedencesByRoot = /* @__PURE__ */ new Map(), resources.forEach(insertStylesheetIntoRoot, state2), precedencesByRoot = null, onUnsuspend.call(state2));
  }
  function insertStylesheetIntoRoot(root2, resource) {
    if (!(resource.state.loading & 4)) {
      var precedences = precedencesByRoot.get(root2);
      if (precedences) var last = precedences.get(null);
      else {
        precedences = /* @__PURE__ */ new Map();
        precedencesByRoot.set(root2, precedences);
        for (var nodes = root2.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < nodes.length; i++) {
          var node = nodes[i];
          if ("LINK" === node.nodeName || "not all" !== node.getAttribute("media"))
            precedences.set(node.dataset.precedence, node), last = node;
        }
        last && precedences.set(null, last);
      }
      nodes = resource.instance;
      node = nodes.getAttribute("data-precedence");
      i = precedences.get(node) || last;
      i === last && precedences.set(null, nodes);
      precedences.set(node, nodes);
      this.count++;
      last = onUnsuspend.bind(this);
      nodes.addEventListener("load", last);
      nodes.addEventListener("error", last);
      i ? i.parentNode.insertBefore(nodes, i.nextSibling) : (root2 = 9 === root2.nodeType ? root2.head : root2, root2.insertBefore(nodes, root2.firstChild));
      resource.state.loading |= 4;
    }
  }
  var HostTransitionContext = {
    $$typeof: REACT_CONTEXT_TYPE,
    Provider: null,
    Consumer: null,
    _currentValue: sharedNotPendingObject,
    _currentValue2: sharedNotPendingObject,
    _threadCount: 0
  };
  function FiberRootNode(containerInfo, tag, hydrate, identifierPrefix, onUncaughtError, onCaughtError, onRecoverableError, formState) {
    this.tag = 1;
    this.containerInfo = containerInfo;
    this.pingCache = this.current = this.pendingChildren = null;
    this.timeoutHandle = -1;
    this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null;
    this.callbackPriority = 0;
    this.expirationTimes = createLaneMap(-1);
    this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
    this.entanglements = createLaneMap(0);
    this.hiddenUpdates = createLaneMap(null);
    this.identifierPrefix = identifierPrefix;
    this.onUncaughtError = onUncaughtError;
    this.onCaughtError = onCaughtError;
    this.onRecoverableError = onRecoverableError;
    this.pooledCache = null;
    this.pooledCacheLanes = 0;
    this.formState = formState;
    this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function createFiberRoot(containerInfo, tag, hydrate, initialChildren, hydrationCallbacks, isStrictMode, identifierPrefix, onUncaughtError, onCaughtError, onRecoverableError, transitionCallbacks, formState) {
    containerInfo = new FiberRootNode(
      containerInfo,
      tag,
      hydrate,
      identifierPrefix,
      onUncaughtError,
      onCaughtError,
      onRecoverableError,
      formState
    );
    tag = 1;
    true === isStrictMode && (tag |= 24);
    isStrictMode = createFiberImplClass(3, null, null, tag);
    containerInfo.current = isStrictMode;
    isStrictMode.stateNode = containerInfo;
    tag = createCache();
    tag.refCount++;
    containerInfo.pooledCache = tag;
    tag.refCount++;
    isStrictMode.memoizedState = {
      element: initialChildren,
      isDehydrated: hydrate,
      cache: tag
    };
    initializeUpdateQueue(isStrictMode);
    return containerInfo;
  }
  function getContextForSubtree(parentComponent) {
    if (!parentComponent) return emptyContextObject;
    parentComponent = emptyContextObject;
    return parentComponent;
  }
  function updateContainerImpl(rootFiber, lane, element, container, parentComponent, callback) {
    parentComponent = getContextForSubtree(parentComponent);
    null === container.context ? container.context = parentComponent : container.pendingContext = parentComponent;
    container = createUpdate(lane);
    container.payload = { element };
    callback = void 0 === callback ? null : callback;
    null !== callback && (container.callback = callback);
    element = enqueueUpdate(rootFiber, container, lane);
    null !== element && (scheduleUpdateOnFiber(element, rootFiber, lane), entangleTransitions(element, rootFiber, lane));
  }
  function markRetryLaneImpl(fiber, retryLane) {
    fiber = fiber.memoizedState;
    if (null !== fiber && null !== fiber.dehydrated) {
      var a = fiber.retryLane;
      fiber.retryLane = 0 !== a && a < retryLane ? a : retryLane;
    }
  }
  function markRetryLaneIfNotHydrated(fiber, retryLane) {
    markRetryLaneImpl(fiber, retryLane);
    (fiber = fiber.alternate) && markRetryLaneImpl(fiber, retryLane);
  }
  function attemptContinuousHydration(fiber) {
    if (13 === fiber.tag) {
      var root2 = enqueueConcurrentRenderForLane(fiber, 67108864);
      null !== root2 && scheduleUpdateOnFiber(root2, fiber, 67108864);
      markRetryLaneIfNotHydrated(fiber, 67108864);
    }
  }
  var _enabled = true;
  function dispatchDiscreteEvent(domEventName, eventSystemFlags, container, nativeEvent) {
    var prevTransition = ReactSharedInternals.T;
    ReactSharedInternals.T = null;
    var previousPriority = ReactDOMSharedInternals.p;
    try {
      ReactDOMSharedInternals.p = 2, dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
    } finally {
      ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition;
    }
  }
  function dispatchContinuousEvent(domEventName, eventSystemFlags, container, nativeEvent) {
    var prevTransition = ReactSharedInternals.T;
    ReactSharedInternals.T = null;
    var previousPriority = ReactDOMSharedInternals.p;
    try {
      ReactDOMSharedInternals.p = 8, dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
    } finally {
      ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition;
    }
  }
  function dispatchEvent(domEventName, eventSystemFlags, targetContainer, nativeEvent) {
    if (_enabled) {
      var blockedOn = findInstanceBlockingEvent(nativeEvent);
      if (null === blockedOn)
        dispatchEventForPluginEventSystem(
          domEventName,
          eventSystemFlags,
          nativeEvent,
          return_targetInst,
          targetContainer
        ), clearIfContinuousEvent(domEventName, nativeEvent);
      else if (queueIfContinuousEvent(
        blockedOn,
        domEventName,
        eventSystemFlags,
        targetContainer,
        nativeEvent
      ))
        nativeEvent.stopPropagation();
      else if (clearIfContinuousEvent(domEventName, nativeEvent), eventSystemFlags & 4 && -1 < discreteReplayableEvents.indexOf(domEventName)) {
        for (; null !== blockedOn; ) {
          var fiber = getInstanceFromNode(blockedOn);
          if (null !== fiber)
            switch (fiber.tag) {
              case 3:
                fiber = fiber.stateNode;
                if (fiber.current.memoizedState.isDehydrated) {
                  var lanes = getHighestPriorityLanes(fiber.pendingLanes);
                  if (0 !== lanes) {
                    var root2 = fiber;
                    root2.pendingLanes |= 2;
                    for (root2.entangledLanes |= 2; lanes; ) {
                      var lane = 1 << 31 - clz32(lanes);
                      root2.entanglements[1] |= lane;
                      lanes &= ~lane;
                    }
                    ensureRootIsScheduled(fiber);
                    0 === (executionContext & 6) && (workInProgressRootRenderTargetTime = now() + 500, flushSyncWorkAcrossRoots_impl(0));
                  }
                }
                break;
              case 13:
                root2 = enqueueConcurrentRenderForLane(fiber, 2), null !== root2 && scheduleUpdateOnFiber(root2, fiber, 2), flushSyncWork$1(), markRetryLaneIfNotHydrated(fiber, 2);
            }
          fiber = findInstanceBlockingEvent(nativeEvent);
          null === fiber && dispatchEventForPluginEventSystem(
            domEventName,
            eventSystemFlags,
            nativeEvent,
            return_targetInst,
            targetContainer
          );
          if (fiber === blockedOn) break;
          blockedOn = fiber;
        }
        null !== blockedOn && nativeEvent.stopPropagation();
      } else
        dispatchEventForPluginEventSystem(
          domEventName,
          eventSystemFlags,
          nativeEvent,
          null,
          targetContainer
        );
    }
  }
  function findInstanceBlockingEvent(nativeEvent) {
    nativeEvent = getEventTarget(nativeEvent);
    return findInstanceBlockingTarget(nativeEvent);
  }
  var return_targetInst = null;
  function findInstanceBlockingTarget(targetNode) {
    return_targetInst = null;
    targetNode = getClosestInstanceFromNode(targetNode);
    if (null !== targetNode) {
      var nearestMounted = getNearestMountedFiber(targetNode);
      if (null === nearestMounted) targetNode = null;
      else {
        var tag = nearestMounted.tag;
        if (13 === tag) {
          targetNode = getSuspenseInstanceFromFiber(nearestMounted);
          if (null !== targetNode) return targetNode;
          targetNode = null;
        } else if (3 === tag) {
          if (nearestMounted.stateNode.current.memoizedState.isDehydrated)
            return 3 === nearestMounted.tag ? nearestMounted.stateNode.containerInfo : null;
          targetNode = null;
        } else nearestMounted !== targetNode && (targetNode = null);
      }
    }
    return_targetInst = targetNode;
    return null;
  }
  function getEventPriority(domEventName) {
    switch (domEventName) {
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
        switch (getCurrentPriorityLevel()) {
          case ImmediatePriority:
            return 2;
          case UserBlockingPriority:
            return 8;
          case NormalPriority$1:
          case LowPriority:
            return 32;
          case IdlePriority:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var hasScheduledReplayAttempt = false, queuedFocus = null, queuedDrag = null, queuedMouse = null, queuedPointers = /* @__PURE__ */ new Map(), queuedPointerCaptures = /* @__PURE__ */ new Map(), queuedExplicitHydrationTargets = [], discreteReplayableEvents = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function clearIfContinuousEvent(domEventName, nativeEvent) {
    switch (domEventName) {
      case "focusin":
      case "focusout":
        queuedFocus = null;
        break;
      case "dragenter":
      case "dragleave":
        queuedDrag = null;
        break;
      case "mouseover":
      case "mouseout":
        queuedMouse = null;
        break;
      case "pointerover":
      case "pointerout":
        queuedPointers.delete(nativeEvent.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        queuedPointerCaptures.delete(nativeEvent.pointerId);
    }
  }
  function accumulateOrCreateContinuousQueuedReplayableEvent(existingQueuedEvent, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
    if (null === existingQueuedEvent || existingQueuedEvent.nativeEvent !== nativeEvent)
      return existingQueuedEvent = {
        blockedOn,
        domEventName,
        eventSystemFlags,
        nativeEvent,
        targetContainers: [targetContainer]
      }, null !== blockedOn && (blockedOn = getInstanceFromNode(blockedOn), null !== blockedOn && attemptContinuousHydration(blockedOn)), existingQueuedEvent;
    existingQueuedEvent.eventSystemFlags |= eventSystemFlags;
    blockedOn = existingQueuedEvent.targetContainers;
    null !== targetContainer && -1 === blockedOn.indexOf(targetContainer) && blockedOn.push(targetContainer);
    return existingQueuedEvent;
  }
  function queueIfContinuousEvent(blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
    switch (domEventName) {
      case "focusin":
        return queuedFocus = accumulateOrCreateContinuousQueuedReplayableEvent(
          queuedFocus,
          blockedOn,
          domEventName,
          eventSystemFlags,
          targetContainer,
          nativeEvent
        ), true;
      case "dragenter":
        return queuedDrag = accumulateOrCreateContinuousQueuedReplayableEvent(
          queuedDrag,
          blockedOn,
          domEventName,
          eventSystemFlags,
          targetContainer,
          nativeEvent
        ), true;
      case "mouseover":
        return queuedMouse = accumulateOrCreateContinuousQueuedReplayableEvent(
          queuedMouse,
          blockedOn,
          domEventName,
          eventSystemFlags,
          targetContainer,
          nativeEvent
        ), true;
      case "pointerover":
        var pointerId = nativeEvent.pointerId;
        queuedPointers.set(
          pointerId,
          accumulateOrCreateContinuousQueuedReplayableEvent(
            queuedPointers.get(pointerId) || null,
            blockedOn,
            domEventName,
            eventSystemFlags,
            targetContainer,
            nativeEvent
          )
        );
        return true;
      case "gotpointercapture":
        return pointerId = nativeEvent.pointerId, queuedPointerCaptures.set(
          pointerId,
          accumulateOrCreateContinuousQueuedReplayableEvent(
            queuedPointerCaptures.get(pointerId) || null,
            blockedOn,
            domEventName,
            eventSystemFlags,
            targetContainer,
            nativeEvent
          )
        ), true;
    }
    return false;
  }
  function attemptExplicitHydrationTarget(queuedTarget) {
    var targetInst = getClosestInstanceFromNode(queuedTarget.target);
    if (null !== targetInst) {
      var nearestMounted = getNearestMountedFiber(targetInst);
      if (null !== nearestMounted) {
        if (targetInst = nearestMounted.tag, 13 === targetInst) {
          if (targetInst = getSuspenseInstanceFromFiber(nearestMounted), null !== targetInst) {
            queuedTarget.blockedOn = targetInst;
            runWithPriority(queuedTarget.priority, function() {
              if (13 === nearestMounted.tag) {
                var lane = requestUpdateLane();
                lane = getBumpedLaneForHydrationByLane(lane);
                var root2 = enqueueConcurrentRenderForLane(nearestMounted, lane);
                null !== root2 && scheduleUpdateOnFiber(root2, nearestMounted, lane);
                markRetryLaneIfNotHydrated(nearestMounted, lane);
              }
            });
            return;
          }
        } else if (3 === targetInst && nearestMounted.stateNode.current.memoizedState.isDehydrated) {
          queuedTarget.blockedOn = 3 === nearestMounted.tag ? nearestMounted.stateNode.containerInfo : null;
          return;
        }
      }
    }
    queuedTarget.blockedOn = null;
  }
  function attemptReplayContinuousQueuedEvent(queuedEvent) {
    if (null !== queuedEvent.blockedOn) return false;
    for (var targetContainers = queuedEvent.targetContainers; 0 < targetContainers.length; ) {
      var nextBlockedOn = findInstanceBlockingEvent(queuedEvent.nativeEvent);
      if (null === nextBlockedOn) {
        nextBlockedOn = queuedEvent.nativeEvent;
        var nativeEventClone = new nextBlockedOn.constructor(
          nextBlockedOn.type,
          nextBlockedOn
        );
        currentReplayingEvent = nativeEventClone;
        nextBlockedOn.target.dispatchEvent(nativeEventClone);
        currentReplayingEvent = null;
      } else
        return targetContainers = getInstanceFromNode(nextBlockedOn), null !== targetContainers && attemptContinuousHydration(targetContainers), queuedEvent.blockedOn = nextBlockedOn, false;
      targetContainers.shift();
    }
    return true;
  }
  function attemptReplayContinuousQueuedEventInMap(queuedEvent, key, map) {
    attemptReplayContinuousQueuedEvent(queuedEvent) && map.delete(key);
  }
  function replayUnblockedEvents() {
    hasScheduledReplayAttempt = false;
    null !== queuedFocus && attemptReplayContinuousQueuedEvent(queuedFocus) && (queuedFocus = null);
    null !== queuedDrag && attemptReplayContinuousQueuedEvent(queuedDrag) && (queuedDrag = null);
    null !== queuedMouse && attemptReplayContinuousQueuedEvent(queuedMouse) && (queuedMouse = null);
    queuedPointers.forEach(attemptReplayContinuousQueuedEventInMap);
    queuedPointerCaptures.forEach(attemptReplayContinuousQueuedEventInMap);
  }
  function scheduleCallbackIfUnblocked(queuedEvent, unblocked) {
    queuedEvent.blockedOn === unblocked && (queuedEvent.blockedOn = null, hasScheduledReplayAttempt || (hasScheduledReplayAttempt = true, Scheduler.unstable_scheduleCallback(
      Scheduler.unstable_NormalPriority,
      replayUnblockedEvents
    )));
  }
  var lastScheduledReplayQueue = null;
  function scheduleReplayQueueIfNeeded(formReplayingQueue) {
    lastScheduledReplayQueue !== formReplayingQueue && (lastScheduledReplayQueue = formReplayingQueue, Scheduler.unstable_scheduleCallback(
      Scheduler.unstable_NormalPriority,
      function() {
        lastScheduledReplayQueue === formReplayingQueue && (lastScheduledReplayQueue = null);
        for (var i = 0; i < formReplayingQueue.length; i += 3) {
          var form = formReplayingQueue[i], submitterOrAction = formReplayingQueue[i + 1], formData = formReplayingQueue[i + 2];
          if ("function" !== typeof submitterOrAction)
            if (null === findInstanceBlockingTarget(submitterOrAction || form))
              continue;
            else break;
          var formInst = getInstanceFromNode(form);
          null !== formInst && (formReplayingQueue.splice(i, 3), i -= 3, startHostTransition(
            formInst,
            {
              pending: true,
              data: formData,
              method: form.method,
              action: submitterOrAction
            },
            submitterOrAction,
            formData
          ));
        }
      }
    ));
  }
  function retryIfBlockedOn(unblocked) {
    function unblock(queuedEvent) {
      return scheduleCallbackIfUnblocked(queuedEvent, unblocked);
    }
    null !== queuedFocus && scheduleCallbackIfUnblocked(queuedFocus, unblocked);
    null !== queuedDrag && scheduleCallbackIfUnblocked(queuedDrag, unblocked);
    null !== queuedMouse && scheduleCallbackIfUnblocked(queuedMouse, unblocked);
    queuedPointers.forEach(unblock);
    queuedPointerCaptures.forEach(unblock);
    for (var i = 0; i < queuedExplicitHydrationTargets.length; i++) {
      var queuedTarget = queuedExplicitHydrationTargets[i];
      queuedTarget.blockedOn === unblocked && (queuedTarget.blockedOn = null);
    }
    for (; 0 < queuedExplicitHydrationTargets.length && (i = queuedExplicitHydrationTargets[0], null === i.blockedOn); )
      attemptExplicitHydrationTarget(i), null === i.blockedOn && queuedExplicitHydrationTargets.shift();
    i = (unblocked.ownerDocument || unblocked).$$reactFormReplay;
    if (null != i)
      for (queuedTarget = 0; queuedTarget < i.length; queuedTarget += 3) {
        var form = i[queuedTarget], submitterOrAction = i[queuedTarget + 1], formProps = form[internalPropsKey] || null;
        if ("function" === typeof submitterOrAction)
          formProps || scheduleReplayQueueIfNeeded(i);
        else if (formProps) {
          var action = null;
          if (submitterOrAction && submitterOrAction.hasAttribute("formAction"))
            if (form = submitterOrAction, formProps = submitterOrAction[internalPropsKey] || null)
              action = formProps.formAction;
            else {
              if (null !== findInstanceBlockingTarget(form)) continue;
            }
          else action = formProps.action;
          "function" === typeof action ? i[queuedTarget + 1] = action : (i.splice(queuedTarget, 3), queuedTarget -= 3);
          scheduleReplayQueueIfNeeded(i);
        }
      }
  }
  function ReactDOMRoot(internalRoot) {
    this._internalRoot = internalRoot;
  }
  ReactDOMHydrationRoot.prototype.render = ReactDOMRoot.prototype.render = function(children) {
    var root2 = this._internalRoot;
    if (null === root2) throw Error(formatProdErrorMessage(409));
    var current = root2.current, lane = requestUpdateLane();
    updateContainerImpl(current, lane, children, root2, null, null);
  };
  ReactDOMHydrationRoot.prototype.unmount = ReactDOMRoot.prototype.unmount = function() {
    var root2 = this._internalRoot;
    if (null !== root2) {
      this._internalRoot = null;
      var container = root2.containerInfo;
      updateContainerImpl(root2.current, 2, null, root2, null, null);
      flushSyncWork$1();
      container[internalContainerInstanceKey] = null;
    }
  };
  function ReactDOMHydrationRoot(internalRoot) {
    this._internalRoot = internalRoot;
  }
  ReactDOMHydrationRoot.prototype.unstable_scheduleHydration = function(target) {
    if (target) {
      var updatePriority = resolveUpdatePriority();
      target = { blockedOn: null, target, priority: updatePriority };
      for (var i = 0; i < queuedExplicitHydrationTargets.length && 0 !== updatePriority && updatePriority < queuedExplicitHydrationTargets[i].priority; i++) ;
      queuedExplicitHydrationTargets.splice(i, 0, target);
      0 === i && attemptExplicitHydrationTarget(target);
    }
  };
  var isomorphicReactPackageVersion$jscomp$inline_1785 = React.version;
  if ("19.1.1" !== isomorphicReactPackageVersion$jscomp$inline_1785)
    throw Error(
      formatProdErrorMessage(
        527,
        isomorphicReactPackageVersion$jscomp$inline_1785,
        "19.1.1"
      )
    );
  ReactDOMSharedInternals.findDOMNode = function(componentOrElement) {
    var fiber = componentOrElement._reactInternals;
    if (void 0 === fiber) {
      if ("function" === typeof componentOrElement.render)
        throw Error(formatProdErrorMessage(188));
      componentOrElement = Object.keys(componentOrElement).join(",");
      throw Error(formatProdErrorMessage(268, componentOrElement));
    }
    componentOrElement = findCurrentFiberUsingSlowPath(fiber);
    componentOrElement = null !== componentOrElement ? findCurrentHostFiberImpl(componentOrElement) : null;
    componentOrElement = null === componentOrElement ? null : componentOrElement.stateNode;
    return componentOrElement;
  };
  var internals$jscomp$inline_2256 = {
    bundleType: 0,
    version: "19.1.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ReactSharedInternals,
    reconcilerVersion: "19.1.1"
  };
  if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
    var hook$jscomp$inline_2257 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!hook$jscomp$inline_2257.isDisabled && hook$jscomp$inline_2257.supportsFiber)
      try {
        rendererID = hook$jscomp$inline_2257.inject(
          internals$jscomp$inline_2256
        ), injectedHook = hook$jscomp$inline_2257;
      } catch (err) {
      }
  }
  reactDomClient_production.createRoot = function(container, options2) {
    if (!isValidContainer(container)) throw Error(formatProdErrorMessage(299));
    var isStrictMode = false, identifierPrefix = "", onUncaughtError = defaultOnUncaughtError, onCaughtError = defaultOnCaughtError, onRecoverableError = defaultOnRecoverableError, transitionCallbacks = null;
    null !== options2 && void 0 !== options2 && (true === options2.unstable_strictMode && (isStrictMode = true), void 0 !== options2.identifierPrefix && (identifierPrefix = options2.identifierPrefix), void 0 !== options2.onUncaughtError && (onUncaughtError = options2.onUncaughtError), void 0 !== options2.onCaughtError && (onCaughtError = options2.onCaughtError), void 0 !== options2.onRecoverableError && (onRecoverableError = options2.onRecoverableError), void 0 !== options2.unstable_transitionCallbacks && (transitionCallbacks = options2.unstable_transitionCallbacks));
    options2 = createFiberRoot(
      container,
      1,
      false,
      null,
      null,
      isStrictMode,
      identifierPrefix,
      onUncaughtError,
      onCaughtError,
      onRecoverableError,
      transitionCallbacks,
      null
    );
    container[internalContainerInstanceKey] = options2.current;
    listenToAllSupportedEvents(container);
    return new ReactDOMRoot(options2);
  };
  reactDomClient_production.hydrateRoot = function(container, initialChildren, options2) {
    if (!isValidContainer(container)) throw Error(formatProdErrorMessage(299));
    var isStrictMode = false, identifierPrefix = "", onUncaughtError = defaultOnUncaughtError, onCaughtError = defaultOnCaughtError, onRecoverableError = defaultOnRecoverableError, transitionCallbacks = null, formState = null;
    null !== options2 && void 0 !== options2 && (true === options2.unstable_strictMode && (isStrictMode = true), void 0 !== options2.identifierPrefix && (identifierPrefix = options2.identifierPrefix), void 0 !== options2.onUncaughtError && (onUncaughtError = options2.onUncaughtError), void 0 !== options2.onCaughtError && (onCaughtError = options2.onCaughtError), void 0 !== options2.onRecoverableError && (onRecoverableError = options2.onRecoverableError), void 0 !== options2.unstable_transitionCallbacks && (transitionCallbacks = options2.unstable_transitionCallbacks), void 0 !== options2.formState && (formState = options2.formState));
    initialChildren = createFiberRoot(
      container,
      1,
      true,
      initialChildren,
      null != options2 ? options2 : null,
      isStrictMode,
      identifierPrefix,
      onUncaughtError,
      onCaughtError,
      onRecoverableError,
      transitionCallbacks,
      formState
    );
    initialChildren.context = getContextForSubtree(null);
    options2 = initialChildren.current;
    isStrictMode = requestUpdateLane();
    isStrictMode = getBumpedLaneForHydrationByLane(isStrictMode);
    identifierPrefix = createUpdate(isStrictMode);
    identifierPrefix.callback = null;
    enqueueUpdate(options2, identifierPrefix, isStrictMode);
    options2 = isStrictMode;
    initialChildren.current.lanes = options2;
    markRootUpdated$1(initialChildren, options2);
    ensureRootIsScheduled(initialChildren);
    container[internalContainerInstanceKey] = initialChildren.current;
    listenToAllSupportedEvents(container);
    return new ReactDOMHydrationRoot(initialChildren);
  };
  reactDomClient_production.version = "19.1.1";
  return reactDomClient_production;
}
var hasRequiredClient;
function requireClient() {
  if (hasRequiredClient) return client.exports;
  hasRequiredClient = 1;
  function checkDCE() {
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
      return;
    }
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
    } catch (err) {
      console.error(err);
    }
  }
  {
    checkDCE();
    client.exports = requireReactDomClient_production();
  }
  return client.exports;
}
var clientExports = requireClient();
const DEFAULT_SETTINGS = {
  appearance: "system",
  launchAtLogin: false,
  keepAwake: true,
  instagramLeadMinutes: 10,
  missedPolicy: "post",
  defaultTimes: ["09:00", "12:30", "18:00", "21:00"],
  youtubeDefaultPrivacy: "public",
  youtubeDefaultCategory: "22",
  youtubeDefaultMode: "native",
  youtubeMadeForKids: false,
  instagramShareToFeed: true,
  graphApiVersion: "v24.0",
  snippets: [],
  paused: false,
  notifications: true,
  libraryFolder: null,
  libraryColumns: 5
};
const LIBRARY_COLUMNS = { min: 2, max: 12 };
const YOUTUBE_CATEGORIES = [
  { id: "1", name: "Film & Animation" },
  { id: "2", name: "Autos & Vehicles" },
  { id: "10", name: "Music" },
  { id: "15", name: "Pets & Animals" },
  { id: "17", name: "Sports" },
  { id: "19", name: "Travel & Events" },
  { id: "20", name: "Gaming" },
  { id: "22", name: "People & Blogs" },
  { id: "23", name: "Comedy" },
  { id: "24", name: "Entertainment" },
  { id: "25", name: "News & Politics" },
  { id: "26", name: "Howto & Style" },
  { id: "27", name: "Education" },
  { id: "28", name: "Science & Technology" },
  { id: "29", name: "Nonprofits & Activism" }
];
const media = (over = {}) => ({
  brand: "isom",
  isQuickTime: false,
  durationSec: 27.4,
  width: 1080,
  height: 1920,
  rotation: 0,
  videoCodec: "avc1",
  audioCodec: "mp4a",
  audioSampleRate: 48e3,
  audioChannels: 2,
  fps: 30,
  bitrate: 8e6,
  fastStart: true,
  hasEditList: false,
  isFragmented: false,
  sizeBytes: 274e5,
  ...over
});
const video = (name, i, over = {}) => ({
  fileName: name,
  originalPath: `/Users/max/Movies/${name}`,
  libraryPath: `/demo/clip${i % 3 + 1}.mp4`,
  thumbnailPath: `/demo/thumb${i % 3 + 1}.jpg`,
  sizeBytes: media(over).sizeBytes,
  media: media(over)
});
function hoursFromNow(h, minute = 0) {
  const d = new Date(Date.now() + h * 36e5);
  d.setMinutes(minute, 0, 0);
  return d.toISOString();
}
function post(i, name, at, ig, yt, caption, title) {
  return {
    id: `demo-${i}`,
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    scheduledAt: at,
    video: video(name, i),
    instagram: { enabled: true, state: "scheduled", attempts: 0, log: [], caption, shareToFeed: true, coverOffsetMs: null, ...ig },
    youtube: {
      enabled: true,
      state: "scheduled",
      attempts: 0,
      log: [],
      title,
      description: caption,
      tags: ["shorts"],
      privacy: "public",
      madeForKids: false,
      categoryId: "22",
      mode: "native",
      ...yt
    }
  };
}
const settings = { ...DEFAULT_SETTINGS, snippets: [{ id: "s1", name: "Core tags", text: "#reels #creator #fyp" }, { id: "s2", name: "Link in bio", text: "Full video → link in bio 🔗" }] };
const day = (n) => {
  const d = new Date(Date.now() - n * 864e5);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const stat = (id, title, views, daysAgo, thumb) => ({
  id,
  title,
  views,
  likes: Math.round(views * 0.06),
  comments: Math.round(views * 4e-3),
  publishedAt: new Date(Date.now() - daysAgo * 864e5).toISOString(),
  thumbnailUrl: `/demo/thumb${thumb}.jpg`,
  url: "https://example.com"
});
const igTop = [stat("i1", "5am routine that actually stuck ☀️", 412300, 9, 1), stat("i2", "Desk setup tour 2026 🖥️", 188900, 21, 2), stat("i3", "Latte art in slow motion ☕️", 96400, 3, 3)];
const ytTop = [stat("y1", "My 5am routine that actually stuck ☀️", 1204e3, 9, 1), stat("y2", "Golden hour in Shibuya", 342500, 30, 3), stat("y3", "Desk setup tour 2026 🖥️", 120200, 21, 2)];
let state = {
  version: "1.0.0",
  analytics: { refreshing: false, instagram: {}, youtube: {}, errors: {} },
  insights: {
    refreshing: false,
    errors: {},
    history: Array.from({ length: 30 }, (_, i) => ({
      day: day(29 - i),
      values: { "instagram:1784": 148e4 + i * 9800 + i % 4 * 2100, "instagram:1785": 21e4 + i * 2400, "youtube:UC1": 39e5 + i * 31e3 + i % 3 * 7e3 }
    })),
    accounts: {
      "instagram:1784": { platform: "instagram", accountId: "1784", fetchedAt: (/* @__PURE__ */ new Date()).toISOString(), totalViews: 1772400, followers: 48210, postCount: 212, countedPosts: 212, top: igTop, recent: igTop },
      "instagram:1785": { platform: "instagram", accountId: "1785", fetchedAt: (/* @__PURE__ */ new Date()).toISOString(), totalViews: 282e3, followers: 6900, postCount: 41, countedPosts: 41, top: igTop.slice(1), recent: igTop.slice(1) },
      "youtube:UC1": { platform: "youtube", accountId: "UC1", fetchedAt: (/* @__PURE__ */ new Date()).toISOString(), totalViews: 483e4, followers: 61400, postCount: 148, countedPosts: 148, top: ytTop, recent: ytTop }
    }
  },
  settings,
  accounts: {
    instagram: [
      { id: "1784", username: "max.creates", pageName: "Max Creates" },
      { id: "1785", username: "max.cooks", pageName: "Max Cooks" }
    ],
    youtube: [{ id: "UC1", channelTitle: "Max Creates", canComment: true }],
    instagramAppId: "123",
    youtubeClientId: "x.apps.googleusercontent.com",
    youtubeHasSecret: true,
    youtubeQuotaUsedToday: 3200
  },
  posts: [
    post(1, "morning-routine-v3.mp4", hoursFromNow(1, 30), { state: "ready" }, { state: "scheduled_remote", url: "https://youtube.com" }, "My 5am routine that actually stuck ☀️ Save this for tomorrow morning.\n\n#morningroutine #productivity #habits", "My 5am routine that actually stuck ☀️"),
    post(2, "desk-setup-tour.mp4", hoursFromNow(4), { state: "uploading", progress: 0.62 }, { state: "uploading", progress: 0.38 }, "Desk setup tour 2026 — everything linked in bio 🖥️ #desksetup #workspace", "Desk setup tour 2026 🖥️"),
    post(3, "coffee-art-slowmo.mp4", hoursFromNow(26), {}, {}, "Latte art in slow motion never gets old ☕️ #coffee #latteart", "Latte art in slow motion ☕️"),
    post(4, "city-walk-tokyo.mp4", hoursFromNow(50), {}, { enabled: false }, "Golden hour in Shibuya 🌆 #tokyo #travel", "Golden hour in Shibuya"),
    post(5, "gym-progress.mp4", hoursFromNow(74), { enabled: false }, {}, "6 months of training in 30 seconds 💪", "6 months of training in 30 seconds 💪"),
    post(6, "recipe-pasta.mp4", hoursFromNow(122), {}, {}, "15-minute garlic pasta 🍝 #recipe #pasta", "15-minute garlic pasta 🍝"),
    post(7, "studio-vlog-12.mp4", hoursFromNow(-20), { state: "published", url: "https://instagram.com", publishedAt: hoursFromNow(-20) }, { state: "published", url: "https://youtube.com", publishedAt: hoursFromNow(-20), comments: [{ text: "Full studio tour drops Friday 🎧", state: "posted", postedAt: hoursFromNow(-20) }] }, "Studio vlog #12 🎙️", "Studio vlog #12 🎙️"),
    post(8, "sunset-drone.mp4", hoursFromNow(-44), { state: "failed", error: "Instagram could not process this video (ERROR). Check the format: H.264, AAC audio, 23–60 fps." }, { state: "published", url: "https://youtube.com", publishedAt: hoursFromNow(-44) }, "Sunset from 120m up 🚁", "Sunset from 120m up 🚁"),
    post(9, "q-and-a.mp4", hoursFromNow(-70), { state: "published", url: "https://instagram.com", publishedAt: hoursFromNow(-70) }, { enabled: false }, "Answering your questions 💬", "Q&A")
  ]
};
const listeners = /* @__PURE__ */ new Set();
const emit = () => listeners.forEach((l) => l(structuredClone(state)));
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));
const mockApi = {
  async getState() {
    return structuredClone(state);
  },
  onState(cb) {
    listeners.add(cb);
    return () => listeners.delete(cb);
  },
  onProgress() {
    return () => void 0;
  },
  onNavigate() {
    return () => void 0;
  },
  async pickVideos() {
    await delay();
    return [
      { ok: true, video: { ...video("new-reel-01.mp4", 0), thumbnailPath: void 0 } },
      { ok: true, video: { ...video("new-reel-02.mp4", 1), thumbnailPath: void 0 } },
      { ok: true, video: { ...video("landscape-clip.mp4", 2, { width: 1920, height: 1080, durationSec: 212 }), thumbnailPath: void 0 } }
    ];
  },
  async importFiles() {
    return this.pickVideos();
  },
  async saveThumbnail() {
    return void 0;
  },
  async savePost(input) {
    await delay();
    const p = post(Date.now(), input.video.fileName, input.scheduledAt, { ...input.instagram, state: input.schedule ? "scheduled" : "draft" }, { ...input.youtube, comments: input.youtube.comments?.map((text) => ({ text, state: "pending" })), state: input.schedule ? "scheduled" : "draft" }, input.instagram.caption, input.youtube.title);
    p.video = input.video;
    state = { ...state, posts: [...state.posts.filter((x) => x.id !== input.id), p] };
    emit();
    return p;
  },
  async savePosts(inputs) {
    const out = [];
    for (const i of inputs) out.push(await this.savePost(i));
    return out;
  },
  async deletePost(id) {
    state = { ...state, posts: state.posts.filter((p) => p.id !== id) };
    emit();
  },
  async postAction(id) {
    return state.posts.find((p) => p.id === id);
  },
  async reschedule(id, iso) {
    state = { ...state, posts: state.posts.map((p) => p.id === id ? { ...p, scheduledAt: iso } : p) };
    emit();
    return state.posts.find((p) => p.id === id);
  },
  async updateSettings(patch) {
    state = { ...state, settings: { ...state.settings, ...patch } };
    emit();
    return state.settings;
  },
  async instagramConnect() {
    await delay(800);
    return [
      { pageId: "1", pageName: "Max Creates", igUserId: "1784", username: "max.creates", connected: true },
      { pageId: "2", pageName: "Max Cooks", igUserId: "1785", username: "max.cooks", connected: true },
      { pageId: "3", pageName: "Max Travels", igUserId: "1786", username: "max.travels", connected: false }
    ];
  },
  async instagramChoose() {
    return state.accounts.instagram;
  },
  async instagramDisconnect(id) {
    state = { ...state, accounts: { ...state.accounts, instagram: state.accounts.instagram.filter((a) => a.id !== id) } };
    emit();
  },
  async instagramLimit() {
    return { used: 4, total: 100 };
  },
  async youtubeConnect() {
    await delay(1500);
    return state.accounts.youtube[0];
  },
  async youtubeDisconnect(id) {
    state = { ...state, accounts: { ...state.accounts, youtube: state.accounts.youtube.filter((a) => a.id !== id) } };
    emit();
  },
  async replayFind() {
    return { found: true, name: "morning-routine-v3.mp4", source: "cadence" };
  },
  async replayPick() {
    return { found: true, name: "picked.mp4", source: "picked" };
  },
  async replayForget() {
  },
  replayUrl() {
    return "/demo/clip1.mp4";
  },
  async pickYouTubeThumbnail() {
    await delay();
    return { path: "/demo/ytthumb.jpg", width: 1280, height: 720, sizeBytes: 412e3 };
  },
  async youtubeThumbnailFromFile() {
    return { path: "/demo/ytthumb.jpg", width: 1280, height: 720, sizeBytes: 412e3 };
  },
  async importPaths(paths) {
    return paths.map((path,i)=>({ok:true,video:{...video(path.split("/").pop(),i),originalPath:path}}));
  },
  async latestLibraryMp4(){
    const {videos}=await this.listFolder();
    const file=videos.find(v=>/\.mp4$/i.test(v.name));
    return file?{path:file.path,size:file.sizeBytes,mtimeMs:file.mtimeMs}:null;
  },
  async listFolder() {
    const names = ["morning-routine-v3.mp4", "desk-setup-tour.mp4", "coffee-art-slowmo.mp4", "city-walk-tokyo.mp4", "gym-progress.mp4", "Raw/landscape-vlog.mp4"];
    return {
      folder: state.settings.libraryFolder ?? "/Users/max/Movies/Exports",
      exists: true,
      truncated: false,
      scannedAt: (/* @__PURE__ */ new Date()).toISOString(),
      videos: names.map((n, i) => ({
        path: `/Users/max/Movies/Exports/${n}`,
        relPath: n,
        name: n.split("/").pop(),
        sizeBytes: 2e7 + i * 3e6,
        mtimeMs: Date.now() - i * 864e5,
        media: media(n.includes("landscape") ? { width: 1920, height: 1080, durationSec: 212 } : { durationSec: 12 + i * 7 }),
        thumbUrl: `/demo/thumb${i % 3 + 1}.jpg`
      }))
    };
  },
  async chooseFolder() {
    state = { ...state, settings: { ...state.settings, libraryFolder: "/Users/max/Movies/Exports" } };
    emit();
    return this.listFolder();
  },
  async saveFolderThumb() {
    return void 0;
  },
  onFolderChanged() {
    return () => void 0;
  },
  folderUrl(rel) {
    return `/demo/clip${rel.length % 3 + 1}.mp4`;
  },
  async refreshAnalytics() {
    return state.analytics;
  },
  async retention() {
    return Array.from({ length: 100 }, (_, i) => ({ at: (i + 1) / 100, watch: Math.max(0.2, 1.05 - i * 6e-3 - (i < 5 ? 0.1 : 0)), relative: 0.62 }));
  },
  async refreshInsights() {
    await delay(900);
    return state.insights;
  },
  async openExternal(url) {
    window.open(url, "_blank");
  },
  async reveal() {
  },
  async openDataFolder() {
  },
  platform: "darwin",
  mediaUrl(path) {
    return path;
  }
};
const api = typeof window !== "undefined" && window.cadence ? window.cadence : mockApi;
const isDemo = typeof window !== "undefined" && !window.cadence;
const Ctx$1 = reactExports.createContext(null);
function useApp() {
  return reactExports.useContext(Ctx$1);
}
function progressKey(postId, platform) {
  return `${postId}:${platform}`;
}
function checkMetricRefresh(snap, route, attempts, now) {
  if (!snap || document.hidden || navigator.onLine === false) return;
  const accounts = ["instagram", "youtube"].flatMap(platform =>
    snap.accounts[platform].map(account => ({ platform, id: account.id })));
  if (!accounts.length) return;
  const detailed = route === "overview" || route === "analytics";
  if (!detailed && !["views", "today", "calendar"].includes(route)) return;

  function due(kind, interval, getData) {
    if (attempts[kind] && now - attempts[kind] < interval) return false;
    return accounts.some(account => {
      const fetched = Date.parse(getData(account)?.fetchedAt);
      return !Number.isFinite(fetched) || now - fetched >= interval;
    });
  }
  if (snap.insights.refreshing || snap.analytics.refreshing) return;
  if (due("insights", 5 * 60000, a => snap.insights.accounts[accountKey(a.platform, a.id)])) {
    attempts.insights = now;
    void api.refreshInsights().catch(() => {});
  } else if (detailed && due("analytics", 30 * 60000, a => snap.analytics[a.platform][a.id])) {
    attempts.analytics = now;
    void api.refreshAnalytics().catch(() => {});
  }
}
function AppProvider({ children }) {
  const [snap, setSnap] = reactExports.useState(null);
  const [progress, setProgress] = reactExports.useState({});
  const [route, setRoute] = reactExports.useState("queue");
  const [composeRequest, setComposeRequest] = reactExports.useState(null);
  const [highlight, setHighlight] = reactExports.useState(null);
  const [guideAnchor, setGuideAnchor] = reactExports.useState(null);
  const [now, setNow] = reactExports.useState(Date.now());
  const attempts = reactExports.useRef({});
  reactExports.useEffect(() => {
    const check = () => checkMetricRefresh(snap, route, attempts.current, Date.now());
    check();
    window.addEventListener("focus", check);
    window.addEventListener("online", check);
    document.addEventListener("visibilitychange", check);
    return () => {
      window.removeEventListener("focus", check);
      window.removeEventListener("online", check);
      document.removeEventListener("visibilitychange", check);
    };
  }, [snap, route, now]);
  reactExports.useEffect(() => {
    let alive = true;
    api.getState().then((s) => {
      if (!alive) return;
      setSnap(s);
      if (!s.accounts.instagram.length && !s.accounts.youtube.length) setRoute("accounts");
      else if (!s.posts.length) setRoute("compose");
    });
    const offState = api.onState((s) => setSnap(s));
    const offProg = api.onProgress((e) => setProgress((p) => ({ ...p, [progressKey(e.postId, e.platform)]: e.progress })));
    const offNav = api.onNavigate((r) => {
      if (r.startsWith("post:")) {
        setHighlight(r.slice(5));
        setRoute("queue");
      } else if (r === "import") {
        setComposeRequest({ pick: true, nonce:++composeSequence });
        setRoute("compose");
      } else {
        if(r==="compose")setComposeRequest({latest:true,nonce:++composeSequence});
        setRoute(r);
      }
    });
    const t = setInterval(() => setNow(Date.now()), 15e3);
    return () => {
      alive = false;
      offState();
      offProg();
      offNav();
      clearInterval(t);
    };
  }, []);
  reactExports.useEffect(() => {
    if (!snap) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const mode = snap.settings.appearance;
      const dark = mode === "dark" || mode === "system" && mq.matches;
      document.documentElement.dataset.theme = ["prism", "midnight", "neon", "gold", "glacier", "matrix", "darkroom", "newyork", "glass", "onair"].includes(mode) ? mode : dark ? "dark" : "light";
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [snap?.settings.appearance]);
  const go = (r,opts)=>{
    const apply=()=>{
    if(r==="compose")setComposeRequest({...opts?.compose,latest:!opts?.compose,nonce:++composeSequence});
    setHighlight(opts?.highlight ?? null);
    setGuideAnchor(opts?.guideAnchor ?? null);
    setRoute(r);
    };
    if(r!==route&&snap?.settings.appearance==="onair")changeAirPage(apply);else apply();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Ctx$1.Provider, { value: { snap, progress, route, go, composeRequest, highlight, guideAnchor, now }, children });
}
function Svg({ size = 18, children, ...rest }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, ...rest, children });
}
const Icon = {
  Compose: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 20h9" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" })
  ] }),
  Queue: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 6h13M8 12h13M8 18h13" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "3.5", cy: "6", r: "1" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "3.5", cy: "12", r: "1" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "3.5", cy: "18", r: "1" })
  ] }),
  Calendar: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "4.5", width: "18", height: "16.5", rx: "3" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 9.5h18M8 2.5v4M16 2.5v4" })
  ] }),
  History: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 12a9 9 0 1 0 3-6.7L3 8" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 3v5h5M12 7v5l3 2" })
  ] }),
  Accounts: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "9", cy: "8", r: "4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 21a7 7 0 0 1 14 0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M17 11a3.5 3.5 0 1 0-1.5-6.7M22 21a6 6 0 0 0-4-5.7" })
  ] }),
  Settings: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "3" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" })
  ] }),
  Guide: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 19.5V5a2 2 0 0 1 2-2h14v15H6a2 2 0 0 0-2 2Zm0 0A2 2 0 0 0 6 22h14" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 7h7M9 11h5" })
  ] }),
  Upload: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 16V4M7 9l5-5 5 5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20 16v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3" })
  ] }),
  Image: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "4", width: "18", height: "16", rx: "3" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "9", cy: "10", r: "1.8" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m4 18 5-5 4 4 2.5-2.5L20 19" })
  ] }),
  GridMany: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3.5", y: "3.5", width: "4.5", height: "4.5", rx: "1" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "9.75", y: "3.5", width: "4.5", height: "4.5", rx: "1" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "16", y: "3.5", width: "4.5", height: "4.5", rx: "1" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3.5", y: "9.75", width: "4.5", height: "4.5", rx: "1" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "9.75", y: "9.75", width: "4.5", height: "4.5", rx: "1" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "16", y: "9.75", width: "4.5", height: "4.5", rx: "1" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3.5", y: "16", width: "4.5", height: "4.5", rx: "1" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "9.75", y: "16", width: "4.5", height: "4.5", rx: "1" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "16", y: "16", width: "4.5", height: "4.5", rx: "1" })
  ] }),
  GridFew: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3.5", y: "3.5", width: "7.5", height: "7.5", rx: "1.5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "13", y: "3.5", width: "7.5", height: "7.5", rx: "1.5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3.5", y: "13", width: "7.5", height: "7.5", rx: "1.5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "13", y: "13", width: "7.5", height: "7.5", rx: "1.5" })
  ] }),
  Plus: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(Svg, { ...p, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 5v14M5 12h14" }) }),
  X: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(Svg, { ...p, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18 6 6 18M6 6l12 12" }) }),
  Check: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(Svg, { ...p, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m5 12.5 4.5 4.5L19 7.5" }) }),
  Alert: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 9v4M12 17h.01" })
  ] }),
  Error: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "9" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M15 9l-6 6M9 9l6 6" })
  ] }),
  Clock: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "9" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 7v5l3 2" })
  ] }),
  Send: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m22 2-7 20-4-9-9-4Z" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M22 2 11 13" })
  ] }),
  Trash: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(Svg, { ...p, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" }) }),
  Edit: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4Z" })
  ] }),
  More: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "5", cy: "12", r: "1" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "1" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "19", cy: "12", r: "1" })
  ] }),
  External: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(Svg, { ...p, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }) }),
  ChevronLeft: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(Svg, { ...p, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m15 18-6-6 6-6" }) }),
  ChevronRight: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(Svg, { ...p, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m9 18 6-6-6-6" }) }),
  ChevronDown: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(Svg, { ...p, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m6 9 6 6 6-6" }) }),
  Retry: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 12a9 9 0 1 1-3-6.7L21 8" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 3v5h-5" })
  ] }),
  Pause: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "6", y: "4", width: "4", height: "16", rx: "1" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "14", y: "4", width: "4", height: "16", rx: "1" })
  ] }),
  Play: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(Svg, { ...p, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M7 4.5v15a1 1 0 0 0 1.5.86l12.3-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z", fill: "currentColor", stroke: "none" }) }),
  Volume: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M11 5 6 9H2v6h4l5 4Z" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" })
  ] }),
  Mute: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M11 5 6 9H2v6h4l5 4Z" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m22 9-6 6M16 9l6 6" })
  ] }),
  Heart: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(Svg, { ...p, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z" }) }),
  Comment: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(Svg, { ...p, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5Z" }) }),
  Share: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(Svg, { ...p, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m22 2-7 20-4-9-9-4Z" }) }),
  ThumbUp: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(Svg, { ...p, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M7 10v11M15 5.9 14 10h5.8a2 2 0 0 1 2 2.3l-1.4 7A2 2 0 0 1 18.4 21H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h3l4-8a3 3 0 0 1 4 3.9Z" }) }),
  Film: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "3", width: "18", height: "18", rx: "3" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M7 3v18M17 3v18M3 8h4M3 16h4M17 8h4M17 16h4" })
  ] }),
  Sparkle: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z" })
  ] }),
  Folder: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(Svg, { ...p, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" }) }),
  Link: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" })
  ] }),
  Lock: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "4", y: "11", width: "16", height: "10", rx: "2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" })
  ] }),
  Wand: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(Svg, { ...p, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m15 4 1 2 2 1-2 1-1 2-1-2-2-1 2-1ZM4 20 15 9" }) }),
  Library: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "3", width: "7.5", height: "7.5", rx: "2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "13.5", y: "3", width: "7.5", height: "7.5", rx: "2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "13.5", width: "7.5", height: "7.5", rx: "2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M15.5 14.5v5l4-2.5Z" })
  ] }),
  Eye: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "3" })
  ] }),
  Chart: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(Svg, { ...p, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 20V10M10 20V4M16 20v-7M22 20H2" }) }),
  Home: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(Svg, { ...p, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1Z" }) }),
  Search: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "11", cy: "11", r: "7" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m20 20-3.5-3.5" })
  ] }),
  Users: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "9", cy: "8", r: "3.5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5" })
  ] }),
  TrendUp: (p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Svg, { ...p, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m3 17 6-6 4 4 8-8" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M15 7h6v6" })
  ] })
};
function InstagramMark({ size = 18 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: size, height: size, viewBox: "0 0 24 24", "aria-label": "Instagram", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("radialGradient", { id: "igg", cx: "30%", cy: "107%", r: "150%", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0", stopColor: "#fdf497" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0.05", stopColor: "#fdf497" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0.45", stopColor: "#fd5949" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0.6", stopColor: "#d6249f" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0.9", stopColor: "#285AEB" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "2", y: "2", width: "20", height: "20", rx: "6", fill: "url(#igg)" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "6.5", y: "6.5", width: "11", height: "11", rx: "5.5", fill: "none", stroke: "#fff", strokeWidth: "1.8" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "17.2", cy: "6.8", r: "1.1", fill: "#fff" })
  ] });
}
function YouTubeMark({ size = 18 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: size, height: size, viewBox: "0 0 24 24", "aria-label": "YouTube", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "1.5", y: "4.5", width: "21", height: "15", rx: "4.5", fill: "#FF0033" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M10 8.8v6.4l5.5-3.2Z", fill: "#fff" })
  ] });
}
function Logo({ size = 30 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: size, height: size, viewBox: "0 0 32 32", "aria-label": "Cadence", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "32", height: "32", rx: "9", fill: "#000000" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 19.5v-7M13 22v-12M17 20v-8M21 17.5v-3", stroke: "#fff", strokeWidth: "2.4", strokeLinecap: "round" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "24.5", cy: "16", r: "1.4", fill: "#fff" })
  ] });
}
var reactDomExports = requireReactDom();
function cx(...xs) {
  return xs.filter(Boolean).join(" ");
}
function startOfDay(d) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}
function addDays(d, n) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}
function sameDay$1(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}
function dayLabel(d, now = /* @__PURE__ */ new Date()) {
  if (sameDay$1(d, now)) return "Today";
  if (sameDay$1(d, addDays(now, 1))) return "Tomorrow";
  if (sameDay$1(d, addDays(now, -1))) return "Yesterday";
  const sameYear = d.getFullYear() === now.getFullYear();
  return d.toLocaleDateString(void 0, { weekday: "long", month: "long", day: "numeric", ...sameYear ? {} : { year: "numeric" } });
}
function timeLabel(d) {
  return d.toLocaleTimeString(void 0, { hour: "numeric", minute: "2-digit" });
}
function shortDateTime(d, now = /* @__PURE__ */ new Date()) {
  const day2 = dayLabel(d, now);
  return `${day2.length > 12 ? d.toLocaleDateString(void 0, { weekday: "short", month: "short", day: "numeric" }) : day2}, ${timeLabel(d)}`;
}
function relative(target, now = Date.now()) {
  const diff = target - now;
  const abs = Math.abs(diff);
  const min = Math.round(abs / 6e4);
  let s;
  if (min < 1) s = "less than a minute";
  else if (min < 60) s = `${min} min`;
  else if (min < 60 * 24) {
    const h = Math.floor(min / 60);
    const m = min % 60;
    s = m ? `${h}h ${m}m` : `${h}h`;
  } else {
    const d = Math.floor(min / 1440);
    const h = Math.round(min % 1440 / 60);
    s = h ? `${d}d ${h}h` : `${d}d`;
  }
  return diff >= 0 ? `in ${s}` : `${s} ago`;
}
function atTime(day2, hhmm2) {
  const [h, m] = hhmm2.split(":").map(Number);
  const d = new Date(day2);
  d.setHours(h || 0, m || 0, 0, 0);
  return d;
}
function hhmm(d) {
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
function formatHHMM(v) {
  return timeLabel(atTime(/* @__PURE__ */ new Date(), v));
}
function timezoneName() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const short2 = new Intl.DateTimeFormat(void 0, { timeZoneName: "short" }).formatToParts(/* @__PURE__ */ new Date()).find((p) => p.type === "timeZoneName")?.value;
    return short2 ? `${tz.replace(/_/g, " ")} (${short2})` : tz;
  } catch {
    return "local time";
  }
}
function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function captureFrame(src, atSec, width = 360) {
  return new Promise((resolve, reject) => {
    const v = document.createElement("video");
    v.muted = true;
    v.preload = "auto";
    v.playsInline = true;
    v.crossOrigin = "anonymous";
    v.src = src;
    const fail = () => reject(new Error("Could not read a frame from the video."));
    const timer = setTimeout(fail, 15e3);
    v.addEventListener("error", () => {
      clearTimeout(timer);
      fail();
    });
    v.addEventListener("loadedmetadata", () => {
      v.currentTime = Math.min(Math.max(0, atSec), Math.max(0, v.duration - 0.1));
    });
    v.addEventListener("seeked", () => {
      try {
        const ratio = v.videoHeight / v.videoWidth || 16 / 9;
        const c = document.createElement("canvas");
        c.width = width;
        c.height = Math.round(width * ratio);
        c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
        clearTimeout(timer);
        resolve(c.toDataURL("image/jpeg", 0.82));
      } catch (e) {
        clearTimeout(timer);
        reject(e);
      }
      v.removeAttribute("src");
      v.load();
    });
  });
}
function firstLine(text) {
  return (text.split("\n").find((l) => l.trim()) ?? "").replace(/#[\p{L}\p{N}_]+/gu, "").trim();
}
function parseTags(s) {
  return s.split(",").map((t) => t.trim().replace(/^#/, "")).filter(Boolean);
}
function accountLabel(accounts, platform, id) {
  if (platform === "instagram") {
    const a = accounts.instagram.find((x) => x.id === id);
    return a ? `@${a.username}` : "";
  }
  return accounts.youtube.find((x) => x.id === id)?.channelTitle ?? "";
}
function Switch({ on, onChange, label, disabled }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", role: "switch", "aria-checked": on, "aria-label": label, disabled, className: cx("switch", on && "on"), onClick: () => onChange(!on) });
}
function Segmented({
  value,
  options,
  onChange,
  full: full2
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cx("segmented", full2 && "full"), role: "radiogroup", children: options.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", role: "radio", "aria-checked": o.value === value, className: cx(o.value === value && "on"), onClick: () => onChange(o.value), children: o.label }, o.value)) });
}
function ToggleRow({ title, desc, on, onChange }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "toggle-row", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "title", children: title }),
      desc && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "desc", children: desc })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on, onChange, label: typeof title === "string" ? title : void 0 })
  ] });
}
function Avatar({ src, name, size = 28 }) {
  const [broken, setBroken] = reactExports.useState(false);
  const initials = (name ?? "?").replace(/^@/, "").slice(0, 1).toUpperCase();
  if (src && !broken) return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { className: "avatar", src, width: size, height: size, style: { width: size, height: size }, onError: () => setBroken(true), alt: "" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "avatar", style: { width: size, height: size, fontSize: size * 0.42, background: "var(--brand)" }, children: initials });
}
function Progress({ value, indeterminate }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cx("progress", indeterminate && "indeterminate"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: `${Math.round((value ?? 0) * 100)}%` } }) });
}
function Popover({
  anchor,
  open,
  onClose,
  children,
  align = "start",
  className
}) {
  const ref = reactExports.useRef(null);
  const [pos, setPos] = reactExports.useState(null);
  reactExports.useLayoutEffect(() => {
    if (!open || !anchor) return;
    const place = () => {
      const r = anchor.getBoundingClientRect();
      const el = ref.current;
      const w = el?.offsetWidth ?? 220;
      const h = el?.offsetHeight ?? 200;
      let left = align === "end" ? r.right - w : r.left;
      let top = r.bottom + 6;
      if (top + h > window.innerHeight - 10) top = Math.max(10, r.top - h - 6);
      left = Math.min(Math.max(10, left), window.innerWidth - w - 10);
      setPos({ top, left });
    };
    place();
    const id = requestAnimationFrame(place);
    window.addEventListener("resize", place);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", place);
    };
  }, [open, anchor, align]);
  reactExports.useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (ref.current?.contains(e.target) || anchor?.contains(e.target)) return;
      onClose();
    };
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, anchor]);
  if (!open) return null;
  return reactDomExports.createPortal(
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className: cx("popover", className), style: { top: pos?.top ?? -9999, left: pos?.left ?? -9999 }, children }),
    document.body
  );
}
function MenuButton({ items, label = "More" }) {
  const [open, setOpen] = reactExports.useState(false);
  const btn = reactExports.useRef(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { ref: btn, className: "btn ghost icon sm", "aria-label": label, onClick: () => setOpen((o) => !o), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.More, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Popover, { anchor: btn.current, open, onClose: () => setOpen(false), align: "end", children: items.map(
      (it, i) => it.separator ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "menu-sep" }, i) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          className: cx("menu-item", it.danger && "danger"),
          disabled: it.disabled,
          onClick: () => {
            setOpen(false);
            it.onClick?.();
          },
          children: [
            it.icon,
            it.label
          ]
        },
        i
      )
    ) })
  ] });
}
function Modal({ open, onClose, children, width }) {
  reactExports.useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return reactDomExports.createPortal(
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "modal-backdrop", onMouseDown: (e) => e.target === e.currentTarget && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "modal", style: width ? { width: `min(${width}px, calc(100vw - 40px))` } : void 0, role: "dialog", "aria-modal": true, children }) }),
    document.body
  );
}
const Ctx = reactExports.createContext({ toast: () => void 0, confirm: async () => false });
function useFeedback() {
  return reactExports.useContext(Ctx);
}
function FeedbackProvider({ children }) {
  const [toasts, setToasts] = reactExports.useState([]);
  const [confirmState, setConfirm] = reactExports.useState(null);
  const nextId = reactExports.useRef(1);
  const toast = reactExports.useCallback((kind, text, action) => {
    const id = nextId.current++;
    setToasts((t) => [...t.slice(-3), { id, kind, text, action }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), kind === "err" ? 7e3 : 4200);
  }, []);
  const confirm = reactExports.useCallback((opts) => new Promise((resolve) => setConfirm({ ...opts, resolve })), []);
  const close = (v) => {
    confirmState?.resolve(v);
    setConfirm(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Ctx.Provider, { value: { toast, confirm }, children: [
    children,
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "toasts", children: toasts.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cx("toast", t.kind), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ti", children: t.kind === "ok" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Check, { size: 16 }) : t.kind === "err" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Alert, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Sparkle, { size: 16 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grow selectable", children: t.text }),
      t.action && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn sm", onClick: t.action.run, children: t.action.label })
    ] }, t.id)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, { open: !!confirmState, onClose: () => close(false), width: 420, children: confirmState && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: confirmState.title }),
      confirmState.body && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "muted", children: confirmState.body }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "actions", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn", onClick: () => close(false), children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: cx("btn", confirmState.danger ? "danger solid" : "primary"), onClick: () => close(true), autoFocus: true, children: confirmState.confirm ?? "OK" })
      ] })
    ] }) })
  ] });
}
function Spinner() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "spinner" });
}
const accountKey = (platform, id) => `${platform}:${id}`;
function compact(n) {
  if (n == null) return "—";
  if (n < 1e3) return String(n);
  if (n < 1e6) return `${(n / 1e3).toFixed(n < 1e4 ? 1 : 0).replace(/\.0$/, "")}K`;
  if (n < 1e9) return `${(n / 1e6).toFixed(n < 1e7 ? 2 : 1).replace(/\.?0+$/, "")}M`;
  return `${(n / 1e9).toFixed(2).replace(/\.?0+$/, "")}B`;
}
const full = (n) => n.toLocaleString();
function Num({ v, unit, prefix = "" }) {
  const exact = v != null && Math.abs(v) >= 1e3 ? `${prefix}${full(v)}${unit ? ` ${unit}` : ""}` : void 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("data", { value: v ?? void 0, className: exact ? "num-exact" : void 0, "data-exact": exact, children: [
    v != null ? prefix : "",
    compact(v)
  ] });
}
function ExactNumberTip() {
  const [tip, setTip] = reactExports.useState(null);
  reactExports.useEffect(() => {
    const over = (e) => {
      const el = e.target?.closest?.("[data-exact]");
      if (!el) return setTip(null);
      const r = el.getBoundingClientRect();
      setTip({ x: r.left + r.width / 2, y: r.top, text: el.dataset.exact });
    };
    const hide = () => setTip(null);
    document.addEventListener("mouseover", over);
    document.addEventListener("scroll", hide, true);
    return () => {
      document.removeEventListener("mouseover", over);
      document.removeEventListener("scroll", hide, true);
    };
  }, []);
  return tip ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "exact-tip", style: { left: tip.x, top: tip.y }, children: tip.text }) : null;
}
function dayDate(day2) {
  const [y, m, d] = day2.split("-").map(Number);
  return new Date(y, m - 1, d);
}
function series(history, key, range, now) {
  const from = now - range * 864e5;
  return history.filter((p) => p.values?.[key] != null && dayDate(p.day).getTime() >= from - 864e5).map((p) => ({ day: p.day, v: p.values[key] }));
}
function gain(points) {
  if (points.length < 2) return null;
  return Math.max(0, points[points.length - 1].v - points[0].v);
}
function ViewsSummary({ accts, total, refreshing, onOpen, onAir }) {
  const h = reactExports.createElement;
  const included = accts.filter(a => a.data?.totalViews != null).length;
  const caption = included === accts.length
    ? `Across ${included} connected account${included === 1 ? "" : "s"}`
    : included ? `Includes ${included} of ${accts.length} connected accounts`
    : refreshing ? "Updating connected accounts…" : "Waiting for account data";
  const value = total == null ? "—" : full(total);
  function tilt(event) {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stage = event.currentTarget;
    const bounds = stage.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    stage.style.setProperty("--reflection-x", (50 + x * 70).toFixed(1) + "%");
    stage.style.setProperty("--reflection-y", (25 + y * 60).toFixed(1) + "%");
    stage.style.setProperty("--tilt-x", (-8 * y).toFixed(2) + "deg");
    stage.style.setProperty("--tilt-y", (12 * x).toFixed(2) + "deg");
  }
  function settle(event) {
    event.currentTarget.style.removeProperty("--reflection-x");
    event.currentTarget.style.removeProperty("--reflection-y");
    event.currentTarget.style.removeProperty("--tilt-x");
    event.currentTarget.style.removeProperty("--tilt-y");
  }
  return h("button", {className:"audience-stage",type:"button",onClick:onOpen,
    onPointerMove:tilt,onPointerLeave:settle,onPointerCancel:settle,
    "aria-label":`Total views: ${value}. ${caption}. Open detailed views breakdown.`},
    onAir && h(OnAirMonitor),
    h("span",{className:"audience-print","aria-hidden":true}),
    h("span",{className:"audience-glass","aria-hidden":true},
      Array.from({length:6},(_,i)=>h("i",{key:i,style:{"--pane-delay":(-2*i)+"s"}}))),
    h("svg",{className:"audience-trace",viewBox:"0 0 800 160",preserveAspectRatio:"none","aria-hidden":true},
      h("path",{d:"M0 80H110Q117 80 120 72L131 48 145 113 164 19 183 140 204 38 224 106 242 63 255 80H545L556 71 570 48 586 113 604 19 623 140 644 38 664 106 682 63 695 80H800",
        pathLength:100,fill:"none",stroke:"currentColor",vectorEffect:"non-scaling-stroke"})),
    h("span",{className:"audience-crescent","aria-hidden":true}),
    h("span",{className:"audience-scope","aria-hidden":true},
      accts.map((account,index)=>{
        const phase=(index+.5)/accts.length, angle=phase*2*Math.PI;
        return h("i",{key:account.key,style:{left:(50+44*Math.sin(angle))+"%",top:(50-44*Math.cos(angle))+"%","--ping":(phase*8)+"s"}});
      })),
    h("span",{className:"audience-rain","aria-hidden":true},
      Array.from({length:24},(_,i)=>h("i",{key:i,
        "data-code": Array.from({length:5+i%4},(_,j)=>"01アイウエオカキケサシスセタチツテナニハヒ"[((i+3)*(j+5)+j*j)%22]).join("\n"),
        style:{
        left:(1.3 + i*4.1 + (i%3)*.32)+"%",
        "--fall":(4.8 + (i*7%11)*.43)+"s",
        "--phase":(-((i*37+9)%101)/10)+"s",
        "--tail":(42 + i*17%73)+"px",
        "--tint":i%3===0?"var(--ig)":i%3===1?"var(--accent)":"var(--yt)"
      }}))),
    h("span",{className:"audience-card"},
      h("span",{className:"audience-brand"},h(Logo,{size:24}),"Cadence"),
      h("span",{className:"audience-roster"},accts.slice(0,4).map((a,i)=>h("span",{className:"audience-member",key:a.key,style:{"--ping":((i+.5)/accts.length*8)+"s"}},
        h(a.platform==="instagram"?InstagramMark:YouTubeMark,{size:15}),
        h("span",{title:a.name},a.name)))),
      accts.length>4 && h("span",{className:"audience-more"},"+"+(accts.length-4)+" more")),
    h("span",{className:"audience-front"},
      h("strong",{className:"audience-total","aria-hidden":true,style:{"--digits":value.length}},
        onAir&&total!=null?h(AirLiveTotal,{value:total}):Array.from(value,(character,index)=>h("span",{key:index+"-"+character,className:"audience-digit",style:{"--delay":Math.min(index,10)*26+"ms"}},character))),
      h("span",{className:"audience-label"},"Total views"),
      h("span",{className:"audience-caption"},caption)),
    h("span",{className:"audience-action"},"View breakdown",h(Icon.ChevronRight,{size:15})));
}
function ViewsTab({initialDetail=false,initialFocus=null}={}) {
  const { snap, go, now } = useApp();
  const { toast } = useFeedback();
  const ins = snap.insights;
  const { instagram: igAcc, youtube: ytAcc } = snap.accounts;
  const [range, setRange] = reactExports.useState(30);
  const [detailed, setDetailed] = reactExports.useState(initialDetail);
  const [focus,setFocus]=reactExports.useState(initialFocus);
  const onAir=snap.settings.appearance==="onair";
  const refresh = async (manual) => {
    try {
      await api.refreshInsights();
      if (manual) toast("ok", "View counts updated.");
    } catch (e) {
      toast("err", e.message);
    }
  };
  const fetched = Math.max(0, ...Object.values(ins.accounts).map((a) => Date.parse(a?.fetchedAt ?? "") || 0));
  const noAccounts = !igAcc.length && !ytAcc.length;
  const accts = reactExports.useMemo(
    () => [
      ...igAcc.map((a) => {
        const key = accountKey("instagram", a.id);
        return { key, platform: "instagram", name: `@${a.username}`, avatar: a.profilePictureUrl, data: ins.accounts[key], error: ins.errors[key], points: series(ins.history, key, range, now) };
      }),
      ...ytAcc.map((a) => {
        const key = accountKey("youtube", a.id);
        return { key, platform: "youtube", name: a.channelTitle, avatar: a.thumbnailUrl, data: ins.accounts[key], error: ins.errors[key], points: series(ins.history, key, range, now) };
      })
    ],
    [igAcc, ytAcc, ins, range, now]
  );
  const chosen=onAir&&accts.find(a=>a.key===focus);
  const shown=chosen?[chosen]:accts;
  const totals = shown.map((a) => a.data?.totalViews).filter((v) => v != null);
  const total = totals.length ? totals.reduce((a, b) => a + b, 0) : null;
  const gains = shown.map((a) => gain(a.points)).filter((g) => g != null);
  const totalGain = gains.length ? gains.reduce((a, b) => a + b, 0) : null;
  const backToSummary = jsxRuntimeExports.jsxs("button", { type: "button", className: "btn ghost view-summary-back", onClick: () => onAir?changeAirPage(()=>setDetailed(false),-1):setDetailed(false), children: [jsxRuntimeExports.jsx(Icon.ChevronLeft, { size: 16 }), "Back to summary"] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Topbar, { title: "Views", subtitle: fetched ? `Updated ${relative(fetched, now)}` : void 0, children: [
      onAir && detailed && !noAccounts && backToSummary,
      detailed && !noAccounts && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Segmented,
        {
          value: String(range),
          onChange: (v) => setRange(Number(v)),
          options: [
            { value: "7", label: "7 days" },
            { value: "30", label: "30 days" },
            { value: "90", label: "90 days" }
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn", onClick: () => refresh(true), disabled: ins.refreshing || noAccounts, children: [
        ins.refreshing ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Retry, { size: 16 }),
        " Refresh"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: onAir && detailed ? "page air-glass-detail" : "page", children: noAccounts ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "empty", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "empty-art", style: { margin: "0 auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Eye, { size: 36 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Connect an account to see your views" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Cadence adds up the views on every Reel and Short and tracks how they grow day by day." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn primary lg", onClick: () => go("accounts"), children: "Connect accounts" })
    ] }) }) : !detailed && onAir ? jsxRuntimeExports.jsx(AirViewsFocus,{snap,accounts:accts,history:ins.history,focus,onFocus:setFocus,onDetail:()=>changeAirPage(()=>setDetailed(true))}) : !detailed ? jsxRuntimeExports.jsx(ViewsSummary, {
      accts, total, onAir:snap.settings.appearance==="onair", refreshing: ins.refreshing, onOpen: () => setDetailed(true)
    }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      !onAir && backToSummary,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "views-hero card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "k", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Eye, { size: 15 }),
            " Total views, ",
            chosen?chosen.name:accts.length > 1 ? `all ${accts.length} accounts` : "all accounts"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "v", style:onAir&&total!=null?{"--air-total-chars":full(total).length}:undefined, title: total != null ? full(total) : void 0, children: total != null ? (snap.settings.appearance==="onair"?jsxRuntimeExports.jsx(AirLiveTotal,{value:total}):full(total)) : ins.refreshing ? "…" : "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "s", children: totalGain != null ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.TrendUp, { size: 14 }),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: totalGain, prefix: "+", unit: "views" }),
              " in the last ",
              range,
              " days"
            ] })
          ] }) : "Growth appears here after Cadence has checked for a couple of days." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "views-split", children: shown.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          SplitRow,
          {
            mark: a.platform === "instagram" ? /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 16 }),
            label: a.name,
            value: a.data?.totalViews,
            total,
            color: a.platform === "instagram" ? "var(--ig)" : "var(--yt)"
          },
          a.key
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "views-accounts", children: [
        shown.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          AccountCard,
          {
            platform: a.platform,
            connected: true,
            name: a.name,
            avatar: a.avatar,
            data: a.data,
            error: a.error,
            points: a.points,
            range,
            refreshing: ins.refreshing,
            followersLabel: a.platform === "instagram" ? "followers" : "subscribers",
            postsLabel: a.platform === "instagram" ? "posts" : "videos",
            onConnect: () => go("accounts"),
            onGuide: () => go("guide", { guideAnchor: a.platform })
          },
          a.key
        )),
        !chosen && !igAcc.length && /* @__PURE__ */ jsxRuntimeExports.jsx(AccountCard, { platform: "instagram", connected: false, name: "Instagram", points: [], range, refreshing: false, followersLabel: "", postsLabel: "", onConnect: () => go("accounts"), onGuide: () => void 0 }),
        !chosen && !ytAcc.length && /* @__PURE__ */ jsxRuntimeExports.jsx(AccountCard, { platform: "youtube", connected: false, name: "YouTube", points: [], range, refreshing: false, followersLabel: "", postsLabel: "", onConnect: () => go("accounts"), onGuide: () => void 0 })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "views-lists", children: shown.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        TopList,
        {
          title: accts.length > 2 ? `Top posts · ${a.name}` : a.platform === "instagram" ? "Top Instagram posts" : "Top YouTube videos",
          mark: a.platform === "instagram" ? /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 16 }),
          items: (a.data?.top ?? []).slice(0, accts.length > 2 ? 6 : 12),
          loading: ins.refreshing && !a.data
        },
        a.key
      )) })
    ] }) })
  ] });
}
function SplitRow({ mark, label, value, total, color }) {
  const share = value != null && total ? value / total : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "split-row", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { gap: 8 }, children: [
      mark,
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ellipsis grow", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: value, unit: "views" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "split-bar", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { width: `${Math.max(share * 100, value ? 2 : 0)}%`, background: color } }) })
  ] });
}
function AccountCard(props) {
  const { platform, connected, data, points } = props;
  const color = platform === "instagram" ? "var(--ig)" : "var(--yt)";
  const mark = platform === "instagram" ? /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 18 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 18 });
  if (!connected) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card acct-card disconnected", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", children: [
        mark,
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: props.name })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "muted", style: { margin: "10px 0 14px", fontSize: 13 }, children: [
        "Connect ",
        platform === "instagram" ? "Instagram" : "YouTube",
        " to include its views."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn sm", onClick: props.onConnect, children: "Connect" })
    ] });
  }
  const g = gain(points);
  const avg2 = data?.totalViews != null && data.countedPosts ? Math.round(data.totalViews / data.countedPosts) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card acct-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { src: props.avatar, name: props.name, size: 30 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grow", style: { minWidth: 0 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ellipsis", style: { fontWeight: 650 }, children: props.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "faint row", style: { gap: 5, fontSize: 12 }, children: [
          mark,
          " ",
          platform === "instagram" ? "Instagram" : "YouTube"
        ] })
      ] }),
      g != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "pill ok", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.TrendUp, { size: 12 }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: g, prefix: "+", unit: `views gained in the last ${props.range} days` })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "acct-total", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "v", children: data ? /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: data.totalViews, unit: "views" }) : props.refreshing ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) : "—" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "faint", children: "total views" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkline, { points, color, range: props.range }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "acct-facts", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: data?.followers, unit: props.followersLabel }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: props.followersLabel })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: data?.postCount, unit: props.postsLabel }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: props.postsLabel })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: avg2, unit: "views per post" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "avg views per post" })
      ] })
    ] }),
    props.error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "notice err", style: { marginTop: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Error, { size: 15 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grow", style: { fontSize: 12.5 }, children: props.error })
    ] }),
    data?.note && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "acct-note", children: [
      data.note,
      data.totalViews == null && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "link", onClick: props.onGuide, children: [
        " ",
        "How to fix"
      ] })
    ] })
  ] });
}
function Sparkline({ points, color, range }) {
  const [hover, setHover] = reactExports.useState(null);
  const W = 320;
  const H = 74;
  const PAD = 4;
  if (points.length < 2) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "spark-empty", children: "The trend line fills in as Cadence checks your views each day." });
  }
  const min = Math.min(...points.map((p) => p.v));
  const max = Math.max(...points.map((p) => p.v));
  const span = max - min || 1;
  const x = (i) => PAD + i / (points.length - 1) * (W - PAD * 2);
  const y = (v) => H - PAD - (v - min) / span * (H - PAD * 2 - 6);
  const line = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(" ");
  const area = `${line} L${x(points.length - 1).toFixed(1)},${H} L${x(0).toFixed(1)},${H} Z`;
  const id = `sg-${color.replace(/\W/g, "")}`;
  const h = hover != null ? points[hover] : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "spark", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "svg",
      {
        viewBox: `0 0 ${W} ${H}`,
        preserveAspectRatio: "none",
        role: "img",
        "aria-label": `Total views over the last ${range} days, from ${full(points[0].v)} to ${full(points[points.length - 1].v)}`,
        onMouseMove: (e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const i = Math.round((e.clientX - r.left) / r.width * (points.length - 1));
          setHover(Math.max(0, Math.min(points.length - 1, i)));
        },
        onMouseLeave: () => setHover(null),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id, x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0", stopColor: color, stopOpacity: "0.28" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", stopColor: color, stopOpacity: "0" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: area, fill: `url(#${id})` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: line, fill: "none", stroke: color, strokeWidth: "2", vectorEffect: "non-scaling-stroke", strokeLinejoin: "round", strokeLinecap: "round" }),
          hover != null && /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: x(hover), x2: x(hover), y1: 0, y2: H, stroke: "var(--border-strong)", strokeWidth: "1", vectorEffect: "non-scaling-stroke" })
        ]
      }
    ),
    h && hover != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "spark-tip", style: { left: `${x(hover) / W * 100}%` }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: full(h.v) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: dayDate(h.day).toLocaleDateString(void 0, { month: "short", day: "numeric" }) })
    ] }),
    h && hover != null && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "spark-dot", style: { left: `${x(hover) / W * 100}%`, top: `${y(h.v) / H * 100}%`, background: color } })
  ] });
}
function TopList({ title, mark, items, loading }) {
  const max = Math.max(1, ...items.map((m) => m.views ?? 0));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card top-list", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { marginBottom: 6 }, children: [
      mark,
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: title })
    ] }),
    loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { padding: 30, display: "grid", placeItems: "center" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) }) : !items.length ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "faint", style: { padding: "18px 0", fontSize: 13 }, children: "No view counts yet." }) : items.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "a",
      {
        className: "top-row",
        href: m.url,
        onClick: (e) => {
          e.preventDefault();
          if (m.url) void api.openExternal(m.url);
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rank", children: i + 1 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Thumb$1, { src: m.thumbnailUrl }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grow", style: { minWidth: 0 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ellipsis title", children: [
              m.title,
              m.viaCadence && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pill accent", style: { marginLeft: 6, height: 18, fontSize: 10.5 }, children: "via Cadence" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bar", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { width: `${(m.views ?? 0) / max * 100}%` } }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "faint meta", children: [
              m.publishedAt && new Date(m.publishedAt).toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" }),
              m.likes != null && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                " · ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: m.likes, unit: "likes" }),
                " likes"
              ] }),
              m.comments != null && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                " · ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: m.comments, unit: "comments" }),
                " comments"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cx("views"), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: m.views, unit: "views" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "views" })
          ] })
        ]
      },
      m.id
    ))
  ] });
}
function Thumb$1({ src }) {
  const [broken, setBroken] = reactExports.useState(false);
  if (!src || broken)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "top-thumb ph", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Film, { size: 16 }) });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { className: "top-thumb", src, alt: "", onError: () => setBroken(true), referrerPolicy: "no-referrer" });
}
const IN_FLIGHT = ["uploading", "processing", "publishing"];
function activeTargets(post2) {
  return [post2.instagram, post2.youtube].filter((t) => t.enabled);
}
function postStatus(post2) {
  const ts = activeTargets(post2);
  if (!ts.length) return "draft";
  const states = ts.map((t) => t.state);
  if (states.every((s) => s === "draft")) return "draft";
  if (states.every((s) => s === "canceled")) return "canceled";
  if (states.some((s) => IN_FLIGHT.includes(s))) return "in_progress";
  if (states.some((s) => s === "missed")) return "missed";
  const done = (s) => s === "published";
  if (states.every(done)) return "published";
  if (states.every((s) => s === "failed" || s === "canceled")) return "failed";
  if (states.some((s) => s === "failed") && states.some(done)) return "partial";
  if (states.some((s) => s === "failed")) return "failed";
  return "scheduled";
}
const PENDING = ["draft", "scheduled", "missed", "uploading", "processing", "ready", "publishing", "scheduled_remote"];
function isUpcoming(post2) {
  return activeTargets(post2).some((t) => PENDING.includes(t.state));
}
function stateLabel(state2) {
  switch (state2) {
    case "draft":
      return "Draft";
    case "scheduled":
      return "Scheduled";
    case "missed":
      return "Missed";
    case "uploading":
      return "Uploading";
    case "processing":
      return "Processing";
    case "ready":
      return "Ready";
    case "publishing":
      return "Publishing";
    case "scheduled_remote":
      return "Scheduled on YouTube";
    case "published":
      return "Published";
    case "failed":
      return "Failed";
    case "canceled":
      return "Canceled";
  }
}
function isEditable(state2) {
  return state2 === "draft" || state2 === "scheduled" || state2 === "missed" || state2 === "failed" || state2 === "ready" || state2 === "canceled";
}
function dayKey(d) {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}
function MiniCalendar({ value, onPick, busyDays, allowPast = false }) {
  const [month, setMonth] = reactExports.useState(() => new Date(value.getFullYear(), value.getMonth(), 1));
  const today = startOfDay(/* @__PURE__ */ new Date());
  const first = new Date(month);
  const offset = (first.getDay() + 6) % 7;
  const start = addDays(first, -offset);
  const days = Array.from({ length: 42 }, (_, i) => addDays(start, i));
  const dows = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mini-cal", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mc-head", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn ghost icon sm", onClick: () => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1)), "aria-label": "Previous month", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.ChevronLeft, { size: 16 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: month.toLocaleDateString(void 0, { month: "long", year: "numeric" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn ghost icon sm", onClick: () => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1)), "aria-label": "Next month", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.ChevronRight, { size: 16 }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mc-grid", children: [
      dows.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mc-dow", children: d }, d)),
      days.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          className: cx("mc-day", d.getMonth() !== month.getMonth() && "out", sameDay$1(d, today) && "today", sameDay$1(d, value) && "sel", !allowPast && d < today && "past"),
          onClick: () => onPick(d),
          children: [
            d.getDate(),
            busyDays?.has(dayKey(d)) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "has" })
          ]
        },
        d.toISOString()
      ))
    ] })
  ] });
}
function DateTimePicker({
  value,
  onChange,
  defaultTimes,
  busyDays
}) {
  const [open, setOpen] = reactExports.useState(false);
  const btn = reactExports.useRef(null);
  const now = /* @__PURE__ */ new Date();
  const time = hhmm(value);
  const setDay = (d) => {
    const n = atTime(d, time);
    onChange(n);
  };
  const sat = addDays(startOfDay(now), (6 - now.getDay() + 7) % 7 || 7);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "when-grid", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { ref: btn, className: "picker-btn", onClick: () => setOpen((o) => !o), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Calendar, { size: 16 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grow", children: value.toLocaleDateString(void 0, { weekday: "short", month: "short", day: "numeric", year: value.getFullYear() !== now.getFullYear() ? "numeric" : void 0 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.ChevronDown, { size: 14 })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "picker-btn", style: { padding: "0 6px 0 12px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Clock, { size: 16 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: "input time-input",
            style: { border: 0, background: "transparent", boxShadow: "none", height: 36, padding: "0 6px" },
            type: "time",
            value: time,
            onChange: (e) => e.target.value && onChange(atTime(value, e.target.value))
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Popover, { anchor: btn.current, open, onClose: () => setOpen(false), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      MiniCalendar,
      {
        value,
        busyDays,
        onPick: (d) => {
          setDay(d);
          setOpen(false);
        }
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "quick-times", children: [
      [
        { label: "Today", d: startOfDay(now) },
        { label: "Tomorrow", d: addDays(startOfDay(now), 1) },
        { label: "Saturday", d: sat },
        { label: "Next week", d: addDays(startOfDay(now), 7) }
      ].map((q) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: cx("chip", sameDay$1(q.d, value) && "on"), onClick: () => setDay(q.d), children: q.label }, q.label)),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { width: 8 } }),
      defaultTimes.map((t) => {
        const d = atTime(value, t);
        const past = d.getTime() < now.getTime();
        return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: cx("chip", time === t && "on"), disabled: past, style: past ? { opacity: 0.35 } : void 0, onClick: () => onChange(d), children: formatHHMM(t) }, t);
      })
    ] })
  ] });
}
function CaptionText({ text }) {
  const parts = text.split(/(#[\p{L}\p{N}_]+|@[A-Za-z0-9_.]+)/u);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: parts.map(
    (p, i) => /^[#@]/.test(p) ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tag", children: p }, i) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: p }, i)
  ) });
}
function PhonePreview({
  src,
  poster,
  mode,
  onMode,
  username,
  channel,
  caption,
  title,
  seekTo,
  showModeSwitch,
  fill = true
}) {
  const ref = reactExports.useRef(null);
  const [muted, setMuted] = reactExports.useState(true);
  const [paused, setPaused] = reactExports.useState(false);
  const [safe, setSafe] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const v = ref.current;
    if (!v || seekTo == null) return;
    v.pause();
    setPaused(true);
    const go = () => {
      v.currentTime = seekTo;
    };
    if (v.readyState >= 1) go();
    else v.addEventListener("loadedmetadata", go, { once: true });
  }, [seekTo, src]);
  reactExports.useEffect(() => {
    setPaused(false);
  }, [src]);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "phone-wrap", children: [
    showModeSwitch && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", justifyContent: "center" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Segmented,
      {
        value: mode,
        onChange: onMode,
        options: [
          { value: "reel", label: "Reel preview" },
          { value: "short", label: "Short preview" }
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "phone-frame", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "phone-screen", onClick: toggle, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "phone-island" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "phone-status" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cx("phone-stage", fill && "vertical"), children: [
        src ? /* @__PURE__ */ jsxRuntimeExports.jsx("video", { ref, src, poster, autoPlay: seekTo == null, loop: true, muted, playsInline: true, style: { objectFit: fill ? "cover" : "contain" } }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "phone-placeholder", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Film, { size: 40 }) }),
        safe && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "safe-zone", title: "Keep text and faces inside this area so the app's buttons don't cover them" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "phone-ui", children: mode === "reel" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "top", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Reels" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "side", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Heart, { size: 22 }),
              "1.2K"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Comment, { size: 22 }),
              "48"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Share, { size: 20 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.More, { size: 20 }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bottom", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "user", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "avatar", children: username.slice(0, 1).toUpperCase() }),
              username,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "follow", children: "Follow" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "cap", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CaptionText, { text: caption || "Your caption appears here…" }) })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "top", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shorts" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "side", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.ThumbUp, { size: 22 }),
              "3.4K"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Comment, { size: 22 }),
              "112"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Share, { size: 20 }),
              "Share"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bottom", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "user", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "avatar", children: channel.slice(0, 1).toUpperCase() }),
              "@",
              channel.replace(/\s+/g, "").toLowerCase(),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "yt-sub", children: "Subscribe" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "yt-title", children: title || "Your title appears here…" })
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "phone-nav", "aria-hidden": true, children: mode === "reel" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Home, { size: 19 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Search, { size: 19 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Plus, { size: 19 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Film, { size: 19 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "phone-nav-me", children: username.slice(0, 1).toUpperCase() })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "phone-nav-item", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Home, { size: 17 }),
          "Home"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "phone-nav-item on", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Film, { size: 17 }),
          "Shorts"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "phone-nav-plus", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Plus, { size: 17 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "phone-nav-item", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Library, { size: 17 }),
          "Subs"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "phone-nav-item", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "phone-nav-me", children: channel.slice(0, 1).toUpperCase() }),
          "You"
        ] })
      ] }) }),
      src && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          className: "phone-ctrl",
          onClick: (e) => {
            e.stopPropagation();
            setMuted((m) => !m);
          },
          "aria-label": muted ? "Unmute" : "Mute",
          children: muted ? /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Mute, { size: 15 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Volume, { size: 15 })
        }
      ),
      src && paused && seekTo == null && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { position: "absolute", inset: 0, display: "grid", placeItems: "center", pointerEvents: "none" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: 56, height: 56, borderRadius: 28, background: "rgba(0,0,0,.45)", display: "grid", placeItems: "center", backdropFilter: "blur(8px)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Play, { size: 26 }) }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "row", style: { justifyContent: "center" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: `chip ${safe ? "on" : ""}`, onClick: () => setSafe((s) => !s), children: "Safe zone" }) })
  ] });
}
const IG_LIMITS = {
  minDurationSec: 3,
  maxDurationSec: 15 * 60,
  maxSizeBytes: 300 * 1024 * 1024,
  maxWidth: 1920,
  minFps: 23,
  maxFps: 60,
  maxAudioSampleRate: 48e3,
  maxCaptionChars: 2200,
  maxHashtags: 30,
  maxMentions: 20,
  maxBitrate: 25e6
};
const YT_LIMITS = {
  maxShortDurationSec: 180,
  maxTitleChars: 100,
  maxDescriptionBytes: 5e3,
  maxTagsChars: 500,
  maxSizeBytes: 256 * 1024 * 1024 * 1024
};
const IG_VIDEO_CODECS = ["avc1", "avc3", "hvc1", "hev1"];
const YT_VIDEO_CODECS = ["avc1", "avc3", "hvc1", "hev1", "vp09", "av01", "mp4v", "apcn", "apch", "apcs", "apco", "ap4h"];
function formatBytes(n) {
  if (n < 1024) return `${n} B`;
  const units = ["KB", "MB", "GB", "TB"];
  let v = n / 1024;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i++;
  }
  return `${v.toFixed(v >= 100 ? 0 : 1)} ${units[i]}`;
}
function formatDuration(sec) {
  const s = Math.round(sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m > 0 ? `${m}:${String(r).padStart(2, "0")}` : `${r}s`;
}
function aspectLabel(w, h) {
  if (!w || !h) return "unknown";
  const r = w / h;
  const known = [
    [9 / 16, "9:16"],
    [3 / 4, "3:4"],
    [4 / 5, "4:5"],
    [1, "1:1"],
    [16 / 9, "16:9"],
    [4 / 3, "4:3"]
  ];
  for (const [v, label] of known) if (Math.abs(r - v) < 0.012) return label;
  return r < 1 ? `${(w / h).toFixed(2)}:1 (vertical)` : `${(w / h).toFixed(2)}:1`;
}
function countHashtags(text) {
  return (text.match(/(^|[^\p{L}\p{N}_&/])#[\p{L}\p{N}_]+/gu) || []).length;
}
function countMentions(text) {
  return (text.match(/(^|[^\p{L}\p{N}_./])@[A-Za-z0-9_.]+/gu) || []).length;
}
function utf8Bytes(text) {
  return new TextEncoder().encode(text).length;
}
function charCount(text) {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const seg = new Intl.Segmenter(void 0, { granularity: "grapheme" });
    let n = 0;
    for (const _ of seg.segment(text)) n++;
    return n;
  }
  return Array.from(text).length;
}
function check(id, label, severity, detail) {
  return { id, label, severity, detail };
}
function validateInstagram(media2, caption) {
  const checks = [];
  const d = media2.durationSec;
  if (d < IG_LIMITS.minDurationSec) checks.push(check("duration", "Duration", "error", `${d.toFixed(1)}s is shorter than 3 seconds.`));
  else if (d > IG_LIMITS.maxDurationSec) checks.push(check("duration", "Duration", "error", `${formatDuration(d)} is longer than 15 minutes.`));
  else if (d > 90)
    checks.push(check("duration", "Duration", "ok", `${formatDuration(d)}. Reels over 90 seconds may not be recommended to non-followers.`));
  else checks.push(check("duration", "Duration", "ok", formatDuration(d)));
  if (media2.sizeBytes > IG_LIMITS.maxSizeBytes)
    checks.push(check("size", "File size", "error", `${formatBytes(media2.sizeBytes)} is over the 300 MB limit. Export at a lower bitrate.`));
  else checks.push(check("size", "File size", "ok", formatBytes(media2.sizeBytes)));
  const ratio = media2.width / media2.height;
  const label = aspectLabel(media2.width, media2.height);
  if (!media2.width || !media2.height) checks.push(check("aspect", "Aspect ratio", "error", "Could not read the video size."));
  else if (ratio < 0.01 || ratio > 10) checks.push(check("aspect", "Aspect ratio", "error", `${label} is outside what Instagram accepts.`));
  else if (Math.abs(ratio - 9 / 16) < 0.012) checks.push(check("aspect", "Aspect ratio", "ok", `${label}, ${media2.width}×${media2.height}`));
  else
    checks.push(
      check("aspect", "Aspect ratio", "warn", `${label} (${media2.width}×${media2.height}). Reels display best at 9:16, otherwise Instagram adds bars or crops.`)
    );
  const longSide = Math.max(media2.width, media2.height);
  if (media2.width > IG_LIMITS.maxWidth)
    checks.push(check("resolution", "Resolution", "error", `Width is ${media2.width}px. Instagram allows at most 1920px wide.`));
  else if (longSide < 960) checks.push(check("resolution", "Resolution", "warn", `${media2.width}×${media2.height} is low. 1080×1920 is recommended.`));
  else checks.push(check("resolution", "Resolution", "ok", `${media2.width}×${media2.height}`));
  if (!media2.videoCodec) checks.push(check("vcodec", "Video codec", "error", "No video track found."));
  else if (!IG_VIDEO_CODECS.includes(media2.videoCodec))
    checks.push(check("vcodec", "Video codec", "error", `${codecName(media2.videoCodec)} is not supported. Export as H.264 or HEVC.`));
  else checks.push(check("vcodec", "Video codec", "ok", codecName(media2.videoCodec)));
  if (!media2.audioCodec) checks.push(check("acodec", "Audio", "ok", "No audio track (silent video)."));
  else if (media2.audioCodec !== "mp4a")
    checks.push(check("acodec", "Audio", "error", `${codecName(media2.audioCodec)} audio is not supported. Export with AAC audio.`));
  else if ((media2.audioSampleRate ?? 0) > IG_LIMITS.maxAudioSampleRate)
    checks.push(check("acodec", "Audio", "error", `AAC at ${media2.audioSampleRate} Hz. Instagram allows at most 48 kHz.`));
  else if ((media2.audioChannels ?? 2) > 2) checks.push(check("acodec", "Audio", "error", `${media2.audioChannels} channels. Use mono or stereo.`));
  else checks.push(check("acodec", "Audio", "ok", `AAC${media2.audioSampleRate ? `, ${media2.audioSampleRate / 1e3} kHz` : ""}`));
  if (media2.fps == null) checks.push(check("fps", "Frame rate", "warn", "Could not read the frame rate."));
  else if (media2.fps < IG_LIMITS.minFps - 0.5 || media2.fps > IG_LIMITS.maxFps + 0.5)
    checks.push(check("fps", "Frame rate", "error", `${media2.fps.toFixed(2)} fps. Instagram needs 23 to 60 fps.`));
  else checks.push(check("fps", "Frame rate", "ok", `${roundFps(media2.fps)} fps`));
  if (media2.bitrate > IG_LIMITS.maxBitrate * 1.05)
    checks.push(check("bitrate", "Bitrate", "warn", `${(media2.bitrate / 1e6).toFixed(1)} Mbps is above the 25 Mbps Instagram recommends. It may be rejected.`));
  if (media2.isFragmented) checks.push(check("fragmented", "File structure", "warn", "This is a fragmented MP4. Re-export it as a regular MP4 if Instagram rejects it."));
  else if (!media2.fastStart || media2.hasEditList)
    checks.push(
      check(
        "faststart",
        "File structure",
        "warn",
        [!media2.fastStart ? "the index (moov) is at the end of the file" : "", media2.hasEditList ? "the file contains an edit list" : ""].filter(Boolean).join(" and ").replace(/^./, (c) => c.toUpperCase()) + '. Instagram usually accepts this, but if it fails, export with "Optimize for network use" / Fast Start.'
      )
    );
  checks.push(...validateInstagramCaption(caption));
  return { platform: "instagram", checks, canPost: !checks.some((c) => c.severity === "error") };
}
function validateInstagramCaption(caption) {
  const out = [];
  const chars = charCount(caption);
  const tags = countHashtags(caption);
  const mentions = countMentions(caption);
  if (chars > IG_LIMITS.maxCaptionChars) out.push(check("caption", "Caption", "error", `${chars} characters. The limit is 2,200.`));
  else out.push(check("caption", "Caption", caption.trim() ? "ok" : "warn", caption.trim() ? `${chars} / 2,200 characters` : "The caption is empty."));
  if (tags > IG_LIMITS.maxHashtags) out.push(check("hashtags", "Hashtags", "error", `${tags} hashtags. Instagram allows at most 30.`));
  if (mentions > IG_LIMITS.maxMentions) out.push(check("mentions", "Mentions", "error", `${mentions} @mentions. Instagram allows at most 20.`));
  return out;
}
function validateYouTube(media2, title, description, tags) {
  const checks = [];
  const d = media2.durationSec;
  const vertical = media2.height >= media2.width;
  if (d > YT_LIMITS.maxShortDurationSec)
    checks.push(check("duration", "Shorts length", "warn", `${formatDuration(d)} is longer than 3 minutes, so YouTube will post it as a regular video, not a Short.`));
  else checks.push(check("duration", "Shorts length", "ok", `${formatDuration(d)} (Shorts can be up to 3:00)`));
  if (!media2.width || !media2.height) checks.push(check("aspect", "Aspect ratio", "error", "Could not read the video size."));
  else if (!vertical)
    checks.push(check("aspect", "Aspect ratio", "warn", `${aspectLabel(media2.width, media2.height)} is horizontal, so it will be a regular video, not a Short. Use 9:16 or 1:1.`));
  else checks.push(check("aspect", "Aspect ratio", "ok", `${aspectLabel(media2.width, media2.height)}, ${media2.width}×${media2.height}`));
  if (!media2.videoCodec) checks.push(check("vcodec", "Video codec", "error", "No video track found."));
  else if (!YT_VIDEO_CODECS.includes(media2.videoCodec))
    checks.push(check("vcodec", "Video codec", "warn", `${codecName(media2.videoCodec)} may not be supported. H.264 is safest.`));
  else checks.push(check("vcodec", "Video codec", "ok", codecName(media2.videoCodec)));
  if (media2.sizeBytes > YT_LIMITS.maxSizeBytes) checks.push(check("size", "File size", "error", "Over 256 GB."));
  checks.push(...validateYouTubeText(title, description, tags));
  return { platform: "youtube", checks, canPost: !checks.some((c) => c.severity === "error") };
}
function validateYouTubeText(title, description, tags) {
  const out = [];
  const t = title.trim();
  const titleChars = charCount(t);
  if (!t) out.push(check("title", "Title", "error", "YouTube needs a title."));
  else if (titleChars > YT_LIMITS.maxTitleChars) out.push(check("title", "Title", "error", `${titleChars} characters. The limit is 100.`));
  else if (/[<>]/.test(t)) out.push(check("title", "Title", "error", "YouTube does not allow < or > in titles."));
  else out.push(check("title", "Title", "ok", `${titleChars} / 100 characters`));
  const bytes = utf8Bytes(description);
  if (bytes > YT_LIMITS.maxDescriptionBytes) out.push(check("description", "Description", "error", `${bytes} bytes. The limit is 5,000 bytes.`));
  else if (/[<>]/.test(description)) out.push(check("description", "Description", "error", "YouTube does not allow < or > in descriptions."));
  else out.push(check("description", "Description", "ok", description ? `${bytes} / 5,000 bytes` : "Empty (optional)"));
  const tagChars = tagsLength(tags);
  if (tagChars > YT_LIMITS.maxTagsChars) out.push(check("tags", "Tags", "error", `Tags total ${tagChars} characters. The limit is 500.`));
  else if (tags.some((x) => /[<>]/.test(x))) out.push(check("tags", "Tags", "error", "Tags cannot contain < or >."));
  return out;
}
function tagsLength(tags) {
  const clean = tags.map((t) => t.trim()).filter(Boolean);
  if (!clean.length) return 0;
  return clean.reduce((n, t) => n + charCount(t) + (t.includes(" ") ? 2 : 0), 0) + (clean.length - 1);
}
function codecName(fourcc) {
  const names = {
    avc1: "H.264",
    avc3: "H.264",
    hvc1: "HEVC (H.265)",
    hev1: "HEVC (H.265)",
    vp09: "VP9",
    av01: "AV1",
    mp4v: "MPEG-4 Part 2",
    mp4a: "AAC",
    "ac-3": "Dolby AC-3",
    "ec-3": "Dolby E-AC-3",
    alac: "Apple Lossless",
    Opus: "Opus",
    lpcm: "PCM",
    sowt: "PCM",
    twos: "PCM",
    apcn: "ProRes 422",
    apch: "ProRes 422 HQ",
    apcs: "ProRes 422 LT",
    apco: "ProRes 422 Proxy",
    ap4h: "ProRes 4444"
  };
  return names[fourcc] ?? fourcc;
}
function roundFps(fps) {
  const r = Math.round(fps * 100) / 100;
  return Number.isInteger(r) ? String(r) : r.toFixed(2);
}
let savedDrafts = [];
let savedActive = null;
let handledNonce = null;
let composeSequence=0;
let latestComposeDone=null;
let lastIg = [];
let lastYt = [];
function defaultIds(last, all) {
  const ok = last.filter((id) => all.some((a) => a.id === id));
  return ok.length ? ok : all.slice(0, 1).map((a) => a.id);
}
function toInputs(d, schedule) {
  const ig = d.ig.enabled ? d.ig.accountIds : [];
  const yt = d.yt.enabled ? d.yt.accountIds : [];
  const n = Math.max(1, ig.length, yt.length);
  const base = toInput(d, schedule);
  return Array.from({ length: n }, (_, i) => ({
    ...base,
    id: i === 0 ? d.postId : void 0,
    instagram: { ...base.instagram, enabled: d.ig.enabled && (i < ig.length || !ig.length && i === 0), accountId: ig[i] },
    youtube: { ...base.youtube, enabled: d.yt.enabled && (i < yt.length || !yt.length && i === 0), accountId: yt[i] }
  }));
}
function nextSlot(settings2, after) {
  const times = [...settings2.defaultTimes].sort();
  for (let d = 0; d < 60; d++) {
    const day2 = addDays(startOfDay(after), d);
    for (const t of times) {
      const slot = atTime(day2, t);
      if (slot.getTime() > after.getTime() + 5 * 6e4) return slot;
    }
  }
  return new Date(after.getTime() + 36e5);
}
function newDraft(video2, settings2, after, ig, yt, igIds, ytIds) {
  return {
    key: uid(),
    video: video2,
    ig: { enabled: ig, accountIds: igIds, caption: "", shareToFeed: settings2.instagramShareToFeed, coverOffsetMs: null },
    yt: {
      enabled: yt,
      accountIds: ytIds,
      title: "",
      description: "",
      tags: "",
      privacy: settings2.youtubeDefaultPrivacy,
      madeForKids: settings2.youtubeMadeForKids,
      categoryId: settings2.youtubeDefaultCategory,
      mode: settings2.youtubeDefaultMode,
      comments: []
    },
    descSameAsCaption: true,
    titleTouched: false,
    when: "later",
    date: nextSlot(settings2, after).toISOString()
  };
}
function draftFromPost(p) {
  return {
    key: uid(),
    postId: p.id,
    video: p.video,
    ig: {
      enabled: p.instagram.enabled,
      accountIds: p.instagram.accountId ? [p.instagram.accountId] : [],
      caption: p.instagram.caption,
      shareToFeed: p.instagram.shareToFeed,
      coverOffsetMs: p.instagram.coverOffsetMs
    },
    yt: {
      enabled: p.youtube.enabled,
      accountIds: p.youtube.accountId ? [p.youtube.accountId] : [],
      title: p.youtube.title,
      description: p.youtube.description,
      tags: p.youtube.tags.join(", "),
      privacy: p.youtube.privacy,
      madeForKids: p.youtube.madeForKids,
      categoryId: p.youtube.categoryId,
      mode: p.youtube.mode,
      thumbnailPath: p.youtube.thumbnailPath,
      comments: (p.youtube.comments ?? []).filter((c) => c.state !== "posted").map((c) => c.text),
      posted: (p.youtube.comments ?? []).filter((c) => c.state === "posted")
    },
    descSameAsCaption: p.youtube.description === p.instagram.caption,
    titleTouched: true,
    when: p.scheduledAt ? "later" : "now",
    date: p.scheduledAt ?? new Date(Date.now() + 36e5).toISOString(),
    igLocked: p.instagram.enabled && !isEditable(p.instagram.state),
    ytLocked: p.youtube.enabled && !isEditable(p.youtube.state)
  };
}
function effectiveDescription(d) {
  return d.descSameAsCaption && d.ig.enabled ? d.ig.caption : d.yt.description;
}
function effectiveTitle(d) {
  return d.titleTouched ? d.yt.title : firstLine(d.ig.caption).slice(0, YT_LIMITS.maxTitleChars);
}
function toInput(d, schedule) {
  return {
    id: d.postId,
    scheduledAt: d.when === "now" ? null : d.date,
    video: d.video,
    schedule,
    instagram: { enabled: d.ig.enabled, accountId: d.ig.accountIds[0], caption: d.ig.caption, shareToFeed: d.ig.shareToFeed, coverOffsetMs: d.ig.coverOffsetMs },
    youtube: {
      enabled: d.yt.enabled,
      accountId: d.yt.accountIds[0],
      title: effectiveTitle(d),
      description: effectiveDescription(d),
      tags: parseTags(d.yt.tags),
      privacy: d.yt.privacy,
      madeForKids: d.yt.madeForKids,
      categoryId: d.yt.categoryId,
      mode: d.yt.mode,
      thumbnailPath: d.yt.thumbnailPath,
      comments: [...(d.yt.posted ?? []).map((c) => c.text), ...d.yt.comments.map((c) => c.trim()).filter(Boolean)]
    }
  };
}
function draftChecks(d) {
  const input = toInput(d, true);
  return {
    ig: d.ig.enabled ? validateInstagram(d.video.media, d.ig.caption) : null,
    yt: d.yt.enabled ? validateYouTube(d.video.media, input.youtube.title, input.youtube.description, input.youtube.tags) : null
  };
}
function draftProblem(d, accounts) {
  if (!d.ig.enabled && !d.yt.enabled) return "Turn on Instagram or YouTube.";
  const c = draftChecks(d);
  const igErr = c.ig?.checks.find((x) => x.severity === "error");
  if (igErr) return `Instagram: ${igErr.label} — ${igErr.detail}`;
  const ytErr = c.yt?.checks.find((x) => x.severity === "error");
  if (ytErr) return `YouTube: ${ytErr.label} — ${ytErr.detail}`;
  if (d.ig.enabled && !accounts.ig) return "Connect Instagram in Accounts first.";
  if (d.yt.enabled && !accounts.yt) return "Connect YouTube in Accounts first.";
  if (d.ig.enabled && !d.ig.accountIds.length) return "Pick an Instagram account to post to.";
  if (d.yt.enabled && !d.yt.accountIds.length) return "Pick a YouTube channel to post to.";
  const allLocked = (!d.ig.enabled || d.igLocked) && (!d.yt.enabled || d.ytLocked);
  if (d.when === "later" && !allLocked && Date.parse(d.date) < Date.now() + 3e4) return "The scheduled time is in the past.";
  return null;
}
function statusDot(d) {
  const c = draftChecks(d);
  const all = [...c.ig?.checks ?? [], ...c.yt?.checks ?? []];
  if (all.some((x) => x.severity === "error")) return "err";
  if (all.some((x) => x.severity === "warn")) return "warn";
  return "ok";
}
function Compose() {
  const { snap, composeRequest, go, now } = useApp();
  const { toast, confirm } = useFeedback();
  const [drafts, setDrafts] = reactExports.useState(savedDrafts);
  const [active, setActive] = reactExports.useState(savedActive);
  const [importing, setImporting] = reactExports.useState(false);
  const [saving, setSaving] = reactExports.useState(false);
  const [dragOver, setDragOver] = reactExports.useState(false);
  const [previewMode, setPreviewMode] = reactExports.useState("reel");
  const [coverSeek, setCoverSeek] = reactExports.useState(null);
  const [spreadOpen, setSpreadOpen] = reactExports.useState(false);
  const dragDepth = reactExports.useRef(0);
  const settings2 = snap.settings;
  const igAccounts = snap.accounts.instagram;
  const ytAccounts = snap.accounts.youtube;
  const accounts = { ig: igAccounts.length > 0, yt: ytAccounts.length > 0 };
  reactExports.useEffect(() => {
    savedDrafts = drafts;
    savedActive = active;
  }, [drafts, active]);
  const draft = drafts.find((d2) => d2.key === active) ?? drafts[0] ?? null;
  const busyDays = reactExports.useMemo(() => {
    const s = /* @__PURE__ */ new Set();
    for (const p of snap.posts) if (p.scheduledAt) s.add(dayKey(new Date(p.scheduledAt)));
    return s;
  }, [snap]);
  reactExports.useEffect(() => {
    if (!composeRequest || handledNonce === composeRequest.nonce) return;
    handledNonce = composeRequest.nonce;
    if (composeRequest.postId) {
      const p = snap.posts.find((x) => x.id === composeRequest.postId);
      if (p) {
        const existing = drafts.find((d2) => d2.postId === p.id);
        if (existing) setActive(existing.key);
        else {
          const d2 = draftFromPost(p);
          setDrafts((ds) => [...ds, d2]);
          setActive(d2.key);
        }
      }
    }
    if(!composeRequest.latest)manualImport();
    if (composeRequest.pick) void pick();
    if (composeRequest.paths?.length) void importPaths(composeRequest.paths);
    if (composeRequest.date) pendingDate.current = composeRequest.date;
  }, [composeRequest]);
  const pendingDate = reactExports.useRef(null);
  const autoTicket=reactExports.useRef(0);
  const [findingLatest,setFindingLatest]=reactExports.useState(false);
  reactExports.useEffect(()=>{
    if(!composeRequest?.latest||latestComposeDone===composeRequest.nonce||!snap.settings.libraryFolder)return;
    const ticket=++autoTicket.current;
    const current=()=>autoTicket.current===ticket;
    setFindingLatest(true);
    async function load(){
      try{
        const file=await api.latestLibraryMp4();
        if(!current()||!file)return;
        const existing=drafts.find(d=>!d.postId&&d.video.originalPath===file.path&&d.video.sizeBytes===file.size&&d.video.sourceModifiedAt===file.mtimeMs);
        if(existing){setActive(existing.key);return;}
        const results=await api.importPaths([file.path]);
        if(!current())return;
        await addImported(results.map(r=>r.ok&&r.video?{...r,video:{...r.video,sourceModifiedAt:r.video.sourceModifiedAt??file.mtimeMs}}:r));
      }catch(err){if(current())toast("err",err.message||"Could not load the latest MP4.");}
      finally{if(current()){latestComposeDone=composeRequest.nonce;setFindingLatest(false);}}
    }
    void load();
    return ()=>{++autoTicket.current;};
  },[composeRequest,snap.settings.libraryFolder]);
  function manualImport(){++autoTicket.current;setFindingLatest(false);}

  function update(key, fn) {
    setDrafts((ds) => ds.map((d2) => d2.key === key ? fn(d2) : d2));
  }
  async function addImported(results) {
    const errors = results.filter((r) => !r.ok);
    errors.forEach((e) => toast("err", e.error ?? "Could not import a file."));
    const ok = results.filter((r) => r.ok && r.video).map((r) => r.video);
    if (!ok.length) return;
    let after = drafts.length ? new Date(Math.max(Date.now(), ...drafts.map((d2) => Date.parse(d2.date)))) : /* @__PURE__ */ new Date();
    if (pendingDate.current) {
      const day2 = new Date(pendingDate.current);
      after = new Date(Math.max(Date.now(), startOfDay(day2).getTime() - 1));
      pendingDate.current = null;
    }
    const created = [];
    for (const v of ok) {
      const d2 = newDraft(v, settings2, after, accounts.ig || !accounts.yt, accounts.yt || !accounts.ig, defaultIds(lastIg, igAccounts), defaultIds(lastYt, ytAccounts));
      after = new Date(d2.date);
      created.push(d2);
    }
    setDrafts((ds) => [...ds, ...created]);
    setActive(created[0].key);
    for (const d2 of created) {
      if (d2.video.thumbnailPath) continue;
      captureFrame(api.mediaUrl(d2.video.libraryPath), Math.min(1, d2.video.media.durationSec / 3)).then((dataUrl) => api.saveThumbnail(d2.video.libraryPath, dataUrl)).then((path) => path && update(d2.key, (x) => ({ ...x, video: { ...x.video, thumbnailPath: path } }))).catch(() => void 0);
    }
  }
  async function pick() {
    manualImport();
    setImporting(true);
    try {
      await addImported(await api.pickVideos());
    } catch (e) {
      toast("err", e.message);
    } finally {
      setImporting(false);
    }
  }
  async function importPaths(paths) {
    setImporting(true);
    try {
      await addImported(await api.importPaths(paths));
    } catch (e) {
      toast("err", e.message);
    } finally {
      setImporting(false);
    }
  }
  async function onDrop(e) {
    e.preventDefault();
    dragDepth.current = 0;
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    if (!files.length) return;
    manualImport();
    setImporting(true);
    try {
      await addImported(await api.importFiles(files));
    } catch (err) {
      toast("err", err.message);
    } finally {
      setImporting(false);
    }
  }
  const dropHandlers = {
    onDragEnter: (e) => {
      if (!e.dataTransfer.types.includes("Files")) return;
      dragDepth.current++;
      setDragOver(true);
    },
    onDragLeave: () => {
      dragDepth.current = Math.max(0, dragDepth.current - 1);
      if (!dragDepth.current) setDragOver(false);
    },
    onDragOver: (e) => e.preventDefault(),
    onDrop
  };
  function removeDraft(key) {
    setDrafts((ds) => ds.filter((d2) => d2.key !== key));
    if (active === key) setActive(null);
  }
  async function save(list, schedule) {
    if (!list.length) return;
    if (schedule) {
      for (const d2 of list) {
        const problem = draftProblem(d2, accounts);
        if (problem) {
          setActive(d2.key);
          toast("err", list.length > 1 ? `${d2.video.fileName}: ${problem}` : problem);
          return;
        }
      }
      const nowPosts = list.filter((d2) => d2.when === "now");
      if (nowPosts.length) {
        const ok = await confirm({
          title: nowPosts.length > 1 ? `Post ${nowPosts.length} videos now?` : "Post this now?",
          body: "It will start uploading right away and go live as soon as Instagram and YouTube finish processing.",
          confirm: "Post now"
        });
        if (!ok) return;
      }
    }
    setSaving(true);
    try {
      const inputs = list.flatMap((d2) => toInputs(d2, schedule));
      await (inputs.length === 1 ? api.savePost(inputs[0]) : api.savePosts(inputs));
      setDrafts((ds) => ds.filter((d2) => !list.some((x) => x.key === d2.key)));
      setActive(null);
      const n = inputs.length;
      toast(
        "ok",
        schedule ? list.every((d2) => d2.when === "now") ? `Posting ${n > 1 ? `${n} videos` : "now"}…` : `Scheduled ${n > 1 ? `${n} posts` : "your post"}.` : `Saved ${n > 1 ? `${n} drafts` : "draft"}.`,
        { label: "View queue", run: () => go("queue") }
      );
    } catch (e) {
      toast("err", e.message);
    } finally {
      setSaving(false);
    }
  }
  if (!drafts.length) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Topbar, { title: "New post", subtitle: "Drop in your vertical videos to get started" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "page", ...dropHandlers, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cx("dropzone", dragOver && "over"), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-art", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "phone b" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "phone c" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "phone", children: importing || findingLatest ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Upload, { size: 26 }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Drop your Reels & Shorts here" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Drag MP4 or MOV files from Finder, or choose them. Add as many as you like and schedule them all at once." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "row", style: { justifyContent: "center" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn primary lg", onClick: pick, disabled: importing, children: [
          importing ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Folder, { size: 17 }),
          " Choose videos"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "faint small", style: { marginTop: 18 }, children: "Best results: 1080×1920 (9:16), H.264, under 3 minutes for Shorts and 15 minutes for Reels." })
      ] }) }) }),
      dragOver && /* @__PURE__ */ jsxRuntimeExports.jsx(DropOverlay, {})
    ] });
  }
  const d = draft;
  const checks = draftChecks(d);
  const title = effectiveTitle(d);
  effectiveDescription(d);
  const chars = charCount(d.ig.caption);
  const tags = countHashtags(d.ig.caption);
  const mentions = countMentions(d.ig.caption);
  const scheduledDate = new Date(d.date);
  const mediaSrc = api.mediaUrl(d.video.libraryPath);
  const poster = d.video.thumbnailPath ? api.mediaUrl(d.video.thumbnailPath) : void 0;
  const mode = d.ig.enabled && d.yt.enabled ? previewMode : d.yt.enabled ? "short" : "reel";
  const set = (fn) => update(d.key, fn);
  const ytPublishAt = d.yt.mode === "native" && d.yt.privacy === "public";
  const anyScheduled = drafts.some((x) => x.when === "later");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Topbar,
      {
        title: d.postId ? "Edit post" : "New post",
        subtitle: drafts.length > 1 ? `${drafts.length} videos in this batch` : d.video.fileName,
        children: drafts.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn", onClick: () => setSpreadOpen(true), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Wand, { size: 16 }),
          " Spread schedule"
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "page", ...dropHandlers, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "compose", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tray", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tray-list", children: drafts.map((x) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cx("tray-item", x.key === d.key && "active"), onClick: () => setActive(x.key), children: [
          x.video.thumbnailPath ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { className: "thumb", src: api.mediaUrl(x.video.thumbnailPath), alt: "" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "thumb" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "meta", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fname ellipsis", children: x.video.fileName }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sub", children: [
              formatDuration(x.video.media.durationSec),
              " · ",
              x.when === "now" ? "Post now" : new Date(x.date).toLocaleString(void 0, { weekday: "short", hour: "numeric", minute: "2-digit" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { gap: 5, marginTop: 4 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cx("dot", statusDot(x)) }),
              x.ig.enabled && /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 13 }),
              x.yt.enabled && /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 13 }),
              x.postId && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pill", style: { height: 17, fontSize: 10 }, children: "Editing" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              className: "btn ghost icon sm x",
              "aria-label": "Remove",
              onClick: (e) => {
                e.stopPropagation();
                removeDraft(x.key);
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.X, { size: 14 })
            }
          )
        ] }, x.key)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "add-tile", onClick: pick, disabled: importing, children: [
          importing ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Plus, { size: 16 }),
          " Add videos"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "platform-toggles", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: cx("platform-card", "ig", d.ig.enabled && "on"), onClick: () => !d.igLocked && set((x) => ({ ...x, ig: { ...x.ig, enabled: !x.ig.enabled } })), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 30 }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grow", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pc-title", children: "Instagram Reel" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pc-sub ellipsis", children: accounts.ig ? accountNames(d.ig.accountIds.map((id) => igAccounts.find((a) => a.id === id)?.username).filter(Boolean).map((u) => `@${u}`)) : "Not connected" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on: d.ig.enabled, onChange: () => void 0, disabled: d.igLocked })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: cx("platform-card", "yt", d.yt.enabled && "on"), onClick: () => !d.ytLocked && set((x) => ({ ...x, yt: { ...x.yt, enabled: !x.yt.enabled } })), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 30 }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grow", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pc-title", children: "YouTube Short" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pc-sub ellipsis", children: accounts.yt ? accountNames(d.yt.accountIds.map((id) => ytAccounts.find((a) => a.id === id)?.channelTitle).filter(Boolean)) : "Not connected" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on: d.yt.enabled, onChange: () => void 0, disabled: d.ytLocked })
          ] })
        ] }),
        (d.ig.enabled && igAccounts.length > 1 || d.yt.enabled && ytAccounts.length > 1) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card editor-section post-to", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "section-title", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Users, { size: 18 }),
            " Post to",
            !d.postId && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hint", children: toInputs(d, false).length > 1 ? `Creates ${toInputs(d, false).length} posts, one per account` : "Tick several to post to each" })
          ] }),
          d.ig.enabled && igAccounts.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            AccountPicker,
            {
              mark: /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 16 }),
              options: igAccounts.map((a) => ({ id: a.id, name: `@${a.username}`, pic: a.profilePictureUrl })),
              value: d.ig.accountIds,
              single: !!d.postId,
              disabled: d.igLocked,
              onChange: (ids) => {
                lastIg = ids;
                set((x) => ({ ...x, ig: { ...x.ig, accountIds: ids } }));
              }
            }
          ),
          d.yt.enabled && ytAccounts.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            AccountPicker,
            {
              mark: /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 16 }),
              options: ytAccounts.map((a) => ({ id: a.id, name: a.channelTitle, pic: a.thumbnailUrl })),
              value: d.yt.accountIds,
              single: !!d.postId,
              disabled: d.ytLocked,
              onChange: (ids) => {
                lastYt = ids;
                set((x) => ({ ...x, yt: { ...x.yt, accountIds: ids } }));
              }
            }
          )
        ] }),
        d.ig.enabled && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card editor-section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "section-title", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 18 }),
            " Caption",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "hint", children: [
              tags > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: cx(tags > IG_LIMITS.maxHashtags && "counter err"), style: { marginRight: 10 }, children: [
                tags,
                " / 30 #"
              ] }),
              mentions > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: cx(mentions > IG_LIMITS.maxMentions && "counter err"), style: { marginRight: 10 }, children: [
                mentions,
                " / 20 @"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: cx("counter", chars > IG_LIMITS.maxCaptionChars ? "err" : chars > 2e3 && "warn"), children: [
                chars.toLocaleString(),
                " / 2,200"
              ] })
            ] })
          ] }),
          d.igLocked && /* @__PURE__ */ jsxRuntimeExports.jsx(LockedNote, { text: "This reel is already uploading or published, so its caption can't change." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "textarea",
            {
              className: "input",
              rows: 6,
              disabled: d.igLocked,
              placeholder: "Write a caption… Add #hashtags and @mentions.",
              value: d.ig.caption,
              onChange: (e) => set((x) => ({ ...x, ig: { ...x.ig, caption: e.target.value } }))
            }
          ),
          settings2.snippets.length > 0 && !d.igLocked && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "snippets", children: settings2.snippets.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              className: "chip",
              title: s.text,
              onClick: () => set((x) => ({ ...x, ig: { ...x.ig, caption: x.ig.caption ? `${x.ig.caption.trimEnd()}

${s.text}` : s.text } })),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Plus, { size: 12 }),
                " ",
                s.name
              ]
            },
            s.id
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "toggle-row", style: { paddingTop: 0 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "title", children: "Also share to main feed" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "desc", children: "Shows the reel on your profile grid as well as the Reels tab." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on: d.ig.shareToFeed, disabled: d.igLocked, onChange: (v) => set((x) => ({ ...x, ig: { ...x.ig, shareToFeed: v } })) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "toggle-row", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "title", children: "Custom cover frame" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "desc", children: d.ig.coverOffsetMs == null ? "Instagram picks the first frame." : `Using the frame at ${(d.ig.coverOffsetMs / 1e3).toFixed(1)}s. It shows in the preview.` })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Switch,
              {
                on: d.ig.coverOffsetMs != null,
                disabled: d.igLocked,
                onChange: (v) => {
                  set((x) => ({ ...x, ig: { ...x.ig, coverOffsetMs: v ? Math.round(Math.min(1, x.video.media.durationSec / 3) * 1e3) : null } }));
                  setCoverSeek(v ? Math.min(1, d.video.media.durationSec / 3) : null);
                }
              }
            )
          ] }),
          d.ig.coverOffsetMs != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cover-strip", style: { padding: "4px 0 2px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint small", children: "0s" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: Math.max(0, Math.floor(d.video.media.durationSec * 10) - 1),
                value: Math.round(d.ig.coverOffsetMs / 100),
                disabled: d.igLocked,
                onChange: (e) => {
                  const ms = Number(e.target.value) * 100;
                  set((x) => ({ ...x, ig: { ...x.ig, coverOffsetMs: ms } }));
                  setCoverSeek(ms / 1e3);
                },
                onMouseUp: () => setTimeout(() => setCoverSeek(null), 1500)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint small", children: formatDuration(d.video.media.durationSec) })
          ] })
        ] }),
        d.yt.enabled && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card editor-section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "section-title", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 18 }),
            " YouTube details"
          ] }),
          d.ytLocked && /* @__PURE__ */ jsxRuntimeExports.jsx(LockedNote, { text: "This Short is already on YouTube. Change it in YouTube Studio." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
              "Title",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: cx("counter", charCount(title) > YT_LIMITS.maxTitleChars && "err"), children: [
                charCount(title),
                " / 100"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                className: "input",
                disabled: d.ytLocked,
                placeholder: d.ig.enabled ? "Taken from the first line of your caption" : "Give your Short a title",
                value: title,
                onChange: (e) => set((x) => ({ ...x, titleTouched: true, yt: { ...x.yt, title: e.target.value } }))
              }
            ),
            !d.titleTouched && d.ig.enabled && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "help", children: "Filled from your caption's first line. Type to change it." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
              "Description",
              d.ig.enabled && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "row", style: { marginLeft: "auto", gap: 8, fontWeight: 500 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint small", children: "Same as caption" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Switch,
                  {
                    on: d.descSameAsCaption,
                    disabled: d.ytLocked,
                    onChange: (v) => set((x) => ({ ...x, descSameAsCaption: v, yt: { ...x.yt, description: v ? x.yt.description : x.yt.description || x.ig.caption } }))
                  }
                )
              ] })
            ] }),
            !(d.descSameAsCaption && d.ig.enabled) && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "textarea",
                {
                  className: "input",
                  rows: 4,
                  disabled: d.ytLocked,
                  placeholder: "Describe your Short. #Shorts is optional, YouTube detects vertical videos automatically.",
                  value: d.yt.description,
                  onChange: (e) => set((x) => ({ ...x, yt: { ...x.yt, description: e.target.value } }))
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "help", style: { textAlign: "right" }, children: [
                utf8Bytes(d.yt.description).toLocaleString(),
                " / 5,000 bytes"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "Tags" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                className: "input",
                disabled: d.ytLocked,
                placeholder: "comma, separated, tags",
                value: d.yt.tags,
                onChange: (e) => set((x) => ({ ...x, yt: { ...x.yt, tags: e.target.value } }))
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            YouTubeThumbnailField,
            {
              path: d.yt.thumbnailPath,
              disabled: d.ytLocked,
              onChange: (p) => set((x) => ({ ...x, yt: { ...x.yt, thumbnailPath: p } }))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row wrap", style: { gap: 14, alignItems: "flex-end" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", style: { marginBottom: 0 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "Visibility" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Segmented,
                {
                  value: d.yt.privacy,
                  onChange: (v) => !d.ytLocked && set((x) => ({ ...x, yt: { ...x.yt, privacy: v } })),
                  options: [
                    { value: "public", label: "Public" },
                    { value: "unlisted", label: "Unlisted" },
                    { value: "private", label: "Private" }
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field grow", style: { marginBottom: 0, minWidth: 160 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "Category" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: "input", disabled: d.ytLocked, value: d.yt.categoryId, onChange: (e) => set((x) => ({ ...x, yt: { ...x.yt, categoryId: e.target.value } })), children: YOUTUBE_CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id, children: c.name }, c.id)) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            YouTubeCommentsField,
            {
              comments: d.yt.comments,
              posted: d.yt.posted,
              failed: d.postId ? snap.posts.find((p) => p.id === d.postId)?.youtube.comments : void 0,
              madeForKids: d.yt.madeForKids,
              needsReconnect: ytAccounts.filter((a) => d.yt.accountIds.includes(a.id) && !a.canComment).map((a) => a.channelTitle),
              onReconnect: () => go("accounts"),
              onChange: (comments) => set((x) => ({ ...x, yt: { ...x.yt, comments } }))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "toggle-row", style: { paddingTop: 0 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "title", children: "Made for kids" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "desc", children: "Required by YouTube. Turn on only if the video is directed at children." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on: d.yt.madeForKids, disabled: d.ytLocked, onChange: (v) => set((x) => ({ ...x, yt: { ...x.yt, madeForKids: v } })) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card editor-section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "section-title", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Clock, { size: 18 }),
            " When",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hint", children: timezoneName() })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginBottom: 14 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Segmented,
            {
              full: true,
              value: d.when,
              onChange: (v) => set((x) => ({ ...x, when: v })),
              options: [
                { value: "later", label: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Calendar, { size: 15 }),
                  " Schedule"
                ] }) },
                { value: "now", label: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Send, { size: 15 }),
                  " Post now"
                ] }) }
              ]
            }
          ) }),
          d.when === "later" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DateTimePicker, { value: scheduledDate, onChange: (v) => set((x) => ({ ...x, date: v.toISOString() })), defaultTimes: settings2.defaultTimes, busyDays }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "faint small", style: { marginTop: 12 }, children: [
              "Goes live ",
              relative(scheduledDate.getTime(), now),
              "."
            ] }),
            d.yt.enabled && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "notice", style: { marginTop: 12 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Sparkle, { size: 16 }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                ytPublishAt ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "YouTube:" }),
                  " Cadence uploads the Short right away and YouTube publishes it at this time, even if your Mac is off."
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "YouTube:" }),
                  " ",
                  d.yt.privacy !== "public" ? `${d.yt.privacy === "unlisted" ? "Unlisted" : "Private"} videos` : "This Short",
                  " upload at this time, so keep Cadence running."
                ] }),
                d.ig.enabled && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Instagram:" }),
                  " Cadence uploads the reel ",
                  settings2.instagramLeadMinutes,
                  " minutes early and publishes it on the dot. Keep your Mac awake."
                ] })
              ] })
            ] }),
            !d.yt.enabled && d.ig.enabled && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "notice", style: { marginTop: 12 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Sparkle, { size: 16 }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                "Cadence uploads the reel ",
                settings2.instagramLeadMinutes,
                " minutes early and publishes it on the dot. Keep Cadence running and your Mac awake. It lives in the menu bar."
              ] })
            ] })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "notice", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Send, { size: 16 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Uploads start as soon as you press Post. Reels usually go live within a few minutes, depending on the file size." })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "action-bar", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn ghost danger", onClick: () => removeDraft(d.key), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Trash, { size: 15 }),
            " ",
            d.postId ? "Discard changes" : "Remove"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grow" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn", disabled: saving, onClick: () => save([d], false), children: "Save draft" }),
          drafts.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn", disabled: saving, onClick: () => save(drafts, true), children: anyScheduled ? `Schedule all ${drafts.length}` : `Post all ${drafts.length}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn primary lg", disabled: saving, onClick: () => save([d], true), children: [
            saving ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) : d.when === "now" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Send, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Calendar, { size: 16 }),
            d.when === "now" ? "Post now" : d.postId ? "Update schedule" : "Schedule"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "preview-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          PhonePreview,
          {
            src: mediaSrc,
            poster,
            mode,
            onMode: setPreviewMode,
            username: igAccounts.find((a) => a.id === d.ig.accountIds[0])?.username || igAccounts[0]?.username || "yourname",
            channel: ytAccounts.find((a) => a.id === d.yt.accountIds[0])?.channelTitle || ytAccounts[0]?.channelTitle || "Your Channel",
            caption: d.ig.caption,
            title,
            seekTo: coverSeek,
            showModeSwitch: d.ig.enabled && d.yt.enabled,
            fill: d.video.media.height / Math.max(1, d.video.media.width) >= 1.7
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "media-facts", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Fact, { k: "Length", v: formatDuration(d.video.media.durationSec) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Fact, { k: "Ratio", v: aspectLabel(d.video.media.width, d.video.media.height).split(" ")[0] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Fact, { k: "Size", v: formatBytes(d.video.sizeBytes) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Fact, { k: "Codec", v: d.video.media.videoCodec ? codecName(d.video.media.videoCodec).split(" ")[0] : "—" })
        ] }),
        checks.ig && /* @__PURE__ */ jsxRuntimeExports.jsx(ChecksCard, { title: "Instagram checks", mark: /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 16 }), checks: checks.ig.checks }),
        checks.yt && /* @__PURE__ */ jsxRuntimeExports.jsx(ChecksCard, { title: "YouTube checks", mark: /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 16 }), checks: checks.yt.checks })
      ] })
    ] }) }),
    dragOver && /* @__PURE__ */ jsxRuntimeExports.jsx(DropOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SpreadModal,
      {
        open: spreadOpen,
        onClose: () => setSpreadOpen(false),
        settings: settings2,
        count: drafts.length,
        onApply: (slots) => {
          setDrafts((ds) => ds.map((x, i) => slots[i] ? { ...x, when: "later", date: slots[i].toISOString() } : x));
          setSpreadOpen(false);
          toast("ok", `Spread ${Math.min(slots.length, drafts.length)} posts across your schedule.`);
        }
      }
    )
  ] });
}
function Fact({ k, v }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fact", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "k", children: k }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "v ellipsis", children: v })
  ] });
}
function LockedNote({ text }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "notice warn", style: { marginBottom: 12 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Lock, { size: 16 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: text })
  ] });
}
function DropOverlay() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "drop-overlay", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "box", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Upload, { size: 30 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: 10 }, children: "Drop to add videos" })
  ] }) });
}
function ChecksCard({ title, mark, checks }) {
  const errors = checks.filter((c) => c.severity === "error").length;
  const warns = checks.filter((c) => c.severity === "warn").length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card checks", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "section-title", style: { marginBottom: 6 }, children: [
      mark,
      " ",
      title,
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hint", children: errors ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "pill err", children: [
        errors,
        " to fix"
      ] }) : warns ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "pill warn", children: [
        warns,
        " warning",
        warns > 1 ? "s" : ""
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pill ok", children: "Ready" }) })
    ] }),
    checks.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cx("check", c.severity), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ci", children: c.severity === "ok" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Check, { size: 12 }) : c.severity === "warn" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Alert, { size: 12 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.X, { size: 12 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grow", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "cl", children: c.label }),
        c.detail && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "cd", children: c.detail })
      ] })
    ] }, c.id))
  ] });
}
function SpreadModal({
  open,
  onClose,
  settings: settings2,
  count,
  onApply
}) {
  const [start, setStart] = reactExports.useState(() => startOfDay(/* @__PURE__ */ new Date()).toISOString());
  const [times, setTimes] = reactExports.useState(() => [settings2.defaultTimes[settings2.defaultTimes.length > 2 ? 2 : 0] ?? "18:00"]);
  const [every, setEvery] = reactExports.useState(1);
  const slots = reactExports.useMemo(() => {
    const out = [];
    const sorted = [...times].sort();
    if (!sorted.length) return out;
    for (let day2 = 0; out.length < count && day2 < 400; day2 += every) {
      for (const t of sorted) {
        const s = atTime(addDays(new Date(start), day2), t);
        if (s.getTime() > Date.now() + 5 * 6e4) out.push(s);
        if (out.length >= count) break;
      }
    }
    return out;
  }, [start, times, every, count]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Modal, { open, onClose, width: 500, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Spread schedule" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "muted", style: { marginTop: 0 }, children: [
      "Give each of the ",
      count,
      " videos its own slot, in the order they appear on the left."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "Starting" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "row wrap", children: [0, 1, 2, 7].map((n) => {
        const d = addDays(startOfDay(/* @__PURE__ */ new Date()), n);
        return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: cx("chip", new Date(start).getTime() === d.getTime() && "on"), onClick: () => setStart(d.toISOString()), children: n === 0 ? "Today" : n === 1 ? "Tomorrow" : n === 7 ? "In a week" : d.toLocaleDateString(void 0, { weekday: "long" }) }, n);
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "Post at" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "row wrap", children: settings2.defaultTimes.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: cx("chip", times.includes(t) && "on"), onClick: () => setTimes((ts) => ts.includes(t) ? ts.filter((x) => x !== t) : [...ts, t]), children: formatHHMM(t) }, t)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "help", children: "Pick one or more times per day. Change the list in Settings." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "Every" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Segmented,
        {
          value: String(every),
          onChange: (v) => setEvery(Number(v)),
          options: [
            { value: "1", label: "Day" },
            { value: "2", label: "2 days" },
            { value: "3", label: "3 days" },
            { value: "7", label: "Week" }
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: 12, maxHeight: 170, overflow: "auto" }, children: [
      slots.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row small", style: { padding: "3px 0" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "faint", style: { width: 22 }, children: [
          i + 1,
          "."
        ] }),
        s.toLocaleString(void 0, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })
      ] }, i)),
      !slots.length && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "faint small", children: "Pick at least one time." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "actions", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn", onClick: onClose, children: "Cancel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn primary", disabled: !slots.length, onClick: () => onApply(slots), children: [
        "Apply to ",
        Math.min(slots.length, count),
        " videos"
      ] })
    ] })
  ] });
}
const MAX_COMMENTS = 10;
function YouTubeCommentsField({
  comments,
  posted,
  failed,
  madeForKids,
  needsReconnect,
  onReconnect,
  onChange
}) {
  const total = (posted?.length ?? 0) + comments.length;
  const errorFor = (text) => failed?.find((c) => c.state === "failed" && c.text === text.trim())?.error;
  const setAt = (i, v) => onChange(comments.map((c, j) => j === i ? v : c));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", style: { marginTop: 16 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      "Comments ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint small", style: { fontWeight: 500 }, children: "optional" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "help", style: { marginTop: 0, marginBottom: 8 }, children: "Posted from your channel right after the Short goes live, in this order. Pin one in YouTube Studio if you like." }),
    comments.some((c) => c.trim()) && needsReconnect.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "notice warn", style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grow", children: [
        "Reconnect ",
        needsReconnect.join(", "),
        " once so Cadence can post comments. Your scheduled posts stay as they are."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", onClick: onReconnect, children: "Open Accounts" })
    ] }),
    madeForKids && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "notice warn", style: { marginBottom: 8 }, children: "YouTube turns comments off on Shorts made for kids, so these won't be posted." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "yt-comments", children: [
      posted?.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "yt-comment posted", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Check, { size: 14 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grow", children: c.text }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint small", children: "Posted" })
      ] }, `p${i}`)),
      comments.map((c, i) => {
        const err = errorFor(c);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "yt-comment-edit", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { gap: 6, alignItems: "flex-start" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "textarea",
              {
                className: "input",
                rows: Math.min(5, Math.max(2, c.split("\n").length)),
                placeholder: i === 0 ? 'Paste a comment, e.g. "Part 2 is up on my channel!"' : "Another comment",
                value: c,
                onChange: (e) => setAt(i, e.target.value)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn icon ghost", title: "Remove comment", "aria-label": "Remove comment", onClick: () => onChange(comments.filter((_, j) => j !== i)), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.X, { size: 14 }) })
          ] }),
          err && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "help err", children: [
            "Last try failed: ",
            err,
            " Saving the post tries again."
          ] })
        ] }, i);
      })
    ] }),
    total < MAX_COMMENTS && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "btn ghost sm", style: { marginTop: comments.length || posted?.length ? 8 : 0 }, onClick: () => onChange([...comments, ""]), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Comment, { size: 14 }),
      " ",
      total ? "Add another comment" : "Add a comment"
    ] })
  ] });
}
function YouTubeThumbnailField({ path, disabled, onChange }) {
  const { toast } = useFeedback();
  const [busy, setBusy] = reactExports.useState(false);
  const [over, setOver] = reactExports.useState(false);
  const run = async (fn) => {
    setBusy(true);
    try {
      const t = await fn();
      if (t) onChange(t.path);
    } catch (e) {
      toast("err", e.message);
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      "Thumbnail ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint small", style: { fontWeight: 500 }, children: "optional" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: cx("yt-thumb-field", over && "over", disabled && "disabled"),
        onDragOver: (e) => {
          e.stopPropagation();
          if (disabled) return;
          e.preventDefault();
          setOver(true);
        },
        onDragLeave: () => setOver(false),
        onDrop: (e) => {
          e.preventDefault();
          e.stopPropagation();
          setOver(false);
          const f = e.dataTransfer.files[0];
          if (f && !disabled) void run(() => api.youtubeThumbnailFromFile(f));
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "yt-thumb-box", disabled: disabled || busy, onClick: () => void run(() => api.pickYouTubeThumbnail()), "aria-label": "Choose a thumbnail", children: busy ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) : path ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: api.mediaUrl(path), alt: "" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Image, { size: 22 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grow", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { gap: 8 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm", disabled: disabled || busy, onClick: () => void run(() => api.pickYouTubeThumbnail()), children: path ? "Change image" : "Choose image" }),
              path && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn sm ghost", disabled: disabled || busy, onClick: () => onChange(void 0), children: "Remove" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "help", children: "PNG or JPEG, or drop one here. Big images are shrunk to YouTube's 2 MB limit. Custom thumbnails need a verified channel (youtube.com/verify)." })
          ] })
        ]
      }
    )
  ] });
}
function accountNames(names) {
  if (!names.length) return "Pick an account";
  return names.length <= 2 ? names.join(", ") : `${names[0]} +${names.length - 1} more`;
}
function AccountPicker({
  mark,
  options,
  value,
  single,
  disabled,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "acct-picker", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "acct-picker-mark", children: mark }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "acct-chips", children: options.map((o) => {
      const on = value.includes(o.id);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: cx("acct-chip", on && "on"),
          disabled,
          onClick: () => onChange(single ? [o.id] : on ? value.filter((v) => v !== o.id) : options.filter((x) => x.id === o.id || value.includes(x.id)).map((x) => x.id)),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { src: o.pic, name: o.name.replace(/^@/, ""), size: 20 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ellipsis", children: o.name }),
            on && /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Check, { size: 13 })
          ]
        },
        o.id
      );
    }) })
  ] });
}
const DAILY_UPLOADS = 100;
function MetroDepartures({ scheduled, now }) {
  const h = reactExports.createElement;
  const upcoming = scheduled.filter(post => Date.parse(post.scheduledAt) > now)
    .sort((a, b) => Date.parse(a.scheduledAt) - Date.parse(b.scheduledAt)).slice(0, 3);
  if (!upcoming.length) return null;
  function jump(id) {
    const row = document.getElementById("post-" + id);
    if (!row) return;
    row.querySelector("button")?.focus({ preventScroll: true });
    row.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "center" });
  }
  return h("section", { className: "metro-departures", "aria-label": "Upcoming departures" },
    h("h2", null, "Upcoming departures"),
    h("div", {className:"metro-stops"}, upcoming.map((post, index) => {
      const date = new Date(post.scheduledAt);
      const title = (post.youtube.enabled && post.youtube.title) || post.video.fileName;
      return h("button", {type:"button", key:post.id, className:"metro-stop",
        onClick:() => jump(post.id), title: "Show " + title + " in queue",
        style:{"--stop-delay":index * 95 + "ms"}},
        h("span",{className:"metro-day"},dayLabel(date)),
        h("time",{dateTime:post.scheduledAt},timeLabel(date)),
        h("span",{className:"metro-post-title"},title));
    })));
}
function OnAirStill({src, active}) {
  const [broken,setBroken] = reactExports.useState(false);
  if (!src || broken) return null;
  return reactExports.createElement("img", {className:"air-still", "data-active":active, src, alt:"",
    referrerPolicy:"no-referrer", onError:()=>setBroken(true)});
}

function OnAirRundown({scheduled, accounts, now, paused, onCompose}) {
  const h = reactExports.createElement;
  const posts = scheduled.filter(post => Date.parse(post.scheduledAt) > now)
    .sort((a,b) => Date.parse(a.scheduledAt) - Date.parse(b.scheduledAt));
  const [selected, select] = reactExports.useState(null);
  const [hover, preview] = reactExports.useState(null);
  const track = reactExports.useRef(null);
  const syncedScroll = reactExports.useRef(null);
  const active = Math.max(0, posts.findIndex(post => post.id === selected));
  const index = hover == null ? active : Math.max(0, posts.findIndex(post => post.id === hover));
  const current = posts[index];
  const title = post => post.youtube.enabled && post.youtube.title || post.video.fileName;
  const channels = post => ["instagram","youtube"].filter(platform => post[platform].enabled)
    .map(platform => accountLabel(accounts,platform,post[platform].accountId) || (platform==="youtube"?"YouTube":"Instagram")).join(" · ");
  const source = post => post?.video.thumbnailPath ? api.mediaUrl(post.video.thumbnailPath) : null;
  function center(i, animate) {
    const rail=track.current, card=rail?.children[i];
    if (!card) return;
    const left=Math.max(0,Math.min(rail.scrollWidth-rail.clientWidth,card.offsetLeft+(card.offsetWidth-rail.clientWidth)/2));
    syncedScroll.current=left;
    rail.scrollTo({left,
      behavior:animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches?"smooth":"instant"});
  }
  const sequence = JSON.stringify(posts.map(post => post.id));
  reactExports.useLayoutEffect(()=>{
    const rail=track.current;
    if(!rail)return;
    center(index,false);
    const observer=new ResizeObserver(()=>center(Number(rail.dataset.index),false));
    observer.observe(rail);
    return ()=>observer.disconnect();
  },[sequence]);
  function tune(i) {
    if(!posts[i])return;
    preview(null); select(posts[i].id); center(i,false);
  }
  function scrollSelection(e) {
    const rail=e.currentTarget, first=rail.children[0], second=rail.children[1];
    if(syncedScroll.current!=null && Math.abs(rail.scrollLeft-syncedScroll.current)<2)return;
    syncedScroll.current=null;
    if(!second || hover!=null)return;
    const step=second.offsetLeft-first.offsetLeft;
    if(!step)return;
    const i=Math.max(0,Math.min(posts.length-1,Math.round((rail.scrollLeft + rail.clientWidth/2-first.offsetLeft-first.offsetWidth/2)/step)));
    select(posts[i].id);
  }
  function jump() {
    const row=document.getElementById("post-"+current?.id);
    row?.querySelector("button")?.focus({preventScroll:true});
    row?.scrollIntoView({block:"center",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  }
  if(!current) return h("section",{className:"air-queue-standby","aria-label":"Upcoming broadcasts"},
    h("div",null,h("span",{className:"air-queue-label"},paused?"Scheduling paused":"Up next"),
      h("h2",null,"No broadcasts scheduled"),h("button",{type:"button",className:"btn primary",onClick:onCompose},"Create a post")));
  return h("section",{className:"air-desk air-gallery","aria-label":"Broadcast rundown"},
    h("div",{className:"air-cinema"},
      h("div",{className:"air-atmosphere","aria-hidden":true},
        source(current) && h("img",{key:source(current),src:source(current),alt:"",onError:e=>{e.currentTarget.hidden=true}})),
      h("span",{className:"air-bug","data-paused":paused},paused?"Scheduling paused":index===0?"Up next":"Preview"),
      current ? h("div",{className:"air-track",ref:track,tabIndex:0,role:"region","aria-label":"Scheduled video gallery. Use left and right arrow keys.","data-index":index,
        onScroll:scrollSelection,onKeyDown:e=>{
          if(e.key!=="ArrowLeft" && e.key!=="ArrowRight")return;
          e.preventDefault();tune(index+(e.key==="ArrowRight"?1:-1));
        }},
        posts.map((post,i)=>h("div",{key:post.id,className:"air-frame","data-side":i===index?"center":i<index?"left":"right"},
          h("button",{type:"button",tabIndex:i===index?0:-1,className:"air-screen",
            "aria-label":i===index?"Show "+title(post)+" in queue":"Preview "+title(post),
            onClick:()=>i===index?jump():tune(i)},
            Math.abs(i-index)<=2 && h(OnAirStill,{key:source(post),src:source(post),active:true}),
            h("span",{className:"air-slate"},title(post)))))) :
        h("strong",{className:"air-standby"},"No upcoming broadcast"),
      current && h("div",{className:"air-controls"},
        h("span",{className:"air-metadata"},h("strong",null,channels(current)),h("time",{dateTime:current.scheduledAt},shortDateTime(new Date(current.scheduledAt)))),
        h("button",{type:"button",disabled:index===0,"aria-label":"Previous post",onClick:()=>tune(index-1)},"←"),
        h("span",null,(index+1)+" / "+posts.length),
        h("button",{type:"button",disabled:index===posts.length-1,"aria-label":"Next post",onClick:()=>tune(index+1)},"→"))),
    h("div",{className:"air-rundown"},h("div",{className:"air-run-head"},h("h2",null,"Rundown"),h("span",null,posts.length+" scheduled")),
      posts.length ? posts.map((post,i)=>h("button",{key:post.id,type:"button",className:"air-line","data-active":post===current,
        onMouseEnter:()=>{preview(post.id);center(i,false)},onMouseLeave:()=>{preview(null);center(active,false)},
        onClick:()=>tune(i),onFocus:()=>tune(i)},
        h("time",{dateTime:post.scheduledAt},shortDateTime(new Date(post.scheduledAt))),
        h("span",{className:"air-mini"},h(OnAirStill,{key:source(post),src:source(post),active:true})),
        h("span",{className:"air-copy"},h("b",null,title(post)),h("small",null,channels(post))))) :
        h("button",{className:"btn primary",type:"button",onClick:onCompose},"Create a post")));
}

function OnAirMonitor() {
  return reactExports.createElement("span",{className:"air-view-horizon","aria-hidden":true});
}

function Queue() {
  const { snap, go, now, highlight } = useApp();
  const posts = reactExports.useMemo(
    () => snap.posts.filter(isUpcoming).sort((a, b) => (a.scheduledAt ?? "0").localeCompare(b.scheduledAt ?? "0")),
    [snap]
  );
  const drafts = posts.filter((p) => postStatus(p) === "draft");
  const scheduled = posts.filter((p) => postStatus(p) !== "draft");
  const groups = reactExports.useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    for (const p of scheduled) {
      const d = p.scheduledAt ? startOfDay(new Date(p.scheduledAt)) : startOfDay(/* @__PURE__ */ new Date());
      const k = d.toISOString();
      if (!m.has(k)) m.set(k, []);
      m.get(k).push(p);
    }
    return [...m.entries()];
  }, [scheduled]);
  const next = scheduled.find((p) => p.scheduledAt && Date.parse(p.scheduledAt) > now);
  const weekEnd = now + 7 * 864e5;
  const thisWeek = scheduled.filter((p) => p.scheduledAt && Date.parse(p.scheduledAt) < weekEnd).length;
  const inFlight = posts.filter((p) => postStatus(p) === "in_progress").length;
  const quota = snap.accounts.youtubeQuotaUsedToday;
  reactExports.useEffect(() => {
    if (!highlight) return;
    document.getElementById(`post-${highlight}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [highlight]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Topbar, { title: "Queue", subtitle: posts.length ? `${scheduled.length} scheduled${drafts.length ? ` · ${drafts.length} drafts` : ""}` : void 0, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn", onClick: () => go("calendar"), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Calendar, { size: 16 }),
        " Calendar"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn primary", onClick: () => go("compose"), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Plus, { size: 16 }),
        " New post"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "page", children: [
      snap.settings.appearance === "onair" && jsxRuntimeExports.jsx(OnAirRundown,{scheduled,accounts:snap.accounts,now,paused:snap.settings.paused,onCompose:()=>go("compose")}),
      snap.settings.appearance === "neon" && jsxRuntimeExports.jsx(MetroDepartures, { scheduled, now }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stats", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card stat hero", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "k", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Clock, { size: 14 }),
            " Next post"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "v", children: next ? relative(Date.parse(next.scheduledAt), now).replace("in ", "") : "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "s ellipsis", children: next ? `${dayLabel(new Date(next.scheduledAt))} at ${timeLabel(new Date(next.scheduledAt))}` : "Nothing scheduled yet" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "k", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Calendar, { size: 14 }),
            " Next 7 days"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "v", children: thisWeek }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "s", children: "posts scheduled" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "k", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Upload, { size: 14 }),
            " In progress"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "v", children: inFlight }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "s", children: snap.settings.paused ? "Scheduling is paused" : inFlight ? "uploading now" : "all quiet" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "k", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 14 }),
            " YouTube uploads today"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "v", children: [
            quota,
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "faint", style: { fontSize: 14, fontWeight: 600 }, children: [
              " ",
              "/ ",
              DAILY_UPLOADS
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: 8 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Progress, { value: Math.min(1, quota / DAILY_UPLOADS) }) })
        ] })
      ] }),
      snap.settings.paused && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "notice warn", style: { marginBottom: 18 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Pause, { size: 16 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grow", children: "Scheduling is paused. Nothing will upload or publish until you resume." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn sm", onClick: () => api.updateSettings({ paused: false }), children: "Resume" })
      ] }),
      !posts.length && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "empty", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "empty-art", style: { margin: "0 auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Calendar, { size: 38 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Your queue is empty" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Drop in a few videos, write captions once, and Cadence posts them for you at the right time." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn primary lg", onClick: () => go("compose"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Plus, { size: 16 }),
          " Create your first post"
        ] })
      ] }) }),
      groups.map(([k, list]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "day-group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "day-head", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: dayLabel(new Date(k)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "count", children: [
            list.length,
            " post",
            list.length > 1 ? "s" : ""
          ] })
        ] }),
        list.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(PostRow, { post: p, highlight: highlight === p.id }, p.id))
      ] }, k)),
      drafts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "day-group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "day-head", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Drafts" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "count", children: "Not scheduled" })
        ] }),
        drafts.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(PostRow, { post: p, highlight: highlight === p.id }, p.id))
      ] })
    ] })
  ] });
}
function TargetLine({ post: post2, platform }) {
  const { progress, now, snap } = useApp();
  const t = platform === "instagram" ? post2.instagram : post2.youtube;
  const several = snap.accounts[platform].length > 1;
  const who = accountLabel(snap.accounts, platform, (platform === "instagram" ? post2.instagram : post2.youtube).accountId);
  const mark = platform === "instagram" ? /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 16 });
  if (!t.enabled)
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "target off", children: [
      mark,
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint small", children: "Off" })
    ] });
  const live = progress[progressKey(post2.id, platform)];
  const pct2 = t.state === "uploading" ? live ?? t.progress ?? 0 : void 0;
  const kind = t.state === "published" ? "ok" : t.state === "failed" ? "err" : t.state === "missed" ? "warn" : t.state === "scheduled_remote" || t.state === "ready" ? "info" : IN_FLIGHT.includes(t.state) ? "accent" : "";
  let label = stateLabel(t.state);
  if (t.state === "uploading" && pct2 != null) label = `Uploading ${Math.round(pct2 * 100)}%`;
  if (t.state === "ready") label = "Uploaded, posts on time";
  const retry = t.nextAttemptAt && Date.parse(t.nextAttemptAt) > now ? `Retrying ${relative(Date.parse(t.nextAttemptAt), now)}` : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "target", title: t.error, children: [
    mark,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tstate", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { gap: 6 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cx("pill", kind), children: label }),
        several && who && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "target-acct ellipsis", children: who }),
        retry && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint small ellipsis", children: retry })
      ] }),
      t.state === "uploading" && /* @__PURE__ */ jsxRuntimeExports.jsx(Progress, { value: pct2 }),
      (t.state === "processing" || t.state === "publishing") && /* @__PURE__ */ jsxRuntimeExports.jsx(Progress, { indeterminate: true })
    ] }),
    t.url && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn ghost icon sm", onClick: () => api.openExternal(t.url), "aria-label": "Open", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.External, { size: 14 }) })
  ] });
}
function usePostActions(post2) {
  const { go } = useApp();
  const { toast, confirm } = useFeedback();
  const [rescheduling, setRescheduling] = reactExports.useState(false);
  const status = postStatus(post2);
  const targets = [post2.instagram, post2.youtube].filter((t) => t.enabled);
  const busy = targets.some((t) => IN_FLIGHT.includes(t.state));
  const editable = targets.some((t) => isEditable(t.state));
  const failed = targets.some((t) => t.state === "failed");
  const commentable = post2.youtube.enabled && (post2.youtube.state === "scheduled_remote" || post2.youtube.state === "published");
  const run = async (fn, ok) => {
    try {
      await fn();
      if (ok) toast("ok", ok);
    } catch (e) {
      toast("err", e.message);
    }
  };
  const items = [
    // A Short already on YouTube can still be opened to add comments.
    { label: editable ? "Edit" : "Edit comments", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Edit, { size: 15 }), disabled: !editable && !commentable, onClick: () => go("compose", { compose: { postId: post2.id } }) },
    { label: "Reschedule…", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Calendar, { size: 15 }), disabled: busy || !editable, onClick: () => setRescheduling(true) },
    {
      label: "Post now",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Send, { size: 15 }),
      disabled: busy || !targets.some((t) => ["draft", "scheduled", "missed", "ready", "canceled"].includes(t.state)),
      onClick: async () => {
        if (await confirm({ title: "Post this now?", body: `${post2.video.fileName} will start uploading right away.`, confirm: "Post now" }))
          void run(() => api.postAction(post2.id, "postNow"), "Posting now…");
      }
    },
    ...failed ? [{ label: "Retry", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Retry, { size: 15 }), onClick: () => void run(() => api.postAction(post2.id, "retry"), "Retrying…") }] : [],
    { separator: true },
    ...status === "draft" ? [] : [
      {
        label: "Move to drafts",
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Pause, { size: 15 }),
        disabled: busy || !editable,
        onClick: () => void run(() => api.postAction(post2.id, "unschedule"), "Moved to drafts.")
      }
    ],
    { label: "Show in Finder", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Folder, { size: 15 }), onClick: () => void api.reveal(post2.video.originalPath) },
    {
      label: "Delete",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Trash, { size: 15 }),
      danger: true,
      disabled: busy,
      onClick: async () => {
        const hasRemote = post2.youtube.enabled && post2.youtube.state === "scheduled_remote";
        if (await confirm({
          title: "Delete this post?",
          body: hasRemote ? "The Short is already uploaded to YouTube and will still publish at its time. Delete it in YouTube Studio if you don't want it." : "It will be removed from Cadence. Anything already published stays online.",
          confirm: "Delete",
          danger: true
        }))
          void run(() => api.deletePost(post2.id), "Deleted.");
      }
    }
  ];
  const modal = /* @__PURE__ */ jsxRuntimeExports.jsx(
    RescheduleModal,
    {
      open: rescheduling,
      post: post2,
      onClose: () => setRescheduling(false),
      onSave: (iso) => void run(async () => {
        await api.reschedule(post2.id, iso);
        setRescheduling(false);
      }, "Rescheduled.")
    }
  );
  return { items, modal };
}
function PostRow({ post: post2, highlight }) {
  const { go, now } = useApp();
  const { items, modal } = usePostActions(post2);
  const at = post2.scheduledAt ? new Date(post2.scheduledAt) : null;
  const caption = post2.instagram.enabled ? post2.instagram.caption : post2.youtube.description;
  const title = post2.youtube.enabled && post2.youtube.title ? post2.youtube.title : post2.video.fileName;
  const status = postStatus(post2);
  const error = [post2.instagram, post2.youtube].find((t) => t.enabled && t.error && (t.state === "failed" || t.nextAttemptAt))?.error;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: `post-${post2.id}`, className: cx("post-row", highlight && "highlight"), onDoubleClick: () => go("compose", { compose: { postId: post2.id } }), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "time", children: at ? timeLabel(at) : "Draft" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rel", children: status === "draft" ? "not scheduled" : at ? relative(at.getTime(), now) : "now" })
    ] }),
    post2.video.thumbnailPath ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { className: "thumb", src: api.mediaUrl(post2.video.thumbnailPath), alt: "" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "thumb" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { minWidth: 0 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "title ellipsis", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "cap", children: caption || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint", children: "No caption" }) }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "small ellipsis", style: { color: "var(--err)", marginTop: 4 }, title: error, children: error }),
      status === "missed" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "small", style: { color: "var(--warn)", marginTop: 4 }, children: "Your Mac was off at posting time. Post it now or reschedule." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "targets", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TargetLine, { post: post2, platform: "instagram" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TargetLine, { post: post2, platform: "youtube" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(MenuButton, { items }),
    modal
  ] });
}
function RescheduleModal({ open, post: post2, onClose, onSave }) {
  const initial = post2.scheduledAt && Date.parse(post2.scheduledAt) > Date.now() ? new Date(post2.scheduledAt) : new Date(Date.now() + 36e5);
  const [day2, setDay] = reactExports.useState(initial);
  const [time, setTime] = reactExports.useState(`${String(initial.getHours()).padStart(2, "0")}:${String(initial.getMinutes()).padStart(2, "0")}`);
  const combined = new Date(day2);
  const [h, m] = time.split(":").map(Number);
  combined.setHours(h || 0, m || 0, 0, 0);
  const past = combined.getTime() < Date.now();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Modal, { open, onClose, width: 340, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Reschedule" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted small", style: { marginTop: 0 }, children: post2.video.fileName }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card", style: { marginBottom: 12 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(MiniCalendar, { value: day2, onPick: setDay }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input time-input", type: "time", value: time, onChange: (e) => e.target.value && setTime(e.target.value) }),
    past && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "small", style: { color: "var(--err)", marginTop: 8 }, children: "That time is in the past." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "actions", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn", onClick: onClose, children: "Cancel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn primary", disabled: past, onClick: () => onSave(combined.toISOString()), children: "Save" })
    ] })
  ] });
}
function cadencePostTime(p) {
  if (p.scheduledAt) return p.scheduledAt;
  const done = [p.instagram, p.youtube].filter((t) => t.enabled && t.publishedAt).map((t) => t.publishedAt).sort();
  return done[0] ?? null;
}
function calendarItems(posts, insights, analytics) {
  const items = [];
  const ours = /* @__PURE__ */ new Set();
  for (const p of posts) {
    if (p.instagram.mediaId) ours.add(`instagram:${p.instagram.mediaId}`);
    if (p.youtube.videoId) ours.add(`youtube:${p.youtube.videoId}`);
    if (postStatus(p) === "canceled") continue;
    const at = cadencePostTime(p);
    if (at) items.push({ kind: "cadence", at, post: p });
  }
  const outside = /* @__PURE__ */ new Map();
  const add = (platform, accountId, m) => {
    const key = `${platform}:${m.id}`;
    if (!m.publishedAt || Number.isNaN(Date.parse(m.publishedAt)) || ours.has(key) || outside.has(key)) return;
    outside.set(key, { key, platform, accountId, id: m.id, at: new Date(m.publishedAt).toISOString(), title: m.title, url: m.url, thumbnailUrl: m.thumbnailUrl });
  };
  for (const [k, acct] of Object.entries(insights?.accounts ?? {})) {
    if (!acct) continue;
    const accountId = k.slice(k.indexOf(":") + 1);
    for (const m of [...acct.recent, ...acct.top]) add(acct.platform, accountId, m);
  }
  for (const [id, a] of Object.entries(analytics?.instagram ?? {})) for (const r of a.reels) add("instagram", id, r);
  for (const [id, a] of Object.entries(analytics?.youtube ?? {})) for (const v of a.videos) add("youtube", id, v);
  for (const item of outside.values()) items.push({ kind: "outside", at: item.at, item });
  return items.sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
}
function CalendarView({initialDay=null}={}) {
  const { snap, go } = useApp();
  const { toast } = useFeedback();
  const [month, setMonth] = reactExports.useState(() => {
    const n = initialDay||new Date();
    return new Date(n.getFullYear(), n.getMonth(), 1);
  });
  const [dropDay, setDropDay] = reactExports.useState(null);
  const [openDay, setOpenDay] = reactExports.useState(initialDay);
  const byDay = reactExports.useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    for (const it of calendarItems(snap.posts, snap.insights, snap.analytics)) {
      const k = dayKey(new Date(it.at));
      if (!m.has(k)) m.set(k, []);
      m.get(k).push(it);
    }
    return m;
  }, [snap]);
  const offset = (month.getDay() + 6) % 7;
  const start = addDays(month, -offset);
  const weeks = Math.ceil((offset + new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()) / 7);
  const days = Array.from({ length: weeks * 7 }, (_, i) => addDays(start, i));
  const today = /* @__PURE__ */ new Date();
  const monthCount = days.filter((d) => d.getMonth() === month.getMonth()).reduce((n, d) => n + (byDay.get(dayKey(d))?.length ?? 0), 0);
  const canMove = (p) => {
    const ts = [p.instagram, p.youtube].filter((t) => t.enabled);
    return ts.length > 0 && ts.every((t) => isEditable(t.state)) && postStatus(p) !== "draft";
  };
  async function onDrop(e, day2) {
    e.preventDefault();
    setDropDay(null);
    const id = e.dataTransfer.getData("text/cadence-post");
    const p = snap.posts.find((x) => x.id === id);
    if (!p || !p.scheduledAt) return;
    const old = new Date(p.scheduledAt);
    const target = new Date(day2);
    target.setHours(old.getHours(), old.getMinutes(), 0, 0);
    if (sameDay$1(old, target)) return;
    if (target.getTime() < Date.now()) {
      toast("err", "You can't move a post into the past.");
      return;
    }
    try {
      await api.reschedule(p.id, target.toISOString());
      toast("ok", `Moved to ${target.toLocaleDateString(void 0, { weekday: "long", month: "short", day: "numeric" })}, ${timeLabel(target)}.`);
    } catch (err) {
      toast("err", err.message);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Topbar, { title: "Calendar", subtitle: `${monthCount} post${monthCount === 1 ? "" : "s"} this month`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn primary", onClick: () => go("compose"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Plus, { size: 16 }),
      " New post"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cal-head", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: month.toLocaleDateString(void 0, { month: "long", year: "numeric" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn icon", "aria-label": "Previous month", onClick: () => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1)), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.ChevronLeft, { size: 16 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn icon", "aria-label": "Next month", onClick: () => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1)), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.ChevronRight, { size: 16 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn", onClick: () => setMonth(new Date(today.getFullYear(), today.getMonth(), 1)), children: "Today" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grow" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint small", children: "Drag a post to another day to reschedule it. Double-click to edit." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cal-grid", children: [
        ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "cal-dow", children: d }, d)),
        days.map((d) => {
          const k = dayKey(d);
          const list = byDay.get(k) ?? [];
          const past = startOfDay(d) < startOfDay(today);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-cal-date":k,className: cx("cal-cell", d.getMonth() !== month.getMonth() && "out", sameDay$1(d, today) && "today", dropDay === k && "drop"),
              onDragOver: (e) => {
                if (past || !e.dataTransfer.types.includes("text/cadence-post")) return;
                e.preventDefault();
                setDropDay(k);
              },
              onDragLeave: () => setDropDay((x) => x === k ? null : x),
              onDrop: (e) => onDrop(e, d),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "cal-num", children: d.getDate() }),
                !past && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn ghost icon sm cal-add", "aria-label": "New post on this day", onClick: () => go("compose", { compose: { date: d.toISOString(), pick: true } }), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Plus, { size: 14 }) }),
                list.slice(0, 4).map((it) => {
                  if (it.kind === "outside") return /* @__PURE__ */ jsxRuntimeExports.jsx(OutsideChip, { o: it.item }, it.item.key);
                  const p = it.post;
                  const at = new Date(it.at);
                  const st = postStatus(p);
                  const movable = canMove(p);
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: cx("cal-post", st === "published" && "published", (st === "failed" || st === "partial") && "failed"),
                      draggable: movable,
                      onDragStart: (e) => {
                        e.dataTransfer.setData("text/cadence-post", p.id);
                        e.dataTransfer.effectAllowed = "move";
                      },
                      onDoubleClick: () => st === "published" ? go("history") : go("compose", { compose: { postId: p.id } }),
                      onClick: () => go(st === "published" || st === "failed" ? "history" : "queue", { highlight: p.id }),
                      title: [timeLabel(at), p.video.fileName, p.instagram.enabled && accountLabel(snap.accounts, "instagram", p.instagram.accountId), p.youtube.enabled && accountLabel(snap.accounts, "youtube", p.youtube.accountId)].filter(Boolean).join(" · "),
                      style: { cursor: movable ? "grab" : "default" },
                      children: [
                        p.video.thumbnailPath ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { className: "thumb", src: api.mediaUrl(p.video.thumbnailPath), alt: "" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "thumb" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ellipsis", children: timeLabel(at) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "marks", children: [
                          p.instagram.enabled && /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 12 }),
                          p.youtube.enabled && /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 12 })
                        ] })
                      ]
                    },
                    p.id
                  );
                }),
                list.length > 4 && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "cal-more", onClick: () => setOpenDay(d), "aria-label": `Show all ${list.length} posts on ${d.toLocaleDateString(void 0, { month: "long", day: "numeric" })}`, children: [
                  "+",
                  list.length - 4,
                  " more"
                ] })
              ]
            },
            k
          );
        })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, { open: !!openDay, onClose: () => setOpenDay(null), width: 560, children: openDay && /* @__PURE__ */ jsxRuntimeExports.jsx(
      DayList,
      {
        day: openDay,
        items: byDay.get(dayKey(openDay)) ?? [],
        onClose: () => setOpenDay(null),
        onOpen: (p) => {
          setOpenDay(null);
          const st = postStatus(p);
          go(st === "published" || st === "failed" || st === "partial" ? "history" : "queue", { highlight: p.id });
        },
        onEdit: (p) => {
          setOpenDay(null);
          go("compose", { compose: { postId: p.id } });
        },
        onNew: startOfDay(openDay) >= startOfDay(today) ? () => {
          setOpenDay(null);
          go("compose", { compose: { date: openDay.toISOString(), pick: true } });
        } : void 0
      }
    ) })
  ] });
}
const STATUS_TEXT = {
  published: "Posted",
  failed: "Failed",
  partial: "Partly posted",
  missed: "Missed",
  scheduled: "Scheduled",
  in_progress: "Posting",
  draft: "Draft",
  canceled: "Canceled"
};
function DayList({ day: day2, items, onClose, onOpen, onEdit, onNew }) {
  const { snap } = useApp();
  const sorted = [...items].sort((a, b) => a.at.localeCompare(b.at));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: day2.toLocaleDateString(void 0, { weekday: "long", month: "long", day: "numeric" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "muted small", style: { marginTop: 0 }, children: [
      items.length,
      " posts. Click one to open it."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "day-list", children: sorted.map((it) => {
      if (it.kind === "outside") {
        const o = it.item;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "day-row", onClick: () => o.url && void api.openExternal(o.url), disabled: !o.url, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DayThumb, { src: o.thumbnailUrl, remote: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "day-time", children: timeLabel(new Date(o.at)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "day-main", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ellipsis day-title", children: o.title || "Untitled" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ellipsis faint day-sub", children: [
              o.platform === "instagram" ? /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 12 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 12 }),
              " ",
              accountLabel(snap.accounts, o.platform, o.accountId),
              " · posted in the ",
              o.platform === "instagram" ? "Instagram" : "YouTube",
              " app"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pill ok", children: "Posted" })
        ] }, o.key);
      }
      const p = it.post;
      const st = postStatus(p);
      const where = [
        p.instagram.enabled && { mark: /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 12 }, "i"), label: accountLabel(snap.accounts, "instagram", p.instagram.accountId) },
        p.youtube.enabled && { mark: /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 12 }, "y"), label: accountLabel(snap.accounts, "youtube", p.youtube.accountId) }
      ].filter(Boolean);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "day-row", onClick: () => onOpen(p), onDoubleClick: () => st !== "published" && onEdit(p), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DayThumb, { src: p.video.thumbnailPath ? api.mediaUrl(p.video.thumbnailPath) : void 0 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "day-time", children: timeLabel(new Date(it.at)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "day-main", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ellipsis day-title", children: p.youtube.enabled && p.youtube.title ? p.youtube.title : p.video.fileName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ellipsis faint day-sub", children: where.map((w, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "day-acct", children: [
            w.mark,
            " ",
            w.label
          ] }, i)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cx("pill", st === "published" ? "ok" : st === "failed" || st === "partial" || st === "missed" ? "err" : "accent"), children: STATUS_TEXT[st] ?? st })
      ] }, p.id);
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "actions", children: [
      onNew && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn", onClick: onNew, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Plus, { size: 15 }),
        " New post this day"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn primary", onClick: onClose, children: "Close" })
    ] })
  ] });
}
function DayThumb({ src, remote }) {
  const [broken, setBroken] = reactExports.useState(false);
  return src && !broken ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { className: "thumb day-thumb", src, alt: "", referrerPolicy: remote ? "no-referrer" : void 0, onError: () => setBroken(true) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "thumb day-thumb" });
}
function OutsideChip({ o }) {
  const { snap } = useApp();
  const [broken, setBroken] = reactExports.useState(false);
  const at = new Date(o.at);
  const app = o.platform === "instagram" ? "Instagram" : "YouTube";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "cal-post published outside",
      onClick: () => o.url && void api.openExternal(o.url),
      title: [timeLabel(at), o.title, accountLabel(snap.accounts, o.platform, o.accountId), `Posted in the ${app} app. Click to open.`].filter(Boolean).join(" · "),
      style: { cursor: o.url ? "pointer" : "default" },
      children: [
        o.thumbnailUrl && !broken ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { className: "thumb", src: o.thumbnailUrl, alt: "", referrerPolicy: "no-referrer", onError: () => setBroken(true) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "thumb" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ellipsis", children: timeLabel(at) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "marks", children: o.platform === "instagram" ? /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 12 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 12 }) })
      ]
    }
  );
}
function channels(accounts) {
  return [
    ...accounts.instagram.map((a) => ({ key: `instagram:${a.id}`, platform: "instagram", id: a.id, label: `@${a.username}`, avatar: a.profilePictureUrl })),
    ...accounts.youtube.map((a) => ({ key: `youtube:${a.id}`, platform: "youtube", id: a.id, label: a.channelTitle, avatar: a.thumbnailUrl }))
  ];
}
function onChannel(p, c, accounts) {
  const t = p[c.platform];
  if (!t.enabled) return false;
  return (t.accountId ?? accounts[c.platform][0]?.id) === c.id;
}
function History() {
  const { snap, highlight } = useApp();
  const [filter, setFilter] = reactExports.useState("all");
  const [channel, setChannel] = reactExports.useState("all");
  const [logPost, setLogPost] = reactExports.useState(null);
  const { toast, confirm } = useFeedback();
  const all = reactExports.useMemo(
    () => snap.posts.filter((p) => !isUpcoming(p) || ["failed", "partial", "missed"].includes(postStatus(p))).sort((a, b) => (b.scheduledAt ?? b.updatedAt).localeCompare(a.scheduledAt ?? a.updatedAt)),
    [snap]
  );
  const chans = reactExports.useMemo(() => channels(snap.accounts), [snap]);
  const chan = chans.find((c) => c.key === channel);
  const inChannel = chan ? all.filter((p) => onChannel(p, chan, snap.accounts)) : all;
  const list = inChannel.filter((p) => {
    const s = postStatus(p);
    if (filter === "published") return s === "published";
    if (filter === "problems") return s === "failed" || s === "partial" || s === "missed";
    return true;
  });
  const problems = inChannel.filter((p) => ["failed", "partial", "missed"].includes(postStatus(p))).length;
  const actions = (p) => [
    { label: "Activity log", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.History, { size: 15 }), onClick: () => setLogPost(p) },
    ...p.instagram.url ? [{ label: "Open on Instagram", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 15 }), onClick: () => void api.openExternal(p.instagram.url) }] : [],
    ...p.youtube.url ? [{ label: "Open on YouTube", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 15 }), onClick: () => void api.openExternal(p.youtube.url) }] : [],
    ...[p.instagram, p.youtube].some((t) => t.enabled && t.state === "failed") ? [
      {
        label: "Retry failed",
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Retry, { size: 15 }),
        onClick: () => void api.postAction(p.id, "retry").then(() => toast("ok", "Retrying now…")).catch((e) => toast("err", e.message))
      }
    ] : [],
    ...postStatus(p) === "missed" ? [
      {
        label: "Post now",
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Send, { size: 15 }),
        onClick: () => void api.postAction(p.id, "postNow").then(() => toast("ok", "Posting now…")).catch((e) => toast("err", e.message))
      }
    ] : [],
    { separator: true },
    {
      label: "Remove from history",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Trash, { size: 15 }),
      danger: true,
      onClick: async () => {
        if (await confirm({ title: "Remove from history?", body: "Published videos stay online. This only removes the record and the copy in Cadence's library.", confirm: "Remove", danger: true }))
          void api.deletePost(p.id).catch((e) => toast("err", e.message));
      }
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Topbar, { title: "History", subtitle: `${inChannel.length} post${inChannel.length === 1 ? "" : "s"}${chan ? ` on ${chan.label}` : ""}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Segmented,
      {
        value: filter,
        onChange: setFilter,
        options: [
          { value: "all", label: "All" },
          { value: "published", label: "Published" },
          { value: "problems", label: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            "Needs attention",
            problems ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pill err", style: { height: 18 }, children: problems }) : null
          ] }) }
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "page", children: [
      chans.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "acct-switch history-channels", role: "tablist", "aria-label": "Channel", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { role: "tab", "aria-selected": !chan, className: cx("acct-chip", !chan && "on"), onClick: () => setChannel("all"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ellipsis", children: "All channels" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chan-count", children: all.length })
        ] }),
        chans.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { role: "tab", "aria-selected": chan?.key === c.key, className: cx("acct-chip", chan?.key === c.key && "on"), onClick: () => setChannel(c.key), children: [
          c.platform === "instagram" ? /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 14 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 14 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { src: c.avatar, name: c.label.replace(/^@/, ""), size: 20 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ellipsis", children: c.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chan-count", children: all.filter((p) => onChannel(p, c, snap.accounts)).length })
        ] }, c.key))
      ] }),
      !list.length && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "empty", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "empty-art", style: { margin: "0 auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.History, { size: 38 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: filter === "problems" ? "Nothing needs attention" : "Nothing here yet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: filter === "problems" ? "Every post went out fine." : chan ? `Nothing has been posted to ${chan.label} yet.` : "Published posts show up here with links to view them." })
      ] }) }),
      list.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: `post-${p.id}`, className: cx("post-row", highlight === p.id && "highlight"), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "time", style: { fontSize: 13.5 }, children: p.scheduledAt ? shortDateTime(new Date(p.scheduledAt)) : "—" }) }),
        p.video.thumbnailPath ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { className: "thumb", src: api.mediaUrl(p.video.thumbnailPath), alt: "" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "thumb" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { minWidth: 0 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "title ellipsis", children: p.youtube.enabled && p.youtube.title ? p.youtube.title : p.video.fileName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "cap", children: p.instagram.enabled ? p.instagram.caption : p.youtube.description }),
          [p.instagram, p.youtube].filter((t) => t.enabled && t.state === "failed" && t.error).map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "small selectable", style: { color: "var(--err)", marginTop: 4 }, children: t.error }, i))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "targets", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TargetLine, { post: p, platform: "instagram" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TargetLine, { post: p, platform: "youtube" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(MenuButton, { items: actions(p) })
      ] }, p.id))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, { open: !!logPost, onClose: () => setLogPost(null), width: 620, children: logPost && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Activity log" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted small", style: { marginTop: 0 }, children: logPost.video.fileName }),
      ["instagram", "youtube"].map((pl) => {
        const t = logPost[pl];
        if (!t.enabled) return null;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginTop: 14 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { marginBottom: 6, fontWeight: 650 }, children: [
            pl === "instagram" ? /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 16 }),
            " ",
            pl === "instagram" ? "Instagram" : "YouTube",
            accountLabel(snap.accounts, pl, t.accountId) && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "faint", children: [
              "· ",
              accountLabel(snap.accounts, pl, t.accountId)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card selectable", style: { padding: 10, maxHeight: 220, overflow: "auto", fontSize: 12 }, children: t.log.length ? t.log.map((l, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { alignItems: "flex-start", padding: "3px 0", color: l.level === "error" ? "var(--err)" : void 0 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint", style: { whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }, children: new Date(l.at).toLocaleString(void 0, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", second: "2-digit" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: l.message })
          ] }, i)) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint", children: "No activity yet." }) })
        ] }, pl);
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "actions", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn", onClick: () => setLogPost(null), children: "Close" }) })
    ] }) })
  ] });
}
function Accounts() {
  const { snap } = useApp();
  const none = !snap.accounts.instagram.length && !snap.accounts.youtube.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Topbar, { title: "Accounts", subtitle: "Connect as many accounts as you like. Your keys stay on this Mac, encrypted in the Keychain." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "page", children: [
      none && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "notice", style: { marginBottom: 18, maxWidth: 1100 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Sparkle, { size: 16 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Welcome to Cadence." }),
          " Connect Instagram, YouTube or both. Each takes about 10 minutes the first time, and the Setup Guide walks you through every click."
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "accounts-grid", style: { maxWidth: 1100 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramCard, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeCard, {})
      ] })
    ] })
  ] });
}
function pendingFor(posts, platform, id) {
  return posts.filter((p) => {
    const t = platform === "instagram" ? p.instagram : p.youtube;
    return t.enabled && t.accountId === id && ["scheduled", "missed", "uploading", "processing", "ready", "publishing"].includes(t.state);
  }).length;
}
function InstagramCard() {
  const { snap, go } = useApp();
  const { toast } = useFeedback();
  const accounts = snap.accounts.instagram;
  const savedApp = snap.accounts.instagramAppId;
  const [adding, setAdding] = reactExports.useState(false);
  const [changeApp, setChangeApp] = reactExports.useState(false);
  const [appId, setAppId] = reactExports.useState(savedApp ?? "");
  const [appSecret, setAppSecret] = reactExports.useState("");
  const [token, setToken] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  const [choices, setChoices] = reactExports.useState(null);
  const [picked, setPicked] = reactExports.useState([]);
  const needApp = !savedApp || changeApp;
  const showForm = (adding || !accounts.length) && !choices;
  async function connect() {
    setBusy(true);
    try {
      const list = await api.instagramConnect(needApp ? { appId, appSecret, token } : { token });
      if (list.length === 1) await choose([list[0].igUserId]);
      else {
        setChoices(list);
        const fresh = list.filter((c) => !c.connected).map((c) => c.igUserId);
        setPicked(fresh.length ? fresh : list.map((c) => c.igUserId));
      }
    } catch (e) {
      toast("err", e.message);
    } finally {
      setBusy(false);
    }
  }
  async function choose(ids) {
    setBusy(true);
    try {
      const all = await api.instagramChoose(ids);
      const names = all.filter((a) => ids.includes(a.id)).map((a) => `@${a.username}`);
      setChoices(null);
      setToken("");
      setAppSecret("");
      setAdding(false);
      setChangeApp(false);
      toast("ok", `Connected ${names.join(", ")}.`);
    } catch (e) {
      toast("err", e.message);
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card account-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glow", style: { background: "radial-gradient(circle, #d6249f, #fd5949)" } }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ac-head", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 38 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grow", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Instagram" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "faint small", children: "Reels via the Instagram Graph API" })
      ] }),
      accounts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cx("pill", accounts.some((a) => a.problem) ? "err" : "ok"), children: accounts.some((a) => a.problem) ? "Needs attention" : `${accounts.length} connected` })
    ] }),
    accounts.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(IgRow, { a, onReconnect: () => (setAdding(true), setChoices(null)) }, a.id)),
    accounts.length > 0 && !adding && !choices && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn add-account", onClick: () => setAdding(true), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Plus, { size: 15 }),
      " Add Instagram account"
    ] }),
    showForm && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cx(accounts.length > 0 && "add-form"), children: [
      accounts.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted small", style: { marginTop: 0 }, children: `Each Instagram account needs its own Facebook Page. In Graph API Explorer, generate a new token and tick every Page you want (or "Opt in to all current and future Pages"), then paste it here. You'll pick the accounts next.` }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { className: "steps-mini", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Switch your Instagram to a Business or Creator account and link it to a Facebook Page." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Create a Meta app and add the permissions listed in the guide." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Generate a token in Graph API Explorer and paste it below." })
      ] }),
      needApp ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "Meta App ID" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input mono", placeholder: "1234567890123456", value: appId, onChange: (e) => setAppId(e.target.value) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "App Secret" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input mono", type: "password", placeholder: "32 characters, from App settings → Basic", value: appSecret, onChange: (e) => setAppSecret(e.target.value) })
        ] })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "saved-app", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "faint small", children: [
          "Meta app ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mono", children: savedApp })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn ghost sm", onClick: () => setChangeApp(true), children: "Change" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "Access token from Graph API Explorer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { className: "input mono", style: { minHeight: 76 }, placeholder: "EAAG…", value: token, onChange: (e) => setToken(e.target.value) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "help", children: "Cadence swaps it for long-lived Page tokens that don't expire." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn ghost", onClick: () => go("guide", { guideAnchor: "instagram" }), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Guide, { size: 16 }),
          " Guide"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grow" }),
        accounts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn ghost", onClick: () => (setAdding(false), setChangeApp(false)), children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn primary", disabled: busy || !token || needApp && (!appId || !appSecret), onClick: connect, children: [
          busy ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Link, { size: 16 }),
          " Continue"
        ] })
      ] })
    ] }),
    choices && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cx(accounts.length > 0 && "add-form"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "label", style: { marginBottom: 10 }, children: "Choose the accounts to post to" }),
      choices.map((c) => {
        const on = picked.includes(c.igUserId);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            className: cx("connected-box choice", on && "on"),
            disabled: busy,
            onClick: () => setPicked((p) => on ? p.filter((x) => x !== c.igUserId) : [...p, c.igUserId]),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cx("check-dot", on && "on"), children: on && /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Check, { size: 12 }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { src: c.profilePictureUrl, name: c.username, size: 36 }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grow", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontWeight: 650 }, children: [
                  "@",
                  c.username
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "faint small", children: [
                  c.pageName,
                  c.connected && " · already connected, will refresh its sign-in"
                ] })
              ] })
            ]
          },
          c.igUserId
        );
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { marginTop: 6 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn ghost sm", onClick: () => setChoices(null), children: "Back" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grow" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn primary", disabled: busy || !picked.length, onClick: () => choose(picked), children: [
          busy ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Check, { size: 16 }),
          " Connect ",
          picked.length === 1 ? "1 account" : `${picked.length} accounts`
        ] })
      ] })
    ] })
  ] });
}
function IgRow({ a, onReconnect }) {
  const { snap } = useApp();
  const { confirm } = useFeedback();
  const [limit, setLimit] = reactExports.useState(null);
  reactExports.useEffect(() => {
    api.instagramLimit(a.id).then(setLimit).catch(() => setLimit(null));
  }, [a.id]);
  const pending = pendingFor(snap.posts, "instagram", a.id);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "acct-row", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "connected-box", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { src: a.profilePictureUrl, name: a.username, size: 42 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grow", style: { minWidth: 0 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ellipsis", style: { fontWeight: 650 }, children: [
          "@",
          a.username
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "faint small ellipsis", children: [
          a.pageName ? `Page: ${a.pageName}` : "Facebook Page linked",
          limit && ` · ${limit.used}/${limit.total} posts in 24 h`
        ] })
      ] }),
      a.problem && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn sm", "data-air-reconnect":accountKey("instagram",a.id),onClick: onReconnect, children: "Reconnect" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          className: "btn sm ghost danger",
          onClick: async () => {
            const ok = await confirm({
              title: `Remove @${a.username}?`,
              body: pending ? `${pending} scheduled reel${pending === 1 ? "" : "s"} for this account will fail until you connect it again or pick another account.` : "You can connect it again any time.",
              confirm: "Remove",
              danger: true
            });
            if (ok) await api.instagramDisconnect(a.id);
          },
          children: "Remove"
        }
      )
    ] }),
    a.problem && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "notice err", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Alert, { size: 16 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: a.problem })
    ] })
  ] });
}
function YouTubeCard() {
  const { snap, go } = useApp();
  const { toast } = useFeedback();
  const accounts = snap.accounts.youtube;
  const savedClient = snap.accounts.youtubeClientId;
  const used = snap.accounts.youtubeQuotaUsedToday;
  const [editClient, setEditClient] = reactExports.useState(false);
  const [clientId, setClientId] = reactExports.useState(savedClient ?? "");
  const [clientSecret, setClientSecret] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  const hasClient = !!savedClient && !!snap.accounts.youtubeHasSecret;
  const showForm = !hasClient || editClient;
  async function signIn(args) {
    setBusy(true);
    try {
      const a = await api.youtubeConnect(args);
      setClientSecret("");
      setEditClient(false);
      toast("ok", `Connected ${a.channelTitle}.`);
    } catch (e) {
      toast("err", e.message);
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card account-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glow", style: { background: "radial-gradient(circle, #ff2d40, #ff7a59)" } }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ac-head", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 38 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grow", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "YouTube" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "faint small", children: "Shorts via the YouTube Data API" })
      ] }),
      accounts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cx("pill", accounts.some((a) => a.problem) ? "err" : "ok"), children: accounts.some((a) => a.problem) ? "Needs attention" : `${accounts.length} connected` })
    ] }),
    accounts.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(YtRow, { a, busy, onReconnect: () => signIn({}) }, a.id)),
    accounts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { margin: "4px 0 14px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row small", style: { marginBottom: 6 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "muted grow", children: [
          "Uploads today, all channels (YouTube allows ",
          DAILY_UPLOADS,
          " per Cloud project, resets at midnight Pacific)"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontWeight: 650 }, children: [
          used,
          " / ",
          DAILY_UPLOADS
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Progress, { value: used / DAILY_UPLOADS })
    ] }),
    busy && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "notice", style: { marginBottom: 14 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Finish signing in in your browser. Pick the Google account, or the Brand Account, that owns the channel, then allow access." })
    ] }),
    hasClient && !editClient && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "row", style: { gap: 8 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn add-account grow", disabled: busy, onClick: () => signIn({}), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Plus, { size: 15 }),
        " ",
        accounts.length ? "Add another channel" : "Sign in with Google"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "saved-app", style: { marginTop: 10 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "faint small ellipsis", children: [
          "OAuth client ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mono", children: [
            savedClient.slice(0, 18),
            "…"
          ] })
        ] }),
        !accounts.length && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn ghost sm", onClick: () => setEditClient(true), children: "Change" })
      ] }),
      accounts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "faint small", style: { marginBottom: 0 }, children: "Signing in with another Google account? While your Google Cloud app is in Testing, add that account under Audience → Test users first." })
    ] }),
    showForm && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cx(accounts.length > 0 && "add-form"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { className: "steps-mini", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Create a Google Cloud project and enable the YouTube Data API v3 and YouTube Analytics API." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: 'Set up the consent screen and create an OAuth client of type "Desktop app".' }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Paste the Client ID and secret, then sign in with Google. Add more channels with the same client." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "OAuth Client ID" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input mono", placeholder: "…apps.googleusercontent.com", value: clientId, onChange: (e) => setClientId(e.target.value) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "Client secret" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input mono", type: "password", placeholder: "GOCSPX-…", value: clientSecret, onChange: (e) => setClientSecret(e.target.value) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn ghost", onClick: () => go("guide", { guideAnchor: "youtube" }), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Guide, { size: 16 }),
          " Guide"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grow" }),
        editClient && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn ghost", onClick: () => setEditClient(false), children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn primary", disabled: busy || !clientId || !clientSecret, onClick: () => signIn({ clientId, clientSecret }), children: [
          busy ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Link, { size: 16 }),
          " Sign in with Google"
        ] })
      ] })
    ] }),
    accounts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "notice", style: { marginTop: 14 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Lock, { size: 16 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        "If YouTube keeps an upload ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "private" }),
        " because your Google Cloud project hasn't been audited, Cadence flags it in the post's log.",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", onClick: (e) => (e.preventDefault(), go("guide", { guideAnchor: "audit" })), children: "How to get approved" })
      ] })
    ] })
  ] });
}
function YtRow({ a, busy, onReconnect }) {
  const { snap } = useApp();
  const { confirm } = useFeedback();
  const pending = pendingFor(snap.posts, "youtube", a.id);
  const views = snap.insights.accounts[`youtube:${a.id}`];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "acct-row", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "connected-box", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { src: a.thumbnailUrl, name: a.channelTitle, size: 42 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grow", style: { minWidth: 0 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ellipsis", style: { fontWeight: 650 }, children: a.channelTitle }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "faint small ellipsis", children: [
          views?.followers != null ? `${views.followers.toLocaleString()} subscribers` : "Channel connected",
          pending > 0 && ` · ${pending} queued`
        ] })
      ] }),
      (a.problem || !a.canComment) && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn sm", disabled: busy, "data-air-reconnect":accountKey("youtube",a.id),onClick: onReconnect, title: "Sign in again and choose this channel", children: "Reconnect" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          className: "btn sm ghost danger",
          onClick: async () => {
            const ok = await confirm({
              title: `Remove ${a.channelTitle}?`,
              body: pending ? `${pending} Short${pending === 1 ? "" : "s"} not uploaded yet will fail until you connect this channel again or pick another one.` : "You can connect it again any time.",
              confirm: "Remove",
              danger: true
            });
            if (ok) await api.youtubeDisconnect(a.id);
          },
          children: "Remove"
        }
      )
    ] }),
    a.problem && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "notice err", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Alert, { size: 16 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: a.problem })
    ] }),
    !a.problem && !a.canComment && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "notice warn", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Comment, { size: 16 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Reconnect once to let Cadence post the comments you add to your Shorts. Pick this channel and tick every box on the Google screen." })
    ] })
  ] });
}
function SettingsView() {
  const { snap } = useApp();
  const { toast } = useFeedback();
  const s = snap.settings;
  const [newTime, setNewTime] = reactExports.useState("15:00");
  const [snipName, setSnipName] = reactExports.useState("");
  const [snipText, setSnipText] = reactExports.useState("");
  const set = (patch) => api.updateSettings(patch).catch((e) => toast("err", e.message));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Topbar, { title: "Settings", subtitle: `Cadence ${snap.version}` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "page", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card card-pad", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "section-title", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Settings, { size: 17 }),
          " General"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "toggle-row appearance-row", style: { paddingTop: 0 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "title", children: "Appearance" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Segmented,
            {
              value: s.appearance,
              onChange: (v) => set({ appearance: v }),
              options: [
                { value: "system", label: "Auto" },
                { value: "light", label: "Light" },
                { value: "dark", label: "Dark" },
                { value: "prism", label: "Prism" },
                { value: "midnight", label: "Midnight Blue" },
                { value: "neon", label: "Cyberpunk" },
                { value: "gold", label: "Gold" },
                { value: "glacier", label: "Glacier" },
                { value: "matrix", label: "Matrix" },
                { value: "darkroom", label: "Darkroom" },
                { value: "newyork", label: "New York" },
                { value: "glass", label: "Stained Glass" },
                { value: "onair", label: "On Air" }
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleRow, { title: "Open at login", desc: "Starts quietly in the menu bar, so scheduled posts go out after a restart.", on: s.launchAtLogin, onChange: (v) => set({ launchAtLogin: v }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleRow, { title: "Keep Mac awake before posts", desc: "Stops idle sleep while uploads run or a post is due soon. A closed lid still sleeps.", on: s.keepAwake, onChange: (v) => set({ keepAwake: v }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleRow, { title: "Notifications", desc: "When a post goes live or something fails.", on: s.notifications, onChange: (v) => set({ notifications: v }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleRow, { title: "Pause all scheduling", desc: "Nothing uploads or publishes while paused.", on: s.paused, onChange: (v) => set({ paused: v }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card card-pad", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "section-title", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Clock, { size: 17 }),
          " Timing"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "Favorite posting times" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "row wrap", style: { gap: 6 }, children: [...s.defaultTimes].sort().map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "chip on", children: [
            formatHHMM(t),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                className: "btn ghost icon sm",
                style: { width: 18, height: 18, color: "inherit" },
                "aria-label": `Remove ${t}`,
                onClick: () => s.defaultTimes.length > 1 && set({ defaultTimes: s.defaultTimes.filter((x) => x !== t) }),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.X, { size: 12 })
              }
            )
          ] }, t)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { marginTop: 8 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input time-input", type: "time", style: { width: 130 }, value: newTime, onChange: (e) => setNewTime(e.target.value) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn sm", onClick: () => newTime && !s.defaultTimes.includes(newTime) && set({ defaultTimes: [...s.defaultTimes, newTime] }), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Plus, { size: 14 }),
              " Add time"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "help", children: "Used for quick picks and for spreading a batch across days." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "If the Mac was off at posting time" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Segmented,
            {
              full: true,
              value: s.missedPolicy,
              onChange: (v) => set({ missedPolicy: v }),
              options: [
                { value: "post", label: "Post as soon as it's back" },
                { value: "ask", label: "Ask me first" }
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", style: { marginBottom: 0 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 14 }),
            " Upload reels this many minutes early"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Segmented,
            {
              value: String(s.instagramLeadMinutes),
              onChange: (v) => set({ instagramLeadMinutes: Number(v) }),
              options: ["5", "10", "20", "30"].map((v) => ({ value: v, label: `${v} min` }))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "help", children: "Instagram needs time to process a video. Uploading early means the reel publishes exactly on time." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card card-pad", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "section-title", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 17 }),
          " YouTube defaults"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "Visibility" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Segmented,
            {
              value: s.youtubeDefaultPrivacy,
              onChange: (v) => set({ youtubeDefaultPrivacy: v }),
              options: [
                { value: "public", label: "Public" },
                { value: "unlisted", label: "Unlisted" },
                { value: "private", label: "Private" }
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "Scheduling method" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Segmented,
            {
              full: true,
              value: s.youtubeDefaultMode,
              onChange: (v) => set({ youtubeDefaultMode: v }),
              options: [
                { value: "native", label: "Let YouTube publish" },
                { value: "atTime", label: "Upload at post time" }
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "help", children: '"Let YouTube publish" uploads early as a scheduled video, so it goes live even if your Mac is off. Recommended.' })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "Category" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: "input", value: s.youtubeDefaultCategory, onChange: (e) => set({ youtubeDefaultCategory: e.target.value }), children: YOUTUBE_CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id, children: c.name }, c.id)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleRow, { title: "Made for kids by default", on: s.youtubeMadeForKids, onChange: (v) => set({ youtubeMadeForKids: v }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleRow, { title: /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "Share reels to main feed by default" }), on: s.instagramShareToFeed, onChange: (v) => set({ instagramShareToFeed: v }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card card-pad", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "section-title", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Sparkle, { size: 17 }),
          " Caption snippets",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hint", children: "One click to add to any caption" })
        ] }),
        s.snippets.map((sn) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "toggle-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "title", children: sn.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "desc ellipsis", children: sn.text })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn ghost icon sm", "aria-label": "Delete snippet", onClick: () => set({ snippets: s.snippets.filter((x) => x.id !== sn.id) }), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Trash, { size: 14 }) })
        ] }, sn.id)),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "field", style: { marginTop: 10 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input", placeholder: "Name, e.g. Core hashtags", value: snipName, onChange: (e) => setSnipName(e.target.value) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "field", children: /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { className: "input", style: { minHeight: 64 }, placeholder: "#reels #creator …", value: snipText, onChange: (e) => setSnipText(e.target.value) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            className: "btn sm",
            disabled: !snipName.trim() || !snipText.trim(),
            onClick: () => {
              set({ snippets: [...s.snippets, { id: uid(), name: snipName.trim(), text: snipText.trim() }] });
              setSnipName("");
              setSnipText("");
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Plus, { size: 14 }),
              " Add snippet"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card card-pad", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "section-title", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Folder, { size: 17 }),
          " Advanced"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "Meta Graph API version" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input mono", style: { width: 140 }, value: s.graphApiVersion, onChange: (e) => /^v\d+\.\d+$/.test(e.target.value) && set({ graphApiVersion: e.target.value }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "help", children: "Only change this if Meta tells you the version is no longer supported (e.g. v25.0)." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "row", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn sm", onClick: () => api.openDataFolder(), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Folder, { size: 14 }),
          " Open data folder"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "help", style: { marginTop: 8, fontSize: 11.5, color: "var(--text-3)" }, children: "Cadence keeps a copy of each scheduled video (an instant APFS clone) so moving or renaming the original won't break a post. Copies are removed when you delete a post." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card card-pad", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "section-title", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Lock, { size: 17 }),
          " Privacy"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted small", style: { margin: 0 }, children: "Cadence has no servers. Videos go straight from this Mac to Instagram and YouTube. Your tokens and secrets are encrypted with the macOS Keychain and never leave this computer." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted small", style: { margin: "10px 0 0" }, children: "No analytics, no tracking, no account with us." })
      ] })
    ] }) })
  ] });
}
function inline(text, onLink) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|\*[^*\s][^*]*\*)/g;
  let last = 0;
  let m;
  let k = 0;
  while (m = re.exec(text)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith("**")) out.push(/* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: inline(tok.slice(2, -2), onLink) }, k++));
    else if (tok.startsWith("`")) out.push(/* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: tok.slice(1, -1) }, k++));
    else if (tok.startsWith("[")) {
      const mm = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(tok);
      const href = mm[2];
      out.push(
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href,
            onClick: (e) => {
              e.preventDefault();
              onLink?.(href);
            },
            children: inline(mm[1], onLink)
          },
          k++
        )
      );
    } else out.push(/* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: inline(tok.slice(1, -1), onLink) }, k++));
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
function parseList(lines, start, indent) {
  const ordered = /^\s*\d+\.\s/.test(lines[start]);
  const items = [];
  let i = start;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      const nxt = lines.slice(i + 1).find((l) => l.trim());
      if (nxt && new RegExp(`^ {${indent}}(\\d+\\.|[-*])\\s`).test(nxt)) {
        i++;
        continue;
      }
      break;
    }
    const lead = line.length - line.trimStart().length;
    const m = /^(\s*)(\d+\.|[-*])\s+(.*)$/.exec(line);
    if (m && lead === indent) {
      items.push({ text: m[3] });
      i++;
    } else if (m && lead > indent) {
      const sub = parseList(lines, i, lead);
      if (items.length) items[items.length - 1].children = sub.block;
      i = sub.next;
    } else if (!m && lead > indent && items.length) {
      items[items.length - 1].text += " " + line.trim();
      i++;
    } else break;
  }
  return { block: { t: "list", ordered, items }, next: i };
}
function parse(md) {
  const lines = md.replace(/\r/g, "").split("\n");
  const blocks = [];
  let anchor;
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    const a = /^<!--\s*anchor:([\w-]+)\s*-->$/.exec(line.trim());
    if (a) {
      anchor = a[1];
      i++;
      continue;
    }
    if (/^<!--.*-->$/.test(line.trim())) {
      i++;
      continue;
    }
    const h = /^(#{1,4})\s+(.*)$/.exec(line);
    if (h) {
      blocks.push({ t: "h", level: h[1].length, text: h[2], id: anchor });
      anchor = void 0;
      i++;
      continue;
    }
    if (/^---+$/.test(line.trim())) {
      blocks.push({ t: "hr" });
      i++;
      continue;
    }
    if (line.startsWith("```")) {
      const buf2 = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) buf2.push(lines[i++]);
      i++;
      blocks.push({ t: "code", text: buf2.join("\n") });
      continue;
    }
    if (line.startsWith(">")) {
      const buf2 = [];
      while (i < lines.length && lines[i].startsWith(">")) buf2.push(lines[i++].replace(/^>\s?/, ""));
      blocks.push({ t: "quote", text: buf2.join(" ") });
      continue;
    }
    if (line.trim().startsWith("|")) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const cells = lines[i].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        if (!cells.every((c) => /^:?-+:?$/.test(c))) rows.push(cells);
        i++;
      }
      blocks.push({ t: "table", head: rows[0] ?? [], rows: rows.slice(1) });
      continue;
    }
    if (/^\s*(\d+\.|[-*])\s/.test(line)) {
      const lead = line.length - line.trimStart().length;
      const { block, next } = parseList(lines, i, lead);
      blocks.push(block);
      i = next;
      continue;
    }
    const buf = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|```|>|\s*(\d+\.|[-*])\s|\||<!--)/.test(lines[i])) buf.push(lines[i++].trim());
    blocks.push({ t: "p", text: buf.join(" ") });
  }
  return blocks;
}
function renderBlock(b, key, onLink) {
  switch (b.t) {
    case "h": {
      const Tag = `h${b.level}`;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { id: b.id ? `guide-${b.id}` : void 0, children: inline(b.text, onLink) }, key);
    }
    case "p":
      return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: inline(b.text, onLink) }, key);
    case "quote":
      return /* @__PURE__ */ jsxRuntimeExports.jsx("blockquote", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: inline(b.text, onLink) }) }, key);
    case "code":
      return /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: b.text }) }, key);
    case "hr":
      return /* @__PURE__ */ jsxRuntimeExports.jsx("hr", { style: { border: 0, borderTop: "1px solid var(--border)", margin: "28px 0" } }, key);
    case "table":
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: b.head.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: inline(c, onLink) }, i)) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: b.rows.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: r.map((c, j) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: inline(c, onLink) }, j)) }, i)) })
      ] }, key);
    case "list": {
      const Tag = b.ordered ? "ol" : "ul";
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { children: b.items.map((it, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
        inline(it.text, onLink),
        it.children && renderBlock(it.children, 0, onLink)
      ] }, i)) }, key);
    }
  }
}
function Markdown({ source, onLink }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: parse(source).map((b, i) => renderBlock(b, i, onLink)) });
}
const guide = `# Setting up Cadence

This guide takes you from zero to your first scheduled Reel and Short. Plan on about **30 minutes** the first time. You only do it once.

You will:

1. Install Cadence on your Mac.
2. Connect **Instagram** (about 15 minutes).
3. Connect **YouTube** (about 10 minutes).
4. Schedule your first post.

You can connect just one platform if you only post to one.

> Cadence has no servers and no account. Videos go straight from your Mac to Instagram and YouTube, and your keys are stored encrypted in the macOS Keychain.

<!-- anchor:install -->
## 1. Install Cadence

1. Download \`Cadence-<version>-arm64.dmg\` (Apple Silicon: M1, M2, M3, M4…) or \`Cadence-<version>-x64.dmg\` (older Intel Macs). Not sure? Apple menu → **About This Mac**: if it says "Chip: Apple M…", pick arm64.
2. Open the .dmg and drag **Cadence** into **Applications**.
3. Open Cadence from Applications. Because the app isn't signed with a paid Apple Developer certificate, macOS asks for confirmation the first time:
   - If you see **"Apple could not verify Cadence…"**, click **Done**, then open **System Settings → Privacy & Security**, scroll down and click **Open Anyway** next to the Cadence message. Confirm with your password.
   - If you see **"Cadence is damaged and can't be opened"**, open the Terminal app, paste \`xattr -cr /Applications/Cadence.app\`, press Return, and open Cadence again. (This removes the "downloaded from the internet" flag; nothing is actually damaged.)
4. Cadence opens on the **Accounts** screen and adds a small icon to the menu bar at the top of your screen.

---

<!-- anchor:instagram -->
## 2. Connect Instagram

Instagram only allows apps to publish to **professional accounts** (Business or Creator) that are **linked to a Facebook Page**. That's a Meta rule, not a Cadence one. You'll then create a free "Meta app", which is just a set of keys that lets Cadence talk to Instagram for you.

### 2.1 Make your Instagram account professional

Skip this if your account is already a Creator or Business account.

1. In the Instagram app, go to your profile → **☰ menu** → **Account type and tools** (sometimes under **Settings and privacy → Account type and tools**).
2. Tap **Switch to professional account**, pick a category, and choose **Creator** or **Business**. Both work with Cadence.

### 2.2 Link Instagram to a Facebook Page

1. If you don't have a Facebook Page yet, create one at [facebook.com/pages/create](https://www.facebook.com/pages/create). Any name works (for example your creator name). It doesn't need to be public-facing or active.
2. Link it: in the Instagram app, go to your profile → **Edit profile** → **Page** (under "Public business information") → choose your Page. Alternatively, on Facebook open your Page → **Settings → Linked accounts → Instagram → Connect account**.

### 2.3 Create a Meta developer account and app

1. Go to [developers.facebook.com](https://developers.facebook.com) and click **Get Started** (or **Log in**) with the Facebook account that manages your Page. Accept the terms and verify your account if asked.
2. Click **My Apps → Create App**.
3. Give it a name like **Cadence** and enter your email.
4. When asked what the app should do (the "use case" step), choose **Other**, then choose the app type **Business**. If you are asked to connect a Business portfolio, you can skip it ("I don't want to connect a business portfolio yet").
5. Click **Create app** and enter your Facebook password if asked.
6. On the app's dashboard, find **Instagram** in the list of products and click **Set up**. If you are offered two options, choose **API setup with Facebook login** (not "Instagram login"). Also add **Facebook Login for Business** if it is offered.

> Leave the app in **Development** mode. You don't need App Review or Business Verification: as the app's admin, you can publish to your own accounts.

### 2.4 Copy your App ID and App Secret

1. In the left sidebar go to **App settings → Basic**.
2. Copy the **App ID** (a long number).
3. Next to **App secret** click **Show**, enter your password, and copy it (32 letters and numbers).

Keep this tab open.

### 2.5 Generate an access token

1. Open the [Graph API Explorer](https://developers.facebook.com/tools/explorer/).
2. On the right, under **Meta App**, select **Cadence** (the app you just made).
3. Under **User or Page**, choose **Get User Access Token** (or **User Token**).
4. Under **Permissions**, click **Add a permission** and add all six of these:
   - \`instagram_basic\`
   - \`instagram_content_publish\`
   - \`instagram_manage_insights\` (lets the **Views** tab read your view counts)
   - \`pages_show_list\`
   - \`pages_read_engagement\`
   - \`business_management\`
   - Only if your Page is managed in **Meta Business Suite** (a business portfolio): also \`ads_management\` and \`ads_read\`. Meta requires them in that setup. Cadence never touches ads.
5. Click **Generate Access Token**. A Facebook window opens:
   - Click **Continue as …**.
   - When asked which Pages and Instagram accounts to allow, select **the Page** from step 2.2 **and your Instagram account** (or choose "Opt in to all current and future…").
   - Leave every permission switched on and click **Save** / **Continue**.
6. Copy the long token that appears in the **Access Token** field (it starts with \`EAA\`).

This token is short-lived, but Cadence immediately trades it for a permanent one, so you only do this once.

### 2.6 Paste everything into Cadence

1. In Cadence open [Accounts](cadence://accounts).
2. In the Instagram card, paste the **App ID**, **App Secret** and **Access token**.
3. Click **Connect Instagram**. If you manage several Pages with Instagram accounts, tick every account you want to post to.

You should see your @username with a green **connected** badge.

**More Instagram accounts:** click **Add Instagram account**. Cadence reuses your App ID and Secret, so you only paste a new access token. Make it as in 2.5 while logged in to Facebook with access to that account's Page, and tick that Page and Instagram account in the Facebook window. One token can cover several accounts: Cadence lists them all and you tick the ones to add.

### Instagram troubleshooting

| Message | What to do |
| --- | --- |
| "No Instagram professional account was found" | Check 2.1 and 2.2, then generate a new token in 2.5 and make sure you ticked both the Page and the Instagram account in the Facebook window. |
| "Instagram permission missing" | One of the six permissions in 2.5 is missing. Generate a new token with all six. |
| Views tab says Instagram "did not allow Cadence to read views" | The token was made without \`instagram_manage_insights\`. Repeat 2.5 with that permission added, then 2.6. Your scheduled posts are not affected. |
| "Instagram sign-in expired or was revoked" | This happens if you change your Facebook password, remove the app's access, or lose admin access to the Page. Repeat 2.5 and 2.6. |
| "Page Publishing Authorization" error | Facebook wants extra verification for your Page. Open the Page on Facebook and follow the prompt (usually confirming your identity), then retry. |
| "Instagram could not process this video" | The file is in a format Instagram rejects. Re-export as H.264, AAC audio, 30 fps, 1080×1920. |

---

<!-- anchor:youtube -->
## 3. Connect YouTube

You'll create a free Google Cloud project, which gives Cadence permission to upload to your channel.

### 3.1 Create a project and enable the YouTube API

1. Open [console.cloud.google.com](https://console.cloud.google.com) and sign in with the Google account that owns your YouTube channel. Accept the terms if asked. No billing or credit card is needed.
2. Click the project picker at the top → **New project** → name it **Cadence** → **Create**. Make sure the new project is selected at the top.
3. Open [the YouTube Data API v3 page](https://console.cloud.google.com/apis/library/youtube.googleapis.com) and click **Enable**.
4. Open [the YouTube Analytics API page](https://console.cloud.google.com/apis/library/youtubeanalytics.googleapis.com) and click **Enable** too. The **Analytics** tab uses it for watch time and retention.

### 3.2 Set up the consent screen

1. Open [Google Auth Platform](https://console.cloud.google.com/auth/overview) (APIs & Services → OAuth consent screen) and click **Get started**.
2. **App information:** app name **Cadence**, choose your email as the support email → **Next**.
3. **Audience:** choose **External** → **Next**.
4. **Contact information:** your email → **Next**, tick the agreement → **Create**.
5. Go to **Audience** in the left menu. Under **Test users**, click **Add users** and add your own Gmail address.

### 3.3 Create the OAuth client

1. Go to **Clients** in the left menu → **Create client**.
2. **Application type: Desktop app**. Name it **Cadence Mac** → **Create**.
3. A window shows the **Client ID** and **Client secret**. **Copy both now** (or click **Download JSON**). Google may not show the secret again; if you lose it, create a new client.

### 3.4 Stop the 7-day sign-out (important)

While your app is in **Testing**, Google signs Cadence out of YouTube **every 7 days**. To avoid that:

1. Go to **Audience** → under **Publishing status**, click **Publish app** → **Confirm**.
2. The status changes to **In production**. You do **not** need to submit for verification. Since only you use it, Google will simply show an "unverified app" warning when you sign in.

### 3.5 Sign in from Cadence

1. In Cadence open [Accounts](cadence://accounts) and paste the **Client ID** and **Client secret** into the YouTube card.
2. Click **Sign in with Google**. Your browser opens.
3. Choose the account that owns your channel. If you see **"Google hasn't verified this app"**, click **Advanced → Go to Cadence (unsafe)**. It's your own app, so this is expected.
4. Tick **every** box (manage your YouTube videos, view your YouTube account, and view YouTube Analytics reports), then click **Continue**.
5. The browser says "YouTube connected". Switch back to Cadence; your channel appears in the YouTube card.

**More channels:** click **Add another channel** and sign in again, choosing the other Google account or brand channel. All channels share the same Client ID. While your Google Cloud app is in Testing, add each extra Google account under **Audience → Test users** first (step 3.2.5). The 100 uploads a day limit is shared by all channels.

<!-- anchor:audit -->
### 3.6 If your uploads stay private

Google may keep videos uploaded from a brand-new, unaudited Cloud project as **private**, even when you ask for public. Google's documentation has been inconsistent about this, so Cadence checks every upload: if YouTube kept a video private, the post's activity log says so and the video is still safely on your channel.

If that happens:

- You can make a video public by hand in [YouTube Studio](https://studio.youtube.com) → Content → Visibility.
- To remove the restriction for good, submit the **YouTube API Services – Audit and Quota Extension Form** at [support.google.com/youtube/contact/yt_api_form](https://support.google.com/youtube/contact/yt_api_form). Describe it honestly: "A personal desktop app that uploads my own videos to my own channel. No other users." Approval usually takes a few days to a few weeks.

### YouTube limits to know

- **Uploads per day:** YouTube's default allowance is **100 uploads per day** per Cloud project, reset at midnight Pacific time. Cadence shows how many you've used. Your channel may also have its own daily upload cap; if you hit it, Cadence retries later.
- **Shorts:** a video becomes a Short when it's **vertical or square** and **3 minutes or less**. Adding \`#Shorts\` to the title or description is optional.
- **Scheduling:** with **Let YouTube publish** (the default), Cadence uploads the Short as soon as you schedule it and YouTube makes it public at your chosen time, even if your Mac is off.

### YouTube troubleshooting

| Message | What to do |
| --- | --- |
| "The YouTube Data API v3 is not enabled" | Do step 3.1.3, wait 2 minutes, then retry. |
| "The YouTube Analytics API is not enabled" | Do step 3.1.4, wait 2 minutes, then click **Refresh** in Analytics. |
| Analytics says "Cadence needs permission to read your YouTube analytics" | You connected before the Analytics tab existed, or left a box unticked. In Accounts, click **Add another channel**, choose the same channel and tick every box. Scheduled posts are kept. |
| The wrong channel was added | Click **Remove** next to it, then **Add another channel** and choose the right account. |
| "Access blocked: Cadence has not completed the Google verification process" | Your account isn't a test user and the app isn't published. Do step 3.2.5 or 3.4. |
| "YouTube sign-in expired or was revoked" | Usually the 7-day limit from step 3.4. Publish the app, then click **Reconnect**. |
| "Google did not return a refresh token" | Go to [myaccount.google.com/permissions](https://myaccount.google.com/permissions), remove Cadence, then sign in again. |
| "This Google account has no YouTube channel" | Create a channel at [youtube.com](https://www.youtube.com) first, or sign in with the right account. |

---

<!-- anchor:using -->
## 4. Scheduling your posts

1. Click **New Post** and drag your MP4 or MOV files into the window (or click **Choose videos**). You can add many at once.
2. For each video, choose **Instagram**, **YouTube** or both, write the caption, and check the YouTube title (it's filled from your caption's first line).
3. Pick a date and time, or **Post now**. With several videos, **Spread schedule** gives each one its own slot (for example every day at 6 PM).
4. Click **Schedule** (or **Schedule all**).

**Several accounts:** when you've connected more than one Instagram account or YouTube channel, a **Post to** card appears at the top of the post. Tick the accounts this video goes to. Ticking two accounts creates two separate posts (one per account) at the same time, which you can then edit or move on their own. The Queue, Calendar and History show which account each post goes to, the Views tab shows every account plus a combined total, and Analytics has an account switch at the top.

**Custom YouTube thumbnail (optional):** in YouTube details, click **Choose image** (or drop a PNG or JPEG on the box). Cadence shrinks big images to YouTube's 2 MB limit and sets the thumbnail right after the upload. YouTube only allows custom thumbnails on **verified channels**: verify yours once with a phone number at [youtube.com/verify](https://www.youtube.com/verify). If it isn't verified, the Short still posts and the post's activity log explains why the thumbnail was skipped.

The right side shows a live phone preview and checks every video against each platform's rules before anything uploads.

### How posting works

- **Instagram:** Instagram doesn't let apps schedule reels on its servers, so Cadence does it on your Mac. It uploads the reel about 10 minutes early (you can change this in [Settings](cadence://settings)), lets Instagram process it, and publishes it right on time.
- **YouTube:** Cadence uploads right away and YouTube publishes at your time on its own.
- If something fails because of the network, Cadence retries automatically with increasing delays. Real problems (for example a rejected video) show up in **History → Needs attention** with the exact reason and a **Retry** button.
- Cadence never posts the same video twice: if it was interrupted mid-publish, it checks with Instagram before trying again.

### Your video folder (Library tab)

If you always export your edits to the same place, open **Library** and click **Choose folder** (for example \`Movies › Exports\`). Cadence lists every MP4 and MOV in it and its subfolders, newest first, and updates the list when you add files.

- Each video shows its length, shape, and whether it's ready for a **Reel** and a **Short** (green tick, yellow warning, or red cross; hover for the reason).
- Badges show which videos are already **Posted** or **In queue**, so you don't post the same clip twice. **Not posted** filters to the fresh ones.
- Use the slider next to the sort menu (or **⌘ −** and **⌘ +**) to show from 2 to 12 videos per row. **⌘ 0** goes back to 5.
- Hover a video to play it. Click to select several (Shift-click selects a range), then **Create posts**. Or hover one and click **Post this**.
- Your files are never moved or changed. Cadence makes its own copy when you schedule, so you can tidy the folder afterwards.

### Your views (Views tab)

**Views** shows the total views on each connected account, a combined total, how much they grew over the last 7, 30 or 90 days, and your most-viewed posts.

- **YouTube:** the total is YouTube's own lifetime view count for your channel. Top videos come from your latest 200 uploads.
- **Instagram:** Instagram doesn't give a single account total, so Cadence adds up the views of each of your posts (up to your latest 1,000). This needs the \`instagram_manage_insights\` permission from step 2.5.
- Numbers refresh when you open the tab (if they're over 15 minutes old), every few hours in the background, or when you click **Refresh**. The growth lines fill in as Cadence checks each day.
- Posts marked **via Cadence** were published by this app.

### Watch time, skip rate and retention (Analytics tab)

**Analytics** shows how people watch each video, like the dashboards inside Instagram and YouTube Studio. Click a column title to sort; click a row for details.

- **Instagram Reels (latest 50):** views, reach, **average watch time**, **skip rate** (the share of views that swiped away in the first 3 seconds; lower is better), total watch time, shares and saves. It also highlights your best hook and the reel watched longest, and how much of each reel an average play covers.
- **YouTube (latest 50 uploads):** views, engaged views, **average % viewed** (over 100% means people rewatched, common for Shorts), average view duration, watch time, likes and subscribers gained, plus where your views came from (Shorts feed, search, and so on) over the last 28 days. Click a video for its **audience retention graph**, with a note on whether it's above or below typical for its length. **Retention replay** plays the Short right next to the graph: a playhead follows the video, a badge shows how many viewers are still watching at that second, and the biggest drop-offs (and any part people rewatch) are listed so you can jump straight to them. Shorts posted with Cadence play automatically. For others, Cadence looks for a file of the same length in your Library folder, or you choose the file once (YouTube's API doesn't let apps download videos).
- **Best time to post:** a heatmap of how your posts did by weekday and time of day (in your Mac's time zone), with your best window, best days and weakest window. Each post is compared with the ones you posted around the same time, so a growing account doesn't skew it. It uses up to 1,000 reels or 200 Shorts once the Views tab has loaded, needs at least 8 posts older than 2 days, and **Use … as my times** makes Compose suggest those times for new posts.
- **Best video length:** groups your videos by length (under 10 s, 10–15 s, 15–20 s and so on) and shows, for each group, how many views they got compared with your typical post and what share of the video people watched. Your **sweet spot** is the length that clearly gets the most views. Like best time to post, it compares each post with the ones around it and needs at least 8 posts older than 2 days. Instagram doesn't report a reel's length, so Cadence reads it from the start of each video file (a few kilobytes, not the whole video) and remembers it.
- **Exact numbers:** hover any shortened number (like 62K) to see the exact count.
- **What isn't available:** Instagram's API has no retention graph, and YouTube's API doesn't share the Shorts "stayed to watch vs swiped away" figure, so Cadence can't show those. Instagram marks skip rate as still in development; if your account doesn't get it yet, Cadence says so.
- Numbers lag 1 to 3 days behind the apps, the same as their own dashboards' API data.

<!-- anchor:awake -->
### Keep Cadence running for Instagram

For Instagram posts, Cadence must be **open** (it can be hidden; closing the window keeps it in the menu bar) and your Mac must be **awake** at posting time.

- Turn on **Open at login** in [Settings](cadence://settings) so it starts after a restart.
- **Keep Mac awake before posts** (on by default) stops your Mac from idling to sleep while uploads run or a post is due soon.
- A **closed MacBook lid** still puts the Mac to sleep. If you post at times you're away, keep the lid open and plugged in, or use an external display.
- If your Mac was off at posting time, Cadence posts as soon as it's back, or asks you first if you choose **Ask me first** in Settings.

### Recommended video format

| Setting | Recommended |
| --- | --- |
| Resolution | 1080 × 1920 (9:16 vertical) |
| Codec | H.264 (or HEVC) with AAC audio |
| Frame rate | 24, 25, 30 or 60 fps |
| Length | 3 seconds to 3 minutes (Shorts max 3:00, Reels max 15:00) |
| File size | Under 300 MB for Instagram |

In Final Cut Pro, Premiere, CapCut or iMovie, the default "1080p H.264" export at 9:16 works.

---

## Privacy and security

- Your Meta token, App Secret and Google sign-in are encrypted with the **macOS Keychain** and stored only on this Mac.
- Cadence talks only to \`graph.facebook.com\`, \`rupload.facebook.com\` and Google's YouTube and sign-in servers.
- To remove Cadence's access at any time: Instagram via [Facebook → Settings → Business integrations](https://www.facebook.com/settings?tab=business_tools), YouTube via [myaccount.google.com/permissions](https://myaccount.google.com/permissions).
`;
function Guide() {
  const { guideAnchor, go } = useApp();
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!guideAnchor) return;
    const el = document.getElementById(`guide-${guideAnchor}`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [guideAnchor]);
  const onLink = (href) => {
    if (href.startsWith("#")) {
      document.getElementById(`guide-${href.slice(1)}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (href === "cadence://accounts") go("accounts");
    else if (href === "cadence://settings") go("settings");
    else if (/^https:\/\//.test(href)) void api.openExternal(href);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Topbar, { title: "Setup Guide", subtitle: "Everything you need, step by step" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "page", ref, children: /* @__PURE__ */ jsxRuntimeExports.jsx("article", { className: "guide", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Markdown, { source: guide, onLink }) }) })
  ] });
}
function age(ms, now) {
  const days = (now - ms) / 864e5;
  if (days < 1) return relative(ms, now);
  if (days < 7) return `${Math.floor(days)}d ago`;
  const d = new Date(ms);
  return d.toLocaleDateString(void 0, { month: "short", day: "numeric", ...d.getFullYear() === new Date(now).getFullYear() ? {} : { year: "numeric" } });
}
const TEXT_CHECKS = /* @__PURE__ */ new Set(["caption", "hashtags", "mentions", "title", "description", "tags"]);
function fitOf(checks) {
  const relevant = checks.filter((c) => !TEXT_CHECKS.has(c.id));
  const err = relevant.find((c) => c.severity === "error");
  if (err) return { severity: "error", detail: err.detail ?? err.label };
  const warn = relevant.find((c) => c.severity === "warn");
  if (warn) return { severity: "warn", detail: warn.detail ?? warn.label };
  return { severity: "ok", detail: "Ready to post" };
}
function fits(media2) {
  return { ig: fitOf(validateInstagram(media2, "").checks), yt: fitOf(validateYouTube(media2, "", "", []).checks) };
}
function usageOf(posts) {
  const m = /* @__PURE__ */ new Map();
  const rank = { posted: 3, scheduled: 2, draft: 1 };
  for (const p of posts) {
    const st = postStatus(p);
    let u = null;
    if (st === "published" || st === "partial" || p.instagram.state === "published" || p.youtube.state === "published") {
      u = { kind: "posted", label: "Posted", post: p };
    } else if (isUpcoming(p) && st !== "draft") {
      u = { kind: "scheduled", label: p.scheduledAt ? shortDateTime(new Date(p.scheduledAt)) : "Scheduled", post: p };
    } else if (st === "draft") {
      u = { kind: "draft", label: "Draft", post: p };
    }
    if (!u) continue;
    const prev = m.get(p.video.originalPath);
    if (!prev || rank[u.kind] > rank[prev.kind]) m.set(p.video.originalPath, u);
  }
  return m;
}
function Library() {
  const { snap, go, now } = useApp();
  const { toast } = useFeedback();
  const [listing, setListing] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(true);
  const [query, setQuery] = reactExports.useState("");
  const [filter, setFilter] = reactExports.useState("all");
  const [sort, setSort] = reactExports.useState("newest");
  const [selected, setSelected] = reactExports.useState([]);
  const [thumbs, setThumbs] = reactExports.useState({});
  const folder = snap.settings.libraryFolder;
  const savedCols = snap.settings.libraryColumns ?? 5;
  const [cols, setColsState] = reactExports.useState(savedCols);
  reactExports.useEffect(() => setColsState(savedCols), [savedCols]);
  const saveTimer = reactExports.useRef(void 0);
  const setCols = (n) => {
    const v = Math.min(LIBRARY_COLUMNS.max, Math.max(LIBRARY_COLUMNS.min, Math.round(n)));
    setColsState(v);
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => void api.updateSettings({ libraryColumns: v }).catch(() => {
    }), 300);
  };
  const colsRef = reactExports.useRef(cols);
  colsRef.current = cols;
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (!(e.metaKey || e.ctrlKey) || e.altKey) return;
      if (e.key === "=" || e.key === "+") setCols(colsRef.current - 1);
      else if (e.key === "-" || e.key === "_") setCols(colsRef.current + 1);
      else if (e.key === "0") setCols(5);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const load = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      setListing(await api.listFolder());
    } catch (e) {
      toast("err", e.message);
    } finally {
      setLoading(false);
    }
  };
  reactExports.useEffect(() => {
    void load();
    const rescan=()=>void load(true);
    window.addEventListener("cadence-refresh-page",rescan);
    const unsubscribe=api.onFolderChanged(rescan);
    return ()=>{unsubscribe();window.removeEventListener("cadence-refresh-page",rescan);};
  }, [folder]);
  reactExports.useEffect(() => {
    if (!listing) return;
    let alive = true;
    const todo = listing.videos.filter((v) => !v.thumbUrl && !v.error && v.media && !thumbs[v.path]);
    (async () => {
      for (const v of todo) {
        if (!alive) return;
        try {
          const dataUrl = await captureFrame(api.folderUrl(v.relPath), Math.min(1, (v.media?.durationSec ?? 3) / 3), 300);
          const url = await api.saveFolderThumb(v.path, dataUrl) ?? dataUrl;
          if (alive) setThumbs((t) => ({ ...t, [v.path]: url }));
        } catch {
        }
      }
    })();
    return () => {
      alive = false;
    };
  }, [listing]);
  const usage = reactExports.useMemo(() => usageOf(snap.posts), [snap]);
  const videos = reactExports.useMemo(() => {
    if (!listing) return [];
    const q = query.trim().toLowerCase();
    const list = listing.videos.filter((v) => {
      if (q && !v.relPath.toLowerCase().includes(q)) return false;
      const u = usage.get(v.path);
      if (filter === "unused") return !u;
      if (filter === "scheduled") return u?.kind === "scheduled" || u?.kind === "draft";
      if (filter === "posted") return u?.kind === "posted";
      return true;
    });
    const by = {
      newest: (a, b) => b.mtimeMs - a.mtimeMs,
      oldest: (a, b) => a.mtimeMs - b.mtimeMs,
      name: (a, b) => a.relPath.localeCompare(b.relPath, void 0, { numeric: true }),
      longest: (a, b) => (b.media?.durationSec ?? 0) - (a.media?.durationSec ?? 0)
    };
    return list.sort(by[sort]);
  }, [listing, query, filter, sort, usage]);
  const counts = reactExports.useMemo(() => {
    const all = listing?.videos ?? [];
    return {
      all: all.length,
      unused: all.filter((v) => !usage.has(v.path)).length,
      scheduled: all.filter((v) => ["scheduled", "draft"].includes(usage.get(v.path)?.kind ?? "")).length,
      posted: all.filter((v) => usage.get(v.path)?.kind === "posted").length
    };
  }, [listing, usage]);
  const choose = async () => {
    try {
      setListing(await api.chooseFolder());
      setSelected([]);
    } catch (e) {
      toast("err", e.message);
    }
  };
  const toggle = (v, e) => {
    if (v.error) return;
    if (e?.shiftKey && selected.length) {
      const last = videos.findIndex((x) => x.path === selected[selected.length - 1]);
      const here = videos.findIndex((x) => x.path === v.path);
      const [a, b] = last < here ? [last, here] : [here, last];
      const range = videos.slice(a, b + 1).filter((x) => !x.error).map((x) => x.path);
      setSelected((s) => [.../* @__PURE__ */ new Set([...s, ...range])]);
      return;
    }
    setSelected((s) => s.includes(v.path) ? s.filter((p) => p !== v.path) : [...s, v.path]);
  };
  const createPosts = (paths) => {
    if (!paths.length) return;
    if (paths.length > 100) {
      toast("err", "You can add up to 100 videos at once.");
      return;
    }
    go("compose", { compose: { paths } });
    setSelected([]);
  };
  const folderName = folder?.split("/").filter(Boolean).pop();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Topbar,
      {
        title: "Library",
        subtitle: folder ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "row", style: { gap: 6 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Folder, { size: 14 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ellipsis", style: { maxWidth: 360 }, title: folder, children: folderName }),
          listing?.exists && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "faint", children: [
            "· ",
            listing.videos.length,
            " videos"
          ] })
        ] }) : void 0,
        children: folder && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn icon", title: "Show in Finder", onClick: () => api.reveal(folder), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.External, { size: 16 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn icon", title: "Refresh", onClick: () => load(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Retry, { size: 16 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn", onClick: choose, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Folder, { size: 16 }),
            " Change folder"
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "page", children: !folder ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lib-hero card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lib-hero-art", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Library, { size: 40 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Pick your video folder" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "Choose the folder where you export your edits (for example ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Movies › Exports" }),
        "). Cadence shows every MP4 and MOV inside it, checks which ones are ready for Reels and Shorts, and remembers which ones you've already posted."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn primary lg", onClick: choose, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Folder, { size: 16 }),
        " Choose folder"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "faint", style: { fontSize: 12, marginTop: 14 }, children: "Your videos stay where they are. New files show up automatically." })
    ] }) : listing && !listing.exists && !loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "notice warn", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Alert, { size: 16 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grow", children: [
        "Cadence can't find ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: folder }),
        ". It may have been moved, renamed, or be on a drive that isn't connected."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn sm", onClick: choose, children: "Choose again" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lib-toolbar", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "search", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Search, { size: 15 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input", placeholder: "Search videos", value: query, onChange: (e) => setQuery(e.target.value) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Segmented,
          {
            value: filter,
            onChange: setFilter,
            options: [
              { value: "all", label: `All ${counts.all}` },
              { value: "unused", label: `Not posted ${counts.unused}` },
              { value: "scheduled", label: `In queue ${counts.scheduled}` },
              { value: "posted", label: `Posted ${counts.posted}` }
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grow" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lib-zoom", title: "Videos per row (⌘− / ⌘+)", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn ghost icon sm", "aria-label": "More per row", onClick: () => setCols(cols + 1), disabled: cols >= LIBRARY_COLUMNS.max, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.GridMany, { size: 15 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: LIBRARY_COLUMNS.min,
              max: LIBRARY_COLUMNS.max,
              step: 1,
              value: LIBRARY_COLUMNS.max + LIBRARY_COLUMNS.min - cols,
              onChange: (e) => setCols(LIBRARY_COLUMNS.max + LIBRARY_COLUMNS.min - Number(e.target.value)),
              "aria-label": "Thumbnail size"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn ghost icon sm", "aria-label": "Fewer per row", onClick: () => setCols(cols - 1), disabled: cols <= LIBRARY_COLUMNS.min, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.GridFew, { size: 15 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "lib-zoom-n", children: [
            cols,
            " per row"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: "input", value: sort, onChange: (e) => setSort(e.target.value), style: { width: 150 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "newest", children: "Newest first" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "oldest", children: "Oldest first" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "name", children: "Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "longest", children: "Longest first" })
        ] })
      ] }),
      listing?.truncated && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "notice", style: { marginBottom: 16 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Alert, { size: 16 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grow", children: "This folder has a lot of videos. Cadence shows the 2,000 most recent." })
      ] }),
      loading && !listing ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "empty", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) }) : !videos.length ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "empty", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "empty-art", style: { margin: "0 auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Film, { size: 36 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: listing?.videos.length ? "No videos match" : "No videos in this folder yet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: listing?.videos.length ? "Try another filter or search." : "Export an MP4 or MOV into this folder and it will appear here." })
      ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cx("lib-grid", cols >= 7 && "dense", cols >= 10 && "tiny"), style: { ["--cols"]: cols }, children: videos.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        VideoCard,
        {
          v,
          thumb: v.thumbUrl ?? thumbs[v.path],
          usage: usage.get(v.path),
          selected: selected.includes(v.path),
          now,
          onToggle: (e) => toggle(v, e),
          onOpen: () => v.error ? void 0 : createPosts([v.path]),
          onShowPost: (id) => go("queue", { highlight: id })
        },
        v.path
      )) })
    ] }) }),
    selected.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "select-bar", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "count", children: selected.length }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "selected" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn ghost sm", onClick: () => setSelected([]), children: "Clear" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn primary", onClick: () => createPosts(videos.filter((v) => selected.includes(v.path)).map((v) => v.path)), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Plus, { size: 15 }),
        " ",
        selected.length === 1 ? "Create post" : `Create ${selected.length} posts`
      ] })
    ] })
  ] });
}
function FitChip({ mark, label, fit }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: cx("fit", fit.severity), title: `${label}: ${fit.detail}`, children: [
    mark,
    fit.severity === "ok" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Check, { size: 12 }) : fit.severity === "warn" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Alert, { size: 12 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.X, { size: 12 })
  ] });
}
function VideoCard({
  v,
  thumb,
  usage,
  selected,
  now,
  onToggle,
  onOpen,
  onShowPost
}) {
  const [hover, setHover] = reactExports.useState(false);
  const timer = reactExports.useRef(void 0);
  const f = v.media ? fits(v.media) : null;
  const vertical = v.media ? v.media.height >= v.media.width : true;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cx("lib-card", selected && "selected", v.error && "broken"),
      onClick: onToggle,
      onDoubleClick: onOpen,
      onMouseEnter: () => {
        timer.current = setTimeout(() => setHover(true), 450);
      },
      onMouseLeave: () => {
        clearTimeout(timer.current);
        setHover(false);
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lib-thumb", style: thumb ? { ["--bg-img"]: `url("${thumb}")` } : void 0, children: [
          thumb ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: thumb, alt: "", style: { objectFit: vertical ? "cover" : "contain" }, draggable: false }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lib-ph", children: v.error ? /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Error, { size: 28 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Film, { size: 28 }) }),
          hover && !v.error && /* @__PURE__ */ jsxRuntimeExports.jsx("video", { src: api.folderUrl(v.relPath), autoPlay: true, muted: true, loop: true, playsInline: true, style: { objectFit: vertical ? "cover" : "contain" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              className: cx("lib-check", selected && "on"),
              "aria-label": selected ? "Deselect" : "Select",
              onClick: (e) => {
                e.stopPropagation();
                onToggle(e);
              },
              children: selected && /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Check, { size: 13 })
            }
          ),
          usage && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: cx("lib-status", usage.kind),
              onClick: (e) => {
                e.stopPropagation();
                onShowPost(usage.post.id);
              },
              title: "Show this post",
              children: [
                usage.kind === "posted" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Check, { size: 11 }) : usage.kind === "scheduled" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Clock, { size: 11 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Edit, { size: 11 }),
                usage.label
              ]
            }
          ),
          v.media && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lib-dur", children: formatDuration(v.media.durationSec) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              className: "lib-use",
              onClick: (e) => {
                e.stopPropagation();
                onOpen();
              },
              disabled: !!v.error,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Plus, { size: 14 }),
                " Post this"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lib-meta", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "name ellipsis", title: v.relPath, children: v.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sub ellipsis", children: v.error ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--err)" }, children: v.error }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            v.media && `${aspectLabel(v.media.width, v.media.height)} · `,
            formatBytes(v.sizeBytes),
            " · ",
            age(v.mtimeMs, now)
          ] }) }),
          f && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fits", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FitChip, { mark: /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 13 }), label: "Instagram Reel", fit: f.ig }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FitChip, { mark: /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 13 }), label: "YouTube Short", fit: f.yt }),
            v.relPath.includes("/") && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint ellipsis", style: { fontSize: 11, marginLeft: "auto", maxWidth: 90 }, title: v.relPath, children: v.relPath.split("/").slice(0, -1).join("/") })
          ] })
        ] })
      ]
    }
  );
}
const TRAFFIC_LABELS = {
  SHORTS: "Shorts feed",
  SUBSCRIBER: "Subscribers & home",
  YT_SEARCH: "YouTube search",
  RELATED_VIDEO: "Suggested videos",
  EXT_URL: "External sites",
  NO_LINK_OTHER: "Direct or unknown",
  PLAYLIST: "Playlists",
  YT_CHANNEL: "Channel page",
  YT_OTHER_PAGE: "Other YouTube pages",
  HASHTAGS: "Hashtags",
  SOUND_PAGE: "Sound pages",
  NOTIFICATION: "Notifications",
  ADVERTISING: "Ads",
  END_SCREEN: "End screens",
  VIDEO_REMIXES: "Remixes",
  SHORTS_CONTENT_LINKS: "Shorts related video links",
  ANNOTATION: "Cards & annotations",
  CAMPAIGN_CARD: "Campaign cards",
  YT_PLAYLIST_PAGE: "Playlist pages",
  LIVE_REDIRECT: "Live redirects",
  PRODUCT_PAGE: "Product pages",
  IMMERSIVE_LIVE: "Live feed"
};
const BLOCK_HOURS = 3;
const BLOCKS = 24 / BLOCK_HOURS;
const SETTLE_MS = 2 * 864e5;
const MIN_SAMPLES = 8;
const NEIGHBOURS = 10;
const SHRINK$1 = 2;
function neighbourScores(posts) {
  return posts.map((p, i) => {
    const from = Math.max(0, Math.min(i - NEIGHBOURS / 2, posts.length - NEIGHBOURS - 1));
    const around = posts.slice(from, from + NEIGHBOURS + 1).filter((_, j) => from + j !== i).map((x) => x.views);
    const typical = around.length ? median$1(around) : p.views;
    return Math.max(-3, Math.min(3, Math.log2((p.views + 1) / (typical + 1))));
  });
}
function median$1(xs) {
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}
const lift = (a) => a.n ? 2 ** (a.sum / (a.n + SHRINK$1)) : 1;
const rawLift = (a) => a.n ? 2 ** (a.sum / a.n) : 1;
function analyzeTiming(samples, now = Date.now()) {
  const posts = samples.map(([at, views]) => ({ t: Date.parse(at), views })).filter((p) => Number.isFinite(p.t) && p.t <= now - SETTLE_MS && Number.isFinite(p.views) && p.views >= 0).sort((a, b) => a.t - b.t);
  const blocks = Array.from({ length: BLOCKS }, () => ({ sum: 0, n: 0 }));
  const days = Array.from({ length: 7 }, () => ({ sum: 0, n: 0 }));
  const cells = Array.from({ length: 7 }, () => Array.from({ length: BLOCKS }, () => ({ sum: 0, n: 0 })));
  const scores = neighbourScores(posts);
  posts.forEach((p, i) => {
    const score = scores[i];
    const d = new Date(p.t);
    const b = Math.floor(d.getHours() / BLOCK_HOURS);
    for (const a of [blocks[b], days[d.getDay()], cells[d.getDay()][b]]) {
      a.sum += score;
      a.n++;
    }
  });
  const blockOut = blocks.map((a, i) => ({ start: i * BLOCK_HOURS, n: a.n, lift: rawLift(a), shrunk: lift(a) }));
  const dayOut = days.map((a, i) => ({ day: i, n: a.n, lift: rawLift(a), shrunk: lift(a) }));
  const enough = posts.length >= MIN_SAMPLES;
  const pick = (xs, k) => enough ? xs.filter((x) => x.n >= 2 && x.shrunk > 1.08).sort((a, b) => b.shrunk - a.shrunk).slice(0, k) : [];
  const strip = ({ shrunk: _s, ...rest }) => rest;
  const worst = enough ? blockOut.filter((x) => x.n >= 2 && x.shrunk < 0.92).sort((a, b) => a.shrunk - b.shrunk)[0] : void 0;
  return {
    n: posts.length,
    blocks: blockOut.map(strip),
    days: dayOut.map(strip),
    cells: cells.map((row) => row.map((a) => ({ n: a.n, lift: rawLift(a) }))),
    bestBlocks: pick(blockOut, 3).map(strip),
    bestDays: pick(dayOut, 2).map(strip),
    worstBlock: worst && strip(worst)
  };
}
function suggestedTimes(best) {
  return best.bestBlocks.map((b) => `${String(b.start).padStart(2, "0")}:00`).sort();
}
function blockLabel(start) {
  const fmt2 = (h) => {
    const hh = h % 24;
    const ampm = hh < 12 ? "AM" : "PM";
    const h12 = hh % 12 === 0 ? 12 : hh % 12;
    return { h12, ampm };
  };
  const a = fmt2(start);
  const b = fmt2(start + BLOCK_HOURS);
  return a.ampm === b.ampm ? `${a.h12}–${b.h12} ${b.ampm}` : `${a.h12} ${a.ampm}–${b.h12} ${b.ampm}`;
}
function watchAt(points, at) {
  if (!points.length) return null;
  if (at <= points[0].at) return points[0].watch;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    if (at <= b.at) return a.watch + (b.watch - a.watch) * (at - a.at) / (b.at - a.at || 1);
  }
  return points[points.length - 1].watch;
}
function retentionMoments(points, durationSec, maxDrops = 3) {
  if (points.length < 4) return [];
  const step = points.length > 1 ? points[1].at - points[0].at : 0.01;
  const windowAt = durationSec && durationSec > 0 ? Math.max(step, 2 / durationSec) : 0.04;
  const k = Math.max(1, Math.round(windowAt / step));
  const changes = points.slice(k).map((p, j) => ({ from: points[j].at, to: p.at, i: j, d: p.watch - points[j].watch }));
  const pick = (sign, min, max) => {
    const out = [];
    for (const c of [...changes].sort((a, b) => sign * (b.d - a.d))) {
      if (out.length >= max || sign * c.d < min) break;
      if (out.some((o) => Math.abs(o.i - c.i) < k + 2)) continue;
      out.push(c);
    }
    return out.map((c) => ({ kind: sign > 0 ? "rewatch" : "drop", from: c.from, to: c.to, change: Math.abs(c.d) }));
  };
  const steepest = Math.max(0, ...changes.map((c) => -c.d));
  const drops = pick(-1, Math.max(0.04, steepest * 0.4), maxDrops);
  const rewatch = pick(1, 0.04, 2).filter((m) => m.from >= 0.05).slice(0, 1);
  return [...drops, ...rewatch].sort((a, b) => a.from - b.from);
}
const LENGTH_EDGES = [0, 10, 15, 20, 30, 45, 60, 90, 180];
const MIN_LENGTH_SAMPLES = 8;
const SHRINK = 2;
const secOrMin = (s, short2) => s >= 120 && s % 60 === 0 ? `${s / 60}${short2 ? "m" : " min"}` : `${s}s`;
function lengthLabel(b) {
  if (b.from === 0) return `under ${b.to}s`;
  if (!Number.isFinite(b.to)) return `${secOrMin(b.from, false)}+`;
  if (b.to <= 90) return `${b.from}–${b.to}s`;
  return `${secOrMin(b.from, false)}–${secOrMin(b.to, false)}`;
}
function shortLengthLabel(b) {
  if (b.from === 0) return `<${b.to}s`;
  if (!Number.isFinite(b.to)) return `${secOrMin(b.from, true)}+`;
  if (b.to <= 90) return `${b.from}–${b.to}s`;
  return `${secOrMin(b.from, true)}–${secOrMin(b.to, true)}`;
}
function median(xs) {
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}
function analyzeLength(samples, now = Date.now()) {
  const posts = samples.map((s) => ({ ...s, t: Date.parse(s.publishedAt) })).filter((p) => Number.isFinite(p.t) && p.t <= now - SETTLE_MS && p.durationSec > 0 && Number.isFinite(p.views) && p.views >= 0).sort((a, b) => a.t - b.t);
  const scores = neighbourScores(posts);
  const edges = [...LENGTH_EDGES, Infinity];
  const acc = edges.slice(0, -1).map((from, i) => ({ from, to: edges[i + 1], sum: 0, n: 0, watched: [], views: [] }));
  posts.forEach((p, i) => {
    const a = acc.find((b) => p.durationSec >= b.from && p.durationSec < b.to);
    a.sum += scores[i];
    a.n++;
    a.views.push(p.views);
    if (p.watchedPct != null && Number.isFinite(p.watchedPct)) a.watched.push(p.watchedPct);
  });
  const used = acc.map((a, i) => a.n ? i : -1).filter((i) => i >= 0);
  const slice = used.length ? acc.slice(used[0], used[used.length - 1] + 1) : [];
  const scored = slice.map((a) => ({
    band: {
      from: a.from,
      to: a.to,
      n: a.n,
      lift: a.n ? 2 ** (a.sum / a.n) : null,
      watchedPct: a.watched.length ? a.watched.reduce((x, y) => x + y, 0) / a.watched.length : null,
      medianViews: a.views.length ? median(a.views) : null
    },
    shrunk: a.n ? 2 ** (a.sum / (a.n + SHRINK)) : 1
  }));
  const enough = posts.length >= MIN_LENGTH_SAMPLES;
  const ranked = enough ? scored.filter((x) => x.band.n >= 2) : [];
  const best = ranked.filter((x) => x.shrunk > 1.08).sort((a, b) => b.shrunk - a.shrunk)[0];
  const worst = ranked.filter((x) => x.shrunk < 0.92).sort((a, b) => a.shrunk - b.shrunk)[0];
  const watched = ranked.filter((x) => x.band.watchedPct != null).sort((a, b) => b.band.watchedPct - a.band.watchedPct);
  return {
    n: posts.length,
    bands: scored.map((x) => x.band),
    best: best?.band,
    worst: worst && worst !== best ? worst.band : void 0,
    mostWatched: watched.length >= 2 ? watched[0].band : void 0
  };
}
function secs(v) {
  if (v == null) return "—";
  if (v < 60) return `${v.toFixed(v < 10 ? 1 : 0)}s`;
  const m = Math.floor(v / 60);
  const s = Math.round(v % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}
function hours(sec) {
  if (sec == null) return "—";
  const h = sec / 3600;
  if (h < 1) return `${Math.round(sec / 60)} min`;
  return `${h < 10 ? h.toFixed(1) : Math.round(h).toLocaleString()} h`;
}
const pct = (v, digits = 0) => v == null ? "—" : `${v.toFixed(digits)}%`;
function avg(xs) {
  const v = xs.filter((x) => x != null && Number.isFinite(x));
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
}
function sum(xs) {
  const v = xs.filter((x) => x != null && Number.isFinite(x));
  return v.length ? v.reduce((a, b) => a + b, 0) : null;
}
function dateShort(iso) {
  return iso ? new Date(iso).toLocaleDateString(void 0, { month: "short", day: "numeric" }) : "";
}
function Analytics() {
  const { snap, go, now } = useApp();
  const { toast } = useFeedback();
  const a = snap.analytics;
  const { instagram: igAcc, youtube: ytAcc } = snap.accounts;
  const [platform, setPlatform] = reactExports.useState(igAcc.length || !ytAcc.length ? "instagram" : "youtube");
  const [igSel, setIgSel] = reactExports.useState(igAcc[0]?.id);
  const [ytSel, setYtSel] = reactExports.useState(ytAcc[0]?.id);
  const igId = igAcc.some((x) => x.id === igSel) ? igSel : igAcc[0]?.id;
  const ytId = ytAcc.some((x) => x.id === ytSel) ? ytSel : ytAcc[0]?.id;
  const ig = igId ? a.instagram[igId] : void 0;
  const yt = ytId ? a.youtube[ytId] : void 0;
  const refresh = async (manual) => {
    try {
      await api.refreshAnalytics();
      if (manual) toast("ok", "Analytics updated.");
    } catch (e) {
      toast("err", e.message);
    }
  };
  const timingFor = (p, id) => {
    const fromInsights = snap.insights.accounts[accountKey(p, id)]?.timing;
    if (fromInsights?.length) return fromInsights;
    const rows = (p === "instagram" ? a.instagram[id]?.reels : a.youtube[id]?.videos) ?? [];
    return rows.filter((r) => r.publishedAt && r.views != null).map((r) => [r.publishedAt, r.views]);
  };
  const fetched = Date.parse((platform === "instagram" ? ig?.fetchedAt : yt?.fetchedAt) ?? "") || 0;
  const noAccounts = !igAcc.length && !ytAcc.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Topbar, { title: "Analytics", subtitle: fetched ? `Updated ${relative(fetched, now)}` : void 0, children: [
      !noAccounts && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Segmented,
        {
          value: platform,
          onChange: setPlatform,
          options: [
            { value: "instagram", label: "Instagram Reels" },
            { value: "youtube", label: "YouTube" }
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn", onClick: () => refresh(true), disabled: a.refreshing || noAccounts, children: [
        a.refreshing ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Retry, { size: 16 }),
        " Refresh"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "page", children: noAccounts ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "empty", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "empty-art", style: { margin: "0 auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Chart, { size: 36 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Connect an account to see analytics" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Watch time, skip rate and audience retention for every Reel and Short." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn primary lg", onClick: () => go("accounts"), children: "Connect accounts" })
    ] }) }) : platform === "instagram" ? igId ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      igAcc.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(AccountSwitch, { value: igId, onChange: setIgSel, options: igAcc.map((x) => ({ id: x.id, label: `@${x.username}`, avatar: x.profilePictureUrl })) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        InstagramPanel,
        {
          timing: timingFor("instagram", igId),
          reels: ig?.reels,
          unavailable: ig?.unavailable ?? [],
          error: a.errors[accountKey("instagram", igId)],
          loading: a.refreshing,
          onGuide: () => go("guide", { guideAnchor: "instagram" })
        },
        igId
      )
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ConnectCard, { name: "Instagram", onConnect: () => go("accounts") }) : ytId ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      ytAcc.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(AccountSwitch, { value: ytId, onChange: setYtSel, options: ytAcc.map((x) => ({ id: x.id, label: x.channelTitle, avatar: x.thumbnailUrl })) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        YouTubePanel,
        {
          channelId: ytId,
          timing: timingFor("youtube", ytId),
          videos: yt?.videos,
          traffic: yt?.traffic ?? [],
          error: a.errors[accountKey("youtube", ytId)],
          loading: a.refreshing,
          onGuide: () => go("guide", { guideAnchor: "youtube" })
        },
        ytId
      )
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ConnectCard, { name: "YouTube", onConnect: () => go("accounts") }) })
  ] });
}
function AccountSwitch({ value, onChange, options }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "acct-switch", role: "tablist", "aria-label": "Account", children: options.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { role: "tab", "aria-selected": o.id === value, className: cx("acct-chip", o.id === value && "on"), onClick: () => onChange(o.id), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { src: o.avatar, name: o.label.replace(/^@/, ""), size: 20 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ellipsis", children: o.label })
  ] }, o.id)) });
}
function ConnectCard({ name, onConnect }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "empty", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { children: [
      name,
      " isn't connected"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Connect it in Accounts to see its analytics here." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn primary", onClick: onConnect, children: [
      "Connect ",
      name
    ] })
  ] }) });
}
function Kpi({ icon, label, value, sub, hint }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card stat", title: hint, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "k", children: [
      icon,
      " ",
      label
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "v", children: value }),
    sub && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "s", children: sub })
  ] });
}
function ErrorNote({ error, onGuide }) {
  if (!error) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "notice err", style: { marginBottom: 16 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Error, { size: 16 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grow", children: error }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn sm", onClick: onGuide, children: "Setup guide" })
  ] });
}
function SortTable({
  rows,
  cols,
  initial,
  onOpen
}) {
  const [sort, setSort] = reactExports.useState({ key: initial, dir: -1 });
  const sorted = reactExports.useMemo(() => {
    if (sort.key === "date") return [...rows].sort((a, b) => sort.dir * (a.publishedAt ?? "").localeCompare(b.publishedAt ?? ""));
    const col = cols.find((c) => c.key === sort.key);
    return [...rows].sort((a, b) => {
      const x = col.value(a);
      const y = col.value(b);
      if (x == null && y == null) return 0;
      if (x == null) return 1;
      if (y == null) return -1;
      return sort.dir * (x - y);
    });
  }, [rows, cols, sort]);
  const head = (key, label, hint) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "th",
    {
      title: hint,
      className: cx(sort.key === key && "on"),
      onClick: () => setSort((s) => ({ key, dir: s.key === key ? -s.dir : -1 })),
      children: [
        label,
        sort.key === key && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dir", children: sort.dir === -1 ? "↓" : "↑" })
      ]
    },
    key
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card table-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "an-table", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
      head("date", "Post"),
      cols.map((c) => head(c.key, c.label, c.hint))
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sorted.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { onClick: () => onOpen(r), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "an-post", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Thumb, { src: r.thumbnailUrl }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { minWidth: 0 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ellipsis t", children: r.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "faint d", children: [
            dateShort(r.publishedAt),
            r.viaCadence && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pill accent mini", children: "via Cadence" })
          ] })
        ] })
      ] }) }),
      cols.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: c.render(r) }, c.key))
    ] }, r.id)) })
  ] }) });
}
function Thumb({ src }) {
  const [broken, setBroken] = reactExports.useState(false);
  if (!src || broken)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "an-thumb ph", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Film, { size: 14 }) });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { className: "an-thumb", src, alt: "", onError: () => setBroken(true), referrerPolicy: "no-referrer" });
}
function Meter({ value, max, text }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "meter", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: text }),
    value != null && /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("b", { style: { width: `${Math.min(100, value / (max || 1) * 100)}%` } }) })
  ] });
}
function InstagramPanel({
  timing,
  reels,
  unavailable,
  error,
  loading,
  onGuide
}) {
  const [open, setOpen] = reactExports.useState(null);
  if (!reels) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorNote, { error, onGuide }),
      loading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "empty", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) })
    ] });
  }
  const avgWatch = avg(reels.map((r) => r.avgWatchSec));
  const skip = avg(reels.map((r) => r.skipRate));
  const total = sum(reels.map((r) => r.totalWatchSec));
  const shares = sum(reels.map((r) => r.shares));
  const saves = sum(reels.map((r) => r.saves));
  const withSkip = reels.filter((r) => r.skipRate != null);
  const bestHook = withSkip.length ? withSkip.reduce((a, b) => b.skipRate < a.skipRate ? b : a) : null;
  const withWatch = reels.filter((r) => r.avgWatchSec != null);
  const longest = withWatch.length ? withWatch.reduce((a, b) => b.avgWatchSec > a.avgWatchSec ? b : a) : null;
  const maxWatch = Math.max(0, ...reels.map((r) => r.avgWatchSec ?? 0));
  const maxViews = Math.max(0, ...reels.map((r) => r.views ?? 0));
  const allCols = [
    { key: "views", label: "Views", value: (r) => r.views, render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(Meter, { value: r.views, max: maxViews, text: /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: r.views, unit: "views" }) }) },
    { key: "reach", label: "Reach", hint: "Accounts that saw the reel at least once", value: (r) => r.reach, render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: r.reach, unit: "accounts reached" }) },
    { key: "avgWatch", label: "Avg watch", hint: "Average time each play lasted", value: (r) => r.avgWatchSec, render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(Meter, { value: r.avgWatchSec, max: maxWatch, text: secs(r.avgWatchSec) }) },
    {
      key: "skip",
      label: "Skip rate",
      hint: "Share of views that swiped away in the first 3 seconds. Lower is better.",
      value: (r) => r.skipRate,
      render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(Meter, { value: r.skipRate, max: 100, text: pct(r.skipRate) })
    },
    { key: "watch", label: "Watch time", hint: "Total time watched, including replays", value: (r) => r.totalWatchSec, render: (r) => hours(r.totalWatchSec) },
    { key: "shares", label: "Shares", value: (r) => r.shares, render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: r.shares, unit: "shares" }) },
    { key: "saves", label: "Saves", value: (r) => r.saves, render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: r.saves, unit: "saves" }) }
  ];
  const cols = allCols.filter((c) => !(c.key === "skip" && unavailable.includes("reels_skip_rate")) && !(c.key === "watch" && unavailable.includes("ig_reels_video_view_total_time")));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorNote, { error, onGuide }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stats", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Kpi, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Clock, { size: 14 }), label: "Avg watch time", value: secs(avgWatch), sub: `per play, last ${reels.length} reels` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Kpi,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.TrendUp, { size: 14 }),
          label: "Avg skip rate",
          value: unavailable.includes("reels_skip_rate") ? "n/a" : pct(skip),
          sub: "left in the first 3 seconds",
          hint: "Lower is better. Strong hooks keep people past the first 3 seconds."
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Kpi, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Eye, { size: 14 }), label: "Total watch time", value: hours(total), sub: "including replays" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Kpi, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Share, { size: 14 }), label: "Shares · Saves", value: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: shares, unit: "shares" }),
        " · ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: saves, unit: "saves" })
      ] }), sub: "the strongest reach signals" })
    ] }),
    (bestHook || longest) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "an-highlights", children: [
      bestHook && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card hl", onClick: () => setOpen(bestHook), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tag", children: "Best hook" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ellipsis", children: bestHook.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { children: [
          pct(bestHook.skipRate),
          " skipped"
        ] })
      ] }),
      longest && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card hl", onClick: () => setOpen(longest), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tag", children: "Watched longest" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ellipsis", children: longest.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { children: [
          secs(longest.avgWatchSec),
          " per play"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BestTimeCard, { samples: timing, noun: "reels" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      LengthCard,
      {
        noun: "reels",
        total: reels.length,
        samples: reels.filter((r) => r.durationSec && r.publishedAt && r.views != null).map((r) => ({ publishedAt: r.publishedAt, durationSec: r.durationSec, views: r.views, watchedPct: r.avgWatchSec != null ? r.avgWatchSec / r.durationSec * 100 : null }))
      }
    ),
    unavailable.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "notice", style: { marginBottom: 16 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Alert, { size: 16 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grow", children: [
        "Instagram didn't return ",
        unavailable.map((m) => METRIC_NAMES[m] ?? m).join(" and "),
        " for your account yet. Meta lists these as still in development. They'll appear here when Instagram starts sending them."
      ] })
    ] }),
    reels.length ? /* @__PURE__ */ jsxRuntimeExports.jsx(SortTable, { rows: reels, cols, initial: "date", onOpen: setOpen }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "empty", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "No reels found on this account yet." }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "an-foot", children: "Instagram's API doesn't provide a retention graph, so it isn't shown for reels. Numbers can lag up to 48 hours behind the Instagram app." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, { open: !!open, onClose: () => setOpen(null), width: 560, children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(ReelDetail, { r: open, onClose: () => setOpen(null) }) })
  ] });
}
const METRIC_NAMES = {
  reels_skip_rate: "skip rate",
  ig_reels_video_view_total_time: "total watch time",
  views: "views"
};
function DetailHead({ title, date, thumb, url, onClose }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "an-detail-head", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Thumb, { src: thumb }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grow", style: { minWidth: 0 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ellipsis", style: { fontWeight: 650, fontSize: 15 }, children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "faint", style: { fontSize: 12.5 }, children: date && new Date(date).toLocaleDateString(void 0, { weekday: "short", month: "short", day: "numeric", year: "numeric" }) })
    ] }),
    url && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn sm", onClick: () => api.openExternal(url), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.External, { size: 14 }),
      " Open"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn icon sm ghost", onClick: onClose, "aria-label": "Close", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.X, { size: 16 }) })
  ] });
}
function ReelDetail({ r, onClose }) {
  const watchedShare = r.avgWatchSec != null && r.durationSec ? r.avgWatchSec / r.durationSec * 100 : null;
  const facts = [
    ["Views", /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: r.views, unit: "views" })],
    ["Reach", /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: r.reach, unit: "accounts reached" }), "Unique accounts"],
    ["Avg watch time", secs(r.avgWatchSec), r.durationSec ? `of ${secs(r.durationSec)}` : void 0],
    ["Skip rate", pct(r.skipRate), "Left in the first 3 s"],
    ["Watch time", hours(r.totalWatchSec), "Including replays"],
    ["Likes", /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: r.likes, unit: "likes" })],
    ["Comments", /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: r.comments, unit: "comments" })],
    ["Shares", /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: r.shares, unit: "shares" })],
    ["Saves", /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: r.saves, unit: "saves" })]
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "an-detail", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DetailHead, { title: r.title, date: r.publishedAt, thumb: r.thumbnailUrl, url: r.url, onClose }),
    r.skipRate != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hook-bar", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { justifyContent: "space-between", fontSize: 12.5 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Stayed past 3 seconds" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: pct(100 - r.skipRate) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bar2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { width: `${100 - r.skipRate}%` } }) })
    ] }),
    watchedShare != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hook-bar", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { justifyContent: "space-between", fontSize: 12.5 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Average play covers this much of the reel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: pct(watchedShare) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bar2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { width: `${Math.min(100, watchedShare)}%` } }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "an-facts", children: facts.map(([k, v, s]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: k }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: v }),
      s && /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: s })
    ] }, k)) })
  ] });
}
function YouTubePanel({
  channelId,
  timing,
  videos,
  traffic,
  error,
  loading,
  onGuide
}) {
  const [open, setOpen] = reactExports.useState(null);
  if (!videos) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorNote, { error, onGuide }),
      loading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "empty", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) })
    ] });
  }
  const avgPct = avg(videos.map((v) => v.avgViewPct));
  const avgDur = avg(videos.map((v) => v.avgViewSec));
  const minutes = sum(videos.map((v) => v.watchMinutes));
  const subs = sum(videos.map((v) => v.subscribersGained));
  const maxViews = Math.max(0, ...videos.map((v) => v.views ?? 0));
  const maxPct = Math.max(100, ...videos.map((v) => v.avgViewPct ?? 0));
  const trafficTotal = traffic.reduce((n, t) => n + t.views, 0);
  const allCols = [
    { key: "views", label: "Views", value: (v) => v.views, render: (v) => /* @__PURE__ */ jsxRuntimeExports.jsx(Meter, { value: v.views, max: maxViews, text: /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: v.views, unit: "views" }) }) },
    {
      key: "engaged",
      label: "Engaged",
      hint: "Engaged views: plays that went past the first moments (YouTube's older way of counting views)",
      value: (v) => v.engagedViews,
      render: (v) => /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: v.engagedViews, unit: "engaged views" })
    },
    {
      key: "pct",
      label: "Avg % viewed",
      hint: "How much of the video an average play covered. Over 100% means people rewatched (looping Shorts).",
      value: (v) => v.avgViewPct,
      render: (v) => /* @__PURE__ */ jsxRuntimeExports.jsx(Meter, { value: v.avgViewPct, max: maxPct, text: pct(v.avgViewPct) })
    },
    { key: "dur", label: "Avg duration", value: (v) => v.avgViewSec, render: (v) => secs(v.avgViewSec) },
    { key: "watch", label: "Watch time", value: (v) => v.watchMinutes, render: (v) => hours(v.watchMinutes != null ? v.watchMinutes * 60 : null) },
    { key: "likes", label: "Likes", value: (v) => v.likes, render: (v) => /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: v.likes, unit: "likes" }) },
    { key: "subs", label: "Subs", hint: "Subscribers gained from this video's page", value: (v) => v.subscribersGained, render: (v) => /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: v.subscribersGained, unit: "subscribers" }) }
  ];
  const cols = allCols.filter((c) => c.key !== "engaged" || videos.some((v) => v.engagedViews != null));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorNote, { error, onGuide }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stats", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Kpi,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Eye, { size: 14 }),
          label: "Avg % viewed",
          value: pct(avgPct),
          sub: `last ${videos.length} uploads`,
          hint: "Over 100% means viewers rewatched. Shorts loop, so strong ones often exceed 100%."
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Kpi, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Clock, { size: 14 }), label: "Avg view duration", value: secs(avgDur), sub: "per play" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Kpi, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Chart, { size: 14 }), label: "Watch time", value: hours(minutes != null ? minutes * 60 : null), sub: "across these videos" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Kpi, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Users, { size: 14 }), label: "Subscribers gained", value: subs != null ? /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: subs, prefix: "+", unit: "subscribers" }) : "—", sub: "from these videos" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BestTimeCard, { samples: timing, noun: "Shorts" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      LengthCard,
      {
        noun: "Shorts",
        total: videos.length,
        samples: videos.filter((v) => v.durationSec && v.publishedAt).map((v) => ({ publishedAt: v.publishedAt, durationSec: v.durationSec, views: v.views, watchedPct: v.avgViewPct }))
      }
    ),
    traffic.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card traffic", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { marginBottom: 10 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Where views came from" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint", style: { fontSize: 12 }, children: "last 28 days" })
      ] }),
      traffic.slice(0, 7).map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "t-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ellipsis", children: TRAFFIC_LABELS[t.source] ?? t.source.replace(/_/g, " ").toLowerCase() }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("b", { style: { width: `${t.views / (traffic[0].views || 1) * 100}%` } }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: pct(t.views / (trafficTotal || 1) * 100, t.views / trafficTotal < 0.1 ? 1 : 0) })
      ] }, t.source))
    ] }),
    videos.length ? /* @__PURE__ */ jsxRuntimeExports.jsx(SortTable, { rows: videos, cols, initial: "date", onOpen: setOpen }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "empty", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "No uploads found on this channel yet." }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "an-foot", children: `Click a video to see its audience retention graph. YouTube's API doesn't share the Shorts "stayed to watch vs swiped away" number, so Cadence shows average % viewed and the retention graph instead. Data can lag 2 to 3 days behind YouTube Studio.` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, { open: !!open, onClose: () => setOpen(null), width: 960, children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(VideoDetail, { v: open, channelId, onClose: () => setOpen(null) }) })
  ] });
}
function VideoDetail({ v, channelId, onClose }) {
  const [points, setPoints] = reactExports.useState(null);
  const [err, setErr] = reactExports.useState(null);
  reactExports.useEffect(() => {
    let alive = true;
    api.retention(v.id, channelId).then((p) => alive && setPoints(p)).catch((e) => alive && setErr(e.message));
    return () => {
      alive = false;
    };
  }, [v.id, channelId]);
  const rel = points ? avg(points.map((p) => p.relative)) : null;
  const facts = [
    ["Views", /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: v.views, unit: "views" })],
    ["Engaged views", /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: v.engagedViews, unit: "engaged views" })],
    ["Avg % viewed", pct(v.avgViewPct)],
    ["Avg duration", `${secs(v.avgViewSec)}${v.durationSec ? ` of ${secs(v.durationSec)}` : ""}`],
    ["Watch time", hours(v.watchMinutes != null ? v.watchMinutes * 60 : null)],
    ["Likes", /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: v.likes, unit: "likes" })],
    ["Comments", /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: v.comments, unit: "comments" })],
    ["Shares", /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: v.shares, unit: "shares" })],
    ["Subscribers", v.subscribersGained != null ? /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { v: v.subscribersGained, prefix: "+", unit: "subscribers" }) : "—"]
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "an-detail", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DetailHead, { title: v.title, date: v.publishedAt, thumb: v.thumbnailUrl, url: v.url, onClose }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ret-head", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Audience retention" }),
      rel != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: cx("pill", rel >= 0.55 ? "ok" : rel <= 0.45 ? "warn" : ""), title: "Compared with YouTube videos of similar length", children: [
        rel >= 0.55 ? "Above typical" : rel <= 0.45 ? "Below typical" : "About typical",
        " for this length"
      ] })
    ] }),
    err ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "notice err", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Error, { size: 15 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grow", children: err })
    ] }) : !points ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 220, display: "grid", placeItems: "center" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) }) : points.length < 2 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "spark-empty", style: { height: 120 }, children: "Not enough views yet for YouTube to share a retention graph." }) : /* @__PURE__ */ jsxRuntimeExports.jsx(RetentionReplay, { v, points }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "an-facts", children: facts.map(([k, val]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: k }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: val })
    ] }, k)) })
  ] });
}
function clock(sec) {
  const s = Math.max(0, Math.round(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
function RetentionReplay({ v, points }) {
  const { toast } = useFeedback();
  const [src, setSrc] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(false);
  const [at, setAt] = reactExports.useState(null);
  const [nonce, setNonce] = reactExports.useState(0);
  const ref = reactExports.useRef(null);
  const moments = reactExports.useMemo(() => retentionMoments(points, v.durationSec), [points, v.durationSec]);
  reactExports.useEffect(() => {
    let alive = true;
    api.replayFind(v.id, v.durationSec, v.title).then((r) => alive && setSrc(r)).catch(() => alive && setSrc({ found: false }));
    return () => {
      alive = false;
    };
  }, [v.id, v.durationSec, v.title]);
  reactExports.useEffect(() => {
    if (!src?.found) return;
    let raf = 0;
    let last = -1;
    const tick = () => {
      const el = ref.current;
      if (el && el.duration) {
        const f = el.currentTime / el.duration;
        if (Math.abs(f - last) > 15e-4) {
          last = f;
          setAt(f);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [src, nonce]);
  const seek = (f, play = true) => {
    const el = ref.current;
    if (!el || !el.duration) return;
    el.currentTime = Math.max(0, Math.min(el.duration - 0.05, f * el.duration));
    if (play) void el.play();
  };
  const pick = async () => {
    setBusy(true);
    try {
      const r = await api.replayPick(v.id, v.durationSec);
      if (r.found) {
        setSrc(r);
        setNonce((n) => n + 1);
        if (r.mismatch) toast("err", "That file's length doesn't match this Short, so the graph may not line up.");
      }
    } catch (e) {
      toast("err", e.message);
    } finally {
      setBusy(false);
    }
  };
  const dur = v.durationSec;
  const when = (f) => dur ? clock(f * dur) : `${Math.round(f * 100)}%`;
  const live = at != null ? watchAt(points, Math.max(points[0].at, at)) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "replay", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "replay-video", children: src?.found ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "replay-frame", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("video", { ref, src: `${api.replayUrl(v.id)}?n=${nonce}`, controls: true, playsInline: true, preload: "auto" }, nonce),
        live != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "replay-live", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { children: [
            Math.round(live * 100),
            "%"
          ] }),
          " still watching"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "replay-file faint", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ellipsis", title: src.name, children: src.source === "cadence" ? "Posted with Cadence" : src.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "link-btn", onClick: pick, disabled: busy, children: "Change" })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "replay-empty", children: src == null ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Film, { size: 26 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "Play it next to the graph" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: src.candidates ? `${src.candidates} videos in your Library folder have this length. Choose the right one.` : "YouTube doesn't let apps download your videos, so choose the file on your Mac once." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn sm primary", onClick: pick, disabled: busy, children: [
        busy ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) : null,
        " Choose video file"
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "replay-chart", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(RetentionChart, { points, durationSec: dur, playAt: src?.found ? at : null, moments, onSeek: src?.found ? seek : void 0 }),
      moments.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "replay-moments", children: moments.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          className: cx("moment", m.kind),
          disabled: !src?.found,
          onClick: () => seek(Math.max(0, m.from - (dur ? 1.5 / dur : 0.03))),
          title: src?.found ? "Play this moment" : void 0,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "moment-dot" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: m.kind === "drop" ? `${when(m.from)}–${when(m.to)}` : when(m.from) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: m.kind === "drop" ? `${Math.round(m.change * 100)}% of viewers leave` : `${Math.round(m.change * 100)}% rewatch this part` })
          ]
        },
        `${m.kind}${m.from}`
      )) }),
      src?.found && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "faint small replay-hint", children: "Click the graph to jump to that moment." })
    ] })
  ] });
}
function RetentionChart({
  points,
  durationSec,
  playAt,
  moments = [],
  onSeek
}) {
  const [hover, setHover] = reactExports.useState(null);
  const W = 640;
  const H = 220;
  const L = 40;
  const B = 24;
  const T = 10;
  const maxY = Math.max(1, ...points.map((p) => p.watch));
  const top = Math.ceil(maxY * 4) / 4;
  const x = (at) => L + (at - points[0].at) / (1 - points[0].at || 1) * (W - L - 8);
  const y = (w) => T + (1 - w / top) * (H - T - B);
  const line = points.map((p, i) => `${i ? "L" : "M"}${x(p.at).toFixed(1)},${y(p.watch).toFixed(1)}`).join(" ");
  const area = `${line} L${x(points[points.length - 1].at).toFixed(1)},${y(0)} L${x(points[0].at).toFixed(1)},${y(0)} Z`;
  const ticks = Array.from({ length: Math.round(top / 0.25) + 1 }, (_, i) => i * 0.25);
  const xLabel = (at) => {
    if (!durationSec) return `${Math.round(at * 100)}%`;
    const t = at * durationSec;
    return t < 60 ? `${Math.round(t)}s` : secs(t);
  };
  const h = hover != null ? points[hover] : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ret-chart", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "svg",
      {
        viewBox: `0 0 ${W} ${H}`,
        role: "img",
        "aria-label": `Audience retention: ${Math.round(points[points.length - 1].watch * 100)}% of viewers reach the end`,
        onMouseMove: (e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width * W;
          let best = 0;
          for (let i = 1; i < points.length; i++) if (Math.abs(x(points[i].at) - px) < Math.abs(x(points[best].at) - px)) best = i;
          setHover(best);
        },
        onMouseLeave: () => setHover(null),
        onClick: (e) => {
          if (!onSeek) return;
          const r = e.currentTarget.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width * W;
          const f = points[0].at + (px - L) / (W - L - 8) * (1 - points[0].at);
          onSeek(Math.max(0, Math.min(1, f)));
        },
        style: onSeek ? { cursor: "pointer" } : void 0,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "retg", x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0", stopColor: "var(--yt)", stopOpacity: "0.25" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", stopColor: "var(--yt)", stopOpacity: "0" })
          ] }) }),
          ticks.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: L, x2: W - 8, y1: y(t), y2: y(t), stroke: "var(--border)", strokeWidth: "1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("text", { x: L - 8, y: y(t) + 4, textAnchor: "end", className: "axis", children: [
              Math.round(t * 100),
              "%"
            ] })
          ] }, t)),
          [0, 0.25, 0.5, 0.75, 1].map((f) => {
            const at = points[0].at + f * (1 - points[0].at);
            return /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: x(at), y: H - 6, textAnchor: f === 0 ? "start" : f === 1 ? "end" : "middle", className: "axis", children: xLabel(f === 0 ? 0 : at) }, f);
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: area, fill: "url(#retg)" }),
          moments.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "rect",
            {
              x: x(Math.max(points[0].at, m.from)),
              y: T,
              width: Math.max(3, x(m.to) - x(Math.max(points[0].at, m.from))),
              height: H - T - B,
              className: cx("ret-moment", m.kind)
            },
            `${m.kind}${m.from}`
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: line, fill: "none", stroke: "var(--yt)", strokeWidth: "2", strokeLinejoin: "round", strokeLinecap: "round" }),
          playAt != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { className: "ret-playhead", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: x(Math.max(points[0].at, playAt)), x2: x(Math.max(points[0].at, playAt)), y1: T, y2: H - B }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: x(Math.max(points[0].at, playAt)), cy: y(watchAt(points, Math.max(points[0].at, playAt)) ?? 0), r: "5" })
          ] }),
          h && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: x(h.at), x2: x(h.at), y1: T, y2: H - B, stroke: "var(--border-strong)", strokeWidth: "1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: x(h.at), cy: y(h.watch), r: "4.5", fill: "var(--yt)", stroke: "var(--surface-solid)", strokeWidth: "2" })
          ] })
        ]
      }
    ),
    h && hover != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "spark-tip", style: { left: `${x(h.at) / W * 100}%`, top: 0 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { children: [
        Math.round(h.watch * 100),
        "% watching"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "at ",
        xLabel(h.at)
      ] })
    ] })
  ] });
}
const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAY_LONG = ["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"];
const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];
function liftText(lift2) {
  if (lift2 >= 1.05) return `${lift2 >= 10 ? Math.round(lift2) : lift2.toFixed(1)}× your typical views`;
  if (lift2 <= 0.95) return `${Math.round((1 - lift2) * 100)}% fewer views than typical`;
  return "about typical";
}
function cellStyle(c) {
  if (!c.n) return void 0;
  const strength = Math.min(1, Math.abs(Math.log2(c.lift)));
  const pctMix = Math.round(14 + strength * 76) * (c.n === 1 ? 0.55 : 1);
  const hue = c.lift >= 1 ? "var(--accent)" : "var(--bt-cool)";
  return { background: `color-mix(in srgb, ${hue} ${pctMix}%, var(--bt-neutral))` };
}
function BestTimeCard({ samples, noun }) {
  const { snap } = useApp();
  const { toast } = useFeedback();
  const best = reactExports.useMemo(() => analyzeTiming(samples), [samples]);
  const [tip, setTip] = reactExports.useState(null);
  const times = suggestedTimes(best);
  const current = [...snap.settings.defaultTimes].sort();
  const alreadySet = times.length > 0 && times.join() === current.join();
  const top = best.bestBlocks[0];
  const enough = best.n >= MIN_SAMPLES;
  const hourCols = Array.from({ length: BLOCKS }, (_, i) => i * BLOCK_HOURS);
  const useTimes = async () => {
    try {
      await api.updateSettings({ defaultTimes: times });
      toast("ok", `New posts will now default to ${times.map(formatHHMM).join(", ")}.`);
    } catch (e) {
      toast("err", e.message);
    }
  };
  const show = (e, text) => {
    const host = e.currentTarget.closest(".bt-card").getBoundingClientRect();
    const r = e.currentTarget.getBoundingClientRect();
    setTip({ x: r.left - host.left + r.width / 2, y: r.top - host.top, text });
  };
  const describe = (label, c) => c.n ? `${label} · ${c.n} ${c.n === 1 ? "post" : "posts"} · ${liftText(c.lift)}` : `${label} · no posts yet`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card bt-card", onMouseLeave: () => setTip(null), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-head", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Best time to post" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "faint small", children: [
          "From ",
          best.n,
          " ",
          noun,
          " older than 2 days · ",
          timezoneName()
        ] })
      ] }),
      enough && times.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: cx("btn sm", !alreadySet && "primary"), disabled: alreadySet, onClick: useTimes, title: "Compose suggests these times for new posts", children: alreadySet ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Check, { size: 14 }),
        " These are your posting times"
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        "Use ",
        times.map(formatHHMM).join(", "),
        " as my times"
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-body", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-summary", children: [
        !enough ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "muted", children: [
          "Cadence needs at least ",
          MIN_SAMPLES,
          " ",
          noun,
          " older than 2 days to spot a pattern",
          best.n ? `, and has ${best.n} so far` : "",
          ". Keep posting at different times and check back."
        ] }) : top ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bt-eyebrow", children: "Your best window" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bt-big", children: blockLabel(top.start) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-lift", children: [
            liftText(top.lift),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "faint", children: [
              "· ",
              top.n,
              " posts"
            ] })
          ] }),
          best.bestBlocks.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-also", children: [
            "Also good:",
            " ",
            best.bestBlocks.slice(1).map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              i > 0 && ", ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: blockLabel(b.start) }),
              " (",
              b.lift.toFixed(1),
              "×)"
            ] }, b.start))
          ] }),
          best.bestDays.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-also", children: [
            "Best days: ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: best.bestDays.map((d) => DAY_LONG[d.day]).join(" and ") })
          ] }),
          best.worstBlock && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-also", children: [
            "Weakest: ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: blockLabel(best.worstBlock.start) }),
            " (",
            liftText(best.worstBlock.lift),
            ")"
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "muted", children: [
          "No time of day clearly beats the others yet. Your ",
          noun,
          " do about the same whenever you post them."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "bt-note", children: "Each post is compared with the ones you posted around the same time, so a growing account doesn't skew the result." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-grid-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-grid", role: "table", "aria-label": "Views compared with typical, by weekday and time of day", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", {}),
          hourCols.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bt-col", children: h === 0 ? "12a" : h < 12 ? `${h}a` : h === 12 ? "12p" : `${h - 12}p` }, h)),
          DAY_ORDER.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bt-row", children: DAY_NAMES[d] }),
            best.cells[d].map((c, b) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cx("bt-cell", !c.n && "bt-none", top && enough && b === top.start / BLOCK_HOURS && "best-col"),
                style: cellStyle(c),
                onMouseEnter: (e) => show(e, describe(`${DAY_NAMES[d]} ${blockLabel(b * BLOCK_HOURS)}`, c))
              },
              b
            ))
          ] }, d)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bt-row all", children: "All" }),
          best.blocks.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cx("bt-cell all", !c.n && "bt-none"), style: cellStyle(c), onMouseEnter: (e) => show(e, describe(`Any day ${blockLabel(c.start)}`, c)) }, c.start))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-legend", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Fewer views" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bt-ramp" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "More views" })
        ] })
      ] })
    ] }),
    tip && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bt-tip", style: { left: tip.x, top: tip.y }, children: tip.text })
  ] });
}
function LengthCard({ samples, noun, total }) {
  const a = reactExports.useMemo(() => analyzeLength(samples), [samples]);
  const [tip, setTip] = reactExports.useState(null);
  const enough = a.n >= MIN_LENGTH_SAMPLES;
  const maxLog = Math.max(0.5, ...a.bands.map((b) => b.lift ? Math.abs(Math.log2(b.lift)) : 0));
  const maxPct = Math.max(100, ...a.bands.map((b) => b.watchedPct ?? 0));
  const isBest = (b) => enough && a.best?.from === b.from;
  const show = (e, b) => {
    const host = e.currentTarget.closest(".len-card").getBoundingClientRect();
    const r = e.currentTarget.getBoundingClientRect();
    const parts = [lengthLabel(b), `${b.n} ${b.n === 1 ? noun.replace(/s$/, "") : noun}`];
    if (b.lift != null) parts.push(liftText(b.lift));
    if (b.watchedPct != null) parts.push(`${Math.round(b.watchedPct)}% watched`);
    if (b.medianViews != null) parts.push(`typically ${full(b.medianViews)} views`);
    setTip({ x: r.left - host.left + r.width / 2, y: r.top - host.top, text: b.n ? parts.join(" · ") : `${lengthLabel(b)} · no ${noun} yet` });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card bt-card len-card", onMouseLeave: () => setTip(null), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bt-head", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Best video length" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "faint small", children: [
        "From ",
        a.n,
        " ",
        noun,
        " older than 2 days",
        samples.length < total && ` · length known for ${samples.length} of ${total}`
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-body", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-summary", children: [
        !enough ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "muted", children: [
          "Cadence needs at least ",
          MIN_LENGTH_SAMPLES,
          " ",
          noun,
          " older than 2 days to compare lengths",
          a.n ? `, and has ${a.n} so far` : "",
          ". Try a few different lengths and check back."
        ] }) : a.best ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bt-eyebrow", children: "Your sweet spot" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bt-big", children: lengthLabel(a.best) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-lift", children: [
            liftText(a.best.lift),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "faint", children: [
              "· ",
              a.best.n,
              " ",
              noun
            ] })
          ] }),
          a.best.watchedPct != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-also", children: [
            "People watch ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { children: [
              Math.round(a.best.watchedPct),
              "%"
            ] }),
            " of these on average."
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "muted", children: [
          "No length clearly beats the others yet. Your ",
          noun,
          " do about the same whatever their length."
        ] }),
        enough && a.mostWatched && a.mostWatched.from !== a.best?.from && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-also", children: [
          "Watched the most: ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: lengthLabel(a.mostWatched) }),
          " (",
          Math.round(a.mostWatched.watchedPct),
          "% on average)"
        ] }),
        enough && a.worst && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bt-also", children: [
          "Weakest: ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: lengthLabel(a.worst) }),
          " (",
          liftText(a.worst.lift),
          ")"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "bt-note", children: [
          "Views are compared with the ",
          noun,
          " you posted around the same time, so a growing account doesn't skew the result. % watched can pass 100% when people rewatch."
        ] })
      ] }),
      a.bands.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "len-chart", style: { gridTemplateColumns: `92px repeat(${a.bands.length}, minmax(0, 1fr))` }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "len-axis", children: [
          "Views",
          /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: "vs typical" })
        ] }),
        a.bands.map((b) => {
          const log = b.lift ? Math.log2(b.lift) : 0;
          const h = Math.max(b.n ? 3 : 0, Math.abs(log) / maxLog * 50);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: cx("len-col views", isBest(b) && "best"), onMouseEnter: (e) => show(e, b), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "len-mid" }),
            b.n > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cx("len-bar", log >= 0 ? "up" : "down"), style: log >= 0 ? { bottom: "50%", height: `${h}%` } : { top: "50%", height: `${h}%` } }),
            b.lift != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "len-val", style: log >= 0 ? { bottom: `calc(50% + ${h}% + 3px)` } : { top: `calc(50% + ${h}% + 3px)` }, children: [
              b.lift.toFixed(1),
              "×"
            ] })
          ] }, b.from);
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "len-axis", children: [
          "Watched",
          /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: "avg % of video" })
        ] }),
        a.bands.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cx("len-col watched", isBest(b) && "best"), onMouseEnter: (e) => show(e, b), children: b.watchedPct != null && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "len-bar pct", style: { height: `${b.watchedPct / maxPct * 78}%` } }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "len-val", style: { bottom: `calc(${b.watchedPct / maxPct * 78}% + 3px)` }, children: [
            Math.round(b.watchedPct),
            "%"
          ] })
        ] }) }, b.from)),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", {}),
        a.bands.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: cx("len-label", isBest(b) && "best"), children: [
          shortLengthLabel(b),
          /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: b.n ? `${b.n} ${b.n === 1 ? noun.replace(/s$/, "") : noun}` : "–" })
        ] }, b.from))
      ] })
    ] }),
    tip && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bt-tip", style: { left: tip.x, top: tip.y }, children: tip.text })
  ] });
}
const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
function TodayView() {
  const { snap, go, now } = useApp();
  const today = new Date(now);
  const accounts = reactExports.useMemo(() => {
    const s = snap;
    const list = [
      ...s.accounts.instagram.map((a) => ({ key: `instagram:${a.id}`, platform: "instagram", id: a.id, name: `@${a.username}`, pic: a.profilePictureUrl, entries: [] })),
      ...s.accounts.youtube.map((a) => ({ key: `youtube:${a.id}`, platform: "youtube", id: a.id, name: a.channelTitle, pic: a.thumbnailUrl, entries: [] }))
    ];
    const byKey = new Map(list.map((a) => [a.key, a]));
    for (const it of calendarItems(s.posts, s.insights, s.analytics)) {
      if (it.kind === "outside") {
        const at = new Date(it.at);
        if (sameDay(at, today)) byKey.get(`${it.item.platform}:${it.item.accountId}`)?.entries.push({ key: it.item.key, at, title: it.item.title || "Untitled", done: true, url: it.item.url });
        continue;
      }
      const p = it.post;
      for (const [platform, t] of [["instagram", p.instagram], ["youtube", p.youtube]]) {
        if (!t.enabled || !t.accountId) continue;
        const acct = byKey.get(`${platform}:${t.accountId}`);
        if (!acct) continue;
        const title = (platform === "youtube" ? p.youtube.title : p.instagram.caption.split("\n")[0]) || p.video.fileName;
        if (t.state === "published") {
          const at = new Date(t.publishedAt ?? it.at);
          if (sameDay(at, today)) acct.entries.push({ key: `${p.id}:${platform}`, at, title, done: true, url: t.url, postId: p.id });
        } else if (p.scheduledAt && t.state !== "canceled" && t.state !== "failed" && t.state !== "draft") {
          const at = new Date(p.scheduledAt);
          if (sameDay(at, today) && (at.getTime() > now || !isEditable(t.state))) acct.entries.push({ key: `${p.id}:${platform}`, at, title, done: false, postId: p.id });
        }
      }
    }
    for (const a of list) a.entries.sort((x, y) => x.at.getTime() - y.at.getTime());
    return list;
  }, [snap, today.toDateString(), Math.floor(now / 6e4)]);
  const posted = accounts.filter((a) => a.entries.some((e) => e.done)).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Topbar,
      {
        title: "Today",
        subtitle: accounts.length ? `${posted} of ${accounts.length} account${accounts.length === 1 ? "" : "s"} posted today` : today.toLocaleDateString(void 0, { weekday: "long", month: "long", day: "numeric" }),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn", disabled: snap.insights.refreshing, onClick: () => void api.refreshInsights().catch(() => void 0), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Retry, { size: 15 }),
          " ",
          snap.insights.refreshing ? "Checking…" : "Check now"
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "page", children: !accounts.length ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "empty", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "No accounts yet" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Connect Instagram or YouTube to see which accounts have posted today." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn primary", onClick: () => go("accounts"), children: "Connect an account" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "today-grid", children: accounts.map((a) => {
      const done = a.entries.filter((e) => e.done);
      const ok = done.length > 0;
      const next = a.entries.find((e) => !e.done);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cx("card today-card", ok ? "ok" : "no"), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "today-tab", children: [
          ok ? /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Check, { size: 14 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.X, { size: 14 }),
          ok ? done.length > 1 ? `Posted ${done.length} times today` : "Posted today" : "Not posted today"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row today-head", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { src: a.pic, name: a.name, size: 38 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grow", style: { minWidth: 0 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ellipsis today-name", children: a.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "faint row", style: { gap: 5, fontSize: 12 }, children: [
              a.platform === "instagram" ? /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 14 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 14 }),
              a.platform === "instagram" ? "Instagram" : "YouTube"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "today-list", children: [
          a.entries.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              className: cx("today-entry", e.done && "done"),
              onClick: () => e.url ? void api.openExternal(e.url) : e.postId ? go("queue", { highlight: e.postId }) : void 0,
              title: e.done ? "Click to open" : "Scheduled. Click to see it in the Queue.",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "t", children: timeLabel(e.at) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ellipsis grow", children: e.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "faint small", children: e.done ? "live" : "scheduled" })
              ]
            },
            e.key
          )),
          !a.entries.length && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "faint small today-none", children: "Nothing posted or scheduled yet today." })
        ] }),
        !ok && !next && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn sm", onClick: () => go("compose"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Plus, { size: 14 }),
          " New post"
        ] })
      ] }, a.key);
    }) }) })
  ] });
}
const OVERVIEW_METRICS = [
  { key: "views", label: "Views gained", unit: "views", hint: "New views across all your posts that day" },
  { key: "posts", label: "Posts", unit: "posts", hint: "Reels and Shorts published that day" },
  { key: "likes", label: "Likes", unit: "likes", hint: "Likes on the posts published that day" },
  { key: "comments", label: "Comments", unit: "comments", hint: "Comments on the posts published that day" },
  { key: "shares", label: "Shares", unit: "shares", hint: "Shares of the posts published that day" },
  { key: "saves", label: "Saves", unit: "saves", hint: "Instagram saves of the reels published that day" },
  { key: "watchHours", label: "Watch time", unit: "hours", hint: "Hours watched on the posts published that day" },
  { key: "subscribers", label: "Subscribers", unit: "subscribers", hint: "YouTube subscribers gained from the Shorts published that day" }
];
function localDay(t) {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function empty(day2) {
  return { day: day2, views: 0, posts: 0, likes: 0, comments: 0, shares: 0, saves: 0, watchHours: 0, subscribers: 0 };
}
function buildOverview(opts) {
  const { history, posts, rangeDays, now } = opts;
  const keys = new Set(opts.accounts);
  const days = [];
  const index = /* @__PURE__ */ new Map();
  for (let i = rangeDays - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - i);
    const row = empty(localDay(d));
    days.push(row);
    index.set(row.day, row);
  }
  const sorted = [...history].sort((a, b) => a.day.localeCompare(b.day));
  for (const key of keys) {
    let prev = null;
    for (const p of sorted) {
      const v = p.values?.[key];
      if (v == null) continue;
      if (prev != null) {
        const row = index.get(p.day);
        if (row) row.views += Math.max(0, v - prev);
      }
      prev = v;
    }
  }
  const seen = /* @__PURE__ */ new Set();
  for (const p of posts) {
    if (!keys.has(p.account)) continue;
    const id = `${p.account}/${p.id}`;
    if (seen.has(id)) continue;
    seen.add(id);
    const t = Date.parse(p.publishedAt);
    if (!Number.isFinite(t)) continue;
    const row = index.get(localDay(t));
    if (!row) continue;
    row.posts += 1;
    row.likes += p.likes ?? 0;
    row.comments += p.comments ?? 0;
    row.shares += p.shares ?? 0;
    row.saves += p.saves ?? 0;
    row.watchHours += p.watchHours ?? 0;
    row.subscribers += p.subscribers ?? 0;
  }
  const totals = Object.fromEntries(OVERVIEW_METRICS.map((m) => [m.key, days.reduce((s, d) => s + d[m.key], 0)]));
  const available = OVERVIEW_METRICS.map((m) => m.key).filter((k) => totals[k] > 0);
  return { days, available, totals };
}
const COLOR = {
  views: "var(--ov-views)",
  posts: "var(--ov-posts)",
  likes: "var(--ov-likes)",
  comments: "var(--ov-comments)",
  shares: "var(--ov-shares)",
  saves: "var(--ov-saves)",
  watchHours: "var(--ov-watch)",
  subscribers: "var(--ov-subs)"
};
const fmt = (m, v) => m === "watchHours" ? v < 10 ? v.toFixed(1) : full(Math.round(v)) : full(Math.round(v));
const short = (m, v) => m === "watchHours" && v < 10 ? v.toFixed(1) : compact(Math.round(v));
function overviewPosts(snap) {
  const out = [];
  for (const [id, ig] of Object.entries(snap.analytics.instagram)) {
    const account = accountKey("instagram", id);
    for (const r of ig?.reels ?? [])
      if (r.publishedAt)
        out.push({ id: r.id, account, publishedAt: r.publishedAt, likes: r.likes, comments: r.comments, shares: r.shares, saves: r.saves, watchHours: r.totalWatchSec != null ? r.totalWatchSec / 3600 : null });
  }
  for (const [id, yt] of Object.entries(snap.analytics.youtube)) {
    const account = accountKey("youtube", id);
    for (const v of yt?.videos ?? [])
      if (v.publishedAt)
        out.push({ id: v.id, account, publishedAt: v.publishedAt, likes: v.likes, comments: v.comments, shares: v.shares, watchHours: v.watchMinutes != null ? v.watchMinutes / 60 : null, subscribers: v.subscribersGained });
  }
  for (const [key, acc] of Object.entries(snap.insights.accounts)) {
    for (const m of [...acc?.recent ?? [], ...acc?.top ?? []])
      if (m.publishedAt) out.push({ id: m.id, account: key, publishedAt: m.publishedAt, likes: m.likes, comments: m.comments });
  }
  return out;
}
function OverviewTab() {
  const { snap, go, now } = useApp();
  const { toast } = useFeedback();
  const s = snap;
  const [range, setRange] = reactExports.useState(30);
  const accounts = reactExports.useMemo(
    () => [...s.accounts.instagram.map((a) => accountKey("instagram", a.id)), ...s.accounts.youtube.map((a) => accountKey("youtube", a.id))],
    [s.accounts]
  );
  const posts = reactExports.useMemo(() => overviewPosts(s), [s.analytics, s.insights]);
  const busy = s.insights.refreshing || s.analytics.refreshing;
  const fetched = Math.max(
    0,
    ...[...Object.values(s.insights.accounts), ...Object.values(s.analytics.instagram), ...Object.values(s.analytics.youtube)].map((x) => Date.parse(x?.fetchedAt ?? "") || 0)
  );
  const refresh = async (manual) => {
    try {
      await Promise.all([api.refreshInsights(), api.refreshAnalytics()]);
      if (manual) toast("ok", "Stats updated.");
    } catch (e) {
      toast("err", e.message);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Topbar, { title: "Overview", subtitle: fetched ? `Updated ${relative(fetched, now)}` : void 0, children: [
      accounts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Segmented,
        {
          value: String(range),
          onChange: (v) => setRange(Number(v)),
          options: [
            { value: "7", label: "7 days" },
            { value: "30", label: "30 days" },
            { value: "90", label: "90 days" }
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn", onClick: () => refresh(true), disabled: busy || !accounts.length, children: [
        busy ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Retry, { size: 16 }),
        " Refresh"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "page", children: !accounts.length ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "empty", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "empty-art", style: { margin: "0 auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.TrendUp, { size: 36 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Connect an account to see your stats" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "The overview puts views, likes, comments, shares, watch time and more from every account on one graph." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn primary lg", onClick: () => go("accounts"), children: "Connect accounts" })
    ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(OverviewChart, { history: s.insights.history, posts, accounts, range, now }) })
  ] });
}
function OverviewChart({
  history,
  posts,
  accounts,
  range,
  now
}) {
  const hasIg = accounts.some((k) => k.startsWith("instagram:"));
  const hasYt = accounts.some((k) => k.startsWith("youtube:"));
  const [scope, setScope] = reactExports.useState("all");
  const [off, setOff] = reactExports.useState(/* @__PURE__ */ new Set());
  const [hover, setHover] = reactExports.useState(null);
  const [focus, setFocus] = reactExports.useState(null);
  const keys = reactExports.useMemo(() => scope === "all" ? accounts : accounts.filter((k) => k.startsWith(`${scope}:`)), [scope, accounts]);
  const ov = reactExports.useMemo(() => buildOverview({ history, posts, accounts: keys, rangeDays: range, now }), [history, posts, keys, range, now]);
  const shown = ov.available.filter((m) => !off.has(m));
  const lines = shown.filter((m) => m !== "posts");
  const n = ov.days.length;
  const W = 1e3;
  const H = 380;
  const TOP = 14;
  const BOTTOM = 8;
  const x = (i) => n === 1 ? W / 2 : i / (n - 1) * W;
  const peak = (m) => Math.max(...ov.days.map((d) => d[m])) || 1;
  const y = (m, v) => H - BOTTOM - v / peak(m) * (H - TOP - BOTTOM);
  const pts = (m) => ov.days.flatMap((d, i) => m === "views" || d.posts > 0 ? [[x(i), y(m, d[m])]] : []);
  const path = (m) => smooth(pts(m), TOP, H - BOTTOM);
  const hasPoint = (m, i) => m === "views" || ov.days[i].posts > 0;
  const barW = Math.max(2, Math.min(18, W / n * 0.5));
  const postPeak = peak("posts");
  const ticks = reactExports.useMemo(() => {
    const step = Math.max(1, Math.round((n - 1) / 5));
    const out = [];
    for (let i = 0; i < n; i += step) out.push(i);
    if (out[out.length - 1] !== n - 1 && n - 1 - out[out.length - 1] > step / 2) out.push(n - 1);
    return out;
  }, [n]);
  const label = (day2) => {
    const [yy, mm, dd] = day2.split("-").map(Number);
    return new Date(yy, mm - 1, dd).toLocaleDateString(void 0, { month: "short", day: "numeric" });
  };
  const toggle = (m) => setOff((s) => {
    const next = new Set(s);
    if (next.has(m)) next.delete(m);
    else next.add(m);
    return next;
  });
  const h = hover != null ? ov.days[hover] : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card ov-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ov-head", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "All your stats" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "faint ov-sub", children: [
          scope === "all" ? "Every account" : scope === "instagram" ? "Instagram" : "YouTube",
          ", day by day over the last ",
          range,
          " days. Click a stat to hide or show it."
        ] })
      ] }),
      hasIg && hasYt && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Segmented,
        {
          value: scope,
          onChange: (v) => setScope(v),
          options: [
            { value: "all", label: "All" },
            { value: "instagram", label: "Instagram" },
            { value: "youtube", label: "YouTube" }
          ]
        }
      )
    ] }),
    !ov.available.length ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "spark-empty ov-empty", children: "Nothing to plot yet. The graph fills in as Cadence checks your views and you post." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ov-legend", role: "group", "aria-label": "Stats to show", children: OVERVIEW_METRICS.filter((m) => ov.available.includes(m.key)).map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: cx("ov-chip", !off.has(m.key) && "on"),
          "aria-pressed": !off.has(m.key),
          title: m.hint,
          onClick: () => toggle(m.key),
          onMouseEnter: () => setFocus(m.key),
          onMouseLeave: () => setFocus(null),
          onFocus: () => setFocus(m.key),
          onBlur: () => setFocus(null),
          style: { "--c": COLOR[m.key] },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("i", { className: cx("ov-key", m.key === "posts" && "bar") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: m.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: short(m.key, ov.totals[m.key]) })
          ]
        },
        m.key
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ov-plot", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "svg",
          {
            viewBox: `0 0 ${W} ${H}`,
            preserveAspectRatio: "none",
            role: "img",
            "aria-label": `Daily ${shown.map((m) => OVERVIEW_METRICS.find((o) => o.key === m).label.toLowerCase()).join(", ")} over the last ${range} days`,
            onMouseMove: (e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const i = Math.round((e.clientX - r.left) / r.width * (n - 1));
              setHover(Math.max(0, Math.min(n - 1, i)));
            },
            onMouseLeave: () => setHover(null),
            children: [
              [0.25, 0.5, 0.75, 1].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx("line", { className: "ov-grid", x1: 0, x2: W, y1: H - BOTTOM - f * (H - TOP - BOTTOM), y2: H - BOTTOM - f * (H - TOP - BOTTOM), vectorEffect: "non-scaling-stroke" }, f)),
              shown.includes("posts") && ov.days.map(
                (d, i) => d.posts ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "rect",
                  {
                    className: "ov-bar ov-line",
                    opacity: focus && focus !== "posts" ? 0.25 : 1,
                    x: x(i) - barW / 2,
                    width: barW,
                    y: H - BOTTOM - d.posts / postPeak * (H - TOP - BOTTOM) * 0.35,
                    height: d.posts / postPeak * (H - TOP - BOTTOM) * 0.35,
                    rx: 2
                  },
                  d.day
                ) : null
              ),
              lines.includes("views") && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "ov-views-fill", x1: "0", y1: "0", x2: "0", y2: "1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0", stopColor: COLOR.views, stopOpacity: "0.26" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", stopColor: COLOR.views, stopOpacity: "0" })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: `${path("views")} L${x(n - 1)},${H - BOTTOM} L${x(0)},${H - BOTTOM} Z`, fill: "url(#ov-views-fill)", opacity: focus && focus !== "views" ? 0.25 : 1, className: "ov-line" })
              ] }),
              lines.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d: path(m),
                  fill: "none",
                  stroke: COLOR[m],
                  strokeWidth: m === "views" ? 2.5 : 1.75,
                  strokeLinejoin: "round",
                  strokeLinecap: "round",
                  vectorEffect: "non-scaling-stroke",
                  opacity: focus && focus !== m ? 0.12 : m === "views" ? 1 : 0.9,
                  className: "ov-line"
                },
                m
              )),
              hover != null && /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: x(hover), x2: x(hover), y1: 0, y2: H, stroke: "var(--border-strong)", strokeWidth: "1", vectorEffect: "non-scaling-stroke" })
            ]
          }
        ),
        hover != null && lines.filter((m) => hasPoint(m, hover)).map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "spark-dot", style: { left: `${x(hover) / W * 100}%`, top: `${y(m, ov.days[hover][m]) / H * 100}%`, background: COLOR[m] } }, m)),
        h && hover != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cx("ov-tip", hover > n * 0.6 && "left"), style: { left: `${x(hover) / W * 100}%` }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ov-tip-day", children: label(h.day) }),
          shown.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cx("ov-tip-row", !hasPoint(m, hover) && "none"), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("i", { style: { background: COLOR[m] } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: OVERVIEW_METRICS.find((o) => o.key === m).label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: hasPoint(m, hover) ? fmt(m, h[m]) : "—" })
          ] }, m)),
          !h.posts && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ov-tip-note", children: "No posts went live this day" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ov-axis", children: ticks.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { left: `${x(i) / W * 100}%` }, children: label(ov.days[i].day) }, i)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "faint ov-foot", children: "Each line is scaled to its own best day. Point at a stat to pick out its line. Likes, comments and the rest count on the day the post went live." })
    ] })
  ] });
}
function smooth(p, top, bottom) {
  if (!p.length) return "";
  if (p.length === 1) return `M${p[0][0] - 0.5},${p[0][1]} L${p[0][0] + 0.5},${p[0][1]}`;
  const c = (v) => Math.min(bottom, Math.max(top, v)).toFixed(1);
  let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    const t = 0.18;
    d += ` C${(p1[0] + (p2[0] - p0[0]) * t).toFixed(1)},${c(p1[1] + (p2[1] - p0[1]) * t)} ${(p2[0] - (p3[0] - p1[0]) * t).toFixed(1)},${c(p2[1] - (p3[1] - p1[1]) * t)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}
const NAV = [
  { route: "today", label: "Today", icon: Icon.Check },
  { route: "library", label: "Library", icon: Icon.Library },
  { route: "queue", label: "Queue", icon: Icon.Queue },
  { route: "calendar", label: "Calendar", icon: Icon.Calendar },
  { route: "history", label: "History", icon: Icon.History },
  { route: "views", label: "Views", icon: Icon.Eye },
  { route: "analytics", label: "Analytics", icon: Icon.Chart }
];
const SETUP = [
  { route: "accounts", label: "Accounts", icon: Icon.Accounts },
  { route: "settings", label: "Settings", icon: Icon.Settings },
  { route: "overview", label: "Overview", icon: Icon.TrendUp }
];
const airStations = [
  ["compose","Compose",28],["today","Today",169],["library","Library",10],
  ["queue","Queue",220],["calendar","Calendar",265],["history","History",39],
  ["views","Views",194],["analytics","Analytics",321],["accounts","Accounts",181],
  ["settings","Settings",32],["overview","Overview",353],["guide","Guide",233]
];
function createStationDust(canvas, stage, cards, motion){
  const ctx=canvas.getContext("2d");
  if(!ctx)return {draw(){},dispose(){}};
  const masks=new Map(),count=400;
  const stamp=document.createElement("canvas");stamp.width=stamp.height=16;
  const light=stamp.getContext("2d"),g=light.createRadialGradient(8,8,0,8,8,8);
  g.addColorStop(0,"#fff");g.addColorStop(.19,"#f4f5f6");g.addColorStop(.38,"#bfc4cb90");g.addColorStop(1,"#a8afb900");
  light.fillStyle=g;light.fillRect(0,0,16,16);
  let width=0,height=0,fontSize=0,masked=[];
  function clear(){
    for(const label of masked)label.style.removeProperty("opacity");
    masked=[];
    canvas.hidden=true;
  }
  function size(){
    clear();masks.clear();
    width=stage.clientWidth*.66;height=Math.max(60,stage.clientHeight*.29);
    fontSize=parseFloat(getComputedStyle(cards[0].firstElementChild).fontSize);
    const ratio=Math.min(window.devicePixelRatio||1,1.5);
    canvas.style.width=width+"px";canvas.style.height=height+"px";
    canvas.width=Math.ceil(width*ratio);canvas.height=Math.ceil(height*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
  }
  function glyph(text){
    if(masks.has(text))return masks.get(text);
    const mask=document.createElement("canvas");mask.width=660;mask.height=110;
    const ink=mask.getContext("2d",{willReadFrequently:true});ink.font='600 88px "Avenir Next", Avenir, sans-serif';
    ink.letterSpacing="-3.08px";ink.textAlign="center";ink.textBaseline="alphabetic";
    const metrics=ink.measureText(text),baseline=55+(metrics.actualBoundingBoxAscent-metrics.actualBoundingBoxDescent)/2;
    ink.fillText(text,330,baseline);
    const pixels=ink.getImageData(0,0,660,110).data,points=[];
    for(let x=1;x<660;x+=3)for(let y=1;y<110;y+=3){
      if(pixels[(y*660+x)*4+3]>120)points.push([(x-330)*fontSize/88,(y-55)*fontSize/88]);
    }
    masks.set(text,points);return points;
  }
  const offsets=Array.from({length:count},(_,i)=>[Math.cos(i*2.4)*Math.sin(i*1.19),Math.sin(i*2.4),.65+.35*Math.cos(i*.75)]);
  const observer=new ResizeObserver(size);observer.observe(stage);size();
  motion.addEventListener("change",clear);
  return {draw(value){
    const frac=value-Math.floor(value);
    if(motion.matches||document.hidden||frac<.015||frac>.985){if(!canvas.hidden)clear();return;}
    const n=cards.length,i=((Math.floor(value)%n)+n)%n,j=(i+1)%n;
    const left=cards[i].firstElementChild,right=cards[j].firstElementChild;
    if(masked[0]!==left||masked[1]!==right){clear();masked=[left,right];}
    const from=glyph(left.textContent),to=glyph(right.textContent);
    if(!from.length||!to.length){clear();return;}
    const smooth=t=>t*t*(3-2*t),envelope=smooth(Math.min(1,frac/.24,(1-frac)/.24)),spread=Math.sin(Math.PI*frac);
    left.style.opacity=String(1-envelope*smooth(Math.min(1,(1-frac)*2)));
    right.style.opacity=String(1-envelope*smooth(Math.min(1,frac*2)));
    canvas.hidden=false;ctx.clearRect(0,0,width,height);ctx.globalAlpha=envelope*.94;
    const t=smooth(frac),midX=width/2,midY=height/2,grain=Math.max(3.5,Math.min(8,fontSize*.082));
    for(let k=0;k<count;k++){
      const a=from[Math.floor(k*from.length/count)],b=to[Math.floor(k*to.length/count)],o=offsets[k];
      const x=midX+a[0]*(1-t)+b[0]*t-fontSize*.65*Math.sin(2*Math.PI*frac)+o[0]*fontSize*.12*spread;
      const y=midY+a[1]*(1-t)+b[1]*t+o[1]*fontSize*.12*spread;
      const d=grain*(.8+o[2]*.5);ctx.drawImage(stamp,x-d/2,y-d/2,d,d);
    }
  },dispose(){clear();observer.disconnect();motion.removeEventListener("change",clear);}};
}

function airViewReadings(accounts,history,focus){
  const scope=focus?accounts.filter(a=>a.key===focus):accounts;
  const measured=scope.filter(a=>Number.isFinite(a.data?.totalViews));
  const keys=(focus?scope:measured).map(a=>a.key);
  const latest=measured.length?measured.reduce((n,a)=>n+a.data.totalViews,0):null;
  const days=new Map();
  if(keys.length)for(const row of history??[]){
    if(!/^\d{4}-\d{1,2}-\d{1,2}$/.test(row.day)||!keys.every(k=>Number.isFinite(row.values?.[k])))continue;
    const time=dayDate(row.day).getTime();
    days.set(time,{time,value:keys.reduce((n,k)=>n+row.values[k],0)});
  }
  return {latest,measured:measured.length,history:Array.from(days.values()).sort((a,b)=>a.time-b.time)};
}
function airRankAccounts(accounts){
  return accounts.map(account=>{
    const views=account.data?.totalViews;
    return {...account,views:Number.isFinite(views)&&views>=0?views:null};
  }).sort((a,b)=>(b.views??-1)-(a.views??-1)||a.name.localeCompare(b.name));
}
function airLedgerTrend(account,history){
  const points=airViewReadings([account],history,account.key).history.slice(-7);
  if(points.length<2)return null;
  const first=points[0],last=points[points.length-1];
  const min=Math.min(...points.map(p=>p.value)),max=Math.max(...points.map(p=>p.value));
  const coords=points.map(p=>{
    const x=2+58*(p.time-first.time)/(last.time-first.time);
    const y=max===min?11:19-16*(p.value-min)/(max-min);
    return x.toFixed(1)+","+y.toFixed(1);
  }).join(" ");
  const format=t=>new Date(t).toLocaleDateString(undefined,{month:"short",day:"numeric"});
  return {coords,label:format(first.time)+" – "+format(last.time)+": "+first.value.toLocaleString()+" → "+last.value.toLocaleString()+" views"};
}
function AirAccountLedger({accounts,history,place,focus,onChoose,onConnect}){
  const h=reactExports.createElement;
  const rows=reactExports.useMemo(()=>airRankAccounts(accounts).map(row=>({...row,trend:airLedgerTrend(row,history)})),[accounts,history]);
  const total=rows.reduce((sum,row)=>sum+(row.views??0),0);
  const percent=new Intl.NumberFormat(undefined,{style:"percent",maximumFractionDigits:1});
  return h("section",{className:"air-ledger air-ledger-"+place,"aria-label":"Views by account"},
    h("header",{className:"air-ledger-head"},h("h2",null,"Views by account"),
      place==="explorer"&&focus?h("button",{type:"button",className:"air-ledger-reset",onClick:()=>onChoose(null)},"All accounts"):
      rows.length>0&&h("span",null,rows.length+" connected")),
    rows.length?h("ul",{className:"air-ledger-list"},rows.map(row=>{
      const share=total>0&&row.views!=null?row.views/total:null;
      const service=row.platform==="instagram"?"Instagram":"YouTube";
      const status=row.views===null?(row.error?"Unavailable":"Awaiting data"):row.views.toLocaleString();
      return h("li",{key:row.key},h("button",{type:"button",className:"air-ledger-row","data-platform":row.platform,
        "aria-pressed":place==="explorer"?focus===row.key:undefined,
        "aria-label":row.name+", "+service+", "+status+(row.views===null?"":" views")+(place==="wheel"?". Open breakdown":". Focus account"),
        onClick:()=>onChoose(row.key)},
        h("span",{className:"air-ledger-avatar"},h(Avatar,{size:36,src:row.avatar,name:row.name})),
        h("span",{className:"air-ledger-id"},h("strong",null,row.name),h("small",null,row.platform==="instagram"?h(InstagramMark,{size:11}):h(YouTubeMark,{size:12}),service)),
        h("span",{className:"air-ledger-trend",title:row.trend?.label},row.trend&&h("svg",{viewBox:"0 0 62 22","aria-hidden":true},h("polyline",{points:row.trend.coords,fill:"none",stroke:"currentColor",strokeWidth:1.6,strokeLinejoin:"round",strokeLinecap:"round"}))),
        h("span",{className:"air-ledger-figure"},h("strong",{"data-empty":row.views===null},status),share!==null&&h("small",null,percent.format(share))),
        h("span",{className:"air-ledger-chevron","aria-hidden":true},"›"),
        share!==null&&h("span",{className:"air-ledger-meter","aria-hidden":true},h("i",{style:{transform:"scaleX("+share+")"}}))));
    })):h("div",{className:"air-ledger-empty"},h("p",null,"See how each channel contributes to your views."),h("button",{type:"button",className:"btn",onClick:onConnect},"Connect an account")));
}
function AirWheelLedger({snap,open}){
  const accounts=reactExports.useMemo(()=>["instagram","youtube"].flatMap(platform=>snap.accounts[platform].map(a=>{
    const key=accountKey(platform,a.id),ig=platform==="instagram";
    return {key,platform,name:ig?"@"+a.username:a.channelTitle,avatar:ig?a.profilePictureUrl:a.thumbnailUrl,data:snap.insights.accounts[key],error:snap.insights.errors?.[key]};
  })),[snap.accounts,snap.insights.accounts,snap.insights.errors]);
  return reactExports.createElement(AirAccountLedger,{place:"wheel",accounts,history:snap.insights.history,onChoose:key=>open("views",{focus:key,detail:true}),onConnect:()=>open("accounts")});
}

function AirViewsFocus({snap,accounts,history,focus,onFocus,onDetail,compact=false}){
  const h=reactExports.createElement;
  const [date,setDate]=reactExports.useState(null);
  const [presenting,setPresenting]=reactExports.useState(false);
  const [motionPaused,setMotionPaused]=reactExports.useState(false);
  const previousTotal=reactExports.useRef(null),glint=reactExports.useRef(null);
  const dialog=reactExports.useRef(null),drag=reactExports.useRef(null),suppress=reactExports.useRef(false);
  const selected=accounts.find(a=>a.key===focus);
  const data=reactExports.useMemo(()=>airViewReadings(accounts,history,selected?.key),[accounts,history,selected?.key]);
  const rows=data.history,last=rows.length;
  const index=date===null?-1:rows.findIndex(row=>row.time===date);
  const reading=rows[index],value=reading?.value??data.latest;
  reactExports.useEffect(()=>{
    const old=previousTotal.current;
    previousTotal.current=data.latest;
    if(!presenting||motionPaused||old==null||data.latest==null||old===data.latest||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const a=glint.current?.animate([{opacity:0,transform:"scaleX(.6)"},{opacity:.68,offset:.26},{opacity:0,transform:"scaleX(1.12)"}],{duration:780,easing:"ease-out"});
    return ()=>a?.cancel();
  },[data.latest,presenting,motionPaused]);
  const formatter=reactExports.useMemo(()=>new Intl.DateTimeFormat(undefined,{month:"short",day:"numeric",year:"numeric"}),[]);
  const title=reading?formatter.format(reading.time):selected?selected.name:"Total views";
  const scope=selected?selected.name:data.measured!==accounts.length?"Across "+data.measured+" of "+accounts.length+" accounts":"Across "+accounts.length+" connected account"+(accounts.length===1?"":"s");
  function select(key){setDate(null);onFocus(key);}
  function show(){
    changeAirPage(()=>{if(dialog.current&&!dialog.current.open){setDate(null);setPresenting(true);dialog.current.showModal();dialog.current.focus({preventScroll:true});}},1,false,"present");
  }
  function closePresentation(){changeAirPage(()=>dialog.current?.close(),-1,false,"dismiss");}
  reactExports.useEffect(()=>{
    function key(e){
      if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.key.toLowerCase()!=="p"||e.target.closest?.("input,textarea,select,[contenteditable=true]")||document.querySelector("dialog[open]"))return;
      e.preventDefault();show();
    }
    document.addEventListener("keydown",key);
    return ()=>document.removeEventListener("keydown",key);
  },[]);
  function scrub(x,box){
    const fraction=Math.min(1,Math.max(0,(x-box.left)/Math.max(1,box.width)));
    const row=rows[Math.round(fraction*(last-1))];
    if(row)setDate(row.time);
  }
  function release(e){
    if(e.pointerId!==drag.current?.id)return;
    suppress.current=drag.current.moved;drag.current=null;setDate(null);
  }
  const primary=h("button",{type:"button",className:"air-view-number","aria-label":(value==null?"Views unavailable":value.toLocaleString()+" views")+". Open breakdown",
    onPointerDown:e=>{suppress.current=false;if(!last||e.button!==0||!e.isPrimary)return;drag.current={id:e.pointerId,x:e.clientX,box:e.currentTarget.getBoundingClientRect(),moved:false};e.currentTarget.setPointerCapture(e.pointerId);},
    onPointerMove:e=>{const g=drag.current;if(!g||e.pointerId!==g.id)return;if(Math.abs(g.x-e.clientX)>5)g.moved=true;if(g.moved)scrub(e.clientX,g.box);},
    onPointerUp:release,onLostPointerCapture:release,onPointerCancel:release,
    onClick:e=>{if(!suppress.current||e.detail===0)onDetail(selected?.key??null);suppress.current=false;}},
    value==null?"—":h(AirLiveTotal,{value,animate:!reading}));
  const tally=selected?"Views":scope;
  const heroStyle={"--digit-count":String(value??0).length+Math.floor((String(value??0).length-1)/3),"--scrub-x":reading?((index/Math.max(1,last-1)-.5)*13)+"%":"0%"};
  const change=reading&&index>0?reading.value-rows[index-1].value:null;
  const delta=change==null?"":new Intl.NumberFormat(undefined,{signDisplay:"exceptZero"}).format(change)+" views since "+formatter.format(rows[index-1].time);
  return h("section",{"aria-label":"Views explorer",className:"air-view-explorer"+(compact?" compact":""),"data-focus":selected?.key??"",style:heroStyle},
    h("div",{className:"air-view-optics","aria-hidden":true},h("i"),h("i")),
    h("div",{className:"air-view-center"},h("div",{className:"air-view-caption"},h("span",{className:"air-view-lamp","data-history":!!reading}),title),primary,
      h("div",{className:"air-view-scope"},reading?(delta||selected?.name||scope):tally)),
    !compact&&h(AirAccountLedger,{place:"explorer",accounts,history,focus:selected?.key,onChoose:select}),
    compact&&h("div",{className:"air-view-accounts",role:"group","aria-label":"Focus account"},
      [h("button",{key:"all",type:"button","aria-pressed":!selected,onClick:()=>select(null)},"All accounts"),...accounts.map(a=>h("button",{type:"button",key:a.key,"aria-pressed":a.key===selected?.key,onClick:()=>select(a.key)},a.platform==="instagram"?h(InstagramMark,{size:12}):h(YouTubeMark,{size:13}),a.name))]),
    h("div",{className:"air-view-tools"},
      last>0&&h("label",{className:"air-view-scrub"},h("span",null,"History"),h("input",{type:"range",min:0,max:last,step:1,value:index<0?last:index,"aria-label":"Views history","aria-valuetext":reading?title+" · "+value.toLocaleString()+" views":"Latest",onChange:e=>setDate(rows[Number(e.target.value)]?.time??null),onPointerUp:()=>setDate(null),onPointerCancel:()=>setDate(null),onBlur:()=>setDate(null),onKeyDown:e=>{e.stopPropagation();if(e.key==="Escape")setDate(null);}})),
      h("button",{type:"button",onClick:show,title:"Presentation mode (P)"},"Present ↗"),
      h("button",{type:"button",onClick:()=>onDetail(selected?.key??null)},"Breakdown →")),
    h("dialog",{ref:dialog,tabIndex:-1,className:"air-view-presentation",onCancel:e=>{e.preventDefault();closePresentation();},"data-paused":motionPaused,onClose:()=>setPresenting(false),"aria-label":"Views presentation"},
      h("div",{className:"air-view-optics","aria-hidden":true},h("i"),h("i")),
      presenting&&h("div",{className:"air-present-light","aria-hidden":true},h("i"),h("i")),
      h("div",{className:"air-present-brand"},presenting&&h(AirSignalLogo,{snap,size:33,className:"air-present-logo",quiet:motionPaused}),"Cadence"),
      h("button",{type:"button",className:"air-present-pause","aria-pressed":motionPaused,onClick:()=>setMotionPaused(p=>!p)},motionPaused?"Resume motion":"Pause motion"),
      h("button",{type:"button",className:"air-present-exit",onClick:closePresentation},"Exit presentation"),
      presenting&&h("div",{className:"air-present-center"},h("div",{className:"air-view-caption"},"Total views"),
        h("strong",{className:"air-present-number"},data.latest==null?"—":h(AirLiveTotal,{value:data.latest,animate:!motionPaused}),h("i",{className:"air-present-glint",ref:glint,"aria-hidden":true})),
        h("div",{className:"air-view-scope"},selected?selected.name:accounts.filter(a=>Number.isFinite(a.data?.totalViews)).map(a=>a.name).join(" · ")||"Awaiting account data"))));
}
function AirDialViews({snap,accounts,open}){
  const [focus,setFocus]=reactExports.useState(null);
  const enriched=reactExports.useMemo(()=>accounts.map(a=>({...a,data:snap.insights.accounts[a.key]})),[accounts,snap.insights.accounts]);
  return reactExports.createElement(AirViewsFocus,{snap,compact:true,accounts:enriched,history:snap.insights.history,focus,onFocus:setFocus,onDetail:key=>open("views",{detail:true,focus:key})});
}

function AirLiveTotal({value,animate=true}) {
  const h=reactExports.createElement;
  const text=value.toLocaleString(), host=reactExports.useRef(null);
  const previous=reactExports.useRef(text);
  reactExports.useLayoutEffect(()=>{
    const old=previous.current;
    previous.current=text;
    if(!animate||text===old||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const animations=[];
    const width=text.length;
    for(const [index,cell] of Array.from(host.current.children).entries()){
      const digit=text[index],before=old[old.length-width+index];
      if(digit===before||!/[0-9]/.test(digit))continue;
      const timing={duration:300+Math.min(4,width-index)*16,easing:"cubic-bezier(.19,.76,.25,1)"};
      const incoming=cell.firstElementChild;
      animations.push(incoming.animate([{transform:"translateY(85%)",opacity:.2},{transform:"none",opacity:1}],timing));
      if(before&&/[0-9]/.test(before)){
        const outgoing=cell.lastElementChild;
        outgoing.textContent=before;
        animations.push(outgoing.animate([{transform:"none",opacity:.85},{transform:"translateY(-85%)",opacity:0}],timing));
      }
    }
    return ()=>animations.forEach(animation=>animation.cancel());
  },[text]);
  return h("span",{className:"air-live-total",ref:host,"aria-label":text},Array.from(text,(char,i)=>h("span",{key:text.length-i,"aria-hidden":true,className:"air-digit-cell"},h("span",null,char),h("i",null))));
}
function AirSignalLogo({snap,className="air-type-brand",size=44,quiet=false}){
  const host=reactExports.useRef(null),previous=reactExports.useRef(null);
  const active=!!(snap?.insights?.refreshing||snap?.analytics?.refreshing||snap?.posts?.some(p=>[p.instagram,p.youtube].some(t=>t?.enabled&&["uploading","processing","publishing"].includes(t.state))));
  reactExports.useLayoutEffect(()=>{
    if(!snap)return;
    const readings=new Map();
    for(const platform of ["instagram","youtube"]){
      for(const account of snap.accounts[platform]){
        const key=accountKey(platform,account.id);
        for(const [source,row] of [["insights",snap.insights.accounts[key]],["analytics",snap.analytics[platform]?.[account.id]]]){
          if(row?.fetchedAt)readings.set(source+key,Date.parse(row.fetchedAt));
        }
      }
    }
    const old=previous.current;
    previous.current=readings;
    if(active||quiet||!old||!Array.from(readings).some(([key,time])=>time>(old.get(key)??0))||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const mark=host.current.querySelector("path");
    const beat=mark.animate([{transform:"scaleY(1)",stroke:"#fff"},{transform:"scaleY(1.24)",stroke:"#a4d9b9",offset:.33},{transform:"scaleY(1)",stroke:"#fff"}],{duration:540,easing:"ease-out"});
    return ()=>beat.cancel();
  },[snap?.insights.accounts,snap?.analytics,snap?.accounts,active,quiet]);
  return reactExports.createElement("span",{className:className+" air-activity-logo","data-active":active,"data-quiet":quiet,title:active?"Cadence is syncing or publishing":"Cadence",ref:host},reactExports.createElement(Logo,{size}));
}
function airPreviewOrigin(id){
  const preview=document.querySelector('.air-room-preview[data-mode="'+id+'"]');
  if(!preview||matchMedia("(prefers-reduced-motion: reduce)").matches)return null;
  if(id==="views"){
    const total=preview.querySelector(".air-live-total");
    if(total)return {kind:id,rect:total.getBoundingClientRect()};
  }
  if(id==="calendar"){
    return {kind:id,dates:new Map(Array.from(preview.querySelectorAll("[data-room-day]"),el=>[el.dataset.roomDay,el.querySelector("b").getBoundingClientRect()]))};
  }
  return null;
}
function airMovePreview(main,source){
  const animations=[],copies=[];
  const ease="cubic-bezier(.22,.76,.17,1)";
  function move(el,old,delay){
    const dest=el.getBoundingClientRect();
    if(!old?.width||!dest.width||!dest.height)return;
    const copy=el.cloneNode(true),style=getComputedStyle(el);
    Object.assign(copy.style,{position:"fixed",zIndex:"78",left:dest.left+"px",top:dest.top+"px",width:dest.width+"px",height:dest.height+"px",margin:"0",pointerEvents:"none",fontFamily:style.fontFamily,fontSize:style.fontSize,fontWeight:style.fontWeight,letterSpacing:style.letterSpacing,lineHeight:style.lineHeight,color:style.color,transformOrigin:"0 0",background:"none"});
    copy.setAttribute("aria-hidden","true");
    document.body.appendChild(copy);copies.push(copy);
    const dx=old.left-dest.left,dy=old.top-dest.top;
    const timing={duration:510,delay,fill:"backwards",easing:ease};
    const flight=copy.animate([{transform:"translate("+dx+"px,"+dy+"px) scale("+old.width/dest.width+","+old.height/dest.height+")"},{transform:"none"}],timing);
    animations.push(flight,el.animate([{opacity:0},{opacity:0}],timing));
    flight.onfinish=()=>copy.remove();
  }
  if(source.kind==="views"){
    const value=main.querySelector(".views-hero .air-live-total,.air-view-number .air-live-total,.audience-total .air-live-total");
    if(value)move(value,source.rect,0);
    for(const chart of main.querySelectorAll(".views-accounts .spark svg")){
      animations.push(chart.animate([{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0)"}],{delay:200,duration:510,easing:ease,fill:"backwards"}));
    }
  }else{
    for(const el of main.querySelectorAll("[data-cal-date] .cal-num")){
      const old=source.dates.get(el.parentElement.dataset.calDate);
      if(old)move(el,old,copies.length*14);
    }
  }
  return ()=>{animations.forEach(animation=>animation.cancel());copies.forEach(copy=>copy.remove());};
}

function AirStationPreview({station,snap,now,open}){
  const h=reactExports.createElement;
  const accounts=reactExports.useMemo(()=>["instagram","youtube"].flatMap(platform=>snap.accounts[platform].map(a=>({
    platform,id:a.id,key:accountKey(platform,a.id),name:platform==="instagram"?"@"+a.username:a.channelTitle,
    avatar:platform==="instagram"?a.profilePictureUrl:a.thumbnailUrl,problem:a.problem
  }))).sort((a,b)=>Number(!!b.problem)-Number(!!a.problem)),[snap.accounts]);
  const click=(id,options)=>()=>open(id,options);
  const today=startOfDay(new Date(now));
  const monday=addDays(today,-((today.getDay()+6)%7));
  const weekStart=dayKey(monday);
  const days=reactExports.useMemo(()=>{
    const week=Array.from({length:7},(_,i)=>({date:addDays(monday,i),items:[]}));
    const lookup=new Map(week.map(d=>[dayKey(d.date),d]));
    for(const item of calendarItems(snap.posts,snap.insights,snap.analytics))lookup.get(dayKey(new Date(item.at)))?.items.push(item);
    return week;
  },[snap.posts,snap.insights,snap.analytics,weekStart]);
  const next=snap.posts.filter(p=>isUpcoming(p)&&postStatus(p)!=="draft"&&Date.parse(p.scheduledAt)>now)
    .sort((a,b)=>Date.parse(a.scheduledAt)-Date.parse(b.scheduledAt))[0];
  const isCalendar=station==="calendar",isViews=station==="views";
  const summary=(title,caption,route=station,options)=>h("button",{type:"button",className:"air-room-primary air-room-summary",onClick:click(route,options)},h("strong",null,title),h("small",null,caption));
  const countLabel=(n,noun)=>n.toLocaleString()+" "+noun+(n===1?"":"s");
  let content;
  if(isViews){
    content=accounts.length?h(AirDialViews,{snap,accounts,open}):summary("Connect an account","Open Accounts","accounts");
  }else if(station==="queue"){
    content=next?h("button",{className:"air-room-primary air-room-post",onClick:click("queue",{highlight:next.id})},
      next.video.thumbnailPath&&h("img",{src:api.mediaUrl(next.video.thumbnailPath),alt:""}),
      h("span",null,h("small",null,snap.settings.paused?"Scheduling paused":"Up next · "+relative(Date.parse(next.scheduledAt),now)),
      h("strong",null,next.youtube.enabled&&next.youtube.title||next.video.fileName),
      h("small",null,["instagram","youtube"].filter(k=>next[k].enabled).map(k=>accountLabel(snap.accounts,k,next[k].accountId)||k).join(" · ")))) :
      h("button",{className:"air-room-primary",onClick:click("compose")},h("small",null,"No upcoming posts"),h("strong",null,"Schedule a post ↗"));
  }else if(station==="accounts"){
    content=accounts.length?h("div",{className:"air-room-accounts"},accounts.map(a=>h("button",{key:a.key,onClick:click("accounts",{reconnect:a.problem?a.key:null}),title:a.name},
      h(Avatar,{size:44,src:a.avatar,name:a.name}),h("span",null,a.name),a.problem&&h("small",null,"Reconnect ↗")))):
      h("button",{className:"air-room-primary",onClick:click("accounts")},h("strong",null,"Connect an account ↗"));
  }else if(isCalendar){
    content=h("div",{className:"air-room-week"},days.map(d=>h("button",{key:dayKey(d.date),"data-room-day":dayKey(d.date),"aria-current":dayKey(d.date)===dayKey(today)?"date":undefined,"aria-label":d.date.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"})+", "+countLabel(d.items.length,"post"),onClick:()=>open("calendar",{day:d.date})},
      h("small",{className:"air-weekday"},h("span",null,d.date.toLocaleDateString("en-US",{weekday:"long"})),h("abbr",{"aria-hidden":true},d.date.toLocaleDateString("en-US",{weekday:"short"}))),h("b",null,d.date.getDate()),h("small",null,d.items.length+" "+(d.items.length===1?"post":"posts")),
      d.items.length>0&&h("span",{className:"air-day-title"},d.items[0].post?.youtube?.title||d.items[0].post?.video?.fileName||d.items[0].item?.title||"Published post"))));
  }else if(station==="compose"){
    const drafts=snap.posts.filter(p=>postStatus(p)==="draft").length;
    content=summary("Create a post",countLabel(drafts,"draft")+" · Open composer");
  }else if(station==="today"){
    const day=days.find(d=>dayKey(d.date)===dayKey(today));
    content=summary(countLabel(day.items.length,"post"),today.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"}));
  }else if(station==="library"){
    const folder=snap.settings.libraryFolder;
    content=summary(folder?.split("/").filter(Boolean).pop()||(folder?"/":"Choose a folder"),folder?"Browse your media library":"Set up your media library");
  }else if(station==="history"){
    const recent=snap.posts.filter(p=>!isUpcoming(p)||["failed","partial","missed"].includes(postStatus(p))).sort((a,b)=>(b.scheduledAt??b.updatedAt??"").localeCompare(a.scheduledAt??a.updatedAt??""))[0];
    content=recent?summary(recent.youtube?.title||recent.video?.fileName||"Last post","Latest activity · "+postStatus(recent),"history",{highlight:recent.id}):summary("No activity yet","Open publishing history");
  }else if(station==="analytics"){
    const sources=accounts.map(a=>snap.analytics[a.platform]?.[a.id]).filter(Boolean);
    const posts=sources.reduce((n,a)=>n+(a.reels??a.videos??[]).length,0);
    content=summary(sources.length?countLabel(posts,"post"):"Audience insights",sources.length?"In analytics across "+countLabel(sources.length,"account"):"Open account analytics");
  }else if(station==="settings"){
    content=summary(snap.settings.paused?"Scheduler paused":"Scheduler active","Publishing settings"+(snap.version?" · Cadence "+snap.version:""));
  }else if(station==="overview"){
    const scheduled=snap.posts.filter(p=>postStatus(p)==="scheduled").length;
    content=summary(countLabel(accounts.length,"account"),countLabel(scheduled,"scheduled post")+" · Open overview");
  }else if(station==="guide"){
    content=h("div",{className:"air-guide-links"},["instagram","youtube"].map((platform,i)=>h("button",{type:"button",key:platform,onClick:click("guide",{guideAnchor:platform})},h("strong",null,i?"YouTube":"Instagram"),h("small",null,"Setup guide ↗"))));
  }
  return content?h("div",{className:"air-room-preview","data-mode":station},content):null;
}
function airStationStep(key){
  switch(key?.toLowerCase()){
    case "a":case "w":case "arrowleft":case "arrowup":return -1;
    case "d":case "s":case "arrowright":case "arrowdown":return 1;
    default:return 0;
  }
}
function OnAirWheel({route,open,returning=false,snap,now}) {
  const h=reactExports.createElement, n=airStations.length;
  const initial=Math.max(0,airStations.findIndex(([id])=>id===route));
  const [preview,setPreview]=reactExports.useState(initial);
  const stage=reactExports.useRef(null),track=reactExports.useRef(null);
  const pos=reactExports.useRef(initial),target=reactExports.useRef(initial),animation=reactExports.useRef(0);
  const gesture=reactExports.useRef(null),blocked=reactExports.useRef(false),wheelTimer=reactExports.useRef(0);
  const queued=reactExports.useRef(0);
  function input(value){
    pos.current=value;target.current=value;
    if(!queued.current)queued.current=requestAnimationFrame(()=>{queued.current=0;draw(pos.current);});
  }
  const wrap=i=>(i%n+n)%n;
  const indexBar=reactExports.useRef(null), readout=reactExports.useRef(null);
  const dustCanvas=reactExports.useRef(null),dust=reactExports.useRef(null);
  const indexed=reactExports.useRef(-1),surface=reactExports.useRef(null);
  const lightState=reactExports.useRef({position:initial,time:0});
  function focusStation(index){
    const distance=wrap(index-pos.current+n/2)-n/2;
    settle(Math.round(pos.current+distance));
  }
  function draw(value){
    pos.current=value;
    const active=wrap(Math.round(value));
    if(surface.current){
      const last=lightState.current,time=performance.now();
      if(airSceneFlight?.dial)airSceneFlight.steer(value-last.position);
      const velocity=Math.max(-1,Math.min(1,(value-last.position)*220/Math.max(8,time-last.time)));
      const offset=Math.sin(2*Math.PI*value)*13-velocity*24;
      surface.current.style.transform="translate3d("+offset.toFixed(2)+"%,0,0) scaleX("+(1+Math.abs(velocity)*.75).toFixed(3)+")";
      surface.current.style.opacity=(.57+.25*Math.abs(velocity)).toFixed(3);
      last.position=value;last.time=time;
    }
    if(active!==indexed.current && indexBar.current){
      const initialDraw=indexed.current<0;
      const direction=wrap(active-indexed.current)<=n/2?1:-1;
      indexed.current=active;
      if(initialDraw)setPreview(active);
      else changeAirPage(()=>setPreview(active),direction,true);
      Array.from(indexBar.current.children).forEach((button,i)=>button.setAttribute("aria-pressed",String(active===i)));
      readout.current.textContent=String(active+1).padStart(2,"0")+" / "+String(n).padStart(2,"0");
    }
    Array.from(track.current.children).forEach((card,i)=>{
      const d=wrap(i-value+n/2)-n/2, a=Math.abs(d);
      const hidden=a>=3;
      if(card.hidden!==hidden)card.hidden=hidden;
      if(hidden)return;
      const side=Math.min(1,a), bend=side*side*(3-2*side);
      const x=Math.sign(d)*(side*34.2+Math.max(0,a-1)*24);
      card.style.transform="translate(-50%,-50%) translate3d("+x.toFixed(2)+"cqw,"+(bend*1.2).toFixed(2)+"cqh,0) perspective(950px) rotateY("+(-Math.sign(d)*bend*19).toFixed(2)+"deg) scale("+(1-.60*bend).toFixed(3)+")";
      card.style.zIndex=String(100-Math.round(a*4));
      card.style.opacity=String(Math.max(0,1-.40*bend-Math.max(0,a-1)*.9));
      const tab=wrap(Math.round(value))===i?0:-1;
      if(card.tabIndex!==tab)card.tabIndex=tab;
    });
    dust.current?.draw(value);
  }
  function stop(){cancelAnimationFrame(queued.current);queued.current=0;cancelAnimationFrame(animation.current);clearTimeout(wheelTimer.current);}
  function settle(end){
    stop();target.current=end;
    const from=pos.current,d=end-from;
    if(Math.abs(d)<.001||matchMedia("(prefers-reduced-motion: reduce)").matches){draw(end);return;}
    const start=performance.now(),ms=320+Math.min(230,Math.abs(d)*100);
    function animate(now){
      const t=Math.min(1,(now-start)/ms);
      draw(t===1?end:end-d*(1+7*t)*Math.exp(-7*t));
      if(t<1)animation.current=requestAnimationFrame(animate);
    }
    animation.current=requestAnimationFrame(animate);
  }
  reactExports.useLayoutEffect(()=>{
    draw(initial);
    const el=stage.current;
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    if(dustCanvas.current)dust.current=createStationDust(dustCanvas.current,el,track.current.children,motion);
    // The document can own focus while the native window or launch screen is opening.
    document.addEventListener("keydown",key);
    if(!document.querySelector(".cadence-launch"))el.focus({preventScroll:true});
    function wheel(e){
      if(e.ctrlKey||e.target?.closest?.("dialog[open],input,select,textarea"))return;
      const list=e.target?.closest?.(".air-ledger-list");
      if(list&&list.scrollHeight>list.clientHeight&&Math.abs(e.deltaY)>Math.abs(e.deltaX))return;
      e.preventDefault();
      const raw=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
      if(!raw)return;
      cancelAnimationFrame(animation.current);clearTimeout(wheelTimer.current);
      const px=raw*(e.deltaMode===1?16:e.deltaMode===2?el.clientWidth:1);
      const next=pos.current+Math.max(-1,Math.min(1,px/Math.max(140,el.clientWidth*.22)));
      input(next);
      wheelTimer.current=setTimeout(()=>settle(Math.round(pos.current)),110);
    }
    el.addEventListener("wheel",wheel,{passive:false});
    return ()=>{stop();dust.current?.dispose();dust.current=null;document.removeEventListener("keydown",key);el.removeEventListener("wheel",wheel);};
  },[]);
  function down(e){
    if(e.button!==0||!e.isPrimary)return;
    stop();blocked.current=false;
    gesture.current={id:e.pointerId,start:e.clientX,last:e.clientX,t:performance.now(),v:0,active:false};
  }
  function move(e){
    const g=gesture.current;
    if(!g||e.pointerId!==g.id)return;
    if(!g.active){
      if(Math.abs(e.clientX-g.start)<5)return;
      g.active=true;e.currentTarget.setPointerCapture(e.pointerId);
    }
    const dx=(g.last-e.clientX)/Math.max(150,stage.current.clientWidth*.27),now=performance.now();
    g.v=.5*g.v+.5*dx/Math.max(8,now-g.t);g.last=e.clientX;g.t=now;
    input(pos.current+dx);
  }
  function release(e){
    const g=gesture.current;if(!g||e.pointerId!==g.id)return;
    gesture.current=null;blocked.current=g.active;
    const coast=g.active&&e.type==="pointerup"&&performance.now()-g.t<100?Math.max(-2,Math.min(2,g.v*150)):0;
    settle(Math.round(pos.current+coast));
  }
  function key(e){
    const el=stage.current;
    if(!el||e.defaultPrevented||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||document.querySelector("dialog[open]"))return;
    if(e.target?.closest?.("input,textarea,select,[contenteditable]:not([contenteditable=false]),[role=slider]"))return;
    if(e.target!==document.body&&e.target!==document.documentElement&&e.target!==document&&!el.contains(e.target))return;
    const step=airStationStep(e.key);
    if(step){e.preventDefault();el.focus({preventScroll:true});settle(Math.round(target.current)+step);}
    else if(e.key==="Enter"&&e.target===el){e.preventDefault();open(airStations[wrap(Math.round(pos.current))][0]);}
  }
  return h("nav",{className:"air-wheel-home air-type-home air-control-room","data-preview":airStations[preview][0],ref:stage,tabIndex:-1,autoFocus:true,"aria-label":"Station carousel. Use WASD or the arrow keys to turn, then press Enter to open."},
    h("div",{className:"air-type-track",ref:track,onPointerDown:down,onPointerMove:move,onPointerUp:release,onPointerCancel:release,onLostPointerCapture:release},
      airStations.map(([id,title],i)=>h("button",{className:"air-type-stop","data-route":id,key:id,type:"button",tabIndex:-1,"aria-label":"Open "+title,
        
        onClick:e=>{if(!blocked.current||e.detail===0)open(id);}},
        h("strong",{className:"air-type-title"},title.toUpperCase())))),
    h("div",{className:"air-type-controls"},
      h("button",{type:"button","aria-label":"Previous station",onClick:()=>settle(Math.round(target.current)-1)},"←"),
      h("button",{type:"button","aria-label":"Next station",onClick:()=>settle(Math.round(target.current)+1)},"→")),
    snap&&h(AirWheelLedger,{snap,open}),
    h(AirSignalLogo,{snap}),
    snap && h(AirStationPreview,{station:airStations[preview][0],snap,now,open}),
    h("div",{className:"air-station-picker"},
      h("span",{className:"air-station-count",ref:readout,"aria-hidden":true},String(initial+1).padStart(2,"0")+" / 12"),
      h("div",{className:"air-station-index",ref:indexBar,role:"group","aria-label":"Jump to station"},
        airStations.map(([id,name],i)=>h("button",{key:id,type:"button","data-name":name,"aria-label":"Select "+name,
          onClick:()=>focusStation(i)},h("i",{"aria-hidden":true})))),
      h("button",{type:"button",className:"air-enter",onClick:()=>open(airStations[wrap(Math.round(pos.current))][0])},"Open station ↗")),
    h("canvas",{ref:dustCanvas,hidden:true,className:"air-station-dust","aria-hidden":true}),
    h("div",{ref:surface,className:"air-glass-reflection","aria-hidden":true},h("i",null)) );
}

function CadenceLaunch() {
  const h=reactExports.createElement;
  const [visible,setVisible]=reactExports.useState(()=>{
    try{return sessionStorage.getItem("cadence.intro.seen")!=="yes";}catch{return true;}
  });
  const overlay=reactExports.useRef(null);
  reactExports.useLayoutEffect(()=>{
    if(!visible)return;
    const el=overlay.current, shell=el.previousElementSibling;
    const wasInert=shell?.inert;
    if(shell)shell.inert=true;
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    let timeout;
    function finish(){
      try{sessionStorage.setItem("cadence.intro.seen","yes");}catch{}
      setVisible(false);
    }
    function start(){
      if(document.hidden||el.dataset.running)return;
      el.dataset.running="true";
      timeout=setTimeout(finish,motion.matches?220:1750);
    }
    function skip(e){
      const wheel=shell?.querySelector(".air-wheel-home");
      if(wheel&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.isComposing&&airStationStep(e.key)){
        e.preventDefault();e.stopPropagation();finish();
        requestAnimationFrame(()=>{if(wheel.isConnected){wheel.focus({preventScroll:true});wheel.dispatchEvent(new KeyboardEvent("keydown",{key:e.key,bubbles:true,cancelable:true}));}});
        return;
      }
      if(e.key==="Escape"||e.key==="Enter"||e.key===" "){
        e.preventDefault();e.stopPropagation();finish();
      }
    }
    start();document.addEventListener("visibilitychange",start);
    window.addEventListener("keydown",skip,true);el.addEventListener("click",finish);
    return ()=>{
      clearTimeout(timeout);delete el.dataset.running;
      document.removeEventListener("visibilitychange",start);window.removeEventListener("keydown",skip,true);el.removeEventListener("click",finish);
      if(shell)shell.inert=wasInert;
    };
  },[visible]);
  if(!visible)return null;
  return h("div",{className:"cadence-launch",ref:overlay,role:"img","aria-label":"Cadence"},
    h("div",{className:"cadence-ident","aria-hidden":true},
      h("svg",{viewBox:"5 4 23 24",fill:"none",className:"cadence-ident-wave"},
        [[9,12.5,19.5],[13,10,22],[17,12,20],[21,14.5,17.5]].map(([x,y1,y2],i)=>h("line",{key:x,x1:x,x2:x,y1,y2,stroke:"currentColor",strokeWidth:2.4,strokeLinecap:"round",style:{"--beat":i*52+"ms"}})),
        h("circle",{cx:24.5,cy:16,r:1.4,fill:"currentColor"})),
      h("span",{className:"cadence-ident-word"},h("b",null,"Cadence"))));
}

function OnAirTransfer({scene,departure}) {
  const layer=reactExports.useRef(null);
  const previous=reactExports.useRef(scene);
  reactExports.useLayoutEffect(()=>{
    if(previous.current===scene)return;
    previous.current=scene;
    const origin=departure.current;departure.current=null;
    const host=layer.current, motion=matchMedia("(prefers-reduced-motion: reduce)");
    if(motion.matches||document.hidden)return;
    if(airSceneFlight)return;
    if(origin?.shared)return airMovePreview(host.closest("main"),origin.shared);
    const canvas=document.createElement("canvas"), ctx=canvas.getContext("2d");
    if(!ctx)return;
    const w=window.innerWidth,h=window.innerHeight,dpr=Math.min(window.devicePixelRatio||1,1.5);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    ctx.scale(dpr,dpr);host.appendChild(canvas);
    const scale=Math.min(1,w/750),cx=w*.5,cy=h*.5;
    const particles=[];
    const lengths=[38,66,45,22,7];
    lengths.forEach((height,column)=>{
      const rows=Math.round(height/4);
      for(let row=0;row<rows;row++){
        const i=particles.length, phase=i*2.399963,noise=Math.sin(i*9.13+1.2);
        const x=cx+(column-2)*15*scale,y=cy+((row+.5)/rows-.5)*height*scale;
        particles.push({x,y,dx:Math.cos(phase)*(120+Math.abs(noise)*w*.35),dy:Math.sin(phase)*(60+Math.abs(noise)*h*.19),tone:Math.round(169+Math.abs(noise)*85),r:1.1+Math.abs(noise)});
      }
    });
    let glyphs=null;
    if(origin){
      const main=host.closest("main");
      const heading=scene==="wheel"?main?.querySelector('.air-type-stop[data-route="'+origin.route+'"] strong'):main?.querySelector(".topbar h1,h1");
      if(heading){
        const range=document.createRange();range.selectNodeContents(heading);
        const dest=range.getBoundingClientRect();
        if(dest.width>1 && dest.height>1){
          function sample(text,rect){
            const mask=document.createElement("canvas");mask.width=320;mask.height=64;
            const ink=mask.getContext("2d",{willReadFrequently:true});
            if(!ink)return [];
            ink.font='600 52px "Avenir Next", Avenir, sans-serif';ink.textBaseline="middle";
            const width=ink.measureText(text).width;
            ink.scale(312/Math.max(1,width),1);ink.fillText(text,0,32);
            const pixels=ink.getImageData(0,0,320,64).data,points=[];
            for(let x=1;x<315;x+=4)for(let y=5;y<60;y+=4){
              if(pixels[(320*y+x)*4+3]>130)points.push([rect.left+x/312*rect.width,rect.top+y/64*rect.height]);
            }
            return points;
          }
          const from=sample(origin.text,origin.rect),to=sample(heading.textContent.trim(),dest);
          if(from.length&&to.length)glyphs=Array.from({length:Math.min(420,from.length)},(_,i)=>{
            const u=i/Math.min(420,from.length);
            return [from[Math.floor(u*from.length)],to[Math.floor(u*to.length)],Math.sin(i*2.39996),Math.cos(i*2.39996)];
          });
        }
      }
    }
    const start=performance.now();let frame=0;
    function end(){cancelAnimationFrame(frame);canvas.remove();}
    function paint(now){
      const t=Math.min(1,Math.max(0,(now-start)/540));
      if(t>=1||motion.matches||document.hidden){end();return;}
      ctx.clearRect(0,0,w,h);
      const entry=Math.pow(Math.max(0,1-t/.55),2),exit=Math.pow(Math.max(0,(t-.63)/.37),2);
      const alpha=Math.min(1,t/.14,(1-t)/.26);
      ctx.fillStyle="rgba(0,0,0,"+(alpha*.24)+")";ctx.fillRect(0,0,w,h);
      if(glyphs){
        const u=t*t*(3-2*t),spread=Math.sin(Math.PI*t);
        ctx.fillStyle="rgba(235,238,240,"+alpha+")";
        for(const [startPoint,finishPoint,nx,ny] of glyphs){
          const x=startPoint[0]*(1-u)+finishPoint[0]*u+nx*spread*25;
          const y=startPoint[1]*(1-u)+finishPoint[1]*u+ny*spread*14;
          ctx.fillRect(x,y,1.3+(1-t)*1.5,1.3+(1-t)*1.5);
        }
      }else       for(const p of particles){
        ctx.fillStyle="rgba("+p.tone+","+p.tone+","+p.tone+","+alpha+")";
        const x=p.x+p.dx*(entry-exit*.55),y=p.y+p.dy*(entry+exit*.45);
        ctx.fillRect(x,y,p.r*(1+entry*1.8),p.r);
      }
      frame=requestAnimationFrame(paint);
    }
    frame=requestAnimationFrame(paint);
    return end;
  },[scene]);
  return reactExports.createElement("span",{ref:layer,className:"air-transfer","aria-hidden":true});
}

let airSceneFlight=null,airCommitInProgress=false,lastDialChange=-Infinity;
function airVisiblePage(){
  return document.querySelector(".air-view-presentation[open]")||document.querySelector("main.main");
}
function airTextMap(root,width,height,exclude){
  const mask=document.createElement("canvas"),scale=Math.min(1,1050/width,720/height);
  mask.width=Math.ceil(width*scale);mask.height=Math.ceil(height*scale);
  const ink=mask.getContext("2d",{willReadFrequently:true});
  if(!ink||!root)return {points:[],elements:[]};
  ink.scale(scale,scale);ink.fillStyle="white";
  const bounds=[],elements=new Set(),styles=new Map(),clips=new Map(),tracks=new Map();
  const styleOf=el=>{if(!styles.has(el))styles.set(el,getComputedStyle(el));return styles.get(el);};
  function clip(el){
    if(!el||el===root)return {left:0,top:0,right:width,bottom:height};
    if(clips.has(el))return clips.get(el);
    const parent=clip(el.parentElement),style=styleOf(el);
    if(!/(hidden|clip|auto|scroll)/.test(style.overflowX+" "+style.overflowY)){clips.set(el,parent);return parent;}
    const rect=el.getBoundingClientRect();
    const c={left:Math.max(parent.left,rect.left),right:Math.min(parent.right,rect.right),top:Math.max(parent.top,rect.top),bottom:Math.min(parent.bottom,rect.bottom)};
    clips.set(el,c);return c;
  }
  function draw(text,box,el){
    const c=clip(el),left=Math.max(c.left,box.left),right=Math.min(c.right,box.right);
    const top=Math.max(c.top,box.top),bottom=Math.min(c.bottom,box.bottom);
    if(right-left<1||bottom-top<2)return;
    const st=styleOf(el);
    if(st.visibility!=="visible"||st.display==="none")return;
    const label=st.textTransform==="uppercase"?text.toUpperCase():st.textTransform==="lowercase"?text.toLowerCase():text;
    ink.font=st.fontStyle+" "+st.fontWeight+" "+st.fontSize+" "+st.fontFamily;
    ink.letterSpacing=st.letterSpacing==="normal"?"0px":st.letterSpacing;
    const m=ink.measureText(label);if(!m.width)return;
    ink.save();ink.beginPath();ink.rect(left,top,right-left,bottom-top);ink.clip();
    ink.translate(box.left,box.top+box.height/2+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);
    ink.scale(box.width/m.width,1);ink.fillText(label,0,0);ink.restore();
    const moving=el.closest(".air-type-stop");
    if(moving&&!tracks.has(moving))tracks.set(moving,{el:moving,base:moving.getBoundingClientRect(),dx:0,dy:0});
    bounds.push({left,right,top,bottom,track:tracks.get(moving),zone:moving?"station-title":el.closest(".air-station-picker,.air-type-controls")?"footer":"content"});elements.add(el);
  }
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),range=document.createRange();
  for(let node=walker.nextNode();node;node=walker.nextNode()){
    const el=node.parentElement,text=node.textContent;
    if(!el||exclude?.contains(el)||!text.trim()||el.closest('script,style,textarea,dialog:not([open]),[hidden],.air-digit-cell>i,.air-flight-grains'))continue;
    range.selectNodeContents(node);
    const rects=range.getClientRects();if(!rects.length)continue;
    if(rects.length===1){draw(text,rects[0],el);continue;}
    // Map each word to its own rendered line in wrapped paragraphs.
    for(const word of text.matchAll(/\S+/gu)){
      range.setStart(node,word.index);range.setEnd(node,word.index+word[0].length);
      draw(word[0],range.getBoundingClientRect(),el);
    }
  }
  for(const el of root.querySelectorAll('input:not([type]),input[type=text],input[type=search],textarea,select')){
    const label=el.tagName==="SELECT"?el.selectedOptions[0]?.text:el.value||el.placeholder;
    if(!label)continue;
    const st=styleOf(el),r=el.getBoundingClientRect(),left=r.left+(parseFloat(st.paddingLeft)||0),size=parseFloat(st.fontSize);
    ink.font=st.fontWeight+" "+st.fontSize+" "+st.fontFamily;
    const w=Math.min(ink.measureText(label).width,r.right-left);
    draw(label,{left,top:r.top,right:left+w,bottom:r.top+Math.min(r.height,size*1.6),width:w,height:Math.min(r.height,size*1.6)},el);
  }
  const details=[];
  for(const mark of root.querySelectorAll(".air-station-index i")){
    const r=mark.getBoundingClientRect();
    if(!r.width||!r.height)continue;
    const points=[],x=r.left+r.width/2,zone="bar:"+mark.parentElement.dataset.name;
    for(let y=r.top+1;y<r.bottom;y+=2)points.push([x,y,null,zone]);
    if(points.length){details.push(points);elements.add(mark);}
  }
  for(const line of root.querySelectorAll("svg path,svg line,svg polyline,svg circle")){
    if(line.closest("defs,clipPath,mask,[hidden],dialog:not([open])"))continue;
    const svg=line.ownerSVGElement,rect=svg?.getBoundingClientRect();
    if(!rect||!rect.width||rect.right<0||rect.bottom<0||rect.left>width||rect.top>height)continue;
    const matrix=line.getScreenCTM();
    let length;
    try{length=line.getTotalLength();}catch{continue;}
    if(!matrix||!length)continue;
    const count=Math.min(80,Math.max(2,Math.ceil(length*Math.max(Math.hypot(matrix.a,matrix.b),Math.hypot(matrix.c,matrix.d))/4)));
    const c=clip(line),points=[];
    for(let i=0;i<count;i++){
      const point=line.getPointAtLength((i+.5)*length/count).matrixTransform(matrix);
      if(point.x>=c.left&&point.x<=c.right&&point.y>=c.top&&point.y<=c.bottom)points.push([point.x,point.y,null,"icon"]);
    }
    if(points.length)details.push(points);
  }
  const pixels=ink.getImageData(0,0,mask.width,mask.height).data;
  const groups=details;
  for(const b of bounds){
    const points=[];
    for(let y=Math.max(0,Math.floor(b.top*scale));y<Math.min(mask.height,b.bottom*scale);y+=2){
      for(let x=Math.max(0,Math.floor(b.left*scale));x<Math.min(mask.width,b.right*scale);x+=2){
        if(pixels[(y*mask.width+x)*4+3]>50)points.push([x/scale,y/scale,b.track,b.zone]);
      }
    }
    if(points.length)groups.push(points);
  }
  const totalInk=groups.reduce((n,g)=>n+g.length,0),smallType=groups.reduce((n,g)=>n+Math.sqrt(g.length),0),points=[];
  for(const g of groups){
    const count=Math.min(g.length,Math.max(1,Math.round(1850*(.84*g.length/totalInk+.16*Math.sqrt(g.length)/smallType))));
    for(let i=0;i<count;i++)points.push(g[Math.floor((i+.5)*g.length/count)]);
  }
  for(const el of root.querySelectorAll("img,svg"))if(el.getBoundingClientRect().width)elements.add(el);
  return {points,tracks:[...tracks.values()],elements:[...elements].filter(el=>!el.parentElement?.closest(".air-flight-grains"))};
}
function airWhitePaths(from,to,width,height,direction=1){
  const zones=new Map(),paths=[];
  function collect(points,side){
    for(const point of points){
      const key=point[3]??"content";
      if(!zones.has(key))zones.set(key,{from:[],to:[]});
      zones.get(key)[side].push(point);
    }
  }
  collect(from,"from");collect(to,"to");
  const lineHeight=Math.max(14,Math.min(32,height/29));
  const readingOrder=(a,b)=>Math.floor(a[1]/lineHeight)-Math.floor(b[1]/lineHeight)||a[0]-b[0]||a[1]-b[1];
  const hash=n=>{const x=Math.sin(n*12.9898+4.913)*43758.5453;return x-Math.floor(x);};
  for(const [zone,group] of zones){
    const leaving=!group.to.length,entering=!group.from.length;
    const source=(entering?group.to:group.from).sort(readingOrder),dest=(leaving?group.from:group.to).sort(readingOrder);
    const count=Math.max(source.length,dest.length),isBar=zone.startsWith("bar:");
    for(let i=0;i<count;i++){
      const a=source[Math.floor(i*source.length/count)],b=dest[Math.floor(i*dest.length/count)],j=paths.length+1;
      const distant=Math.abs(a[0]-b[0])>width*.24||Math.abs(a[1]-b[1])>height*.17;
      paths.push({a,b,leaving,entering,localOnly:distant||entering||leaving,
        reach:(isBar?13:Math.min(95,Math.max(32,width*.058)))*(.65+.55*hash(j)),
        lift:(hash(j+43)-.5)*(isBar?4:16),offset:hash(j+17)*.048+(direction>0?a[0]/width:1-a[0]/width)*.038,r:.72+hash(j+932)*.68});
    }
  }
  return paths;
}
function airPlaceFleck(p,u,flow,out){
  const dx=p.b[0]+(p.b[2]?.dx??0),dy=p.b[1]+(p.b[2]?.dy??0);
  const arc=Math.sin(Math.PI*u),ease=u*u*(3-2*u);
  if(p.localOnly){
    // Unrelated areas dissolve locally. Never draw a trail across empty space between them.
    const outgoing=p.leaving||(!p.entering&&u<.5);
    const phase=outgoing?Math.min(1,u*2):Math.max(0,(u-.5)*2);
    const distance=outgoing?phase:1-phase;
    out.x=(outgoing?p.a[0]:dx)+(outgoing?-1:1)*flow*p.reach*distance;
    out.y=(outgoing?p.a[1]:dy)+p.lift*Math.sin(Math.PI*distance);
    out.alpha=outgoing?1-phase:phase;
  }else{
    out.x=p.a[0]+(dx-p.a[0])*ease-flow*p.reach*Math.sin(2*Math.PI*u)*.68;
    out.y=p.a[1]+(dy-p.a[1])*ease+p.lift*arc;
    out.alpha=1;
  }
}
function airPresentValue(mode,arrived){
  const inPresentation=mode==="present"?arrived:!arrived;
  return airVisiblePage()?.querySelector(inPresentation?".air-present-number .air-live-total":".air-view-number .air-live-total");
}
function airGrowTotal(target,origin,host,remaining){
  const box=target.getBoundingClientRect(),style=getComputedStyle(target);
  if(!box.width||!box.height||!origin.width||!origin.height)return ()=>{};
  const copy=target.cloneNode(true);
  copy.setAttribute("aria-hidden","true");
  Object.assign(copy.style,{position:"fixed",pointerEvents:"none",zIndex:"1001",left:box.left+"px",top:box.top+"px",width:box.width+"px",height:box.height+"px",margin:"0",fontFamily:style.fontFamily,fontSize:style.fontSize,fontWeight:style.fontWeight,fontVariantNumeric:style.fontVariantNumeric,letterSpacing:style.letterSpacing,lineHeight:style.lineHeight,color:style.color,transformOrigin:"0 0"});
  host.appendChild(copy);
  const timing={duration:remaining,easing:"cubic-bezier(.22,.74,.2,1)",fill:"both"};
  const movement=copy.animate([{transform:"translate("+(origin.left-box.left)+"px,"+(origin.top-box.top)+"px) scale("+origin.width/box.width+","+origin.height/box.height+")"},{transform:"none"}],timing);
  const hidden=target.animate([{opacity:0},{opacity:0}],timing);
  return ()=>{hidden.cancel();movement.cancel();copy.remove();};
}
function changeAirPage(commit,direction=1,dial=false,shared=null){
  if(airCommitInProgress){commit();return;}
  const old=airSceneFlight;
  if(dial&&old&&!old.dial){commit();return;}
  if(old)old.dispose();
  const time=performance.now(),fast=dial&&time-lastDialChange<130;
  if(dial)lastDialChange=time;
  if(fast||document.hidden||!document.createTreeWalker){commit();return;}
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  const root=airVisiblePage();
  if(motion.matches||!root){commit();return;}
  const width=window.innerWidth,height=window.innerHeight,canvas=document.createElement("canvas");
  const ctx=canvas.getContext("2d");
  if(!width||!height||!ctx){commit();return;}
  const source=shared?airPresentValue(shared,false):null;
  const origin=source?.getBoundingClientRect();
  const before=airTextMap(root,width,height,source),duration=dial?610:780;
  const density=Math.min(window.devicePixelRatio||1,1.5);
  canvas.className="air-flight-grains";canvas.setAttribute("aria-hidden","true");
  canvas.width=Math.ceil(width*density);canvas.height=Math.ceil(height*density);ctx.scale(density,density);
  const stamp=document.createElement("canvas");stamp.width=stamp.height=16;
  const light=stamp.getContext("2d"),halo=light.createRadialGradient(8,8,0,8,8,8);
  halo.addColorStop(0,"#fff");halo.addColorStop(.32,"#fff");halo.addColorStop(.53,"rgba(239,246,252,.60)");halo.addColorStop(1,"rgba(230,242,255,0)");
  light.fillStyle=halo;light.fillRect(0,0,16,16);
  function mount(){const host=document.querySelector(".air-view-presentation[open]")||document.body;if(canvas.parentElement!==host)host.appendChild(canvas);}
  mount();
  let frame=0,switched=false,disposed=false,paths=[],animations=[],movingTargets=[];
  let endGrowth=()=>{};
  let flow=direction,desiredFlow=direction,lastPaint=performance.now();
  const point={x:0,y:0,alpha:1};
  const flight={dial,dispose,steer(delta){if(Math.abs(delta)>.0002)desiredFlow=Math.sign(delta);}};airSceneFlight=flight;
  document.documentElement.dataset.airWhiteFlight="true";
  function fade(elements,keyframes,timing){for(const el of elements)animations.push(el.animate(keyframes,timing));}
  function stopFades(){animations.forEach(a=>a.cancel());animations=[];}
  function switchPage(){
    if(switched)return;switched=true;stopFades();
    airCommitInProgress=true;
    try{reactDomExports.flushSync(commit);}finally{airCommitInProgress=false;}
  }
  function finishNow(){try{switchPage();}finally{dispose();}}
  function interruption(){if(document.hidden||motion.matches)finishNow();}
  function dispose(){
    if(disposed)return;disposed=true;cancelAnimationFrame(frame);stopFades();endGrowth();canvas.remove();
    motion.removeEventListener("change",interruption);document.removeEventListener("visibilitychange",interruption);window.removeEventListener("resize",finishNow);
    if(airSceneFlight===flight){airSceneFlight=null;delete document.documentElement.dataset.airWhiteFlight;}
  }
  motion.addEventListener("change",interruption);document.addEventListener("visibilitychange",interruption);window.addEventListener("resize",finishNow);
  fade(before.elements,[{opacity:1},{opacity:0}],{duration:105,fill:"forwards",easing:"ease-in"});
  const start=performance.now();
  function paint(now){
    if(disposed)return;
    flow+=(desiredFlow-flow)*(1-Math.exp(-Math.max(0,now-lastPaint)/46));lastPaint=now;
    const t=Math.min(1,(now-start)/duration);ctx.clearRect(0,0,width,height);
    if(!switched&&now-start>=90){
      switchPage();if(disposed)return;mount();
      const target=origin&&shared?airPresentValue(shared,true):null;
      const after=airTextMap(airVisiblePage(),width,height,target);
      if(target)endGrowth=airGrowTotal(target,origin,canvas.parentElement,Math.max(100,duration-(now-start)-30));
      paths=airWhitePaths(before.points,after.points,width,height,direction);movingTargets=after.tracks??[];
      fade(after.elements,[{opacity:0},{opacity:.12,offset:.53},{opacity:1}],{duration:Math.max(100,duration-(now-start)),easing:"linear",fill:"backwards"});
    }
    if(t>=1){dispose();return;}
    if(!switched){
      ctx.globalAlpha=Math.min(1,(now-start)/95)*.94;
      for(const [x,y] of before.points)ctx.drawImage(stamp,x-2.5,y-2.5,5,5);
    }else{
      for(const track of movingTargets){
        const rect=track.el.getBoundingClientRect();
        if(rect.width){track.dx=rect.left-track.base.left+(rect.width-track.base.width)/2;track.dy=rect.top-track.base.top+(rect.height-track.base.height)/2;}
      }
      for(const p of paths){
        const u=Math.max(0,Math.min(1,(t-.105-p.offset)/(.895-p.offset)));
        airPlaceFleck(p,u,flow,point);
        ctx.globalAlpha=Math.min(.96,(1-u)*3.7)*point.alpha;
        const r=p.r*2.5;ctx.drawImage(stamp,point.x-r,point.y-r,r*2,r*2);
      }
    }
    frame=requestAnimationFrame(paint);
  }
  frame=requestAnimationFrame(paint);
}

function allowSpaceRefresh(e){
  if(e.key!==" "||e.defaultPrevented||e.repeat||e.isComposing||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return false;
  if(e.target?.isContentEditable||e.target?.closest?.("input,textarea,select,button,a[href],summary,video,[role=button],[role=slider],[role=textbox]"))return false;
  return !document.querySelector(".cadence-launch,dialog[open]:not(.air-view-presentation),[aria-modal=true]:not(.air-view-presentation)");
}
function App() {
  const { snap, route, go, now } = useApp();
  const {toast}=useFeedback();
  const refreshing=reactExports.useRef(false);
  reactExports.useEffect(()=>{
    if(snap?.settings.appearance!=="onair")return;
    async function space(e){
      if(!allowSpaceRefresh(e))return;
      e.preventDefault();
      if(refreshing.current)return;
      refreshing.current=true;
      try{
        window.dispatchEvent(new Event("cadence-refresh-page"));
        const result=await Promise.allSettled([api.refreshInsights(),api.refreshAnalytics()]);
        if(result.some(r=>r.status==="rejected"||Object.keys(r.value?.errors??{}).length))toast("err","Some account metrics could not be refreshed.");
      }finally{refreshing.current=false;}
    }
    window.addEventListener("keydown",space);
    return ()=>window.removeEventListener("keydown",space);
  },[snap?.settings.appearance,toast]);
  const notPosted = useNotPostedToday();
  const onAir=snap?.settings.appearance==="onair";
  const [inside,setInside]=reactExports.useState(false);
  const entry=reactExports.useRef(null);
  const back=reactExports.useRef(null),departure=reactExports.useRef(null),returned=reactExports.useRef(false);
  reactExports.useEffect(()=>{if(!onAir){setInside(false);returned.current=false;}},[onAir]);
  reactExports.useLayoutEffect(()=>{if(onAir && inside)back.current?.closest("main")?.focus({preventScroll:true});},[onAir,inside]);
  reactExports.useLayoutEffect(()=>{
    const request=entry.current;if(!inside||!onAir||!request)return;
    entry.current=null;
    if(route==="accounts"&&request.reconnect){
      Array.from(document.querySelectorAll("[data-air-reconnect]")).find(el=>el.dataset.airReconnect===request.reconnect)?.click();
    }

  },[route,inside,onAir]);
  if (!snap) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "app" });
  const upcoming = snap.posts.filter(isUpcoming);
  const failed = snap.posts.filter((p) => ["failed", "partial", "missed"].includes(postStatus(p)));
  const next = upcoming.filter((p) => p.scheduledAt && Date.parse(p.scheduledAt) > now).sort((a, b) => a.scheduledAt.localeCompare(b.scheduledAt))[0];
  const { instagram: ig, youtube: yt } = snap.accounts;
  const chips = [
    ...ig.length ? ig.map((a) => ({ key: `i${a.id}`, connected: true, name: `@${a.username}`, pic: a.profilePictureUrl, problem: a.problem })) : [{ key: "i", connected: false, name: "Instagram", mark: /* @__PURE__ */ jsxRuntimeExports.jsx(InstagramMark, { size: 22 }) }],
    ...yt.length ? yt.map((a) => ({ key: `y${a.id}`, connected: true, name: a.channelTitle, pic: a.thumbnailUrl, problem: a.problem })) : [{ key: "y", connected: false, name: "YouTube", mark: /* @__PURE__ */ jsxRuntimeExports.jsx(YouTubeMark, { size: 22 }) }]
  ];
  return reactExports.createElement(reactExports.Fragment,null,jsxRuntimeExports.jsxs("div", { className: cx("app", isDemo && "demo"), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ExactNumberTip, {}),
    !onAir && jsxRuntimeExports.jsxs("aside", { className: "sidebar", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "brand", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AirSignalLogo, {snap,className:"air-sidebar-logo",size:30}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "brand-name", children: "Cadence" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "brand-sub", children: "Reels & Shorts scheduler" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn primary compose-btn", onClick: () => go("compose"), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Plus, { size: 16 }),
        " New Post"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "nav", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: cx("nav-item", route === "compose" && "active"), onClick: () => go("compose"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Compose, {}),
          " Compose"
        ] }),
        NAV.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: cx("nav-item", route === n.route && "active"), onClick: () => go(n.route), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(n.icon, { size: 18 }),
          " ",
          n.label,
          n.route === "queue" && upcoming.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge", children: upcoming.length }),
          n.route === "today" && notPosted != null && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cx("badge", notPosted > 0 ? "no" : "done"), children: notPosted > 0 ? notPosted : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon.Check, { size: 11 }) }),
          n.route === "history" && failed.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge hot", children: failed.length })
        ] }, n.route)),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "nav-section", children: "Setup" }),
        SETUP.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: cx("nav-item", route === n.route && "active"), onClick: () => go(n.route), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(n.icon, { size: 18 }),
          " ",
          n.label,
          n.route === "accounts" && [...ig, ...yt].some((a) => a.problem) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge hot", children: "!" })
        ] }, n.route))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sidebar-footer", children: [
        snap.settings.paused ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "next-card", style: { borderColor: "var(--warn)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "label", children: "Scheduling" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "value", style: { color: "var(--warn)" }, children: "Paused" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sub", children: "Nothing will be posted." })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "next-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "label", children: "Next post" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "value", children: next ? relative(Date.parse(next.scheduledAt), now) : "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sub", children: next ? next.video.fileName : "Nothing scheduled" })
        ] }),
        chips.slice(0, chips.length > 3 ? 2 : 3).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "account-chip", onClick: () => go("accounts"), children: [
          c.connected ? /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { src: c.pic, name: c.name, size: 22 }) : c.mark,
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "name", children: c.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cx("dot", c.connected ? c.problem ? "err" : "ok" : ""), title: c.problem })
        ] }, c.key)),
        chips.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "account-chip", onClick: () => go("accounts"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "more-dot", children: [
            "+",
            chips.length - 2
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "name", children: "more accounts" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cx("dot", chips.slice(2).some((c) => c.problem) ? "err" : "ok") })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "main", tabIndex:onAir?-1:undefined, "data-station":snap.settings.appearance==="onair"?route:void 0, children: [
      onAir && (inside
        ? jsxRuntimeExports.jsx("button",{type:"button",ref:back,className:"air-wheel-back",onClick:e=>{
          const heading=e.currentTarget.closest("main")?.querySelector(".topbar h1,h1");
          if(heading){
            const range=document.createRange();range.selectNodeContents(heading);
            departure.current={text:heading.textContent.trim(),rect:range.getBoundingClientRect(),route};
          }
          changeAirPage(()=>{returned.current=true;setInside(false);},-1);
        },children:"← Station carousel"})
        : jsxRuntimeExports.jsx(OnAirWheel,{route,snap,now,returning:returned.current,open:(id,options)=>{
          const label=document.querySelector('.air-type-stop[data-route="'+id+'"] strong');
          const shared=airPreviewOrigin(id);
          departure.current=shared?{shared}:label?{text:label.textContent,rect:label.getBoundingClientRect()}:null;
          changeAirPage(()=>{entry.current=id==="views"?{focus:document.querySelector(".air-room-preview .air-view-explorer")?.dataset.focus||null,...options}:options||null;go(id,options);setInside(true);});
        }})),
      onAir && jsxRuntimeExports.jsx(OnAirTransfer,{scene:inside?route:"wheel",departure}),
      (!onAir||inside) && jsxRuntimeExports.jsxs(reactExports.Fragment,{children:[
      route === "compose" && /* @__PURE__ */ jsxRuntimeExports.jsx(Compose, {}),
      route === "today" && /* @__PURE__ */ jsxRuntimeExports.jsx(TodayView, {}),
      route === "library" && /* @__PURE__ */ jsxRuntimeExports.jsx(Library, {}),
      route === "queue" && /* @__PURE__ */ jsxRuntimeExports.jsx(Queue, {}),
      route === "views" && /* @__PURE__ */ jsxRuntimeExports.jsx(ViewsTab, {initialDetail:onAir&&!!entry.current?.detail,initialFocus:onAir?entry.current?.focus:null}),
      route === "analytics" && /* @__PURE__ */ jsxRuntimeExports.jsx(Analytics, {}),
      route === "calendar" && /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarView, {initialDay:onAir?entry.current?.day:null}),
      route === "history" && /* @__PURE__ */ jsxRuntimeExports.jsx(History, {}),
      route === "accounts" && /* @__PURE__ */ jsxRuntimeExports.jsx(Accounts, {}),
      route === "settings" && /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsView, {}),
      route === "overview" && /* @__PURE__ */ jsxRuntimeExports.jsx(OverviewTab, {}),
      route === "guide" && /* @__PURE__ */ jsxRuntimeExports.jsx(Guide, {})
      ]})
    ] })
  ] }),reactExports.createElement(CadenceLaunch));
}
function Topbar({ title, subtitle, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "topbar", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: title }),
    subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "subtitle", children: subtitle }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "spacer" }),
    children
  ] });
}
function useNotPostedToday() {
  const { snap, now } = useApp();
  const day2 = new Date(now).toDateString();
  return reactExports.useMemo(() => {
    const s = snap;
    if (!s) return null;
    const keys = [...s.accounts.instagram.map((a) => `instagram:${a.id}`), ...s.accounts.youtube.map((a) => `youtube:${a.id}`)];
    if (!keys.length) return null;
    const posted = /* @__PURE__ */ new Set();
    for (const it of calendarItems(s.posts, s.insights, s.analytics)) {
      if (it.kind === "outside") {
        if (new Date(it.at).toDateString() === day2) posted.add(`${it.item.platform}:${it.item.accountId}`);
        continue;
      }
      for (const [platform, t] of [["instagram", it.post.instagram], ["youtube", it.post.youtube]]) {
        if (t.enabled && t.state === "published" && t.accountId && new Date(t.publishedAt ?? it.at).toDateString() === day2) posted.add(`${platform}:${t.accountId}`);
      }
    }
    return keys.filter((k) => !posted.has(k)).length;
  }, [snap, day2]);
}
if (isDemo) document.body.classList.add("web");
if (api.platform !== "darwin") document.body.classList.add("opaque");
window.addEventListener("dragover", (e) => e.preventDefault());
window.addEventListener("drop", (e) => e.preventDefault());
clientExports.createRoot(document.getElementById("root")).render(
  /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.StrictMode, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(FeedbackProvider, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AppProvider, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(App, {}) }) }) })
);
