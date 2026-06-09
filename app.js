const screenCatalog = [
  {
    slug: "home",
    figmaId: "1:4905",
    title: "首页",
    status: "首页常规态",
    image: "./screens/1_4905.png",
    actions: [
      { label: "整车发货", type: "route", target: "whole-truck-order" },
      { label: "拼车发货", type: "route", target: "carpool-order" },
    ],
    hotspots: [
      { label: "拉货", type: "route", target: "whole-truck-order", x: 2.5, y: 12.5, w: 18, h: 7 },
      { label: "优惠券", type: "route", target: "carpool-order", x: 6, y: 47.5, w: 88, h: 5.5 },
      { label: "现在用车", type: "route", target: "whole-truck-order", x: 6.2, y: 55, w: 58.8, h: 8.6 },
      { label: "预约", type: "route", target: "carpool-order", x: 66, y: 55, w: 27.8, h: 8.6 },
      { label: "奖励进度", type: "route", target: "complete-carpool", x: 6.2, y: 76.3, w: 88.8, h: 10.2 },
    ],
  },
  {
    slug: "whole-truck-order",
    figmaId: "1:5344",
    title: "整车发货",
    status: "车长与报价选择",
    image: "./screens/1_5344.png",
    actions: [
      { label: "继续整车下单", type: "route", target: "whole-detail" },
      { label: "切换拼车", type: "route", target: "carpool-order" },
      { label: "议价用车", type: "event", event: "boost-bid" },
    ],
    hotspots: [
      { label: "返回", type: "route", target: "home", x: 3, y: 21, w: 10, h: 6 },
      { label: "地址信息", type: "route", target: "detail-select", x: 4, y: 44.8, w: 92, h: 8.6 },
      { label: "整车方案", type: "route", target: "whole-detail", x: 4.8, y: 60.3, w: 90.2, h: 10.4 },
      { label: "拼车方案", type: "route", target: "carpool-order", x: 4.8, y: 71.6, w: 90.2, h: 10.4 },
      { label: "议价用车", type: "event", event: "boost-bid", x: 4.8, y: 83, w: 90.2, h: 10.4 },
    ],
  },
  {
    slug: "whole-detail",
    figmaId: "1:1977",
    title: "整车详细信息填写",
    status: "地址与货物资料",
    image: "./screens/1_1977.png",
    actions: [
      { label: "返回报价", type: "route", target: "whole-truck-order" },
      { label: "货物信息", type: "event", event: "cargo-detail" },
      { label: "下一步", type: "route", target: "detail-select" },
    ],
    hotspots: [
      { label: "城市", type: "route", target: "home", x: 4.5, y: 6.5, w: 18, h: 4.5 },
      { label: "地址信息", type: "route", target: "detail-select", x: 3.2, y: 12.6, w: 93.5, h: 21.5 },
      { label: "常用路线", type: "event", event: "favorite-route", x: 6, y: 29.8, w: 22.2, h: 5.3 },
      { label: "加途经点", type: "event", event: "add-stop", x: 29.5, y: 29.8, w: 23, h: 5.3 },
      { label: "货物信息", type: "event", event: "cargo-detail", x: 4, y: 39.4, w: 92, h: 8.7 },
      { label: "切换拼车", type: "route", target: "carpool-order", x: 70.5, y: 46.8, w: 22.5, h: 6.6 },
      { label: "车长车型", type: "route", target: "whole-truck-order", x: 4, y: 54.8, w: 92, h: 8.4 },
      { label: "下一步", type: "route", target: "detail-select", x: 6.5, y: 84.8, w: 88.5, h: 8.8 },
    ],
  },
  {
    slug: "detail-select",
    figmaId: "1:2280",
    title: "详细信息选择",
    status: "多装卸点与货物确认",
    image: "./screens/1_2280.png",
    actions: [
      { label: "返回填写页", type: "route", target: "whole-detail" },
      { label: "整车匹配", type: "route", target: "match-driver-whole" },
      { label: "拼车匹配", type: "route", target: "match-driver-carpool" },
    ],
    hotspots: [
      { label: "城市", type: "route", target: "home", x: 4.5, y: 6.5, w: 18, h: 4.5 },
      { label: "地址信息", type: "event", event: "address-detail", x: 3.2, y: 13.2, w: 93.5, h: 27 },
      { label: "常用路线", type: "event", event: "favorite-route", x: 6, y: 40.2, w: 22.2, h: 5.1 },
      { label: "加途经点", type: "event", event: "add-stop", x: 29.5, y: 40.2, w: 23, h: 5.1 },
      { label: "货物信息", type: "event", event: "cargo-detail", x: 4, y: 53.6, w: 92, h: 8.8 },
      { label: "整车", type: "route", target: "match-driver-whole", x: 49.5, y: 62.2, w: 21, h: 6.8 },
      { label: "拼车", type: "route", target: "match-driver-carpool", x: 71.5, y: 62.2, w: 22.2, h: 6.8 },
      { label: "车长车型", type: "route", target: "whole-truck-order", x: 4, y: 70.2, w: 92, h: 8.3 },
      { label: "下一步", type: "route", target: "match-driver-carpool", x: 6.4, y: 90.2, w: 88.8, h: 7.8 },
    ],
  },
  {
    slug: "carpool-order",
    figmaId: "1:2687",
    title: "拼车发货",
    status: "拼车与议价选择",
    image: "./screens/1_2687.png",
    actions: [
      { label: "继续拼车下单", type: "route", target: "detail-select" },
      { label: "切回整车", type: "route", target: "whole-truck-order" },
      { label: "议价用车", type: "event", event: "boost-bid" },
    ],
    hotspots: [
      { label: "返回", type: "route", target: "home", x: 3, y: 21, w: 10, h: 6 },
      { label: "地址信息", type: "route", target: "detail-select", x: 4, y: 44.8, w: 92, h: 8.6 },
      { label: "整车方案", type: "route", target: "whole-truck-order", x: 4.8, y: 60.3, w: 90.2, h: 10.4 },
      { label: "拼车方案", type: "route", target: "detail-select", x: 4.8, y: 71.6, w: 90.2, h: 10.4 },
      { label: "议价用车", type: "event", event: "boost-bid", x: 4.8, y: 83, w: 90.2, h: 10.4 },
    ],
  },
  {
    slug: "match-driver-whole",
    figmaId: "1:3553",
    title: "匹配司机",
    status: "整车等待接单",
    image: "./screens/1_3553.png",
    actions: [
      { label: "去加价", type: "event", event: "boost-bid" },
      { label: "去填写", type: "route", target: "whole-detail" },
      { label: "转拼车单", type: "route", target: "match-driver-carpool" },
      { label: "查看进度", type: "route", target: "tracking-whole" },
      { label: "取消订单", type: "route", target: "cancel-whole" },
    ],
    hotspots: [
      { label: "返回", type: "route", target: "detail-select", x: 2.2, y: 4.5, w: 10.5, h: 6 },
      { label: "取消订单", type: "route", target: "cancel-whole", x: 2.8, y: 12.4, w: 18, h: 4.8 },
      { label: "去加价", type: "event", event: "boost-bid", x: 74.4, y: 38.2, w: 20, h: 5.1 },
      { label: "去填写", type: "route", target: "whole-detail", x: 74.4, y: 50.8, w: 20, h: 5.1 },
      { label: "去拼车", type: "route", target: "match-driver-carpool", x: 74.4, y: 63.1, w: 20, h: 5.1 },
      { label: "查看进度", type: "route", target: "tracking-whole", x: 4.4, y: 82.1, w: 91.2, h: 5.1 },
    ],
  },
  {
    slug: "match-driver-carpool",
    figmaId: "1:3322",
    title: "匹配司机",
    status: "拼车等待接单",
    image: "./screens/1_3322.png",
    actions: [
      { label: "去加价", type: "event", event: "boost-bid" },
      { label: "去填写", type: "route", target: "detail-select" },
      { label: "去刷新", type: "event", event: "refresh-source" },
      { label: "查看进度", type: "route", target: "tracking-carpool" },
      { label: "取消订单", type: "route", target: "cancel-carpool" },
    ],
    hotspots: [
      { label: "返回", type: "route", target: "detail-select", x: 2.2, y: 4.5, w: 10.5, h: 6 },
      { label: "取消订单", type: "route", target: "cancel-carpool", x: 2.8, y: 12.4, w: 18, h: 4.8 },
      { label: "去加价", type: "event", event: "boost-bid", x: 74.4, y: 38.2, w: 20, h: 5.1 },
      { label: "去填写", type: "route", target: "detail-select", x: 74.4, y: 50.8, w: 20, h: 5.1 },
      { label: "去刷新", type: "event", event: "refresh-source", x: 74.4, y: 63.1, w: 20, h: 5.1 },
      { label: "查看进度", type: "route", target: "tracking-carpool", x: 4.4, y: 82.1, w: 91.2, h: 5.1 },
    ],
  },
  {
    slug: "tracking-whole",
    figmaId: "1:5668",
    title: "运输过程追踪",
    status: "整车运输中",
    image: "./screens/1_5668.png",
    actions: [
      { label: "分享行程", type: "event", event: "share-trip" },
      { label: "取消订单", type: "route", target: "cancel-whole" },
      { label: "完成订单", type: "route", target: "complete-whole" },
    ],
    hotspots: [
      { label: "返回", type: "route", target: "match-driver-whole", x: 2.3, y: 5.2, w: 10.5, h: 6.2 },
      { label: "状态进度", type: "route", target: "complete-whole", x: 3.8, y: 47.2, w: 92, h: 8.6 },
      { label: "分享行程", type: "event", event: "share-trip", x: 25.2, y: 68.2, w: 14, h: 7.8 },
      { label: "改用车时间", type: "event", event: "change-time", x: 41.6, y: 68.2, w: 15, h: 7.8 },
      { label: "取消订单", type: "route", target: "cancel-whole", x: 58.6, y: 68.2, w: 15, h: 7.8 },
      { label: "更多", type: "event", event: "more-actions", x: 76.2, y: 68.2, w: 14.5, h: 7.8 },
    ],
  },
  {
    slug: "tracking-carpool",
    figmaId: "1:2996",
    title: "运输过程追踪",
    status: "拼车运输中",
    image: "./screens/1_2996.png",
    actions: [
      { label: "分享行程", type: "event", event: "share-trip" },
      { label: "取消订单", type: "route", target: "cancel-carpool" },
      { label: "完成订单", type: "route", target: "complete-carpool" },
    ],
    hotspots: [
      { label: "返回", type: "route", target: "match-driver-carpool", x: 2.3, y: 5.2, w: 10.5, h: 6.2 },
      { label: "状态进度", type: "route", target: "complete-carpool", x: 3.8, y: 47.2, w: 92, h: 8.6 },
      { label: "分享行程", type: "event", event: "share-trip", x: 25.2, y: 68.2, w: 14, h: 7.8 },
      { label: "改用车时间", type: "event", event: "change-time", x: 41.6, y: 68.2, w: 15, h: 7.8 },
      { label: "取消订单", type: "route", target: "cancel-carpool", x: 58.6, y: 68.2, w: 15, h: 7.8 },
      { label: "更多", type: "event", event: "more-actions", x: 76.2, y: 68.2, w: 14.5, h: 7.8 },
    ],
  },
  {
    slug: "cancel-whole",
    figmaId: "1:4019",
    title: "取消订单",
    status: "整车已取消",
    image: "./screens/1_4019.png",
    actions: [
      { label: "明细", type: "event", event: "fee-detail" },
      { label: "分享行程", type: "event", event: "share-trip" },
      { label: "再来一单", type: "route", target: "home" },
    ],
    hotspots: [
      { label: "返回", type: "route", target: "tracking-whole", x: 2.4, y: 5.4, w: 10.5, h: 6 },
      { label: "明细", type: "event", event: "fee-detail", x: 82.2, y: 24.4, w: 11.5, h: 4.8 },
      { label: "收藏路线", type: "event", event: "favorite-route", x: 12.2, y: 73.2, w: 22, h: 5.4 },
      { label: "再来一单", type: "route", target: "home", x: 60.5, y: 73.2, w: 22, h: 5.4 },
      { label: "分享行程", type: "event", event: "share-trip", x: 24.8, y: 85.6, w: 14, h: 7.2 },
      { label: "改用车时间", type: "event", event: "change-time", x: 41.2, y: 85.6, w: 15, h: 7.2 },
      { label: "取消订单", type: "event", event: "cancel-finished", x: 58.6, y: 85.6, w: 15, h: 7.2 },
      { label: "更多", type: "event", event: "more-actions", x: 76.2, y: 85.6, w: 14.5, h: 7.2 },
      { label: "再来一单", type: "route", target: "home", x: 4.2, y: 94.2, w: 91.6, h: 5.4 },
    ],
  },
  {
    slug: "cancel-carpool",
    figmaId: "1:3784",
    title: "取消订单",
    status: "拼车已取消",
    image: "./screens/1_3784.png",
    actions: [
      { label: "明细", type: "event", event: "fee-detail" },
      { label: "分享行程", type: "event", event: "share-trip" },
      { label: "再来一单", type: "route", target: "home" },
    ],
    hotspots: [
      { label: "返回", type: "route", target: "tracking-carpool", x: 2.4, y: 5.4, w: 10.5, h: 6 },
      { label: "明细", type: "event", event: "fee-detail", x: 82.2, y: 36.2, w: 11.5, h: 4.8 },
      { label: "分享行程", type: "event", event: "share-trip", x: 24.8, y: 82.4, w: 14, h: 6.8 },
      { label: "改用车时间", type: "event", event: "change-time", x: 41.2, y: 82.4, w: 15, h: 6.8 },
      { label: "取消订单", type: "event", event: "cancel-finished", x: 58.6, y: 82.4, w: 15, h: 6.8 },
      { label: "更多", type: "event", event: "more-actions", x: 76.2, y: 82.4, w: 14.5, h: 6.8 },
      { label: "再来一单", type: "route", target: "home", x: 4.2, y: 92.1, w: 91.6, h: 6.2 },
    ],
  },
  {
    slug: "complete-whole",
    figmaId: "1:5976",
    title: "订单完成",
    status: "整车已完成",
    image: "./screens/1_5976.png",
    actions: [
      { label: "评价司机", type: "event", event: "rate-driver" },
      { label: "行程轨迹", type: "route", target: "tracking-whole" },
      { label: "再来一单", type: "route", target: "home" },
      { label: "开发票", type: "event", event: "invoice" },
    ],
    hotspots: [
      { label: "返回", type: "route", target: "tracking-whole", x: 2.4, y: 5.4, w: 10.5, h: 6 },
      { label: "行程轨迹", type: "route", target: "tracking-whole", x: 74.8, y: 12.2, w: 18.4, h: 4.8 },
      { label: "评价司机", type: "event", event: "rate-driver", x: 26, y: 22.2, w: 20, h: 4.8 },
      { label: "分享行程", type: "event", event: "share-trip", x: 24.8, y: 28.8, w: 14, h: 7.2 },
      { label: "改用车时间", type: "event", event: "change-time", x: 41.2, y: 28.8, w: 15, h: 7.2 },
      { label: "取消订单", type: "event", event: "cancel-finished", x: 58.6, y: 28.8, w: 15, h: 7.2 },
      { label: "更多", type: "event", event: "more-actions", x: 76.2, y: 28.8, w: 14.5, h: 7.2 },
      { label: "再来一单", type: "route", target: "home", x: 4.2, y: 91.6, w: 27.8, h: 6.6 },
      { label: "开发票", type: "event", event: "invoice", x: 34.8, y: 91.6, w: 60.8, h: 6.6 },
    ],
  },
  {
    slug: "complete-carpool",
    figmaId: "1:4320",
    title: "订单完成",
    status: "拼车已完成",
    image: "./screens/1_4320.png",
    actions: [
      { label: "评价司机", type: "event", event: "rate-driver" },
      { label: "行程轨迹", type: "route", target: "tracking-carpool" },
      { label: "再来一单", type: "route", target: "home" },
      { label: "开发票", type: "event", event: "invoice" },
    ],
    hotspots: [
      { label: "返回", type: "route", target: "tracking-carpool", x: 2.4, y: 5.4, w: 10.5, h: 6 },
      { label: "行程轨迹", type: "route", target: "tracking-carpool", x: 74.8, y: 12.2, w: 18.4, h: 4.8 },
      { label: "评价司机", type: "event", event: "rate-driver", x: 26, y: 22.2, w: 20, h: 4.8 },
      { label: "分享行程", type: "event", event: "share-trip", x: 24.8, y: 28.8, w: 14, h: 7.2 },
      { label: "改用车时间", type: "event", event: "change-time", x: 41.2, y: 28.8, w: 15, h: 7.2 },
      { label: "取消订单", type: "event", event: "cancel-finished", x: 58.6, y: 28.8, w: 15, h: 7.2 },
      { label: "更多", type: "event", event: "more-actions", x: 76.2, y: 28.8, w: 14.5, h: 7.2 },
      { label: "再来一单", type: "route", target: "home", x: 4.2, y: 91.6, w: 27.8, h: 6.6 },
      { label: "开发票", type: "event", event: "invoice", x: 34.8, y: 91.6, w: 60.8, h: 6.6 },
    ],
  },
];

