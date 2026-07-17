//#region node_modules/technicalindicators/lib/Utils/LinkedList.js
var Item = class {
	constructor(data, prev, next) {
		this.next = next;
		if (next) next.prev = this;
		this.prev = prev;
		if (prev) prev.next = this;
		this.data = data;
	}
};
var LinkedList = class {
	constructor() {
		this._length = 0;
	}
	get head() {
		return this._head && this._head.data;
	}
	get tail() {
		return this._tail && this._tail.data;
	}
	get current() {
		return this._current && this._current.data;
	}
	get length() {
		return this._length;
	}
	push(data) {
		this._tail = new Item(data, this._tail);
		if (this._length === 0) {
			this._head = this._tail;
			this._current = this._head;
			this._next = this._head;
		}
		this._length++;
	}
	pop() {
		var tail = this._tail;
		if (this._length === 0) return;
		this._length--;
		if (this._length === 0) {
			this._head = this._tail = this._current = this._next = void 0;
			return tail.data;
		}
		this._tail = tail.prev;
		this._tail.next = void 0;
		if (this._current === tail) {
			this._current = this._tail;
			this._next = void 0;
		}
		return tail.data;
	}
	shift() {
		var head = this._head;
		if (this._length === 0) return;
		this._length--;
		if (this._length === 0) {
			this._head = this._tail = this._current = this._next = void 0;
			return head.data;
		}
		this._head = this._head.next;
		if (this._current === head) {
			this._current = this._head;
			this._next = this._current.next;
		}
		return head.data;
	}
	unshift(data) {
		this._head = new Item(data, void 0, this._head);
		if (this._length === 0) {
			this._tail = this._head;
			this._next = this._head;
		}
		this._length++;
	}
	unshiftCurrent() {
		var current = this._current;
		if (current === this._head || this._length < 2) return current && current.data;
		if (current === this._tail) {
			this._tail = current.prev;
			this._tail.next = void 0;
			this._current = this._tail;
		} else {
			current.next.prev = current.prev;
			current.prev.next = current.next;
			this._current = current.prev;
		}
		this._next = this._current.next;
		current.next = this._head;
		current.prev = void 0;
		this._head.prev = current;
		this._head = current;
		return current.data;
	}
	removeCurrent() {
		var current = this._current;
		if (this._length === 0) return;
		this._length--;
		if (this._length === 0) {
			this._head = this._tail = this._current = this._next = void 0;
			return current.data;
		}
		if (current === this._tail) {
			this._tail = current.prev;
			this._tail.next = void 0;
			this._current = this._tail;
		} else if (current === this._head) {
			this._head = current.next;
			this._head.prev = void 0;
			this._current = this._head;
		} else {
			current.next.prev = current.prev;
			current.prev.next = current.next;
			this._current = current.prev;
		}
		this._next = this._current.next;
		return current.data;
	}
	resetCursor() {
		this._current = this._next = this._head;
		return this;
	}
	next() {
		var next = this._next;
		if (next !== void 0) {
			this._next = next.next;
			this._current = next;
			return next.data;
		}
	}
};
//#endregion
//#region node_modules/technicalindicators/lib/Utils/FixedSizeLinkedList.js
/**
* Created by AAravindan on 5/7/16.
*/
var FixedSizeLinkedList = class extends LinkedList {
	constructor(size, maintainHigh, maintainLow, maintainSum) {
		super();
		this.size = size;
		this.maintainHigh = maintainHigh;
		this.maintainLow = maintainLow;
		this.maintainSum = maintainSum;
		this.totalPushed = 0;
		this.periodHigh = 0;
		this.periodLow = Infinity;
		this.periodSum = 0;
		if (!size || typeof size !== "number") throw "Size required and should be a number.";
		this._push = this.push;
		this.push = function(data) {
			this.add(data);
			this.totalPushed++;
		};
	}
	add(data) {
		if (this.length === this.size) {
			this.lastShift = this.shift();
			this._push(data);
			if (this.maintainHigh) {
				if (this.lastShift == this.periodHigh) this.calculatePeriodHigh();
			}
			if (this.maintainLow) {
				if (this.lastShift == this.periodLow) this.calculatePeriodLow();
			}
			if (this.maintainSum) this.periodSum = this.periodSum - this.lastShift;
		} else this._push(data);
		if (this.maintainHigh) {
			if (this.periodHigh <= data) this.periodHigh = data;
		}
		if (this.maintainLow) {
			if (this.periodLow >= data) this.periodLow = data;
		}
		if (this.maintainSum) this.periodSum = this.periodSum + data;
	}
	*iterator() {
		this.resetCursor();
		while (this.next()) yield this.current;
	}
	calculatePeriodHigh() {
		this.resetCursor();
		if (this.next()) this.periodHigh = this.current;
		while (this.next()) if (this.periodHigh <= this.current) this.periodHigh = this.current;
	}
	calculatePeriodLow() {
		this.resetCursor();
		if (this.next()) this.periodLow = this.current;
		while (this.next()) if (this.periodLow >= this.current) this.periodLow = this.current;
	}
};
//#endregion
//#region node_modules/technicalindicators/lib/config.js
var config = {};
function getConfig(key) {
	return config[key];
}
//#endregion
//#region node_modules/technicalindicators/lib/Utils/NumberFormatter.js
function format(v) {
	let precision = getConfig("precision");
	if (precision) return parseFloat(v.toPrecision(precision));
	return v;
}
//#endregion
//#region node_modules/technicalindicators/lib/indicator/indicator.js
var Indicator = class {
	constructor(input) {
		this.format = input.format || format;
	}
	static reverseInputs(input) {
		if (input.reversedInput) {
			input.values && input.values.reverse();
			input.open && input.open.reverse();
			input.high && input.high.reverse();
			input.low && input.low.reverse();
			input.close && input.close.reverse();
			input.volume && input.volume.reverse();
			input.timestamp && input.timestamp.reverse();
		}
	}
	getResult() {
		return this.result;
	}
};
//#endregion
//#region node_modules/technicalindicators/lib/moving_averages/SMA.js
var SMA = class extends Indicator {
	constructor(input) {
		super(input);
		this.period = input.period;
		this.price = input.values;
		var genFn = (function* (period) {
			var list = new LinkedList();
			var sum = 0;
			var counter = 1;
			var current = yield;
			var result;
			list.push(0);
			while (true) {
				if (counter < period) {
					counter++;
					list.push(current);
					sum = sum + current;
				} else {
					sum = sum - list.shift() + current;
					result = sum / period;
					list.push(current);
				}
				current = yield result;
			}
		});
		this.generator = genFn(this.period);
		this.generator.next();
		this.result = [];
		this.price.forEach((tick) => {
			var result = this.generator.next(tick);
			if (result.value !== void 0) this.result.push(this.format(result.value));
		});
	}
	nextValue(price) {
		var result = this.generator.next(price).value;
		if (result != void 0) return this.format(result);
	}
};
SMA.calculate = sma;
function sma(input) {
	Indicator.reverseInputs(input);
	var result = new SMA(input).result;
	if (input.reversedInput) result.reverse();
	Indicator.reverseInputs(input);
	return result;
}
//#endregion
//#region node_modules/technicalindicators/lib/moving_averages/EMA.js
var EMA = class extends Indicator {
	constructor(input) {
		super(input);
		var period = input.period;
		var priceArray = input.values;
		var exponent = 2 / (period + 1);
		var sma;
		this.result = [];
		sma = new SMA({
			period,
			values: []
		});
		var genFn = (function* () {
			var tick = yield;
			var prevEma;
			while (true) if (prevEma !== void 0 && tick !== void 0) {
				prevEma = (tick - prevEma) * exponent + prevEma;
				tick = yield prevEma;
			} else {
				tick = yield;
				prevEma = sma.nextValue(tick);
				if (prevEma) tick = yield prevEma;
			}
		});
		this.generator = genFn();
		this.generator.next();
		this.generator.next();
		priceArray.forEach((tick) => {
			var result = this.generator.next(tick);
			if (result.value != void 0) this.result.push(this.format(result.value));
		});
	}
	nextValue(price) {
		var result = this.generator.next(price).value;
		if (result != void 0) return this.format(result);
	}
};
EMA.calculate = ema;
function ema(input) {
	Indicator.reverseInputs(input);
	var result = new EMA(input).result;
	if (input.reversedInput) result.reverse();
	Indicator.reverseInputs(input);
	return result;
}
//#endregion
//#region node_modules/technicalindicators/lib/moving_averages/WEMA.js
var WEMA = class extends Indicator {
	constructor(input) {
		super(input);
		var period = input.period;
		var priceArray = input.values;
		var exponent = 1 / period;
		var sma;
		this.result = [];
		sma = new SMA({
			period,
			values: []
		});
		var genFn = (function* () {
			var tick = yield;
			var prevEma;
			while (true) if (prevEma !== void 0 && tick !== void 0) {
				prevEma = (tick - prevEma) * exponent + prevEma;
				tick = yield prevEma;
			} else {
				tick = yield;
				prevEma = sma.nextValue(tick);
				if (prevEma !== void 0) tick = yield prevEma;
			}
		});
		this.generator = genFn();
		this.generator.next();
		this.generator.next();
		priceArray.forEach((tick) => {
			var result = this.generator.next(tick);
			if (result.value != void 0) this.result.push(this.format(result.value));
		});
	}
	nextValue(price) {
		var result = this.generator.next(price).value;
		if (result != void 0) return this.format(result);
	}
};
WEMA.calculate = wema;
function wema(input) {
	Indicator.reverseInputs(input);
	var result = new WEMA(input).result;
	if (input.reversedInput) result.reverse();
	Indicator.reverseInputs(input);
	return result;
}
//#endregion
//#region node_modules/technicalindicators/lib/moving_averages/MACD.js
/**
* Created by AAravindan on 5/4/16.
*/
var MACD = class extends Indicator {
	constructor(input) {
		super(input);
		var oscillatorMAtype = input.SimpleMAOscillator ? SMA : EMA;
		var signalMAtype = input.SimpleMASignal ? SMA : EMA;
		var fastMAProducer = new oscillatorMAtype({
			period: input.fastPeriod,
			values: [],
			format: (v) => {
				return v;
			}
		});
		var slowMAProducer = new oscillatorMAtype({
			period: input.slowPeriod,
			values: [],
			format: (v) => {
				return v;
			}
		});
		var signalMAProducer = new signalMAtype({
			period: input.signalPeriod,
			values: [],
			format: (v) => {
				return v;
			}
		});
		var format = this.format;
		this.result = [];
		this.generator = (function* () {
			var index = 0;
			var tick;
			var MACD, signal, histogram, fast, slow;
			while (true) {
				if (index < input.slowPeriod) {
					tick = yield;
					fast = fastMAProducer.nextValue(tick);
					slow = slowMAProducer.nextValue(tick);
					index++;
					continue;
				}
				if (fast && slow) {
					MACD = fast - slow;
					signal = signalMAProducer.nextValue(MACD);
				}
				histogram = MACD - signal;
				tick = yield {
					MACD: format(MACD),
					signal: signal ? format(signal) : void 0,
					histogram: isNaN(histogram) ? void 0 : format(histogram)
				};
				fast = fastMAProducer.nextValue(tick);
				slow = slowMAProducer.nextValue(tick);
			}
		})();
		this.generator.next();
		input.values.forEach((tick) => {
			var result = this.generator.next(tick);
			if (result.value != void 0) this.result.push(result.value);
		});
	}
	nextValue(price) {
		return this.generator.next(price).value;
	}
};
MACD.calculate = macd;
function macd(input) {
	Indicator.reverseInputs(input);
	var result = new MACD(input).result;
	if (input.reversedInput) result.reverse();
	Indicator.reverseInputs(input);
	return result;
}
//#endregion
//#region node_modules/technicalindicators/lib/Utils/AverageGain.js
var AverageGain = class extends Indicator {
	constructor(input) {
		super(input);
		let values = input.values;
		let period = input.period;
		let format = this.format;
		this.generator = (function* (period) {
			var currentValue = yield;
			var counter = 1;
			var gainSum = 0;
			var avgGain;
			var gain;
			var lastValue = currentValue;
			currentValue = yield;
			while (true) {
				gain = currentValue - lastValue;
				gain = gain > 0 ? gain : 0;
				if (gain > 0) gainSum = gainSum + gain;
				if (counter < period) counter++;
				else if (avgGain === void 0) avgGain = gainSum / period;
				else avgGain = (avgGain * (period - 1) + gain) / period;
				lastValue = currentValue;
				avgGain = avgGain !== void 0 ? format(avgGain) : void 0;
				currentValue = yield avgGain;
			}
		})(period);
		this.generator.next();
		this.result = [];
		values.forEach((tick) => {
			var result = this.generator.next(tick);
			if (result.value !== void 0) this.result.push(result.value);
		});
	}
	nextValue(price) {
		return this.generator.next(price).value;
	}
};
AverageGain.calculate = averagegain;
function averagegain(input) {
	Indicator.reverseInputs(input);
	var result = new AverageGain(input).result;
	if (input.reversedInput) result.reverse();
	Indicator.reverseInputs(input);
	return result;
}
//#endregion
//#region node_modules/technicalindicators/lib/Utils/AverageLoss.js
var AverageLoss = class extends Indicator {
	constructor(input) {
		super(input);
		let values = input.values;
		let period = input.period;
		let format = this.format;
		this.generator = (function* (period) {
			var currentValue = yield;
			var counter = 1;
			var lossSum = 0;
			var avgLoss;
			var loss;
			var lastValue = currentValue;
			currentValue = yield;
			while (true) {
				loss = lastValue - currentValue;
				loss = loss > 0 ? loss : 0;
				if (loss > 0) lossSum = lossSum + loss;
				if (counter < period) counter++;
				else if (avgLoss === void 0) avgLoss = lossSum / period;
				else avgLoss = (avgLoss * (period - 1) + loss) / period;
				lastValue = currentValue;
				avgLoss = avgLoss !== void 0 ? format(avgLoss) : void 0;
				currentValue = yield avgLoss;
			}
		})(period);
		this.generator.next();
		this.result = [];
		values.forEach((tick) => {
			var result = this.generator.next(tick);
			if (result.value !== void 0) this.result.push(result.value);
		});
	}
	nextValue(price) {
		return this.generator.next(price).value;
	}
};
AverageLoss.calculate = averageloss;
function averageloss(input) {
	Indicator.reverseInputs(input);
	var result = new AverageLoss(input).result;
	if (input.reversedInput) result.reverse();
	Indicator.reverseInputs(input);
	return result;
}
//#endregion
//#region node_modules/technicalindicators/lib/oscillators/RSI.js
/**
* Created by AAravindan on 5/5/16.
*/
var RSI = class extends Indicator {
	constructor(input) {
		super(input);
		var period = input.period;
		var values = input.values;
		var GainProvider = new AverageGain({
			period,
			values: []
		});
		var LossProvider = new AverageLoss({
			period,
			values: []
		});
		let count = 1;
		this.generator = (function* (period) {
			var current = yield;
			var lastAvgGain, lastAvgLoss, RS, currentRSI;
			while (true) {
				lastAvgGain = GainProvider.nextValue(current);
				lastAvgLoss = LossProvider.nextValue(current);
				if (lastAvgGain !== void 0 && lastAvgLoss !== void 0) if (lastAvgLoss === 0) currentRSI = 100;
				else if (lastAvgGain === 0) currentRSI = 0;
				else {
					RS = lastAvgGain / lastAvgLoss;
					RS = isNaN(RS) ? 0 : RS;
					currentRSI = parseFloat((100 - 100 / (1 + RS)).toFixed(2));
				}
				count++;
				current = yield currentRSI;
			}
		})(period);
		this.generator.next();
		this.result = [];
		values.forEach((tick) => {
			var result = this.generator.next(tick);
			if (result.value !== void 0) this.result.push(result.value);
		});
	}
	nextValue(price) {
		return this.generator.next(price).value;
	}
};
RSI.calculate = rsi;
function rsi(input) {
	Indicator.reverseInputs(input);
	var result = new RSI(input).result;
	if (input.reversedInput) result.reverse();
	Indicator.reverseInputs(input);
	return result;
}
//#endregion
//#region node_modules/technicalindicators/lib/Utils/SD.js
var SD = class extends Indicator {
	constructor(input) {
		super(input);
		var period = input.period;
		var priceArray = input.values;
		var sma = new SMA({
			period,
			values: [],
			format: (v) => {
				return v;
			}
		});
		this.result = [];
		this.generator = (function* () {
			var tick;
			var mean;
			var currentSet = new FixedSizeLinkedList(period);
			tick = yield;
			var sd;
			while (true) {
				currentSet.push(tick);
				mean = sma.nextValue(tick);
				if (mean) {
					let sum = 0;
					for (let x of currentSet.iterator()) sum = sum + Math.pow(x - mean, 2);
					sd = Math.sqrt(sum / period);
				}
				tick = yield sd;
			}
		})();
		this.generator.next();
		priceArray.forEach((tick) => {
			var result = this.generator.next(tick);
			if (result.value != void 0) this.result.push(this.format(result.value));
		});
	}
	nextValue(price) {
		var nextResult = this.generator.next(price);
		if (nextResult.value != void 0) return this.format(nextResult.value);
	}
};
SD.calculate = sd;
function sd(input) {
	Indicator.reverseInputs(input);
	var result = new SD(input).result;
	if (input.reversedInput) result.reverse();
	Indicator.reverseInputs(input);
	return result;
}
//#endregion
//#region node_modules/technicalindicators/lib/volatility/BollingerBands.js
var BollingerBands = class extends Indicator {
	constructor(input) {
		super(input);
		var period = input.period;
		var priceArray = input.values;
		var stdDev = input.stdDev;
		var format = this.format;
		var sma, sd;
		this.result = [];
		sma = new SMA({
			period,
			values: [],
			format: (v) => {
				return v;
			}
		});
		sd = new SD({
			period,
			values: [],
			format: (v) => {
				return v;
			}
		});
		this.generator = (function* () {
			var result;
			var tick;
			var calcSMA;
			var calcsd;
			tick = yield;
			while (true) {
				calcSMA = sma.nextValue(tick);
				calcsd = sd.nextValue(tick);
				if (calcSMA) {
					let middle = format(calcSMA);
					let upper = format(calcSMA + calcsd * stdDev);
					let lower = format(calcSMA - calcsd * stdDev);
					result = {
						middle,
						upper,
						lower,
						pb: format((tick - lower) / (upper - lower))
					};
				}
				tick = yield result;
			}
		})();
		this.generator.next();
		priceArray.forEach((tick) => {
			var result = this.generator.next(tick);
			if (result.value != void 0) this.result.push(result.value);
		});
	}
	nextValue(price) {
		return this.generator.next(price).value;
	}
};
BollingerBands.calculate = bollingerbands;
function bollingerbands(input) {
	Indicator.reverseInputs(input);
	var result = new BollingerBands(input).result;
	if (input.reversedInput) result.reverse();
	Indicator.reverseInputs(input);
	return result;
}
//#endregion
//#region node_modules/technicalindicators/lib/directionalmovement/TrueRange.js
var TrueRange = class extends Indicator {
	constructor(input) {
		super(input);
		var lows = input.low;
		var highs = input.high;
		var closes = input.close;
		var format = this.format;
		if (lows.length != highs.length) throw "Inputs(low,high) not of equal size";
		this.result = [];
		this.generator = (function* () {
			var current = yield;
			var previousClose, result;
			while (true) {
				if (previousClose === void 0) {
					previousClose = current.close;
					current = yield result;
				}
				result = Math.max(current.high - current.low, isNaN(Math.abs(current.high - previousClose)) ? 0 : Math.abs(current.high - previousClose), isNaN(Math.abs(current.low - previousClose)) ? 0 : Math.abs(current.low - previousClose));
				previousClose = current.close;
				if (result != void 0) result = format(result);
				current = yield result;
			}
		})();
		this.generator.next();
		lows.forEach((tick, index) => {
			var result = this.generator.next({
				high: highs[index],
				low: lows[index],
				close: closes[index]
			});
			if (result.value != void 0) this.result.push(result.value);
		});
	}
	nextValue(price) {
		return this.generator.next(price).value;
	}
};
TrueRange.calculate = truerange;
function truerange(input) {
	Indicator.reverseInputs(input);
	var result = new TrueRange(input).result;
	if (input.reversedInput) result.reverse();
	Indicator.reverseInputs(input);
	return result;
}
//#endregion
//#region node_modules/technicalindicators/lib/directionalmovement/ATR.js
var ATR = class extends Indicator {
	constructor(input) {
		super(input);
		var lows = input.low;
		var highs = input.high;
		var closes = input.close;
		var period = input.period;
		var format = this.format;
		if (!(lows.length === highs.length && highs.length === closes.length)) throw "Inputs(low,high, close) not of equal size";
		var trueRange = new TrueRange({
			low: [],
			high: [],
			close: []
		});
		var wema = new WEMA({
			period,
			values: [],
			format: (v) => {
				return v;
			}
		});
		this.result = [];
		this.generator = (function* () {
			var tick = yield;
			var avgTrueRange, trange;
			while (true) {
				trange = trueRange.nextValue({
					low: tick.low,
					high: tick.high,
					close: tick.close
				});
				if (trange === void 0) avgTrueRange = void 0;
				else avgTrueRange = wema.nextValue(trange);
				tick = yield avgTrueRange;
			}
		})();
		this.generator.next();
		lows.forEach((tick, index) => {
			var result = this.generator.next({
				high: highs[index],
				low: lows[index],
				close: closes[index]
			});
			if (result.value !== void 0) this.result.push(format(result.value));
		});
	}
	nextValue(price) {
		return this.generator.next(price).value;
	}
};
ATR.calculate = atr;
function atr(input) {
	Indicator.reverseInputs(input);
	var result = new ATR(input).result;
	if (input.reversedInput) result.reverse();
	Indicator.reverseInputs(input);
	return result;
}
//#endregion
export { EMA as a, MACD as i, BollingerBands as n, RSI as r, ATR as t };
