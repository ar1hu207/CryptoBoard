import React, { useMemo, useState, useEffect } from "react";
import { Menu, Bell, Settings, TrendingUp, TrendingDown, Clock, Gauge, Search, ChevronDown, AlertTriangle, Zap, GripHorizontal, LineChart, Activity } from "lucide-react";

// --- Mock helpers ---
const fmt = (n) => new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(n);
const coins = [
  { sym: "BTC", name: "Bitcoin", price: 64251.23, change1h: -0.8, change24h: 2.4, vol24h: 18.3 },
  { sym: "ETH", name: "Ethereum", price: 3211.4, change1h: 0.5, change24h: 1.2, vol24h: 12.7 },
  { sym: "SOL", name: "Solana", price: 167.09, change1h: 1.8, change24h: 5.1, vol24h: 9.2 },
  { sym: "BNB", name: "BNB", price: 593.22, change1h: -0.1, change24h: 0.9, vol24h: 6.8 },
  { sym: "ADA", name: "Cardano", price: 0.51, change1h: 0.2, change24h: 0.7, vol24h: 3.4 },
];

const HeatCell = ({ value }) => {
  const bg = value > 3 ? "bg-green-600" : value > 0 ? "bg-green-500/70" : value > -3 ? "bg-red-500/70" : "bg-red-700";
  return (
    <div className={`rounded-lg p-3 text-xs font-medium text-white ${bg} flex items-center justify-between`}> 
      <span>24h</span>
      <span>{value > 0 ? `+${value}%` : `${value}%`}</span>
    </div>
  );
};

