import { i as __toESM } from "./_runtime.mjs";
import { n as backendApi } from "./_ssr/backend-client-BPfsMkWj.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useAuth } from "./_ssr/auth-DxJ3-IY5.mjs";
import { t as cn } from "./_ssr/utils-C_uf36nf.mjs";
import { t as Button } from "./_ssr/button-CGJeNFJt.mjs";
import { t as Input } from "./_ssr/input-B8Q2ztVi.mjs";
import { n as PopoverContent, r as PopoverTrigger, t as Popover } from "./_ssr/popover-Cmlz_mk1.mjs";
import { I as LoaderCircle, at as ChevronsUpDown, bt as Activity, ut as Check } from "./_libs/lucide-react.mjs";
import { a as CommandItem, i as CommandInput, n as CommandEmpty, o as CommandList, r as CommandGroup, t as Command$1 } from "./_ssr/command-BrmsamRj.mjs";
import { t as useDeltaTickers } from "./_ssr/use-delta-tickers-hvIFIINY.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { t as useBackendStream } from "./_ssr/use-backend-stream-Dr5Vfi2E.mjs";
import { t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { t as Label } from "./_ssr/label-DBD1bRRP.mjs";
import { t as Switch } from "./_ssr/switch-Cn1w-cIH.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, s as useConnectionToasts, t as Dialog } from "./_ssr/use-connection-toasts-XIswRBwA.mjs";
import { a as h, i as ae, n as Ge, r as Qe, t as Ce } from "./_libs/lightweight-charts.mjs";
import { a as EMA, i as MACD, n as BollingerBands, r as RSI, t as ATR } from "./_libs/technicalindicators.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.chart-BVtIuUiS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ENDPOINTS = ["https://api.india.delta.exchange/v2/products", "https://api.delta.exchange/v2/products"];
var cache = null;
var inflight = null;
async function fetchProducts() {
	if (cache) return cache;
	if (inflight) return inflight;
	inflight = (async () => {
		for (const url of ENDPOINTS) try {
			const r = await fetch(url);
			if (!r.ok) continue;
			const list = ((await r.json())?.result ?? []).filter((p) => p?.symbol);
			if (list.length) {
				cache = list;
				return list;
			}
		} catch {}
		return [];
	})();
	try {
		return await inflight;
	} finally {
		inflight = null;
	}
}
function useDeltaProducts() {
	const [products, setProducts] = (0, import_react.useState)(cache ?? []);
	const [loading, setLoading] = (0, import_react.useState)(!cache);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let alive = true;
		if (cache) return;
		fetchProducts().then((list) => {
			if (!alive) return;
			setProducts(list);
			if (list.length === 0) setError("No products available");
		}).catch((e) => alive && setError(e instanceof Error ? e.message : "Failed to load")).finally(() => alive && setLoading(false));
		return () => {
			alive = false;
		};
	}, []);
	return {
		products,
		loading,
		error
	};
}
var RES_SECONDS = {
	"1m": 60,
	"5m": 300,
	"15m": 900,
	"30m": 1800,
	"1h": 3600,
	"4h": 14400,
	"1d": 86400,
	"1w": 604800
};
var RES_TO_DELTA = {
	"1m": "1m",
	"5m": "5m",
	"15m": "15m",
	"30m": "30m",
	"1h": "1h",
	"4h": "4h",
	"1d": "1d",
	"1w": "7d"
};
var BASES = ["https://api.india.delta.exchange", "https://api.delta.exchange"];
/** Fetch historical OHLCV from Delta Exchange. Returns most-recent 500 candles. */
function useDeltaHistory(symbol, resolution) {
	const [candles, setCandles] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!symbol) return;
		let alive = true;
		const controller = new AbortController();
		async function load() {
			setLoading(true);
			setError(null);
			const secs = RES_SECONDS[resolution];
			const end = Math.floor(Date.now() / 1e3);
			const start = end - secs * 500;
			const qs = `resolution=${RES_TO_DELTA[resolution]}&symbol=${encodeURIComponent(symbol)}&start=${start}&end=${end}`;
			let lastErr = null;
			for (const base of BASES) try {
				const res = await fetch(`${base}/v2/history/candles?${qs}`, { signal: controller.signal });
				if (!res.ok) {
					lastErr = /* @__PURE__ */ new Error(`${res.status}`);
					continue;
				}
				const json = await res.json();
				if (!json?.result?.length) {
					lastErr = /* @__PURE__ */ new Error("empty");
					continue;
				}
				const out = json.result.map((r) => ({
					time: r.time,
					open: Number(r.open),
					high: Number(r.high),
					low: Number(r.low),
					close: Number(r.close),
					volume: Number(r.volume) || 0
				})).sort((a, b) => a.time - b.time);
				if (alive) {
					setCandles(out);
					setLoading(false);
				}
				return;
			} catch (e) {
				lastErr = e;
			}
			if (alive) {
				setError(lastErr instanceof Error ? lastErr.message : "history failed");
				setCandles([]);
				setLoading(false);
			}
		}
		load();
		return () => {
			alive = false;
			controller.abort();
		};
	}, [symbol, resolution]);
	return {
		candles,
		loading,
		error,
		bucketSec: RES_SECONDS[resolution]
	};
}
var FALLBACK_SYMBOLS = [
	"BTCUSDT",
	"ETHUSDT",
	"SOLUSDT",
	"BNBUSDT",
	"XRPUSDT",
	"AVAXUSDT"
];
/** Merge Delta historical candles with in-memory live ticks for the current bucket. */
function useLiveCandles(symbol, resolution) {
	const { candles: history, loading: historyLoading, bucketSec } = useDeltaHistory(symbol, resolution);
	const { tickers, connection } = useDeltaTickers([symbol]);
	const [candles, setCandles] = (0, import_react.useState)([]);
	const latencyRef = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		setCandles(history);
	}, [history]);
	(0, import_react.useEffect)(() => {
		const t = tickers[symbol];
		if (!t) return;
		latencyRef.current = Date.now() - t.lastUpdate;
		const bucket = Math.floor(t.lastUpdate / 1e3 / bucketSec) * bucketSec;
		setCandles((prev) => {
			const last = prev[prev.length - 1];
			if (!last || last.time < bucket) {
				const seed = {
					time: bucket,
					open: t.price,
					high: t.price,
					low: t.price,
					close: t.price,
					volume: 0
				};
				const next = [...prev, seed];
				return next.length > 600 ? next.slice(-600) : next;
			}
			if (last.time > bucket) return prev;
			const updated = {
				...last,
				high: Math.max(last.high, t.price),
				low: Math.min(last.low, t.price),
				close: t.price
			};
			return [...prev.slice(0, -1), updated];
		});
	}, [
		tickers,
		symbol,
		bucketSec
	]);
	return {
		candles,
		connection,
		latencyMs: latencyRef.current,
		lastPrice: tickers[symbol]?.price,
		historyLoading
	};
}
var DEFAULT_INDICATORS = {
	ema: true,
	bollinger: false,
	rsi: true,
	macd: false,
	atr: false
};
var CONTRACT_FILTERS = [
	{
		id: "perpetual_futures",
		label: "Perpetuals"
	},
	{
		id: "futures",
		label: "Futures"
	},
	{
		id: "options",
		label: "Options"
	},
	{
		id: "spot",
		label: "Spot"
	},
	{
		id: "all",
		label: "All"
	}
];
function matchesFilter(ct, f) {
	if (f === "all") return true;
	if (f === "options") return ct.includes("options");
	if (f === "futures") return ct === "futures";
	if (f === "spot") return ct === "spot" || ct === "";
	return ct === f;
}
function ChartPage() {
	const { user } = useAuth();
	const [symbol, setSymbol] = (0, import_react.useState)(() => {
		if (typeof window !== "undefined") {
			const s = window.sessionStorage.getItem("chart:symbol");
			if (s) {
				window.sessionStorage.removeItem("chart:symbol");
				return s;
			}
		}
		return "BTCUSDT";
	});
	const [pickerOpen, setPickerOpen] = (0, import_react.useState)(false);
	const [contractFilter, setContractFilter] = (0, import_react.useState)("perpetual_futures");
	const { products, loading: productsLoading } = useDeltaProducts();
	const allOptions = (0, import_react.useMemo)(() => {
		if (!products.length) return FALLBACK_SYMBOLS.map((s) => ({
			symbol: s,
			description: s,
			contract_type: "perpetual_futures"
		}));
		return products.filter((p) => p.state === void 0 || p.state === "live").map((p) => ({
			symbol: p.symbol,
			description: p.description || p.symbol,
			contract_type: p.contract_type || ""
		}));
	}, [products]);
	const symbolOptions = (0, import_react.useMemo)(() => {
		return allOptions.filter((o) => matchesFilter(o.contract_type, contractFilter)).sort((a, b) => a.symbol.localeCompare(b.symbol));
	}, [allOptions, contractFilter]);
	const currentDesc = allOptions.find((o) => o.symbol === symbol)?.description;
	const [ind, setInd] = (0, import_react.useState)(DEFAULT_INDICATORS);
	const [resolution, setResolution] = (0, import_react.useState)("1m");
	const { candles, connection, latencyMs, lastPrice, historyLoading } = useLiveCandles(symbol, resolution);
	const { positions } = useBackendStream();
	const readOnly = Boolean(user?.impersonating);
	useConnectionToasts(`${symbol} feed`, connection);
	const [tradeSide, setTradeSide] = (0, import_react.useState)("LONG");
	const [tradeSize, setTradeSize] = (0, import_react.useState)("100");
	const [tradeLeverage, setTradeLeverage] = (0, import_react.useState)("5");
	const [tradeSlPct, setTradeSlPct] = (0, import_react.useState)("1.0");
	const [tradeTpPct, setTradeTpPct] = (0, import_react.useState)("2.0");
	const [tradeSubmitting, setTradeSubmitting] = (0, import_react.useState)(false);
	const tradeEntry = lastPrice ?? 0;
	const tradeSl = (0, import_react.useMemo)(() => {
		const p = Number(tradeSlPct) / 100;
		if (!tradeEntry || !Number.isFinite(p)) return 0;
		return +(tradeSide === "LONG" ? tradeEntry * (1 - p) : tradeEntry * (1 + p)).toFixed(2);
	}, [
		tradeEntry,
		tradeSlPct,
		tradeSide
	]);
	const tradeTp = (0, import_react.useMemo)(() => {
		const p = Number(tradeTpPct) / 100;
		if (!tradeEntry || !Number.isFinite(p)) return 0;
		return +(tradeSide === "LONG" ? tradeEntry * (1 + p) : tradeEntry * (1 - p)).toFixed(2);
	}, [
		tradeEntry,
		tradeTpPct,
		tradeSide
	]);
	const tradeValid = tradeEntry > 0 && Number(tradeSize) > 0 && tradeSl > 0 && tradeTp > 0 && (tradeSide === "LONG" ? tradeSl < tradeEntry && tradeTp > tradeEntry : tradeSl > tradeEntry && tradeTp < tradeEntry);
	async function submitManualTrade() {
		if (!tradeValid || readOnly) return;
		setTradeSubmitting(true);
		try {
			await backendApi.placeManualTrade({
				coin_symbol: symbol,
				position_side: tradeSide,
				entry_price: tradeEntry,
				stop_loss: tradeSl,
				take_profit: tradeTp,
				order_size_value: Number(tradeSize),
				leverage: Number(tradeLeverage) || 1,
				order_sizing_type: "FIXED_AMOUNT"
			});
			toast.success(`${tradeSide} ${symbol} placed`, { description: `Entry ${tradeEntry.toFixed(2)} · SL ${tradeSl.toFixed(2)} · TP ${tradeTp.toFixed(2)}` });
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Failed to place trade");
		} finally {
			setTradeSubmitting(false);
		}
	}
	const summary = (0, import_react.useMemo)(() => {
		if (candles.length === 0) return null;
		const closes = candles.map((c) => c.close);
		const last = closes[closes.length - 1];
		const rsiArr = RSI.calculate({
			period: 14,
			values: closes
		});
		const emaFast = EMA.calculate({
			period: 9,
			values: closes
		});
		const emaSlow = EMA.calculate({
			period: 21,
			values: closes
		});
		const macdArr = MACD.calculate({
			values: closes,
			fastPeriod: 12,
			slowPeriod: 26,
			signalPeriod: 9,
			SimpleMAOscillator: false,
			SimpleMASignal: false
		});
		const rsi = rsiArr[rsiArr.length - 1];
		const ef = emaFast[emaFast.length - 1];
		const es = emaSlow[emaSlow.length - 1];
		const macd = macdArr[macdArr.length - 1];
		return {
			last,
			rsi,
			ef,
			es,
			cross: ef != null && es != null ? ef > es ? "bullish (fast above slow)" : "bearish (fast below slow)" : "unknown",
			macd
		};
	}, [candles]);
	const position = (0, import_react.useMemo)(() => positions.find((p) => p.coin_symbol === symbol && p.order_status !== "CANCELED"), [positions, symbol]);
	const containerRef = (0, import_react.useRef)(null);
	const rsiRef = (0, import_react.useRef)(null);
	const macdRef = (0, import_react.useRef)(null);
	const chartRef = (0, import_react.useRef)(null);
	const candleSeriesRef = (0, import_react.useRef)(null);
	const volumeSeriesRef = (0, import_react.useRef)(null);
	const emaFastRef = (0, import_react.useRef)(null);
	const emaSlowRef = (0, import_react.useRef)(null);
	const bbUpperRef = (0, import_react.useRef)(null);
	const bbLowerRef = (0, import_react.useRef)(null);
	const bbMidRef = (0, import_react.useRef)(null);
	const atrRef = (0, import_react.useRef)(null);
	const rsiChartRef = (0, import_react.useRef)(null);
	const rsiSeriesRef = (0, import_react.useRef)(null);
	const macdChartRef = (0, import_react.useRef)(null);
	const macdMainRef = (0, import_react.useRef)(null);
	const macdSignalRef = (0, import_react.useRef)(null);
	const macdHistRef = (0, import_react.useRef)(null);
	const slLineRef = (0, import_react.useRef)(null);
	const tpLineRef = (0, import_react.useRef)(null);
	const entryLineRef = (0, import_react.useRef)(null);
	const [draftSl, setDraftSl] = (0, import_react.useState)(null);
	const [draftTp, setDraftTp] = (0, import_react.useState)(null);
	const [confirmOpen, setConfirmOpen] = (0, import_react.useState)(false);
	const [applying, setApplying] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!containerRef.current) return;
		const chart = ae(containerRef.current, {
			layout: {
				background: { color: "transparent" },
				textColor: "#cbd5e1",
				fontSize: 11
			},
			grid: {
				vertLines: { color: "rgba(148,163,184,0.06)" },
				horzLines: { color: "rgba(148,163,184,0.06)" }
			},
			rightPriceScale: { borderColor: "rgba(148,163,184,0.15)" },
			timeScale: {
				borderColor: "rgba(148,163,184,0.15)",
				timeVisible: true,
				secondsVisible: false
			},
			crosshair: { mode: 1 },
			autoSize: true
		});
		chartRef.current = chart;
		candleSeriesRef.current = chart.addSeries(Ge, {
			upColor: "#10b981",
			downColor: "#ef4444",
			borderVisible: false,
			wickUpColor: "#10b981",
			wickDownColor: "#ef4444"
		});
		volumeSeriesRef.current = chart.addSeries(Qe, {
			color: "#64748b66",
			priceFormat: { type: "volume" },
			priceScaleId: "volume",
			lastValueVisible: false,
			priceLineVisible: false
		});
		chart.priceScale("volume").applyOptions({ scaleMargins: {
			top: .8,
			bottom: 0
		} });
		return () => {
			chart.remove();
			chartRef.current = null;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (ind.rsi && rsiRef.current && !rsiChartRef.current) {
			const c = ae(rsiRef.current, {
				layout: {
					background: { color: "transparent" },
					textColor: "#cbd5e1",
					fontSize: 10
				},
				grid: {
					vertLines: { color: "rgba(148,163,184,0.05)" },
					horzLines: { color: "rgba(148,163,184,0.05)" }
				},
				rightPriceScale: { borderColor: "rgba(148,163,184,0.15)" },
				timeScale: { visible: false },
				autoSize: true
			});
			rsiChartRef.current = c;
			rsiSeriesRef.current = c.addSeries(Ce, {
				color: "#a855f7",
				lineWidth: 2
			});
			rsiSeriesRef.current.createPriceLine({
				price: 70,
				color: "#ef4444",
				lineWidth: 1,
				lineStyle: h.Dashed,
				axisLabelVisible: true,
				title: "70"
			});
			rsiSeriesRef.current.createPriceLine({
				price: 30,
				color: "#10b981",
				lineWidth: 1,
				lineStyle: h.Dashed,
				axisLabelVisible: true,
				title: "30"
			});
		}
		if (!ind.rsi && rsiChartRef.current) {
			rsiChartRef.current.remove();
			rsiChartRef.current = null;
			rsiSeriesRef.current = null;
		}
		if (ind.macd && macdRef.current && !macdChartRef.current) {
			const c = ae(macdRef.current, {
				layout: {
					background: { color: "transparent" },
					textColor: "#cbd5e1",
					fontSize: 10
				},
				grid: {
					vertLines: { color: "rgba(148,163,184,0.05)" },
					horzLines: { color: "rgba(148,163,184,0.05)" }
				},
				rightPriceScale: { borderColor: "rgba(148,163,184,0.15)" },
				timeScale: { visible: false },
				autoSize: true
			});
			macdChartRef.current = c;
			macdHistRef.current = c.addSeries(Qe, { color: "#64748b" });
			macdMainRef.current = c.addSeries(Ce, {
				color: "#3b82f6",
				lineWidth: 2
			});
			macdSignalRef.current = c.addSeries(Ce, {
				color: "#f59e0b",
				lineWidth: 1
			});
		}
		if (!ind.macd && macdChartRef.current) {
			macdChartRef.current.remove();
			macdChartRef.current = null;
			macdMainRef.current = macdSignalRef.current = macdHistRef.current = null;
		}
	}, [ind.rsi, ind.macd]);
	(0, import_react.useEffect)(() => {
		const chart = chartRef.current;
		if (!chart) return;
		const ensure = (ref, color, enabled, lineWidth = 1) => {
			if (enabled && !ref.current) ref.current = chart.addSeries(Ce, {
				color,
				lineWidth,
				priceLineVisible: false,
				lastValueVisible: false
			});
			if (!enabled && ref.current) {
				chart.removeSeries(ref.current);
				ref.current = null;
			}
		};
		ensure(emaFastRef, "#22d3ee", ind.ema, 2);
		ensure(emaSlowRef, "#f472b6", ind.ema, 2);
		ensure(bbUpperRef, "#94a3b8", ind.bollinger);
		ensure(bbLowerRef, "#94a3b8", ind.bollinger);
		ensure(bbMidRef, "#64748b", ind.bollinger);
		ensure(atrRef, "#f59e0b", ind.atr);
	}, [
		ind.ema,
		ind.bollinger,
		ind.atr
	]);
	(0, import_react.useEffect)(() => {
		if (!candleSeriesRef.current || candles.length === 0) return;
		const data = candles.map((c) => ({
			time: c.time,
			open: c.open,
			high: c.high,
			low: c.low,
			close: c.close
		}));
		candleSeriesRef.current.setData(data);
		if (volumeSeriesRef.current) {
			const vol = candles.map((c) => ({
				time: c.time,
				value: c.volume,
				color: c.close >= c.open ? "#10b98144" : "#ef444444"
			}));
			volumeSeriesRef.current.setData(vol);
		}
		const closes = candles.map((c) => c.close);
		const highs = candles.map((c) => c.high);
		const lows = candles.map((c) => c.low);
		const times = candles.map((c) => c.time);
		const asLine = (values, offset) => values.map((v, i) => v == null ? null : {
			time: times[i + offset],
			value: v
		}).filter((x) => x != null && x.time != null);
		if (ind.ema && emaFastRef.current && emaSlowRef.current) {
			const fast = EMA.calculate({
				period: 9,
				values: closes
			});
			const slow = EMA.calculate({
				period: 21,
				values: closes
			});
			emaFastRef.current.setData(asLine(fast, closes.length - fast.length));
			emaSlowRef.current.setData(asLine(slow, closes.length - slow.length));
		}
		if (ind.bollinger && bbUpperRef.current && bbLowerRef.current && bbMidRef.current) {
			const bb = BollingerBands.calculate({
				period: 20,
				stdDev: 2,
				values: closes
			});
			const off = closes.length - bb.length;
			bbUpperRef.current.setData(asLine(bb.map((b) => b.upper), off));
			bbLowerRef.current.setData(asLine(bb.map((b) => b.lower), off));
			bbMidRef.current.setData(asLine(bb.map((b) => b.middle), off));
		}
		if (ind.atr && atrRef.current) {
			const atr = ATR.calculate({
				period: 14,
				high: highs,
				low: lows,
				close: closes
			});
			atrRef.current.setData(asLine(atr, closes.length - atr.length));
		}
		if (ind.rsi && rsiSeriesRef.current) {
			const rsi = RSI.calculate({
				period: 14,
				values: closes
			});
			rsiSeriesRef.current.setData(asLine(rsi, closes.length - rsi.length));
		}
		if (ind.macd && macdMainRef.current && macdSignalRef.current && macdHistRef.current) {
			const macd = MACD.calculate({
				values: closes,
				fastPeriod: 12,
				slowPeriod: 26,
				signalPeriod: 9,
				SimpleMAOscillator: false,
				SimpleMASignal: false
			});
			const off = closes.length - macd.length;
			macdMainRef.current.setData(asLine(macd.map((m) => m.MACD), off));
			macdSignalRef.current.setData(asLine(macd.map((m) => m.signal), off));
			const hist = [];
			macd.forEach((m, i) => {
				if (m.histogram == null) return;
				hist.push({
					time: times[i + off],
					value: m.histogram,
					color: m.histogram >= 0 ? "#10b98166" : "#ef444466"
				});
			});
			macdHistRef.current.setData(hist);
		}
	}, [candles, ind]);
	(0, import_react.useEffect)(() => {
		const series = candleSeriesRef.current;
		if (!series) return;
		for (const ref of [
			entryLineRef,
			slLineRef,
			tpLineRef
		]) if (ref.current) {
			series.removePriceLine(ref.current);
			ref.current = null;
		}
		if (!position) {
			setDraftSl(null);
			setDraftTp(null);
			return;
		}
		entryLineRef.current = series.createPriceLine({
			price: position.entry_price,
			color: "#38bdf8",
			lineWidth: 1,
			lineStyle: h.Dotted,
			axisLabelVisible: true,
			title: `ENTRY ${position.position_side}`
		});
		const sl = draftSl ?? position.stop_loss;
		const tp = draftTp ?? position.take_profit;
		slLineRef.current = series.createPriceLine({
			price: sl,
			color: "#ef4444",
			lineWidth: 2,
			lineStyle: h.Solid,
			axisLabelVisible: true,
			title: `SL ${sl.toFixed(2)}`
		});
		tpLineRef.current = series.createPriceLine({
			price: tp,
			color: "#10b981",
			lineWidth: 2,
			lineStyle: h.Solid,
			axisLabelVisible: true,
			title: `TP ${tp.toFixed(2)}`
		});
		if (draftSl == null) setDraftSl(position.stop_loss);
		if (draftTp == null) setDraftTp(position.take_profit);
	}, [
		position,
		draftSl,
		draftTp
	]);
	(0, import_react.useEffect)(() => {
		const chart = chartRef.current;
		const series = candleSeriesRef.current;
		const container = containerRef.current;
		if (!chart || !series || !container || !position || readOnly) return;
		let dragging = null;
		const priceAt = (y) => series.coordinateToPrice(y);
		const near = (a, b) => Math.abs(a - b) / b < .006;
		const onDown = (e) => {
			const rect = container.getBoundingClientRect();
			const y = e.clientY - rect.top;
			const price = priceAt(y);
			if (price == null) return;
			const sl = draftSl ?? position.stop_loss;
			const tp = draftTp ?? position.take_profit;
			if (near(price, sl)) dragging = "sl";
			else if (near(price, tp)) dragging = "tp";
			if (dragging) {
				container.setPointerCapture(e.pointerId);
				container.style.cursor = "ns-resize";
			}
		};
		const onMove = (e) => {
			if (!dragging) return;
			const rect = container.getBoundingClientRect();
			const p = priceAt(e.clientY - rect.top);
			if (p == null) return;
			if (dragging === "sl") setDraftSl(Number(p.toFixed(2)));
			else setDraftTp(Number(p.toFixed(2)));
		};
		const onUp = (e) => {
			if (dragging) {
				container.releasePointerCapture(e.pointerId);
				container.style.cursor = "";
				const sl = draftSl ?? position.stop_loss;
				const tp = draftTp ?? position.take_profit;
				if (sl !== position.stop_loss || tp !== position.take_profit) setConfirmOpen(true);
				dragging = null;
			}
		};
		container.addEventListener("pointerdown", onDown);
		container.addEventListener("pointermove", onMove);
		container.addEventListener("pointerup", onUp);
		return () => {
			container.removeEventListener("pointerdown", onDown);
			container.removeEventListener("pointermove", onMove);
			container.removeEventListener("pointerup", onUp);
		};
	}, [
		position,
		draftSl,
		draftTp,
		readOnly
	]);
	const validation = (0, import_react.useMemo)(() => {
		if (!position || draftSl == null || draftTp == null) return {
			ok: false,
			msg: ""
		};
		const entry = position.entry_price;
		if (position.position_side === "LONG") {
			if (!(draftSl < entry)) return {
				ok: false,
				msg: "SL must be below entry for LONG"
			};
			if (!(draftTp > entry)) return {
				ok: false,
				msg: "TP must be above entry for LONG"
			};
		} else {
			if (!(draftSl > entry)) return {
				ok: false,
				msg: "SL must be above entry for SHORT"
			};
			if (!(draftTp < entry)) return {
				ok: false,
				msg: "TP must be below entry for SHORT"
			};
		}
		return {
			ok: true,
			msg: ""
		};
	}, [
		position,
		draftSl,
		draftTp
	]);
	async function applyChanges() {
		if (!position || draftSl == null || draftTp == null || !validation.ok) return;
		setApplying(true);
		try {
			await backendApi.updatePositionSlTp(position._id, {
				stop_loss: draftSl,
				take_profit: draftTp
			});
			toast.success("SL/TP updated");
			setConfirmOpen(false);
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Failed to update");
		} finally {
			setApplying(false);
		}
	}
	const wsHealthy = connection.state === "open";
	const latencyLabel = latencyMs > 0 ? `${latencyMs} ms` : "—";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "glass-strong p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs uppercase text-muted-foreground",
								children: "Symbol"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
								open: pickerOpen,
								onOpenChange: setPickerOpen,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										role: "combobox",
										"aria-expanded": pickerOpen,
										className: "w-56 justify-between font-mono",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: symbol
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsUpDown, { className: "ml-2 h-4 w-4 shrink-0 opacity-60" })]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
									className: "w-96 p-0",
									align: "start",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-1 border-b border-border/50 p-2",
										children: CONTRACT_FILTERS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setContractFilter(f.id),
											className: cn("rounded-md px-2 py-1 text-[11px] uppercase tracking-wider transition", contractFilter === f.id ? "bg-primary/20 text-primary" : "text-muted-foreground hover:bg-muted/40"),
											children: f.label
										}, f.id))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Command$1, {
										filter: (value, search) => {
											const s = search.toLowerCase();
											return value.toLowerCase().includes(s) ? 1 : 0;
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandInput, { placeholder: productsLoading ? "Loading coins…" : `Search ${symbolOptions.length} ${CONTRACT_FILTERS.find((f) => f.id === contractFilter)?.label.toLowerCase()}…` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandList, {
											className: "max-h-80",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandEmpty, { children: "No coin found." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandGroup, { children: symbolOptions.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandItem, {
												value: `${opt.symbol} ${opt.description}`,
												onSelect: () => {
													setSymbol(opt.symbol);
													setPickerOpen(false);
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: cn("mr-2 h-4 w-4", symbol === opt.symbol ? "opacity-100" : "opacity-0") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex min-w-0 flex-1 items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "truncate font-mono text-xs",
														children: opt.symbol
													}), opt.contract_type && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "shrink-0 text-[10px] uppercase text-muted-foreground",
														children: opt.contract_type.replace(/_/g, " ")
													})]
												})]
											}, opt.symbol)) })]
										})]
									})]
								})]
							}),
							currentDesc && currentDesc !== symbol && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden text-[11px] text-muted-foreground md:inline",
								children: currentDesc
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "ml-auto flex items-center gap-2 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `inline-flex h-2 w-2 rounded-full ${wsHealthy ? "bg-emerald-400 animate-pulse" : "bg-amber-400"}`,
								"aria-hidden": true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: wsHealthy ? "Live" : connection.state
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "·"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
								className: "h-3.5 w-3.5 text-muted-foreground",
								"aria-hidden": true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "tabular-nums text-muted-foreground",
								children: [latencyLabel, " latency"]
							}),
							lastPrice != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "·"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono tabular-nums",
								children: lastPrice.toFixed(2)
							})] })
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap items-center gap-4 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "inline-flex rounded-md border border-border/50 p-0.5",
							role: "group",
							"aria-label": "Timeframe",
							children: [
								"1m",
								"5m",
								"15m",
								"30m",
								"1h",
								"4h",
								"1d",
								"1w"
							].map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setResolution(r),
								"aria-pressed": resolution === r,
								className: cn("rounded px-2 py-1 text-[11px] uppercase tracking-wider transition", resolution === r ? "bg-primary/20 text-primary" : "text-muted-foreground hover:bg-muted/40"),
								children: r
							}, r))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-4 w-px bg-border/50",
							"aria-hidden": true
						}),
						Object.keys(DEFAULT_INDICATORS).map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
								checked: ind[k],
								onCheckedChange: (v) => setInd((s) => ({
									...s,
									[k]: v
								}))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "uppercase tracking-wider",
								children: k === "ema" ? "EMA cross" : k
							})]
						}, k))
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "glass-strong relative p-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: containerRef,
						className: "h-[440px] w-full",
						"aria-label": `${symbol} live candlestick chart`,
						role: "img"
					}),
					ind.rsi && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: rsiRef,
						className: "h-[110px] w-full border-t border-border/50",
						"aria-label": "RSI indicator",
						role: "img"
					}),
					ind.macd && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: macdRef,
						className: "h-[110px] w-full border-t border-border/50",
						"aria-label": "MACD indicator",
						role: "img"
					}),
					candles.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pointer-events-none absolute inset-0 grid place-items-center px-4 text-center text-xs text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex flex-col items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
									historyLoading ? "Loading Delta history" : "Waiting for data on",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-foreground",
										children: symbol
									}),
									"…"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] opacity-70",
								children: "Illiquid contracts (options, weekly futures) may not stream. Try a Perpetual like BTCUSDT / ETHUSDT."
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sr-only",
				"aria-live": "polite",
				"aria-atomic": "true",
				children: summary ? `${symbol} at ${summary.last?.toFixed(2)}. RSI ${summary.rsi != null ? summary.rsi.toFixed(1) : "n/a"}. EMA cross ${summary.cross}. MACD ${summary.macd?.MACD != null ? summary.macd.MACD.toFixed(3) : "n/a"}, signal ${summary.macd?.signal != null ? summary.macd.signal.toFixed(3) : "n/a"}. Feed ${connection.state}${latencyMs != null ? `, latency ${latencyMs} milliseconds` : ""}.` : `${symbol} loading chart data.`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "glass-strong p-4",
				"aria-label": "Place manual trade",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-end gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs uppercase text-muted-foreground",
									children: "Place trade on"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono text-sm",
									children: symbol
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[11px] text-muted-foreground",
									children: [
										"Entry ",
										tradeEntry > 0 ? tradeEntry.toFixed(2) : "—",
										" (market)"
									]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex rounded-md border border-border/50 p-0.5",
								role: "group",
								"aria-label": "Trade side",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setTradeSide("LONG"),
									"aria-pressed": tradeSide === "LONG",
									className: cn("rounded px-3 py-1 text-xs font-semibold uppercase tracking-wider transition", tradeSide === "LONG" ? "bg-emerald-500/20 text-emerald-300" : "text-muted-foreground hover:bg-muted/40"),
									children: "Long"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setTradeSide("SHORT"),
									"aria-pressed": tradeSide === "SHORT",
									className: cn("rounded px-3 py-1 text-xs font-semibold uppercase tracking-wider transition", tradeSide === "SHORT" ? "bg-rose-500/20 text-rose-300" : "text-muted-foreground hover:bg-muted/40"),
									children: "Short"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								htmlFor: "trade-size",
								children: "Size (USD)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "trade-size",
								type: "number",
								min: "1",
								step: "1",
								value: tradeSize,
								onChange: (e) => setTradeSize(e.target.value),
								className: "h-9 w-28 font-mono",
								disabled: readOnly
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								htmlFor: "trade-lev",
								children: "Leverage"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "trade-lev",
								type: "number",
								min: "1",
								max: "125",
								step: "1",
								value: tradeLeverage,
								onChange: (e) => setTradeLeverage(e.target.value),
								className: "h-9 w-20 font-mono",
								disabled: readOnly
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									htmlFor: "trade-sl",
									children: "SL %"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "trade-sl",
									type: "number",
									min: "0.1",
									step: "0.1",
									value: tradeSlPct,
									onChange: (e) => setTradeSlPct(e.target.value),
									className: "h-9 w-20 font-mono",
									disabled: readOnly
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 font-mono text-[11px] text-rose-400",
									children: tradeSl > 0 ? tradeSl.toFixed(2) : "—"
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									htmlFor: "trade-tp",
									children: "TP %"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "trade-tp",
									type: "number",
									min: "0.1",
									step: "0.1",
									value: tradeTpPct,
									onChange: (e) => setTradeTpPct(e.target.value),
									className: "h-9 w-20 font-mono",
									disabled: readOnly
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 font-mono text-[11px] text-emerald-400",
									children: tradeTp > 0 ? tradeTp.toFixed(2) : "—"
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								"data-testid": "place-trade-btn",
								className: cn("ml-auto min-w-[160px]", tradeSide === "LONG" ? "bg-emerald-500 hover:bg-emerald-400 text-emerald-950" : "bg-rose-500 hover:bg-rose-400 text-rose-950"),
								onClick: submitManualTrade,
								disabled: readOnly || !tradeValid || tradeSubmitting,
								children: [tradeSubmitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : null, tradeSide === "LONG" ? "Buy / Long" : "Sell / Short"]
							})
						]
					}),
					!tradeValid && tradeEntry > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 text-xs text-destructive",
						children: [
							"Check SL/TP: for ",
							tradeSide,
							", ",
							tradeSide === "LONG" ? "SL must be below entry and TP above" : "SL must be above entry and TP below",
							"."
						]
					}),
					readOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 text-xs text-amber-400",
						children: "Read-only: impersonation sessions cannot place trades."
					})
				]
			}),
			position ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "glass-strong p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs uppercase text-muted-foreground",
									children: ["Open position on ", symbol]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-mono text-sm",
									children: [
										position.position_side,
										" · entry ",
										position.entry_price.toFixed(2),
										" · size ",
										position.size
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 text-[11px] text-muted-foreground",
									children: "Drag the red (SL) or green (TP) line on the chart, or edit below. You'll confirm before saving."
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "ml-auto grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									children: "Stop-loss"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									step: "0.01",
									value: draftSl ?? "",
									disabled: readOnly,
									onChange: (e) => setDraftSl(Number(e.target.value)),
									className: "h-9 w-32 font-mono"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									children: "Take-profit"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									step: "0.01",
									value: draftTp ?? "",
									disabled: readOnly,
									onChange: (e) => setDraftTp(Number(e.target.value)),
									className: "h-9 w-32 font-mono"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								disabled: readOnly || !validation.ok || draftSl === position.stop_loss && draftTp === position.take_profit,
								onClick: () => setConfirmOpen(true),
								children: "Apply changes"
							})
						]
					}),
					!validation.ok && draftSl != null && draftTp != null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 text-xs text-destructive",
						children: validation.msg
					}),
					readOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 text-xs text-amber-400",
						children: "Read-only: impersonation session cannot modify SL/TP."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "glass-strong p-4 text-xs text-muted-foreground",
				children: [
					"No open position on ",
					symbol,
					" — approve a signal from the Dashboard to see SL/TP handles here."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: confirmOpen,
				onOpenChange: setConfirmOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "glass-strong",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Confirm SL/TP change" }) }),
						position && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-2 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Position:"
									}),
									" ",
									position.position_side,
									" ",
									symbol,
									" @ ",
									position.entry_price.toFixed(2)
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-4 rounded-md border border-border/60 p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[11px] uppercase text-muted-foreground",
											children: "Before"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-mono",
											children: ["SL ", position.stop_loss.toFixed(2)]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-mono",
											children: ["TP ", position.take_profit.toFixed(2)]
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[11px] uppercase text-primary",
											children: "After"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-mono",
											children: ["SL ", (draftSl ?? 0).toFixed(2)]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-mono",
											children: ["TP ", (draftTp ?? 0).toFixed(2)]
										})
									] })]
								}),
								!validation.ok && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-destructive",
									children: validation.msg
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => setConfirmOpen(false),
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: applyChanges,
							disabled: !validation.ok || applying,
							children: [applying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : null, "Confirm & apply"]
						})] })
					]
				})
			})
		]
	});
}
//#endregion
export { ChartPage as component };
