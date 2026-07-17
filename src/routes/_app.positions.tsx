import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Briefcase, TrendingUp, TrendingDown, X, AlertOctagon, Filter, History } from "lucide-react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useLivePnl } from "@/hooks/use-live-pnl";
import { backendApi, type DeltaPosition, type SignalHistoryItem } from "@/lib/backend-client";
import { fmtNum, fmtUsd } from "@/lib/mock-data";
import { getTradeLimits, countTradesToday } from "@/lib/user-prefs";

export const Route = createFileRoute("/_app/positions")({
  head: () => ({
    meta: [
      { title: "Positions · Delta Terminal" },
      { name: "description", content: "Open positions with live PnL, plus history of previous closed trades." },
    ],
  }),
  component: PositionsPage,
});

type SortKey = "none" | "pnl_desc" | "pnl_asc" | "opened_desc" | "opened_asc";

function fmtSigned(n: number) {
  const sign = n >= 0 ? "+" : "";
  return `${sign}${fmtNum(n)}`;
}

function PositionsPage() {
  const nav = useNavigate();
  const { positions, currentPnl, dayPnl, openCount, connected } = useLivePnl();

  const [coinFilter, setCoinFilter] = useState("all");
  const [sideFilter, setSideFilter] = useState<"all" | "LONG" | "SHORT">("all");
  const [modeFilter, setModeFilter] = useState<"all" | "live" | "paper">("all");
  const [sortBy, setSortBy] = useState<SortKey>("pnl_desc");
  const [closing, setClosing] = useState<Record<string, boolean>>({});
  const [bulkBusy, setBulkBusy] = useState(false);
  const [statusFilter, setStatusFilter] = useState<"open" | "closed" | "all">("open");
  const [historyPage, setHistoryPage] = useState(1);
  const HISTORY_PAGE_SIZE = 25;

  const historyEnabled = statusFilter !== "open";
  const historyQuery = useQuery({
    queryKey: ["positions-history", { coinFilter, sideFilter, historyPage }],
    enabled: historyEnabled,
    placeholderData: keepPreviousData,
    staleTime: 15_000,
    retry: 1,
    queryFn: () => backendApi.listSignalHistory({
      q: coinFilter !== "all" ? coinFilter : "",
      side: sideFilter !== "all" ? sideFilter : "",
      outcome: "",
      sort: "created_at",
      dir: "desc",
      page: historyPage,
      limit: HISTORY_PAGE_SIZE,
    }),
  });
  const closedItems = useMemo<SignalHistoryItem[]>(() => {
    const items = historyQuery.data?.items ?? [];
    return items.filter((i) => i.outcome === "target_hit" || i.outcome === "stop_hit" || i.outcome === "expired");
  }, [historyQuery.data]);
  const closedTotal = historyQuery.data?.total ?? 0;

  const coinOptions = useMemo(
    () => Array.from(new Set(positions.map((p) => p.coin_symbol).filter(Boolean))).sort(),
    [positions],
  );

  const visible = useMemo(() => {
    let arr = positions;
    if (coinFilter !== "all") arr = arr.filter((p) => p.coin_symbol === coinFilter);
    if (sideFilter !== "all") arr = arr.filter((p) => p.position_side === sideFilter);
    if (modeFilter !== "all") {
      arr = arr.filter((p) =>
        modeFilter === "paper" ? p.execution_mode === "paper" : p.execution_mode !== "paper",
      );
    }
    if (sortBy !== "none") {
      arr = [...arr].sort((a, b) => {
        if (sortBy === "pnl_desc" || sortBy === "pnl_asc") {
          const av = Number(a.pnl) || 0;
          const bv = Number(b.pnl) || 0;
          return sortBy === "pnl_desc" ? bv - av : av - bv;
        }
        const at = a.opened_at ? Date.parse(a.opened_at) : 0;
        const bt = b.opened_at ? Date.parse(b.opened_at) : 0;
        return sortBy === "opened_desc" ? bt - at : at - bt;
      });
    }
    return arr;
  }, [positions, coinFilter, sideFilter, modeFilter, sortBy]);

  const filtersActive =
    coinFilter !== "all" || sideFilter !== "all" || modeFilter !== "all";

  const closeOne = async (p: DeltaPosition) => {
    setClosing((s) => ({ ...s, [p._id]: true }));
    try {
      await backendApi.closePosition(p._id);
      toast.success(`Closed ${p.position_side} ${p.coin_symbol}`);
    } catch (e) {
      toast.error("Close failed", { description: String(e instanceof Error ? e.message : e) });
    } finally {
      setClosing((s) => ({ ...s, [p._id]: false }));
    }
  };

  const closeMany = async (ids: string[]) => {
    setBulkBusy(true);
    let ok = 0, fail = 0;
    for (const id of ids) {
      try { await backendApi.closePosition(id); ok++; }
      catch { fail++; }
    }
    setBulkBusy(false);
    if (ok) toast.success(`Closed ${ok} position${ok === 1 ? "" : "s"}`);
    if (fail) toast.error(`${fail} close${fail === 1 ? "" : "s"} failed`);
  };

  const limits = getTradeLimits();
  const dailyCount = countTradesToday();

  return (
    <div className="space-y-5">
      {/* PnL header strip */}
      <section aria-label="Portfolio summary" className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <PnlCard label="Current PnL" value={currentPnl} hint="Unrealized · all open" positive={currentPnl >= 0} />
        <PnlCard label="Day PnL" value={dayPnl} hint="Positions opened today" positive={dayPnl >= 0} />
        <StatCard
          icon={<Briefcase className="h-4 w-4" />}
          label="Open positions"
          value={String(openCount)}
          hint={connected ? "Stream connected" : "Reconnecting…"}
        />
        <StatCard
          icon={<Filter className="h-4 w-4" />}
          label="Limits"
          value={`${limits.maxActive ?? "∞"} · ${limits.maxPerDay ?? "∞"}/day`}
          hint={`Today: ${dailyCount} initiated`}
        />
      </section>

      {/* Filters + panic */}
      <section aria-label="Filter positions">
        <Card className="glass flex flex-wrap items-center gap-2 p-3 text-xs">
          <label className="flex items-center gap-1.5">
            <span className="uppercase tracking-widest text-muted-foreground">Coin</span>
            <select
              value={coinFilter}
              onChange={(e) => setCoinFilter(e.target.value)}
              className="min-h-8 rounded-md border border-border bg-secondary/40 px-2 py-1"
              aria-label="Filter by coin"
            >
              <option value="all">All</option>
              {coinOptions.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <label className="flex items-center gap-1.5">
            <span className="uppercase tracking-widest text-muted-foreground">Side</span>
            <select
              value={sideFilter}
              onChange={(e) => setSideFilter(e.target.value as "all" | "LONG" | "SHORT")}
              className="min-h-8 rounded-md border border-border bg-secondary/40 px-2 py-1"
              aria-label="Filter by side"
            >
              <option value="all">All</option>
              <option value="LONG">Long</option>
              <option value="SHORT">Short</option>
            </select>
          </label>
          <label className="flex items-center gap-1.5">
            <span className="uppercase tracking-widest text-muted-foreground">Mode</span>
            <select
              value={modeFilter}
              onChange={(e) => setModeFilter(e.target.value as "all" | "live" | "paper")}
              className="min-h-8 rounded-md border border-border bg-secondary/40 px-2 py-1"
              aria-label="Filter by mode"
            >
              <option value="all">All</option>
              <option value="live">Live</option>
              <option value="paper">Paper</option>
            </select>
          </label>
          <label className="flex items-center gap-1.5">
            <span className="uppercase tracking-widest text-muted-foreground">Sort</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="min-h-8 rounded-md border border-border bg-secondary/40 px-2 py-1"
              aria-label="Sort positions"
            >
              <option value="pnl_desc">PnL · high → low</option>
              <option value="pnl_asc">PnL · low → high</option>
              <option value="opened_desc">Newest first</option>
              <option value="opened_asc">Oldest first</option>
              <option value="none">Default</option>
            </select>
          </label>
          {filtersActive && (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              className="h-8 px-2 text-xs"
              onClick={() => { setCoinFilter("all"); setSideFilter("all"); setModeFilter("all"); }}
            >
              Reset filters
            </Button>
          )}
          <span className="ml-auto text-muted-foreground">
            Showing {visible.length} of {positions.length}
          </span>
          {positions.length > 0 && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button size="sm" variant="destructive" disabled={bulkBusy} className="gap-1 font-bold uppercase">
                  <AlertOctagon className="h-4 w-4" aria-hidden />
                  Panic close all
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle className="flex items-center gap-2 text-rose-400">
                    <AlertOctagon className="h-5 w-5" aria-hidden /> PANIC CLOSE ALL
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    Market-close every one of your <strong>{positions.length}</strong> open
                    position{positions.length === 1 ? "" : "s"} immediately. This can't be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => closeMany(positions.map((p) => p._id))}
                    className="bg-rose-500 text-primary-foreground hover:bg-rose-500/90"
                  >
                    Yes — close everything
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </Card>
      </section>

      {/* Status tabs — Open / Closed / All */}
      <section aria-label="Trade status">
        <Card className="glass flex flex-wrap items-center gap-2 p-2 text-xs">
          <div role="tablist" aria-label="Filter by trade status" className="inline-flex rounded-lg border border-border bg-secondary/30 p-0.5">
            {([
              { k: "open", label: `Open (${positions.length})` },
              { k: "closed", label: "Closed" },
              { k: "all", label: "All" },
            ] as const).map((t) => {
              const active = statusFilter === t.k;
              return (
                <button
                  key={t.k}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => { setStatusFilter(t.k); setHistoryPage(1); }}
                  className={`min-h-8 rounded-md px-3 py-1 font-semibold uppercase tracking-wider transition ${
                    active ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
          {historyEnabled && (
            <span className="ml-auto text-muted-foreground">
              <History className="mr-1 inline h-3 w-3" aria-hidden />
              {historyQuery.isFetching ? "Loading history…" : `${closedTotal} previous trade${closedTotal === 1 ? "" : "s"}`}
            </span>
          )}
        </Card>
      </section>

      {/* Open positions list */}
      {(statusFilter === "open" || statusFilter === "all") && (
        <section aria-label="Open positions" className="space-y-2">
          <h2 className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Open positions</h2>
          {visible.length === 0 ? (
            <Card className="glass p-12 text-center text-sm text-muted-foreground">
              {positions.length === 0
                ? "No open positions — approve a signal from the Dashboard to get started."
                : "No positions match the current filters."}
              {positions.length === 0 && (
                <div className="mt-3">
                  <Button size="sm" variant="outline" onClick={() => nav({ to: "/dashboard" })}>
                    Go to Dashboard
                  </Button>
                </div>
              )}
            </Card>
          ) : (
            visible.map((p) => (
              <PositionRow
                key={p._id}
                p={p}
                busy={!!closing[p._id]}
                onClose={() => closeOne(p)}
              />
            ))
          )}
        </section>
      )}

      {/* Closed trades history */}
      {historyEnabled && (
        <section aria-label="Closed trades" className="space-y-2">
          <h2 className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Previous trades</h2>
          {historyQuery.isLoading ? (
            <Card className="glass p-8 text-center text-sm text-muted-foreground">Loading closed trades…</Card>
          ) : historyQuery.error ? (
            <Card className="glass p-8 text-center text-sm text-rose-300">
              Couldn't load trade history — backend unreachable.
            </Card>
          ) : closedItems.length === 0 ? (
            <Card className="glass p-8 text-center text-sm text-muted-foreground">
              No closed trades yet for the current filters.
            </Card>
          ) : (
            <>
              {closedItems.map((it) => <ClosedTradeRow key={it._id} item={it} />)}
              <div className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
                <span>Page {historyPage}</span>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" disabled={historyPage <= 1 || historyQuery.isFetching}
                    onClick={() => setHistoryPage((p) => Math.max(1, p - 1))}>Previous</Button>
                  <Button size="sm" variant="outline"
                    disabled={historyQuery.isFetching || (closedItems.length < HISTORY_PAGE_SIZE && (historyQuery.data?.items.length ?? 0) < HISTORY_PAGE_SIZE)}
                    onClick={() => setHistoryPage((p) => p + 1)}>Next</Button>
                </div>
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
}

function PnlCard({ label, value, hint, positive }: { label: string; value: number; hint: string; positive: boolean }) {
  const Icon = positive ? TrendingUp : TrendingDown;
  return (
    <Card className={`glass p-4 ${positive ? "border-emerald-500/30" : "border-rose-500/30"}`}>
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{label}</span>
        <Icon className={`h-4 w-4 ${positive ? "text-emerald-400" : "text-rose-400"}`} />
      </div>
      <div className={`mt-1 font-display text-2xl font-bold tabular-nums ${positive ? "text-emerald-300" : "text-rose-300"}`}>
        {fmtSigned(value)}
      </div>
      <p className="mt-0.5 text-[11px] text-muted-foreground">{hint}</p>
    </Card>
  );
}

function StatCard({ icon, label, value, hint }: { icon: React.ReactNode; label: string; value: string; hint: string }) {
  return (
    <Card className="glass p-4">
      <div className="flex items-center justify-between text-muted-foreground">
        <span className="text-[10px] font-semibold uppercase tracking-widest">{label}</span>
        {icon}
      </div>
      <div className="mt-1 font-display text-2xl font-bold tabular-nums">{value}</div>
      <p className="mt-0.5 text-[11px] text-muted-foreground">{hint}</p>
    </Card>
  );
}

function PositionRow({ p, busy, onClose }: { p: DeltaPosition; busy: boolean; onClose: () => void }) {
  const pnl = Number(p.pnl) || 0;
  const pnlPct = Number(p.pnl_pct) || 0;
  const positive = pnl >= 0;
  const paper = p.execution_mode === "paper";
  return (
    <Card className="glass p-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display text-base font-bold">{p.coin_symbol}</span>
            <Badge
              variant="outline"
              className={p.position_side === "LONG"
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                : "border-rose-500/40 bg-rose-500/10 text-rose-300"}
            >
              {p.position_side}
            </Badge>
            <Badge variant="outline" className={paper
              ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
              : "border-primary/40 bg-primary/10 text-primary"}>
              {paper ? "Paper" : "Live"}
            </Badge>
            {p.leverage ? <Badge variant="outline">{p.leverage}×</Badge> : null}
          </div>
          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-0.5 text-[11px] text-muted-foreground tabular-nums">
            <span>Entry {fmtNum(p.entry_price, (p.entry_price ?? 0) < 1 ? 4 : 2)}</span>
            <span>Mark {fmtNum(p.current_price, (p.current_price ?? 0) < 1 ? 4 : 2)}</span>
            <span>SL {fmtNum(p.stop_loss, (p.stop_loss ?? 0) < 1 ? 4 : 2)}</span>
            <span>TP {fmtNum(p.take_profit, (p.take_profit ?? 0) < 1 ? 4 : 2)}</span>
            {p.size ? <span>Size {fmtUsd(p.size)}</span> : null}
          </div>
        </div>
        <div className={`text-right tabular-nums ${positive ? "text-emerald-300" : "text-rose-300"}`}>
          <div className="font-display text-lg font-bold">{fmtSigned(pnl)}</div>
          <div className="text-[11px]">{pnlPct.toFixed(2)}%</div>
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={onClose}
          disabled={busy}
          className="gap-1"
        >
          <X className="h-3.5 w-3.5" />
          {busy ? "Closing…" : "Close"}
        </Button>
      </div>
    </Card>
  );
}

function ClosedTradeRow({ item }: { item: SignalHistoryItem }) {
  const outcome = item.outcome;
  const isWin = outcome === "target_hit";
  const isLoss = outcome === "stop_hit";
  const tone = isWin ? "emerald" : isLoss ? "rose" : "amber";
  const outcomeLabel = outcome === "target_hit" ? "Target hit"
    : outcome === "stop_hit" ? "Stop hit"
    : outcome === "expired" ? "Expired"
    : outcome;
  const entry = Number(item.entry_price) || 0;
  const exit = isWin ? Number(item.take_profit) || 0 : isLoss ? Number(item.stop_loss) || 0 : 0;
  const pnlPct = entry > 0 && exit > 0
    ? ((item.position_side === "LONG" ? (exit - entry) : (entry - exit)) / entry) * 100 * (item.leverage || 1)
    : null;
  return (
    <Card className="glass p-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display text-base font-bold">{item.coin_symbol}</span>
            <Badge
              variant="outline"
              className={item.position_side === "LONG"
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                : "border-rose-500/40 bg-rose-500/10 text-rose-300"}
            >
              {item.position_side}
            </Badge>
            <Badge variant="outline" className={`border-${tone}-500/40 bg-${tone}-500/10 text-${tone}-300`}>
              {outcomeLabel}
            </Badge>
            {item.leverage ? <Badge variant="outline">{item.leverage}×</Badge> : null}
            {item.algo_name ? <Badge variant="outline" className="text-muted-foreground">{item.algo_name}</Badge> : null}
          </div>
          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-0.5 text-[11px] text-muted-foreground tabular-nums">
            <span>Entry {fmtNum(entry, entry < 1 ? 4 : 2)}</span>
            <span>SL {fmtNum(item.stop_loss, (item.stop_loss ?? 0) < 1 ? 4 : 2)}</span>
            <span>TP {fmtNum(item.take_profit, (item.take_profit ?? 0) < 1 ? 4 : 2)}</span>
            <span>Opened {new Date(item.created_at).toLocaleString()}</span>
          </div>
        </div>
        <div className={`text-right tabular-nums ${isWin ? "text-emerald-300" : isLoss ? "text-rose-300" : "text-muted-foreground"}`}>
          <div className="font-display text-lg font-bold">
            {pnlPct == null ? "—" : `${pnlPct >= 0 ? "+" : ""}${pnlPct.toFixed(2)}%`}
          </div>
          <div className="text-[11px]">{Math.round((item.confidence || 0) * 100)}% conf</div>
        </div>
      </div>
    </Card>
  );
}