const screenMap = Object.fromEntries(screenCatalog.map((screen) => [screen.slug, screen]));
const actionHandlers = new Map();
const state = {
  current: "home",
  showGuides: new URLSearchParams(window.location.search).get("guides") === "1",
  toast: "",
};

let toastTimer = null;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getCurrentScreen() {
  return screenMap[state.current] || screenCatalog[0];
}

function showToast(message) {
  state.toast = message;
  render();
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    state.toast = "";
    render();
  }, 1800);
}

function navigateTo(slug, updateHash = true) {
  if (!screenMap[slug]) {
    return;
  }

  state.current = slug;

  if (updateHash) {
    const nextHash = `#${slug}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
      return;
    }
  }

  render();
}

function runAction(action) {
  if (!action) {
    return;
  }

  if (action.type === "route") {
    navigateTo(action.target);
    return;
  }

  const handler = actionHandlers.get(action.event);
  if (handler) {
    handler({
      action,
      currentScreen: getCurrentScreen(),
      navigateTo,
    });
    return;
  }

  showToast(`已触发接口：${action.label}`);
}

function findAction(dataset) {
  if (dataset.route) {
    return { type: "route", target: dataset.route, label: dataset.label || "跳转" };
  }

  if (dataset.event) {
    return { type: "event", event: dataset.event, label: dataset.label || "接口" };
  }

  return null;
}

function renderHotspots(screen) {
  return screen.hotspots
    .map((hotspot) => {
      const className = state.showGuides ? "hotspot debug" : "hotspot";
      return `
        <button
          class="${className}"
          style="left:${hotspot.x}%;top:${hotspot.y}%;width:${hotspot.w}%;height:${hotspot.h}%"
          ${hotspot.target ? `data-route="${hotspot.target}"` : ""}
          ${hotspot.event ? `data-event="${hotspot.event}"` : ""}
          data-label="${escapeHtml(hotspot.label)}"
          title="${escapeHtml(hotspot.label)}"
          aria-label="${escapeHtml(hotspot.label)}"
        >
          <span class="hotspot-label">${escapeHtml(hotspot.label)}</span>
        </button>
      `;
    })
    .join("");
}

function render() {
  const app = document.getElementById("app");
  const screen = getCurrentScreen();

  app.innerHTML = `
    <div class="prototype-app">
      <div class="phone-stage">
        <div class="phone-screen" data-screen="${escapeHtml(screen.slug)}">
          <img class="screen-image" src="${escapeHtml(screen.image)}" alt="${escapeHtml(screen.title)}" />
          ${renderHotspots(screen)}
        </div>
      </div>
    </div>
    <div class="toast ${state.toast ? "show" : ""}">${escapeHtml(state.toast || "")}</div>
  `;
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-route], [data-event]");
  if (!target) {
    return;
  }

  runAction(findAction(target.dataset));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "g" || event.key === "G") {
    state.showGuides = !state.showGuides;
    render();
  }

  if (event.key === "h" || event.key === "H") {
    navigateTo("home");
  }
});

function syncFromHash() {
  const slug = window.location.hash.replace(/^#/, "");
  if (slug && screenMap[slug]) {
    state.current = slug;
  }
  render();
}

window.addEventListener("hashchange", syncFromHash);

window.logisticsPrototype = {
  screens: screenCatalog,
  navigateTo,
  getCurrentScreen,
  toggleGuides(forceValue) {
    state.showGuides = typeof forceValue === "boolean" ? forceValue : !state.showGuides;
    render();
  },
  registerActionHandler(eventName, handler) {
    actionHandlers.set(eventName, handler);
  },
};

syncFromHash();