const Tag = ({ up = true, children }) => (
  <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${up ? "bg-green-500/15 text-green-500" : "bg-red-500/15 text-red-500"}`}>
    {up ? <TrendingUp size={14}/> : <TrendingDown size={14}/>}{children}
  </span>
);

export default function CryptoDashboardUI(){
  const [selected, setSelected] = useState("BTCUSDT");
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Simulate sparkline data
  const spark = useMemo(() => Array.from({length: 48}, (_,i)=> 100 + Math.sin(i/3)*5 + (Math.random()-0.5)*2), []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Top bar */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-zinc-900/70 bg-zinc-900/60 border-b border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-xl hover:bg-zinc-800"><Menu/></button>
            <h1 className="text-lg md:text-xl font-semibold tracking-tight">Crypto Dashboard</h1>
            <span className="hidden md:inline text-xs text-zinc-400">MVP • React + Tailwind</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 bg-zinc-800/60 rounded-xl px-3 py-2">
              <Search size={16} className="text-zinc-400"/>
              <input className="bg-transparent outline-none text-sm placeholder:text-zinc-500" placeholder="Buscar símbolo (ex: BTCUSDT)"/>
            </div>
            <button className="p-2 rounded-xl hover:bg-zinc-800" onClick={()=>setAlertsOpen(v=>!v)}><Bell/></button>
            <button className="p-2 rounded-xl hover:bg-zinc-800" onClick={()=>setSettingsOpen(true)}><Settings/></button>
          </div>
        </div>
        {/* Ticker rail */}
        <div className="border-t border-zinc-800">
          <div className="mx-auto max-w-7xl overflow-x-auto px-2 py-2 whitespace-nowrap flex gap-2">
            {coins.map((c)=>{
              const up = c.change24h >= 0;
              return (
                <div key={c.sym} className="inline-flex items-center gap-3 rounded-2xl bg-zinc-800/60 px-3 py-2 hover:bg-zinc-800 cursor-pointer" onClick={()=>setSelected(`${c.sym}USDT`)}>
                  <div className="font-semibold">{c.sym}/USDT</div>
                  <div className="text-sm text-zinc-300">${fmt(c.price)}</div>
                  <Tag up={up}>{up?`+${c.change24h}%`:`${c.change24h}%`}</Tag>
                </div>
              );
            })}
          </div>
        </div>
      </header>

      {/* Body */}
      <main className="mx-auto max-w-7xl px-4 py-6 grid grid-cols-12 gap-5">
        {/* Sidebar */}
        <aside className="col-span-12 md:col-span-3 space-y-4">
          <section className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4">
            <h2 className="text-sm font-semibold text-zinc-300 mb-3">Watchlist</h2>
            <div className="space-y-2">
              {coins.map((c)=> (
                <button key={c.sym} onClick={()=>setSelected(`${c.sym}USDT`)} className={`w-full flex items-center justify-between rounded-xl px-3 py-2 hover:bg-zinc-800 ${selected.startsWith(c.sym) ? "bg-zinc-800" : ""}`}>
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-zinc-500"/>
                    <div className="text-sm">{c.sym}<span className="text-zinc-500">/USDT</span></div>
                  </div>
                  <div className="text-sm">${fmt(c.price)}</div>
                </button>
              ))}
            </div>
          </section>

          <section className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4">
            <h2 className="text-sm font-semibold text-zinc-300 mb-3">Filtros</h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between"><span>Intervalo</span>
                <select className="bg-zinc-800 rounded-lg px-2 py-1">
                  <option>1m</option>
                  <option>5m</option>
                  <option>15m</option>
                  <option>1h</option>
                </select>
              </div>
              <div className="flex items-center justify-between"><span>Velas</span>
                <div className="flex gap-2">
                  <button className="px-2 py-1 rounded-lg bg-zinc-800">ON</button>
                  <button className="px-2 py-1 rounded-lg bg-zinc-800/40">OFF</button>
                </div>
              </div>
              <div className="flex items-center justify-between"><span>EMAs</span>
                <div className="flex gap-2">
                  <label className="inline-flex items-center gap-1"><input type="checkbox" defaultChecked/>20</label>
                  <label className="inline-flex items-center gap-1"><input type="checkbox" defaultChecked/>50</label>
                </div>
              </div>
              <div className="flex items-center justify-between"><span>Alerta (%)</span>
                <input type="number" className="w-20 bg-zinc-800 rounded-lg px-2 py-1" placeholder="1.5"/>
              </div>
            </div>
          </section>

          <section className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4">
            <h2 className="text-sm font-semibold text-zinc-300 mb-3">Heatmap</h2>
            <div className="grid grid-cols-3 gap-2">
              {coins.map((c)=> (
                <div key={c.sym} className="bg-zinc-800/60 rounded-xl p-3">
                  <div className="text-xs text-zinc-400 mb-1">{c.sym}</div>
                  <HeatCell value={c.change24h}/>
                </div>
              ))}
            </div>
          </section>
        </aside>

        {/* Main content */}
        <section className="col-span-12 md:col-span-9 space-y-4">
          {/* Chart card */}
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <LineChart size={18} className="text-zinc-400"/>
                <h2 className="text-sm font-semibold text-zinc-300">{selected} • Gráfico</h2>
              </div>
              <div className="text-xs text-zinc-400">EMA20 • EMA50 • Velas</div>
            </div>
            {/* Placeholder chart */}
            <div className="h-72 rounded-xl bg-gradient-to-b from-zinc-800/60 to-zinc-900 flex items-end gap-1 p-3">
              {spark.map((v,i)=> (
                <div key={i} style={{height: `${v}%`}} className="w-1 bg-zinc-600 rounded-t"/>
              ))}
            </div>
          </div>

          {/* Stats row */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-zinc-300 text-sm font-semibold mb-2"><Activity size={16}/> Tendência</div>
              <div className="flex items-center gap-2 text-sm"><Tag up>Acima da EMA50</Tag><span className="text-zinc-400">Força moderada</span></div>
            </div>
            <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-zinc-300 text-sm font-semibold mb-2"><Gauge size={16}/> Volatilidade (24h)</div>
              <div className="text-2xl font-semibold">1.8%</div>
              <div className="text-xs text-zinc-400">Desvio-padrão baseado em variação minuto a minuto</div>
            </div>
            <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-zinc-300 text-sm font-semibold mb-2"><Clock size={16}/> Range do dia</div>
              <div className="text-sm">Máx: $64,990 • Mín: $62,410</div>
              <div className="text-xs text-zinc-400">Atualiza a cada 5s (mock)</div>
            </div>
          </div>

          {/* Alerts & feed */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-zinc-300 text-sm font-semibold"><AlertTriangle size={16}/> Alertas</div>
                <button className="text-xs px-2 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700" onClick={()=>setAlertsOpen(true)}>Ver todos</button>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center justify-between"><span>BTCUSDT caiu 1.5% em 10min</span><span className="text-red-400">há 2m</span></li>
                <li className="flex items-center justify-between"><span>SOLUSDT rompeu EMA50</span><span className="text-green-400">há 7m</span></li>
                <li className="flex items-center justify-between"><span>ETHUSDT +3% no dia</span><span className="text-green-400">há 15m</span></li>
              </ul>
            </div>
            <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-zinc-300 text-sm font-semibold mb-2"><GripHorizontal size={16}/> Ordens Rápidas (mock)</div>
              <div className="grid grid-cols-2 gap-2">
                <button className="rounded-xl bg-green-500/15 text-green-400 py-3 font-semibold hover:bg-green-500/25">Comprar 25%</button>
                <button className="rounded-xl bg-red-500/15 text-red-400 py-3 font-semibold hover:bg-red-500/25">Vender 25%</button>
                <button className="rounded-xl bg-green-500/15 text-green-400 py-3 font-semibold hover:bg-green-500/25">Comprar 50%</button>
                <button className="rounded-xl bg-red-500/15 text-red-400 py-3 font-semibold hover:bg-red-500/25">Vender 50%</button>
              </div>
              <p className="text-xs text-zinc-500 mt-2">*Apenas UI para portfolio. Sem execução real.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Alerts drawer */}
      {alertsOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex">
          <div className="ml-auto h-full w-full max-w-md bg-zinc-900 border-l border-zinc-800 p-5 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-zinc-300 text-sm font-semibold"><AlertTriangle size={16}/> Alertas</div>
              <button className="text-sm px-2 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700" onClick={()=>setAlertsOpen(false)}>Fechar</button>
            </div>
            <div className="space-y-3 text-sm">
              {Array.from({length: 12}).map((_,i)=> (
                <div key={i} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3 flex items-center justify-between">
                  <div className="flex items-center gap-2"><AlertTriangle size={16} className="text-amber-400"/><span>BTCUSDT variação -1.{i}% em 10m</span></div>
                  <span className="text-zinc-500">{i+2}m</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Settings modal */}
      {settingsOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 grid place-items-center p-4">
          <div className="w-full max-w-lg rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-zinc-300 text-sm font-semibold"><Settings size={16}/> Configurações</div>
              <button className="text-sm px-2 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700" onClick={()=>setSettingsOpen(false)}>Fechar</button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <label className="space-y-1"><span className="text-zinc-400">Tema</span>
                <select className="w-full bg-zinc-800 rounded-lg px-2 py-2"><option>Dark</option><option>Light</option></select>
              </label>
              <label className="space-y-1"><span className="text-zinc-400">Moeda</span>
                <select className="w-full bg-zinc-800 rounded-lg px-2 py-2"><option>USDT</option><option>BRL</option><option>USD</option></select>
              </label>
              <label className="space-y-1 col-span-2"><span className="text-zinc-400">Webhook (Telegram/Discord)</span>
                <input className="w-full bg-zinc-800 rounded-lg px-3 py-2" placeholder="https://"/>
              </label>
              <label className="space-y-1 col-span-2"><span className="text-zinc-400">Regras de alerta</span>
                <textarea className="w-full bg-zinc-800 rounded-lg px-3 py-2" rows={3} placeholder="Ex: ALERT IF change_10m <= -1.5%; EMA20_cross EMA50"/>
              </label>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button className="px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-sm">Cancelar</button>
              <button className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-sm font-semibold">Salvar</button>
            </div>
          </div>
        </div>
      )}

      <footer className="mx-auto max-w-7xl px-4 py-8 text-center text-xs text-zinc-500">
        Feito para portfolio • Sem execução real de ordens • Conectável ao FastAPI
      </footer>
    </div>
  );
}
