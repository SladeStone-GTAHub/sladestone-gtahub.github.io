<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#080406">
<title>GTAHUB | Blood Moon — Panel de datos</title>
<link rel="icon" type="image/png" href="favicon.png">
<style>
:root{
  color-scheme:dark;
  --bg:#070305;
  --panel:rgba(19,9,14,.76);
  --panel-solid:#12080c;
  --surface:rgba(255,255,255,.03);
  --surface-hover:rgba(255,255,255,.06);
  --line:rgba(255,255,255,.09);
  --line-strong:rgba(255,255,255,.16);
  --text:#f9f5fc;
  --muted:#9f93a3;
  --accent:#e5192e;
  --accent-bright:#ff3b4e;
  --accent-soft:#ff9aa2;
  --silver:#d6dbe5;
  --green:#7cf59b;
  --amber:#f5be58;
  --discord:#5865f2;
  font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;
}
*{box-sizing:border-box}
html,body{margin:0;min-height:100%;background:var(--bg);color:var(--text);-webkit-font-smoothing:antialiased}
body{
  background:
    radial-gradient(circle at 14% 4%,rgba(229,25,46,.22),transparent 36%),
    radial-gradient(circle at 86% 12%,rgba(140,20,38,.14),transparent 34%),
    radial-gradient(circle at 85% 92%,rgba(214,219,229,.08),transparent 38%),
    linear-gradient(160deg,#070305 0%,#0f060a 52%,#060304 100%);
  min-height:100vh;
  padding:28px 32px 60px;
  line-height:1.45;
  overflow-x:hidden;
}
body:before{
  content:"";
  position:fixed;
  inset:0;
  pointer-events:none;
  opacity:.35;
  background-image:radial-gradient(rgba(255,255,255,.06) 1px,transparent 1px);
  background-size:26px 26px;
  mask-image:linear-gradient(to bottom,black,transparent 82%);
}
button,input,select{font:inherit}
button{cursor:pointer}
:focus-visible{outline:2px solid var(--accent-bright);outline-offset:2px}
[hidden]{display:none!important}

.app{width:min(1380px,100%);margin:0 auto;position:relative;z-index:1}

/* ===== Topbar ===== */
.topbar{
  display:flex;
  align-items:center;
  justify-content:space-between;
  flex-wrap:wrap;
  gap:16px 20px;
  margin-bottom:24px;
  padding:14px 20px;
  border:1px solid var(--line);
  border-radius:20px;
  background:rgba(14,7,11,.72);
  backdrop-filter:blur(16px);
  box-shadow:0 16px 40px rgba(0,0,0,.35);
}
.brand{display:flex;align-items:center;gap:15px;min-width:0}
.brand-logo{
  width:56px;
  height:56px;
  object-fit:contain;
  flex:none;
  filter:drop-shadow(0 6px 18px rgba(229,25,46,.42));
}
.brand-kicker{
  display:inline-flex;
  align-items:center;
  gap:6px;
  color:var(--accent-soft);
  font-size:10px;
  font-weight:800;
  letter-spacing:.22em;
  text-transform:uppercase;
}
.brand-title{margin-top:3px;font-size:19px;font-weight:900;letter-spacing:.03em;text-transform:uppercase}

.topbar-right{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-left:auto}
.hub-clock{
  min-width:210px;
  padding:10px 16px;
  border:1px solid rgba(229,25,46,.28);
  border-radius:14px;
  background:linear-gradient(135deg,rgba(229,25,46,.12),rgba(255,255,255,.02)),rgba(9,4,7,.85);
  text-align:right;
}
.hub-clock-label{
  display:flex;
  align-items:center;
  justify-content:flex-end;
  gap:7px;
  color:var(--accent-soft);
  font-size:9px;
  font-weight:900;
  letter-spacing:.16em;
  text-transform:uppercase;
}
.hub-clock-label .live-dot{width:6px;height:6px}
.hub-clock-time{
  margin-top:2px;
  color:#fff;
  font-size:23px;
  font-weight:900;
  line-height:1.1;
  letter-spacing:.04em;
  font-variant-numeric:tabular-nums;
  text-shadow:0 0 20px rgba(229,25,46,.3);
}

.current-user{
  display:flex;
  align-items:center;
  gap:11px;
  padding:9px 14px;
  border:1px solid var(--line-strong);
  border-radius:14px;
  background:rgba(255,255,255,.03);
  min-width:0;
}
.current-user img,.current-user-avatar{
  width:36px;
  height:36px;
  border-radius:50%;
  object-fit:cover;
  background:#2a1519;
  border:1.5px solid rgba(229,25,46,.55);
  flex:none;
}
.current-user-meta{min-width:0}
.current-user-name{font-size:12px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:160px}
.current-user-rank{margin-top:2px;color:var(--accent-soft);font-size:10px;font-weight:800;letter-spacing:.1em;text-transform:uppercase}
.auth-button{
  border:1px solid rgba(229,25,46,.45);
  border-radius:10px;
  padding:8px 13px;
  background:linear-gradient(135deg,rgba(229,25,46,.22),rgba(229,25,46,.1));
  color:#fff;
  font-size:11px;
  font-weight:800;
  white-space:nowrap;
  transition:all .18s ease;
}
.auth-button:hover{background:rgba(229,25,46,.32);border-color:var(--accent-bright);transform:translateY(-1px)}

/* ===== Workspace con Panel de Miembros arriba a la derecha ===== */
.workspace{
  display:grid;
  grid-template-columns:minmax(0,1fr) 365px;
  gap:26px;
  align-items:start;
}
.workspace-main{min-width:0}

/* ===== Hero ===== */
.hero{padding:4px 2px 22px}
.hero-eyebrow{
  display:inline-flex;
  align-items:center;
  gap:8px;
  padding:5px 12px;
  border-radius:999px;
  border:1px solid rgba(229,25,46,.28);
  background:rgba(229,25,46,.08);
  color:var(--accent-soft);
  font-weight:800;
  font-size:11px;
  letter-spacing:.18em;
  text-transform:uppercase;
}
.live-dot{height:7px;width:7px;border-radius:50%;background:var(--accent-bright);box-shadow:0 0 12px var(--accent-bright)}
h1{font-size:clamp(30px,3.6vw,44px);line-height:1.03;margin:14px 0 10px;font-weight:950;letter-spacing:-.035em;text-transform:uppercase}
h1 span{
  background:linear-gradient(110deg,#ff4759 0%,#e5192e 60%,#ff8c96 100%);
  -webkit-background-clip:text;
  background-clip:text;
  color:transparent;
}
.hero p{margin:0;color:var(--muted);font-size:14.5px;line-height:1.55;max-width:62ch}

/* ===== Tabs ===== */
.tabs{
  display:inline-flex;
  flex-wrap:wrap;
  gap:6px;
  padding:6px;
  background:rgba(12,6,9,.82);
  backdrop-filter:blur(12px);
  border:1px solid var(--line-strong);
  border-radius:16px;
  margin:0 0 18px;
  box-shadow:0 12px 30px rgba(0,0,0,.28);
}
.tab{
  display:flex;
  align-items:center;
  gap:9px;
  border:1px solid transparent;
  border-radius:11px;
  padding:11px 18px;
  background:transparent;
  color:var(--muted);
  font-weight:800;
  font-size:12.5px;
  letter-spacing:.04em;
  text-transform:uppercase;
  transition:all .18s ease;
  white-space:nowrap;
}
.tab svg{width:17px;height:17px;flex:none}
.tab:hover{color:var(--text);background:rgba(255,255,255,.05)}
.tab.active{
  color:#fff;
  background:linear-gradient(120deg,rgba(229,25,46,.28),rgba(229,25,46,.1));
  border-color:rgba(229,25,46,.45);
  box-shadow:0 4px 16px rgba(229,25,46,.16),inset 0 1px 0 rgba(255,255,255,.1);
}
.tab.active svg{color:var(--accent-bright)}

/* ===== Paneles ===== */
.panel,.members-panel{
  border:1px solid var(--line-strong);
  border-radius:22px;
  background:linear-gradient(155deg,rgba(22,10,16,.88),rgba(11,5,8,.92));
  backdrop-filter:blur(18px);
  box-shadow:0 24px 64px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.06);
  overflow:hidden;
}
.panel-head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:16px;
  padding:22px 28px 18px;
  border-bottom:1px solid var(--line);
  background:linear-gradient(90deg,rgba(229,25,46,.08),transparent 65%);
}
.section-title{display:flex;align-items:center;gap:14px;min-width:0}
.section-icon{
  width:42px;
  height:42px;
  display:grid;
  place-items:center;
  border-radius:13px;
  background:linear-gradient(145deg,rgba(229,25,46,.2),rgba(229,25,46,.06));
  border:1px solid rgba(229,25,46,.3);
  font-size:19px;
  flex:none;
}
.section-title h2{font-size:17px;margin:0;font-weight:900;letter-spacing:.06em;text-transform:uppercase}
.section-title p{font-size:12.5px;color:var(--muted);margin:3px 0 0}
.edit-tag{
  color:var(--silver);
  font-size:10.5px;
  font-weight:800;
  letter-spacing:.11em;
  text-transform:uppercase;
  border:1px solid rgba(255,255,255,.14);
  background:rgba(255,255,255,.04);
  border-radius:999px;
  padding:6px 12px;
  white-space:nowrap;
}
.panel-body{padding:24px 28px 28px}

/* ===== Tabla de Precios ===== */
.legend{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px}
.legend span{
  display:inline-flex;
  align-items:center;
  gap:7px;
  padding:6px 12px;
  border:1px solid var(--line);
  background:var(--surface);
  border-radius:999px;
  color:#dfd6e4;
  font-size:11.5px;
  font-weight:800;
  letter-spacing:.04em;
}
.table-wrap{overflow-x:auto;border:1px solid var(--line);border-radius:16px;background:rgba(0,0,0,.18)}
table{width:100%;border-collapse:collapse;min-width:460px}
thead th{
  font-size:10.5px;
  letter-spacing:.15em;
  text-transform:uppercase;
  color:var(--muted);
  text-align:left;
  padding:14px 20px;
  background:rgba(255,255,255,.03);
  border-bottom:1px solid var(--line);
}
thead th:not(:first-child){text-align:right}
tbody td{padding:11px 20px;border-bottom:1px solid rgba(255,255,255,.055);font-size:14.5px;transition:background .15s}
tbody tr:last-child td{border-bottom:0}
tbody tr:hover{background:rgba(229,25,46,.05)}
.item-name{display:flex;align-items:center;gap:12px;font-weight:700}
.item-emoji{
  width:32px;
  height:32px;
  display:grid;
  place-items:center;
  border-radius:10px;
  background:rgba(255,255,255,.05);
  border:1px solid rgba(255,255,255,.06);
  font-size:17px;
  flex:none;
}
.price-cell{text-align:right}
.price-value{
  display:inline-block;
  min-width:88px;
  text-align:right;
  border:1px solid rgba(255,255,255,.07);
  background:rgba(255,255,255,.035);
  color:#fff;
  font-weight:800;
  font-size:14px;
  font-variant-numeric:tabular-nums;
  border-radius:9px;
  padding:7px 12px;
  white-space:nowrap;
  user-select:text;
}

/* ===== Recuento de Planos ===== */
.plan-toolbar{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:18px}
.plan-toolbar-left{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.plan-toolbar-right{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.location-select-wrap{display:flex;align-items:center;gap:10px;color:var(--muted);font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
select{
  appearance:none;
  min-width:210px;
  border:1px solid var(--line-strong);
  border-radius:11px;
  color:var(--text);
  background:#170c11;
  padding:10px 36px 10px 14px;
  font-weight:800;
  font-size:13px;
  outline:none;
  transition:border-color .16s;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23ff9aa2' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat:no-repeat;
  background-position:right 12px center;
}
select:focus,select:hover{border-color:rgba(229,25,46,.65)}
.btn-clear-plans{
  display:inline-flex;
  align-items:center;
  gap:6px;
  border:1px solid rgba(255,107,122,.32);
  background:rgba(229,25,46,.1);
  color:#ffb4bc;
  border-radius:10px;
  padding:8px 13px;
  font-size:11px;
  font-weight:800;
  letter-spacing:.05em;
  text-transform:uppercase;
  transition:all .16s ease;
}
.btn-clear-plans:hover{
  background:rgba(229,25,46,.22);
  border-color:rgba(255,107,122,.6);
  color:#fff;
  transform:translateY(-1px);
}
.plan-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(285px,1fr));gap:11px}
.plan-row{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  padding:12px 15px;
  border:1px solid var(--line);
  border-radius:13px;
  background:var(--surface);
  min-width:0;
  transition:all .16s ease;
}
.plan-row:hover{background:var(--surface-hover);border-color:var(--line-strong)}
.plan-name{font-size:13.5px;font-weight:700;line-height:1.35;min-width:0}
.count-wrap{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:11.5px;flex:none}
.count-input{
  width:68px;
  text-align:center;
  border:1px solid rgba(255,255,255,.16);
  background:rgba(0,0,0,.28);
  color:#fff;
  border-radius:9px;
  padding:7px 6px;
  font-size:14.5px;
  font-weight:800;
  outline:none;
  font-variant-numeric:tabular-nums;
  transition:all .16s ease;
}
.count-input::placeholder{color:rgba(255,255,255,.28)}
.count-input:focus{border-color:var(--accent-bright);background:rgba(229,25,46,.08);box-shadow:0 0 0 3px rgba(229,25,46,.16)}

/* ===== Calendario de actividades: SOLO GRUPOS ===== */
.gm-toolbar-top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px}
.gm-clock{display:flex;align-items:center;gap:10px;padding:10px 14px;border:1px solid rgba(229,25,46,.25);border-radius:13px;background:rgba(0,0,0,.23);min-width:190px}
.gm-clock-icon{font-size:17px}
.gm-clock-time{font-size:19px;font-weight:900;letter-spacing:.045em;font-variant-numeric:tabular-nums;line-height:1.15}
.gm-clock-day{margin-top:2px;color:var(--muted);font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.1em}
.gm-time-toggle{display:flex;gap:6px;padding:5px;border:1px solid var(--line-strong);border-radius:12px;background:rgba(0,0,0,.22)}
.gm-time-btn{display:inline-flex;align-items:center;gap:7px;border:1px solid transparent;border-radius:8px;padding:8px 12px;background:transparent;color:var(--muted);font-size:11px;font-weight:850;letter-spacing:.04em;text-transform:uppercase;transition:all .16s}
.gm-time-btn.active{color:#fff;border-color:rgba(229,25,46,.42);background:rgba(229,25,46,.18);box-shadow:inset 0 1px 0 rgba(255,255,255,.08)}
.gm-time-btn:hover{color:#fff;background:rgba(255,255,255,.06)}
.gm-time-zone{color:var(--accent-soft);font-size:9px;font-weight:900}
.gm-controls{display:flex;align-items:center;justify-content:space-between;gap:11px;flex-wrap:wrap;margin-bottom:16px}
.gm-filters{display:flex;align-items:center;gap:9px;flex:1;min-width:0;flex-wrap:wrap}
.gm-search-wrap{position:relative;flex:1 1 230px;min-width:190px}
.gm-search-icon{position:absolute;left:13px;top:50%;transform:translateY(-50%);font-size:13px;color:var(--accent-soft);pointer-events:none}
.gm-search{width:100%;min-width:0;border:1px solid var(--line-strong);border-radius:11px;background:rgba(0,0,0,.28);color:#fff;padding:10px 13px 10px 36px;font-size:12.5px;outline:none;transition:border-color .16s,box-shadow .16s}
.gm-search::placeholder{color:var(--muted)}
.gm-search:focus{border-color:var(--accent-bright);box-shadow:0 0 0 3px rgba(229,25,46,.14)}
.gm-select{min-width:155px;max-width:210px;border:1px solid var(--line-strong);border-radius:11px;background-color:#170c11;color:#fff;padding:10px 32px 10px 12px;font-size:11px;font-weight:800}
.gm-view-toggle{display:flex;gap:5px;padding:4px;border:1px solid var(--line-strong);border-radius:11px;background:rgba(0,0,0,.22);flex:none}
.gm-view-btn{border:1px solid transparent;border-radius:8px;padding:8px 11px;background:transparent;color:var(--muted);font-size:10.5px;font-weight:900;text-transform:uppercase;letter-spacing:.04em}
.gm-view-btn.active{color:#fff;border-color:rgba(229,25,46,.4);background:rgba(229,25,46,.17)}
.gm-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}
.gm-card{display:flex;flex-direction:column;min-width:0;overflow:hidden;border:1px solid var(--line);border-radius:16px;background:linear-gradient(155deg,rgba(255,255,255,.045),rgba(0,0,0,.2));box-shadow:0 12px 28px rgba(0,0,0,.2);cursor:pointer;transition:transform .17s,border-color .17s,background .17s}
.gm-card:hover{transform:translateY(-3px);border-color:rgba(229,25,46,.48);background:linear-gradient(155deg,rgba(229,25,46,.08),rgba(0,0,0,.25))}
.gm-banner{height:158px;position:relative;overflow:hidden;background:#13090d}
.gm-banner img{width:100%;height:100%;display:block;object-fit:cover;transition:transform .35s}
.gm-card:hover .gm-banner img{transform:scale(1.035)}
.gm-banner:after{content:"";position:absolute;inset:35% 0 0;background:linear-gradient(180deg,transparent,rgba(5,2,4,.86));pointer-events:none}
.gm-status{position:absolute;z-index:1;left:10px;top:10px;display:inline-flex;align-items:center;gap:6px;max-width:calc(100% - 20px);padding:6px 9px;border:1px solid rgba(255,255,255,.16);border-radius:999px;background:rgba(8,4,7,.82);backdrop-filter:blur(8px);font-size:9px;font-weight:950;letter-spacing:.055em;text-transform:uppercase;color:#f0eaf2}
.gm-status.active{color:#8af6ac;border-color:rgba(124,245,155,.32);background:rgba(8,38,20,.86)}
.gm-status.today{color:#ffd18a;border-color:rgba(245,190,88,.3)}
.gm-banner-name{position:absolute;z-index:1;left:13px;right:12px;bottom:12px;color:#fff;font-size:14px;font-weight:950;line-height:1.24;text-shadow:0 2px 8px rgba(0,0,0,.8)}
.gm-card-body{display:flex;flex:1;flex-direction:column;gap:10px;padding:13px}
.gm-card-topline{display:flex;align-items:center;justify-content:space-between;gap:8px}
.gm-points{display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border:1px solid rgba(229,25,46,.32);border-radius:8px;background:rgba(229,25,46,.13);color:#ffb2bb;font-size:10px;font-weight:950;white-space:nowrap}
.gm-details-hint{color:var(--muted);font-size:9px;font-weight:850;text-transform:uppercase;letter-spacing:.05em;white-space:nowrap}
.gm-schedule{display:flex;flex-direction:column;gap:7px;margin-top:auto;padding:10px;border:1px solid rgba(255,255,255,.07);border-radius:10px;background:rgba(0,0,0,.22)}
.gm-schedule-row{display:grid;grid-template-columns:61px minmax(0,1fr);align-items:start;gap:8px}
.gm-schedule-label{padding-top:3px;color:var(--muted);font-size:9px;font-weight:900;letter-spacing:.08em;text-transform:uppercase}
.gm-schedule-values{display:flex;justify-content:flex-end;flex-wrap:wrap;gap:4px}
.gm-time-pill{display:inline-flex;padding:3px 6px;border:1px solid rgba(255,255,255,.09);border-radius:6px;background:rgba(255,255,255,.045);color:#e9e0eb;font-family:Consolas,monospace;font-size:10px;font-weight:850;white-space:nowrap}
.gm-time-pill.current{border-color:rgba(124,245,155,.33);background:rgba(124,245,155,.1);color:var(--green)}
.gm-days{color:#ded4e1;font-size:10px;font-weight:750;text-align:right;line-height:1.4}
.gm-empty{padding:54px 20px;border:1px dashed var(--line-strong);border-radius:15px;text-align:center;color:var(--muted);font-size:12px}
.gm-empty strong{display:block;margin-bottom:6px;color:#f2e8f3;font-size:14px}
.gm-table-wrap{overflow-x:auto;border:1px solid var(--line);border-radius:15px;background:rgba(0,0,0,.18)}
.gm-table{width:100%;min-width:780px;border-collapse:collapse;text-align:left;font-size:11px}
.gm-table th{padding:13px 12px;border-bottom:1px solid var(--line);background:rgba(229,25,46,.075);color:var(--accent-soft);font-size:9px;font-weight:950;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap}
.gm-table td{padding:10px 12px;border-bottom:1px solid rgba(255,255,255,.055);vertical-align:middle;color:#e5dce8}
.gm-table tr:last-child td{border-bottom:0}
.gm-table tbody tr{cursor:pointer;transition:background .15s}
.gm-table tbody tr:hover{background:rgba(229,25,46,.075)}
.gm-table tr.gm-row-active{background:rgba(124,245,155,.045)}
.gm-table-img{width:55px;height:38px;display:block;object-fit:cover;border-radius:7px;border:1px solid var(--line)}
.gm-table-name{color:#fff;font-weight:900}
.gm-table-status{display:inline-flex;max-width:160px;padding:5px 7px;border:1px solid var(--line);border-radius:7px;font-size:9px;font-weight:900;white-space:nowrap}
.gm-table-status.active{color:var(--green);border-color:rgba(124,245,155,.25)}
.gm-table-points{color:#ffb2bb;font-weight:950;white-space:nowrap}
.gm-modal-backdrop{position:fixed;inset:0;z-index:1000;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(0,0,0,.78);backdrop-filter:blur(8px)}
.gm-modal-backdrop.open{display:flex}
.gm-modal{position:relative;width:min(650px,100%);max-height:88vh;overflow:auto;padding:21px;border:1px solid rgba(229,25,46,.35);border-radius:19px;background:linear-gradient(155deg,#1a0b11,#090407);box-shadow:0 25px 80px rgba(0,0,0,.65)}
.gm-modal-close{position:absolute;z-index:3;top:12px;right:12px;width:34px;height:34px;border:1px solid rgba(255,255,255,.18);border-radius:9px;background:rgba(8,4,7,.86);color:#fff;font-size:18px}
.gm-modal-image{width:100%;height:190px;display:block;object-fit:cover;margin-bottom:14px;border:1px solid var(--line);border-radius:12px;background:#10070b}
.gm-modal-title{margin:0 42px 7px 0;color:#fff;font-size:22px;font-weight:950;line-height:1.18}
.gm-modal-desc{margin:0 0 15px;color:#d6cbd9;font-size:12.5px;line-height:1.6}
.gm-modal-section{margin-top:14px}
.gm-modal-section h4{margin:0 0 8px;color:var(--accent-soft);font-size:10px;font-weight:950;letter-spacing:.13em;text-transform:uppercase}
.gm-modal-req{padding:11px 12px;border:1px dashed rgba(245,190,88,.33);border-radius:10px;background:rgba(245,190,88,.06);color:#f7dca7;font-size:12px;line-height:1.5}
.gm-loot-grid{display:flex;flex-wrap:wrap;gap:7px}
.gm-loot-item{padding:6px 9px;border:1px solid var(--line);border-radius:8px;background:rgba(255,255,255,.04);color:#e6dce8;font-size:10.5px}
.gm-modal-schedule{padding:11px;border:1px solid var(--line);border-radius:11px;background:rgba(0,0,0,.2)}
.gm-modal-schedule .gm-schedule-row+.gm-schedule-row{margin-top:9px}
.gm-source-note{margin-top:17px;padding-top:13px;border-top:1px solid var(--line);color:#948797;font-size:10px;line-height:1.5}
@media(max-width:1100px){.gm-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:700px){.gm-grid{grid-template-columns:1fr 1fr}.gm-controls{align-items:stretch}.gm-filters{flex-basis:100%}.gm-view-toggle{margin-left:auto}.gm-modal{padding:16px}.gm-modal-image{height:160px}}
@media(max-width:560px){.gm-toolbar-top{align-items:stretch}.gm-clock{flex:1}.gm-time-toggle{width:100%}.gm-time-btn{flex:1;justify-content:center;padding:8px 6px}.gm-grid{grid-template-columns:1fr}.gm-filters{display:grid;grid-template-columns:1fr}.gm-search-wrap{min-width:0}.gm-select{width:100%;max-width:none}.gm-view-toggle{width:100%;margin:0}.gm-view-btn{flex:1}}
/* ===== Botones y Pie de Panel ===== */
.actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}
.actions+.actions{margin-top:10px}
.btn{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:8px;
  min-height:42px;
  border:1px solid var(--line-strong);
  border-radius:12px;
  padding:10px 18px;
  background:rgba(255,255,255,.045);
  color:var(--text);
  font-size:12.5px;
  font-weight:800;
  letter-spacing:.04em;
  text-transform:uppercase;
  transition:all .18s ease;
}
.btn:hover{transform:translateY(-1px);border-color:rgba(255,255,255,.32);background:rgba(255,255,255,.09)}
.btn.primary{
  background:linear-gradient(120deg,#b81120,#e5192e);
  border-color:rgba(255,255,255,.12);
  color:#fff;
  box-shadow:0 8px 24px rgba(229,25,46,.28);
}
.btn.primary:hover{filter:brightness(1.08);box-shadow:0 10px 28px rgba(229,25,46,.38)}
.btn.secondary{color:var(--silver);border-color:rgba(214,219,229,.22);background:rgba(214,219,229,.06)}
.btn.webhook{color:#d5dcff;border-color:rgba(88,101,242,.45);background:rgba(88,101,242,.16)}
.btn.webhook:hover{background:rgba(88,101,242,.28);border-color:rgba(121,134,255,.65)}
.btn.webhook:before{
  content:"";
  width:15px;
  height:15px;
  background:currentColor;
  -webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m22 2-7 20-4-9-9-4Z'/%3E%3Cpath d='M22 2 11 13'/%3E%3C/svg%3E") center/contain no-repeat;
  mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m22 2-7 20-4-9-9-4Z'/%3E%3Cpath d='M22 2 11 13'/%3E%3C/svg%3E") center/contain no-repeat;
}
.btn:disabled{opacity:.5;cursor:wait;transform:none}
.btn svg{width:15px;height:15px;flex:none}

.modified{
  display:flex;
  align-items:flex-start;
  gap:12px;
  margin-top:20px;
  padding:14px 16px;
  border:1px solid var(--line);
  border-radius:14px;
  background:rgba(0,0,0,.22);
}
.modified .clock{font-size:17px;line-height:1.2}
.modified-label{font-size:10px;color:var(--muted);font-weight:800;letter-spacing:.15em;text-transform:uppercase;margin-bottom:3px}
.modified-value{font-size:13px;font-weight:750;line-height:1.45;color:#ebe1ed;font-variant-numeric:tabular-nums}
.hub-note{color:var(--silver);font-size:10px;font-weight:800;letter-spacing:.11em;text-transform:uppercase;margin-top:3px;opacity:.75}
.status{min-height:20px;margin-top:12px;color:var(--green);font-size:13px;font-weight:700;opacity:0;transition:opacity .2s}
.status.show{opacity:1}
.status.error{color:#ff9a9a}

/* ===== Panel Lateral de Miembros (Subido arriba) ===== */
.members-panel{position:sticky;top:20px;margin-top:0}
.members-head{padding:20px 20px 15px;border-bottom:1px solid var(--line);background:linear-gradient(90deg,rgba(229,25,46,.1),transparent 78%)}
.members-head-top{display:flex;justify-content:space-between;align-items:center;gap:10px}
.members-heading{display:flex;align-items:center;gap:10px;font-size:15px;font-weight:900;letter-spacing:.07em;text-transform:uppercase}
.members-heading .section-icon{width:36px;height:36px;font-size:16px;border-radius:11px}
.members-count{
  font-size:10px;
  font-weight:900;
  color:var(--green);
  border:1px solid rgba(124,245,155,.28);
  background:rgba(124,245,155,.09);
  border-radius:999px;
  padding:5px 10px;
  white-space:nowrap;
  letter-spacing:.05em;
}
.members-summary{display:flex;justify-content:space-between;gap:8px;margin-top:11px;color:var(--muted);font-size:12px;font-weight:700}
.members-summary strong{color:#fff;font-variant-numeric:tabular-nums}
.members-toolbar{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:11px 18px;border-bottom:1px solid var(--line)}
.members-connection{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:11px;font-weight:750;min-width:0}
.connection-dot{width:8px;height:8px;border-radius:50%;background:#8b7d91;flex:none}
.connection-dot.ok{background:var(--green);box-shadow:0 0 10px rgba(124,245,155,.6)}
.connection-dot.error{background:#ff7777;box-shadow:0 0 10px rgba(255,119,119,.4)}
.refresh-members{
  border:1px solid var(--line-strong);
  background:var(--surface);
  color:#eee4f0;
  border-radius:9px;
  padding:6px 10px;
  font-size:11px;
  font-weight:800;
  white-space:nowrap;
  transition:all .16s;
}
.refresh-members:hover{border-color:rgba(229,25,46,.55);background:rgba(229,25,46,.12);color:#fff}
.only-online{display:flex;align-items:center;gap:8px;padding:11px 18px 4px;color:var(--muted);font-size:12px;font-weight:650;cursor:pointer}
.only-online input{accent-color:var(--accent);width:15px;height:15px}
.members-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:10px 18px 8px}
.members-actions .btn{min-height:38px;padding:8px 10px;font-size:11px;border-radius:10px}

.members-list{
  padding:8px 16px 16px;
  display:flex;
  flex-direction:column;
  gap:8px;
  min-height:240px;
  max-height:min(680px,calc(100vh - 300px));
  overflow:auto;
}
.rank-group{display:flex;flex-direction:column;gap:6px}
.rank-group-title{
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:10px 6px 3px;
  color:var(--accent-soft);
  font-size:10px;
  font-weight:900;
  letter-spacing:.15em;
  text-transform:uppercase;
}
.rank-group-title span:last-child{color:var(--muted)}
.member-card{
  display:flex;
  align-items:center;
  gap:12px;
  padding:10px 12px;
  border:1px solid var(--line);
  border-radius:13px;
  background:var(--surface);
  min-width:0;
  transition:all .16s ease;
}
.member-card:hover{background:var(--surface-hover);border-color:var(--line-strong);transform:translateX(2px)}
.member-avatar{width:42px;height:42px;border-radius:50%;object-fit:cover;flex:none;border:1.5px solid rgba(229,25,46,.42);background:#2a1519}
.member-avatar-fallback{
  width:42px;
  height:42px;
  border-radius:50%;
  display:grid;
  place-items:center;
  flex:none;
  border:1.5px solid rgba(229,25,46,.42);
  background:linear-gradient(145deg,rgba(229,25,46,.24),rgba(255,255,255,.06));
  font-size:14px;
  font-weight:900;
  color:#ffe1e3;
}
.member-info{min-width:0;flex:1}
.member-display{font-size:13px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#fff}
.member-bottom{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:4px}
.member-presence{display:inline-flex;align-items:center;gap:5px;color:var(--muted);font-size:11px;font-weight:700}
.presence-dot{width:7px;height:7px;border-radius:50%;background:#766c7b}
.member-presence.online .presence-dot{background:#43d17b;box-shadow:0 0 8px rgba(67,209,123,.55)}
.member-presence.idle .presence-dot{background:#f0b94c;box-shadow:0 0 7px rgba(240,185,76,.4)}
.member-presence.dnd .presence-dot{background:#f05b68;box-shadow:0 0 7px rgba(240,91,104,.4)}
.members-empty{padding:24px 14px;text-align:center;color:var(--muted);font-size:12px;line-height:1.6}
.members-empty strong{display:block;color:#eee2f0;margin-bottom:5px}
.members-foot{padding:12px 18px;border-top:1px solid var(--line);color:#82758a;font-size:11px;line-height:1.5}
.members-updated{color:#b7a9bd;font-variant-numeric:tabular-nums}
.members-foot .status{min-height:16px;margin-top:8px;font-size:12px}

.footer{
  display:flex;
  justify-content:space-between;
  gap:14px;
  margin:28px 4px 0;
  padding-top:18px;
  border-top:1px solid var(--line);
  color:#766b80;
  font-size:11px;
  letter-spacing:.12em;
  text-transform:uppercase;
}


/* ===== Modo ampliado ===== */
.expand-toggle{white-space:nowrap}
body.expanded-mode .app{width:min(1780px,100%)}
body.expanded-mode .workspace{grid-template-columns:minmax(0,1fr);gap:20px}
body.expanded-mode .members-panel{position:static}
body.expanded-mode .gm-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
body.expanded-mode .gm-banner{height:190px}
body.expanded-mode .gallery-grid{grid-template-columns:repeat(5,minmax(0,1fr))}
body.expanded-mode .members-list{max-height:440px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-content:start}

/* ===== Galería de Discord ===== */
.gallery-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px}
.gallery-channel{color:var(--muted);font-size:10px;font-weight:850;letter-spacing:.12em}
.gallery-channel strong{margin-left:6px;color:var(--accent-soft);font-variant-numeric:tabular-nums;letter-spacing:.04em}
.gallery-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}
.gallery-item{position:relative;overflow:hidden;min-width:0;aspect-ratio:4/3;padding:0;border:1px solid var(--line);border-radius:14px;background:#10070b;cursor:zoom-in;box-shadow:0 10px 24px rgba(0,0,0,.2)}
.gallery-item img{width:100%;height:100%;display:block;object-fit:cover;transition:transform .25s ease}
.gallery-item:hover img{transform:scale(1.045)}
.gallery-item:after{content:"";position:absolute;inset:45% 0 0;background:linear-gradient(transparent,rgba(0,0,0,.74));pointer-events:none}
.gallery-item-caption{position:absolute;z-index:1;left:10px;right:10px;bottom:9px;color:#fff;font-size:11px;font-weight:750;line-height:1.3;text-align:left;text-shadow:0 1px 5px #000;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.gallery-empty{padding:42px 18px;border:1px dashed var(--line-strong);border-radius:15px;text-align:center;color:var(--muted);font-size:12px;line-height:1.6}
.gallery-empty[hidden]{display:none}
.gallery-empty-icon{margin-bottom:8px;color:var(--accent-soft);font-size:30px}
.gallery-empty strong{display:block;margin-bottom:6px;color:#f2e8f3;font-size:14px}
.gallery-empty code{color:#ffb2bb}
.gallery-count{margin-top:4px;color:#8f8392;font-size:11px;font-weight:650}
.gallery-status{min-height:18px;margin:-6px 0 12px;color:var(--muted);font-size:11px}
.gallery-status.error{color:#ff9aa2}
.gallery-grid[hidden]{display:none!important}
.gallery-more{display:flex;margin:18px auto 0}
.gallery-lightbox{position:fixed;inset:0;z-index:300;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:10px;padding:54px 20px 22px;background:rgba(0,0,0,.94);backdrop-filter:blur(9px)}
.gallery-lightbox[hidden]{display:none!important}
.gallery-lightbox-stage{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;height:min(72vh,900px);min-height:180px;overflow:hidden}
.gallery-lightbox-stage img{display:block;max-width:min(82vw,1450px);max-height:70vh;width:auto;height:auto;object-fit:contain;transform:scale(1);transform-origin:center center;transition:transform .12s ease;border:1px solid rgba(255,255,255,.13);border-radius:12px;box-shadow:0 22px 70px rgba(0,0,0,.55);user-select:none}
.gallery-lightbox-close{position:absolute;top:16px;right:20px;width:42px;height:42px;border:1px solid var(--line-strong);border-radius:50%;background:#180b10;color:#fff;font-size:28px;line-height:1}
.gallery-lightbox-nav,.gallery-control-btn{display:inline-flex;align-items:center;justify-content:center;min-width:42px;height:42px;padding:0 12px;border:1px solid rgba(255,255,255,.16);border-radius:11px;background:rgba(24,11,16,.94);color:#fff;font-size:22px;font-weight:850;cursor:pointer;transition:background .15s,border-color .15s}
.gallery-lightbox-nav{width:44px;min-width:44px;height:54px;font-size:32px}
.gallery-lightbox-nav:hover,.gallery-control-btn:hover{border-color:rgba(229,25,46,.65);background:rgba(229,25,46,.22)}
.gallery-lightbox-controls{display:flex;align-items:center;justify-content:center;gap:8px}
.gallery-zoom-level{min-width:54px;color:#fff;font-size:12px;font-weight:850;text-align:center;font-variant-numeric:tabular-nums}
.gallery-reset-btn{font-size:11px;min-width:auto}
.gallery-lightbox-caption{max-width:90vw;color:#e8dce9;font-size:12px;text-align:center;text-transform:capitalize}
.gallery-lightbox-position{color:var(--muted);font-size:10px;font-weight:800;font-variant-numeric:tabular-nums}
@media(max-width:700px){.gallery-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.gallery-lightbox{padding:58px 8px 18px}.gallery-lightbox-stage{gap:5px;height:64vh}.gallery-lightbox-stage img{max-width:calc(100vw - 112px);max-height:62vh}.gallery-lightbox-nav{width:34px;min-width:34px;height:46px;padding:0;font-size:27px}.gallery-lightbox-controls{gap:6px}.gallery-control-btn{min-width:38px;height:38px}.gallery-reset-btn{font-size:10px;padding:0 9px}}

/* ===== Responsive ===== */
@media(max-width:1080px){
  .workspace{grid-template-columns:minmax(0,1fr) 325px;gap:20px}
  .gm-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:920px){
  .workspace{grid-template-columns:1fr}
  .members-panel{position:static}
  .members-list{max-height:520px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-content:start}
  .members-empty{grid-column:1/-1}
}
@media(max-width:700px){
  body{padding:18px 14px 36px}
  .topbar{padding:14px 16px;align-items:flex-start}
  .topbar-right{width:100%;justify-content:space-between;margin-left:0}
  .hub-clock{min-width:0;flex:1}
  .current-user{width:100%;justify-content:space-between}
  .brand-logo{width:48px;height:48px}
  .brand-title{font-size:16px}
  .tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));width:100%}
  .tab{justify-content:center;padding:10px 8px;font-size:11px;gap:6px}
  .tab svg{width:15px;height:15px}
  .panel-head{padding:18px 18px 15px}
  .panel-body{padding:18px 18px 22px}
  .edit-tag{display:none}
  thead th,tbody td{padding-left:12px;padding-right:12px}
  .plan-list,.gm-grid,.gallery-grid{grid-template-columns:1fr}
  .actions .btn{flex:1 1 calc(50% - 6px)}
  .footer{flex-direction:column}
}
@media(max-width:560px){
  body.expanded-mode .members-list{grid-template-columns:1fr}
  body.expanded-mode .gm-grid,body.expanded-mode .gallery-grid{grid-template-columns:1fr}
  .gallery-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .members-list{grid-template-columns:1fr}
  .location-select-wrap{width:100%;align-items:flex-start;flex-direction:column}
  .location-select-wrap select,.search-input{width:100%}
  .tabs{grid-template-columns:repeat(2,minmax(0,1fr))}
}

/* ===== Pestaña PEDIDOS ===== */
.orders-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
.orders-filters,.orders-tools{display:flex;flex-wrap:wrap;align-items:center;gap:7px}
.orders-tools .gm-search-wrap{flex:0 1 215px;min-width:160px}
.orders-chip{display:inline-flex;align-items:center;gap:7px;padding:6px 11px;border:1px solid var(--line-strong);border-radius:999px;background:var(--surface);color:var(--muted);font-size:10.5px;font-weight:850;letter-spacing:.04em;text-transform:uppercase;transition:all .15s}
.orders-chip i{width:8px;height:8px;border-radius:50%;background:var(--chip)}
.orders-chip em{font-style:normal;opacity:.75;font-variant-numeric:tabular-nums}
.orders-chip:hover{color:#fff;border-color:var(--chip)}
.orders-chip.active{color:#fff;border-color:var(--chip);background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px var(--chip)}
.orders-wrap{display:grid;gap:8px}
.orders-wrap.is-gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(265px,1fr));gap:12px}
body.expanded-mode .orders-wrap.is-gallery{grid-template-columns:repeat(4,minmax(0,1fr))}
.orders-wrap>.gm-empty{grid-column:1/-1}
.order-card{display:grid;gap:6px 12px;min-width:0;padding:10px 14px;border:1.5px solid var(--tag);border-radius:12px;background:linear-gradient(155deg,rgba(255,255,255,.035),rgba(0,0,0,.24));box-shadow:0 6px 18px rgba(0,0,0,.18);transition:border-color .15s,background .15s}
@supports(background:color-mix(in srgb,red 10%,transparent)){
.order-card{background:linear-gradient(155deg,color-mix(in srgb,var(--tag) 10%,transparent),rgba(0,0,0,.24));box-shadow:0 0 0 2px color-mix(in srgb,var(--tag) 14%,transparent),0 6px 18px rgba(0,0,0,.18)}
}
.order-card.is-done{opacity:.76}
.is-list .order-card{grid-template-columns:112px minmax(0,1fr) auto;grid-template-areas:"tag body actions";align-items:center;padding:8px 12px}
.is-gallery .order-card{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"tag actions" "body body";align-content:start;padding:13px 15px}
.order-tag{grid-area:tag;justify-self:start;padding:4px 9px;border:1px solid var(--tag);border-radius:999px;color:var(--tag);background:rgba(0,0,0,.32);font-size:9.5px;font-weight:900;letter-spacing:.05em;text-transform:uppercase;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}
.order-actions{grid-area:actions;display:flex;align-items:center;gap:5px}
.order-icon-btn{min-width:30px;height:30px;padding:0 8px;display:inline-flex;align-items:center;justify-content:center;gap:4px;border:1px solid var(--line-strong);border-radius:8px;background:rgba(255,255,255,.05);color:#fff;font-size:12px;font-weight:800;white-space:nowrap;transition:all .15s}
.order-icon-btn:hover{border-color:var(--tag);background:rgba(255,255,255,.12)}
.order-icon-btn.done-btn.is-active{border-color:#60a5fa;background:rgba(96,165,250,.2);color:#bfdbfe}
.order-icon-btn.danger:hover{border-color:#ff4d5e;background:rgba(255,77,94,.2)}
.order-body{grid-area:body;min-width:0}
.order-title{margin:0;font-size:13.5px;font-weight:850;line-height:1.25;overflow-wrap:anywhere}
.is-list .order-title{font-size:13px}
.order-desc{margin:4px 0 0;color:#d9cfdc;font-size:12px;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere}
.is-list .order-desc{font-size:11.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.is-gallery .order-desc{display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden}
.order-meta{margin-top:5px;color:var(--muted);font-size:10px}
.is-list .order-meta{margin-top:3px;font-size:9.5px}
.order-form{padding:24px}
.order-field{display:block;margin-top:14px}
.order-field>span{display:block;margin-bottom:7px;color:var(--accent-soft);font-size:10px;font-weight:900;letter-spacing:.13em;text-transform:uppercase}
.order-input{width:100%;border:1px solid var(--line-strong);border-radius:11px;background:rgba(0,0,0,.28);color:#fff;padding:11px 13px;font-size:14px;outline:none;resize:vertical}
.order-input:focus{border-color:var(--accent-bright);box-shadow:0 0 0 3px rgba(229,25,46,.14)}
.order-tag-picker{display:flex;flex-wrap:wrap;gap:8px}
.order-tag-option{position:relative;cursor:pointer}
.order-tag-option input{position:absolute;opacity:0;pointer-events:none}
.order-tag-option span{display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border:2px solid rgba(255,255,255,.14);border-radius:999px;color:var(--muted);font-size:11px;font-weight:900;letter-spacing:.05em;text-transform:uppercase;transition:all .15s}
.order-tag-option span:before{content:"";width:9px;height:9px;border-radius:50%;background:var(--tag)}
.order-tag-option input:checked+span{border-color:var(--tag);color:#fff;background:rgba(255,255,255,.09)}
.order-tag-option input:focus-visible+span{outline:2px solid var(--accent-bright);outline-offset:2px}
@media(max-width:700px){
  .tabs{grid-template-columns:repeat(3,minmax(0,1fr))}
  .is-list .order-card{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"tag actions" "body body"}
  .orders-tools{width:100%}
  .orders-tools .gm-search-wrap{flex:1 1 100%}
}
@media(max-width:560px){.tabs{grid-template-columns:repeat(2,minmax(0,1fr))}}

@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style>
</head>
<body>
<div class="app">
  <header class="topbar">
    <div class="brand">
      <img class="brand-logo" src="logo.png" alt="Blood Moon" width="56" height="56">
      <div>
        <div class="brand-kicker">GTAHUB · Roleplay</div>
        <div class="brand-title">Blood Moon / Panel interno</div>
      </div>
    </div>
    <div class="topbar-right">
      <button class="auth-button expand-toggle" id="expanded-mode-toggle" type="button" aria-pressed="false" title="Ampliar el espacio de trabajo">⛶ Modo ampliado</button>
      <div class="hub-clock" aria-label="Hora actual HUB">
        <div class="hub-clock-label"><span class="live-dot"></span> HORA ACTUAL HUB</div>
        <div class="hub-clock-time" id="hub-clock-time">--:--</div>
      </div>
      <div class="current-user" id="current-user" aria-live="polite">
        <div class="current-user-meta">
          <div class="current-user-name" id="current-user-name">No has iniciado sesión</div>
          <div class="current-user-rank" id="current-user-rank">Discord</div>
        </div>
        <button class="auth-button" id="discord-login" type="button">Ingresar con Discord</button>
      </div>
    </div>
  </header>

  <div class="workspace">
    <div class="workspace-main">
      <section class="hero">
        <div class="hero-eyebrow"><span class="live-dot"></span> Sistema de gestión · Blood Moon</div>
        <h1>Panel de <span>precios</span><br>y recuentos</h1>
        <p>Consultá los precios, actualizá los recuentos, gestioná actividades exclusivas para grupos y enviá reportes a Discord.</p>
      </section>

      <nav class="tabs" role="tablist" aria-label="Secciones del panel">
        <button class="tab active" id="tab-prices" role="tab" aria-selected="true" aria-controls="prices-panel" data-tab="prices">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4 11 3.8H4v7l9.6 9.6a2 2 0 0 0 2.8 0l4.2-4.2a2 2 0 0 0 0-2.8Z"/><path d="M7.5 7.5h.01"/></svg>
          Precios
        </button>
        <button class="tab" id="tab-plans" role="tab" aria-selected="false" aria-controls="plans-panel" data-tab="plans">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8V21H3V8"/><path d="M1 3h22v5H1z"/><path d="M10 12h4"/></svg>
          Recuento de planos
        </button>
        <button class="tab" id="tab-activities" role="tab" aria-selected="false" aria-controls="activities-panel" data-tab="activities">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          Actividades
        </button>
        <button class="tab" id="tab-images" role="tab" aria-selected="false" aria-controls="images-panel" data-tab="images">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
          Imágenes
        </button>
        <button class="tab" id="tab-orders" role="tab" aria-selected="false" aria-controls="orders-panel" data-tab="orders">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 11 3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
          Pedidos
        </button>
      </nav>

      <main>
        <section class="panel" id="prices-panel" role="tabpanel" aria-labelledby="tab-prices">
          <div class="panel-head">
            <div class="section-title">
              <div class="section-icon">💰</div>
              <div><h2>Lista de precios</h2><p>Valores minoristas y mayoristas · Solo consulta</p></div>
            </div>
            <span class="edit-tag">🔒 Solo lectura</span>
          </div>
          <div class="panel-body">
            <div class="legend"><span>🛒 MINORISTA</span><span>📦 MAYORISTA</span><span>★ BLOOD MOON</span></div>
            <div class="table-wrap">
              <table aria-label="Lista de precios">
                <thead><tr><th>Producto</th><th>🛒 Minorista</th><th>📦 Mayorista</th></tr></thead>
                <tbody id="prices-body"></tbody>
              </table>
            </div>
            <div class="actions">
              <button class="btn primary" id="copy-prices" type="button">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>
                Copiar lista de precios
              </button>
              <button class="btn webhook" id="send-prices" type="button">Enviar a Discord</button>
            </div>
            <div class="modified"><div class="clock">🕒</div><div><div class="modified-label">Última modificación</div><div class="modified-value" id="modified-prices">viernes, 04 de diciembre de 2026 · 20:29 (Hora HUB)</div><div class="hub-note">Zona horaria del servidor · GMT / UTC+0</div></div></div>
            <div class="status" id="status-prices" role="status" aria-live="polite"></div>
          </div>
        </section>

        <section class="panel" id="plans-panel" role="tabpanel" aria-labelledby="tab-plans" hidden>
          <div class="panel-head">
            <div class="section-title">
              <div class="section-icon">📦</div>
              <div><h2>Recuento de planos</h2><p>Blood Moon · Inventario por almacén</p></div>
            </div>
            <span class="edit-tag">✎ Cantidades editables</span>
          </div>
          <div class="panel-body">
            <div class="plan-toolbar">
              <div class="plan-toolbar-left">
                <label class="location-select-wrap" for="location-select">Elegir almacén
                  <select id="location-select">
                    <option value="mesa">📦 ALMACÉN — LA MESA</option>
                    <option value="cypress">📦 ALMACÉN — CYPRESS</option>
                  </select>
                </label>
              </div>
              <div class="plan-toolbar-right">
                <button class="btn-clear-plans" id="clear-plans" type="button" title="Dejar todas las cantidades vacías">🗑️ Vaciar lista</button>
                <span class="edit-tag" id="location-count">9 tipos de planos</span>
              </div>
            </div>
            <div class="plan-list" id="plans-list"></div>
            <div class="actions">
              <button class="btn primary" id="copy-plans" type="button">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>
                Copiar este almacén
              </button>
              <button class="btn secondary" id="copy-both-plans" type="button">Copiar ambos almacenes</button>
            </div>
            <div class="actions">
              <button class="btn webhook" id="send-plans" type="button">Enviar este almacén a Discord</button>
              <button class="btn webhook" id="send-both-plans" type="button">Enviar ambos a Discord</button>
            </div>
            <div class="modified"><div class="clock">🕒</div><div><div class="modified-label">Última modificación</div><div class="modified-value" id="modified-plans">viernes, 04 de diciembre de 2026 · 20:29 (Hora HUB)</div><div class="hub-note">Zona horaria del servidor · GMT / UTC+0</div></div></div>
            <div class="status" id="status-plans" role="status" aria-live="polite"></div>
          </div>
        </section>

        <section class="panel" id="activities-panel" role="tabpanel" aria-labelledby="tab-activities" hidden>
          <div class="panel-head">
            <div class="section-title">
              <div class="section-icon">⚡</div>
              <div><h2>Actividades de Grupo</h2><p>Calendario oficial · Horarios, requisitos, puntos y recompensas</p></div>
            </div>
            <span class="edit-tag" id="group-board-count">10 actividades</span>
          </div>
          <div class="panel-body">
            <div class="gm-toolbar-top">
              <div class="gm-clock">
                <div class="gm-clock-icon">🕒</div>
                <div><div class="gm-clock-time" id="gm-clock-time">--:--:--</div><div class="gm-clock-day" id="gm-clock-day">Cargando horario…</div></div>
              </div>
              <div class="gm-time-toggle" role="group" aria-label="Zona horaria">
                <button class="gm-time-btn active" id="btnTzLocal" type="button" onclick="gmSetTimeMode('local')">⌂ Local <span class="gm-time-zone" id="tzOffsetBadge">GMT-3</span></button>
                <button class="gm-time-btn" id="btnTzUTC" type="button" onclick="gmSetTimeMode('utc')">🌐 Servidor UTC</button>
              </div>
            </div>

            <div class="gm-controls">
              <div class="gm-filters">
                <label class="gm-search-wrap"><span class="gm-search-icon">⌕</span><input class="gm-search" type="search" id="activity-search" placeholder="Buscar misión, requisito o recompensa…" aria-label="Buscar actividad de grupo"></label>
                <select class="gm-select" id="activity-filter" aria-label="Filtrar estado">
                  <option value="all">⚡ Todos los estados</option>
                  <option value="active">🟢 Disponibles ahora</option>
                  <option value="today">📅 Abren hoy</option>
                </select>
                <select class="gm-select" id="gm-filter-day" aria-label="Filtrar día">
                  <option value="all">📆 Todos los días</option>
                  <option value="lun">Lunes</option><option value="mar">Martes</option><option value="mie">Miércoles</option>
                  <option value="jue">Jueves</option><option value="vie">Viernes</option><option value="sab">Sábado</option><option value="dom">Domingo</option>
                </select>
              </div>
              <div class="gm-view-toggle" role="group" aria-label="Tipo de vista">
                <button class="gm-view-btn active" id="gm-view-grid" type="button">▦ Cards</button>
                <button class="gm-view-btn" id="gm-view-table" type="button">☷ Tabla</button>
              </div>
              <button class="btn secondary" id="reset-activities" type="button" style="min-height:36px;padding:8px 12px;font-size:10px">↻ Limpiar filtros</button>
            </div>

            <div class="gm-grid" id="groupMissionsGrid"></div>
            <div class="gm-table-wrap" id="groupMissionsTable" hidden>
              <table class="gm-table">
                <thead><tr><th>Foto</th><th>Actividad</th><th>Estado actual</th><th>Horarios</th><th>Días</th><th>Requisitos</th><th>Puntos</th></tr></thead>
                <tbody id="groupMissionsTableBody"></tbody>
              </table>
            </div>
            <div class="gm-empty" id="groupMissionsEmpty" hidden><strong>No se encontraron actividades</strong>Probá con otra búsqueda o cambiá los filtros seleccionados.</div>

            <div class="actions">
              <button class="btn primary" id="copy-activities" type="button">▣ Copiar actividades de grupo</button>
              <button class="btn webhook" id="send-activities" type="button">Enviar a Discord</button>
            </div>
            <div class="status" id="status-activities" role="status" aria-live="polite"></div>
          </div>
        </section>

        <section class="panel" id="images-panel" role="tabpanel" aria-labelledby="tab-images" hidden>
          <div class="panel-head">
            <div class="section-title">
              <div class="section-icon">🖼️</div>
              <div><h2>Galería</h2><p>Imágenes compartidas en el canal de Discord</p></div>
            </div>
            <span class="edit-tag" id="gallery-connection-state">Iniciá sesión</span>
          </div>
          <div class="panel-body">
            <div class="gallery-toolbar">
              <div>
                <span class="gallery-channel" id="gallery-channel-name">Canal de Discord</span>
                <div class="gallery-count" id="gallery-count">Todavía no se cargaron imágenes</div>
              </div>
              <button class="btn secondary" id="gallery-refresh" type="button" style="min-height:36px;padding:8px 12px;font-size:10px">↻ Actualizar</button>
            </div>
            <div class="gallery-status" id="gallery-status" role="status" aria-live="polite"></div>
            <div class="gallery-empty" id="gallery-empty">
              <div class="gallery-empty-icon">▧</div>
              <strong id="gallery-empty-title">Galería de Discord</strong>
              <span id="gallery-empty-message">Iniciá sesión con tu cuenta de Blood Moon para consultar las imágenes del canal.</span>
            </div>
            <div class="gallery-grid" id="gallery-grid" hidden></div>
            <button class="btn secondary gallery-more" id="gallery-load-more" type="button" hidden>Cargar más imágenes</button>
          </div>
        </section>

        <section class="panel" id="orders-panel" role="tabpanel" aria-labelledby="tab-orders" hidden>
          <div class="panel-head">
            <div class="section-title">
              <div class="section-icon">📋</div>
              <div><h2>Pedidos</h2><p>Ordenados por nivel de urgencia</p></div>
            </div>
            <span class="edit-tag" id="orders-role-tag">Iniciá sesión</span>
          </div>
          <div class="panel-body">
            <div class="orders-bar">
              <div class="orders-filters" id="orders-filters" role="group" aria-label="Filtrar por etiqueta"></div>
              <div class="orders-tools">
                <label class="gm-search-wrap"><span class="gm-search-icon">⌕</span><input class="gm-search" type="search" id="orders-search" placeholder="Buscar pedido…" aria-label="Buscar pedido"></label>
                <div class="gm-view-toggle" role="group" aria-label="Tipo de vista">
                  <button class="gm-view-btn" id="orders-view-list" type="button">☰ Lista</button>
                  <button class="gm-view-btn" id="orders-view-gallery" type="button">▦ Galería</button>
                </div>
                <button class="btn primary" id="orders-new" type="button" hidden>＋ Nuevo pedido</button>
              </div>
            </div>
            <div class="gallery-status">Pedidos compartidos por Discord · Tip: usá ✓ REALIZADO para completar rápido o Ctrl+Enter para guardar.</div>
            <div class="orders-wrap" id="orders-wrap"></div>
            <div class="status" id="status-orders" role="status" aria-live="polite"></div>
          </div>
        </section>
      </main>
    </div>

    <aside class="members-panel" aria-label="Miembros de Blood Moon">
      <div class="members-head">
        <div class="members-head-top">
          <div class="members-heading"><span class="section-icon">👥</span> Miembros</div>
          <span class="members-count" id="members-online-count">0 EN LÍNEA</span>
        </div>
        <div class="members-summary">
          <span>Integrantes: <strong id="members-total-count">—</strong></span>
          <span>Conectados: <strong id="members-online-number">—</strong></span>
        </div>
      </div>
      <div class="members-toolbar">
        <div class="members-connection"><span class="connection-dot" id="members-connection-dot"></span><span id="members-connection-text">Discord sin configurar</span></div>
        <button class="refresh-members" id="refresh-members" type="button">↻ Actualizar</button>
      </div>
      <label class="only-online"><input type="checkbox" id="only-online"> Mostrar solo en línea</label>
      <div class="members-actions">
        <button class="btn" id="copy-members" type="button">Copiar lista</button>
        <button class="btn webhook" id="send-members" type="button">Enviar a Discord</button>
      </div>
      <div class="members-list" id="members-list" aria-live="polite">
        <div class="members-empty"><strong>Conexión pendiente</strong>Configurá el dominio de Railway para cargar los miembros de Discord.</div>
      </div>
      <div class="members-foot">Los miembros se consultan desde Discord. <span class="members-updated" id="members-updated">Todavía sin sincronizar.</span><div class="status" id="status-members" role="status" aria-live="polite"></div></div>
    </aside>
  </div>

  <footer class="footer"><span>GTAHUB Roleplay · Blood Moon</span></footer>

<div class="gm-modal-backdrop" id="order-modal-backdrop" aria-hidden="true">
  <form class="gm-modal order-form" id="order-form" role="dialog" aria-modal="true" aria-labelledby="order-form-title" novalidate>
    <button type="button" class="gm-modal-close" id="order-form-close" aria-label="Cerrar">×</button>
    <h2 class="gm-modal-title" id="order-form-title">Nuevo pedido</h2>
    <label class="order-field"><span>Título</span><input class="order-input" id="order-title" maxlength="80" placeholder="Ej: 20 Glocks para el viernes" autocomplete="off"></label>
    <label class="order-field"><span>Descripción</span><textarea class="order-input" id="order-desc" rows="5" maxlength="1000" placeholder="Detalles, cantidades, quién lo pide…"></textarea></label>
    <div class="order-field"><span>Etiqueta</span><div class="order-tag-picker"><label class="order-tag-option" style="--tag:#43d17b"><input type="radio" name="order-tag" value="no_urgente"><span>No urgente</span></label><label class="order-tag-option" style="--tag:#f5be58"><input type="radio" name="order-tag" value="moderada"><span>Urgencia moderada</span></label><label class="order-tag-option" style="--tag:#ff4d5e"><input type="radio" name="order-tag" value="urgente"><span>Urgente</span></label><label class="order-tag-option" style="--tag:#60a5fa"><input type="radio" name="order-tag" value="realizado"><span>REALIZADO</span></label></div></div>
    <div class="status" id="order-form-status" role="alert"></div>
    <div class="actions"><button class="btn primary" type="submit">Guardar pedido</button><button class="btn" type="button" id="order-cancel">Cancelar</button></div>
  </form>
</div>

<div class="gm-modal-backdrop" id="gm-modal-backdrop" aria-hidden="true">
  <div class="gm-modal" role="dialog" aria-modal="true" aria-labelledby="gm-modal-title" id="gm-modal-content"></div>
</div>

<div class="gallery-lightbox" id="gallery-lightbox" aria-hidden="true" hidden>
  <button class="gallery-lightbox-close" id="gallery-lightbox-close" type="button" aria-label="Cerrar imagen">×</button>
  <div class="gallery-lightbox-stage" id="gallery-lightbox-stage">
    <button class="gallery-lightbox-nav" id="gallery-prev" type="button" aria-label="Imagen anterior" title="Anterior">‹</button>
    <img id="gallery-lightbox-image" alt="Imagen de Discord">
    <button class="gallery-lightbox-nav" id="gallery-next" type="button" aria-label="Imagen siguiente" title="Siguiente">›</button>
  </div>
  <div class="gallery-lightbox-controls" role="group" aria-label="Controles de imagen">
    <button class="gallery-control-btn" id="gallery-zoom-out" type="button" aria-label="Alejar" title="Alejar">−</button>
    <span class="gallery-zoom-level" id="gallery-zoom-level">100%</span>
    <button class="gallery-control-btn" id="gallery-zoom-in" type="button" aria-label="Acercar" title="Acercar">+</button>
    <button class="gallery-control-btn gallery-reset-btn" id="gallery-zoom-reset" type="button">Restablecer</button>
  </div>
  <div class="gallery-lightbox-caption" id="gallery-lightbox-caption"></div>
  <div class="gallery-lightbox-position" id="gallery-lightbox-position"></div>
</div>
</div>

<script>
'use strict';
const INITIAL_MODIFIED = '2026-12-04T20:29:00Z';
const STORAGE_KEY = 'gtahub_blood_moon_panel_v4_groups';
const DISCORD_API_BASE = 'https://sladestone-gtahubgithubio-production.up.railway.app';
const DISCORD_REFRESH_MS = 30000;
let discordMembers = [];
let currentUser = null;
let authToken = sessionStorage.getItem('bloodmoon_discord_token') || '';
let discordApiReady = false;
let discordLastUpdated = null;
let discordFetchInProgress = false;

const priceDefaults = [
  {emoji:'💊',name:'PCP',minorista:'16K',mayorista:'10K'},
  {emoji:'💉',name:'Fentanilo',minorista:'18K',mayorista:'12K'},
  {emoji:'💉',name:'Heroína',minorista:'50K',mayorista:'35K'},
  {emoji:'🍪',name:'Galletitas',minorista:'14K',mayorista:'9K'},
  {emoji:'🫧',name:'Bongs',minorista:'8K',mayorista:'4K'},
  {emoji:'🔫',name:'Cargadores',minorista:'23K',mayorista:'20K'},
  {emoji:'🔫',name:'Glocks',minorista:'475K',mayorista:'445K'},
  {emoji:'🔫',name:'Vintage',minorista:'24K',mayorista:'21K'},
  {emoji:'🛍️',name:'Éxtasis',minorista:'8K',mayorista:'3.5K'},
  {emoji:'📁',name:'Planos',minorista:'14K',mayorista:'10K'},
  {emoji:'🌷',name:'Tussi',minorista:'60K',mayorista:'50K'}
];

const planDefaults = {
  mesa: [
    {name:'Arquitectónico',count:'0'},
    {name:'Robo a Barbería',count:'0'},
    {name:'Tienda de Ropa',count:'0'},
    {name:'Gasolinera con Mercado',count:'0'},
    {name:'Robo a Joyería',count:'0'},
    {name:'Robo a Licorería',count:'0'},
    {name:'Robo a Supermercado',count:'0'},
    {name:'Robo a Farmacia',count:'0'},
    {name:'Robo a Tienda de Tatuaje',count:'0'}
  ],
  cypress: [
    {name:'Arquitectónico',count:'0'},
    {name:'Robo a Barbería',count:'0'},
    {name:'Tienda de Ropa',count:'0'},
    {name:'Gasolinera con Mercado',count:'0'},
    {name:'Robo a Joyería',count:'0'},
    {name:'Robo a Licorería',count:'0'},
    {name:'Robo a Supermercado',count:'0'},
    {name:'Robo a Farmacia',count:'0'},
    {name:'Robo a Tienda de Tatuaje',count:'0'}
  ]
};

// Actividades exclusivas para grupos (nunca pandillas ni MC)
const groupActivityDefaults = [
  {id:'g1',name:'Cultivo y cosecha en grupo',desc:'Producción coordinada de insumos y lotes en zona de grupo.',reward:'Insumos + Venta',status:'activa'},
  {id:'g2',name:'Logística y reparto mayorista',desc:'Traslado de cargas y entregas pactadas con compradores.',reward:'Pago por lote',status:'activa'},
  {id:'g3',name:'Abastecimiento de planos y almacén',desc:'Recolección de planos para La Mesa y Cypress.',reward:'Stock de grupo',status:'activa'},
  {id:'g4',name:'Golpe / atraco coordinado de grupo',desc:'Operación táctica con roles definidos y vía de escape.',reward:'Botín grupal',status:'rotacion'},
  {id:'g5',name:'Contrabando nocturno en coordinación',desc:'Movimiento discreto durante ventana nocturna del HUB.',reward:'Margen extra',status:'rotacion'},
  {id:'g6',name:'Apoyo mecánico y cobertura en ruta',desc:'Asistencia técnica y escolta entre integrantes del grupo.',reward:'Cobertura / Bonus',status:'pausada'}
];

const EXCLUDED_KEYWORDS = /\b(pandilla|pandillas|gang|gangs|mc|motoclub|moto\s*club|club\s*de\s*motociclistas)\b/i;

function isGroupOnlyActivity(item){
  if(!item || typeof item.name !== 'string') return false;
  const text = `${item.name} ${item.desc || ''}`;
  return !EXCLUDED_KEYWORDS.test(text);
}

let state = {
  prices: priceDefaults.map(x => ({...x})),
  plans: {
    mesa: planDefaults.mesa.map(x => ({...x})),
    cypress: planDefaults.cypress.map(x => ({...x}))
  },
  activities: groupActivityDefaults.map(x => ({...x})),
  modified: INITIAL_MODIFIED
};

function isConnectedMember(member) {
  return Boolean(member && member.status && member.status !== 'offline');
}

function loadState(){
  try{
    const raw=localStorage.getItem(STORAGE_KEY) || localStorage.getItem('gtahub_blood_moon_panel_v3');
    if(!raw)return;
    const saved=JSON.parse(raw);
    if(saved && Array.isArray(saved.prices) && saved.plans && Array.isArray(saved.plans.mesa) && Array.isArray(saved.plans.cypress)){
      const cleanActivities = Array.isArray(saved.activities)
        ? saved.activities.filter(isGroupOnlyActivity)
        : groupActivityDefaults.map(x => ({...x}));
      state={
        prices:priceDefaults.map(x=>({...x})),
        plans:saved.plans,
        activities: cleanActivities.length ? cleanActivities : groupActivityDefaults.map(x => ({...x})),
        modified:saved.modified||INITIAL_MODIFIED
      };
      persist();
    }
  }catch(err){console.warn('No se pudo recuperar el panel guardado:',err);}
}
function persist(){
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch(err){console.warn('No se pudo guardar el panel:',err);}
}
function formatHubDate(iso){
  const d=new Date(iso);
  if(Number.isNaN(d.getTime()))return 'Fecha no disponible';
  const date=new Intl.DateTimeFormat('es-AR',{timeZone:'UTC',weekday:'long',day:'2-digit',month:'long',year:'numeric'}).format(d);
  const time=new Intl.DateTimeFormat('es-AR',{timeZone:'UTC',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(d);
  return `${date} · ${time} (Hora HUB)`;
}
function renderHubClock(){
  const now=new Date();
  const time=new Intl.DateTimeFormat('es-AR',{timeZone:'UTC',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(now);
  document.getElementById('hub-clock-time').textContent=time;
}
function updateModified(){
  state.modified=new Date().toISOString();
  renderModified();
  persist();
}
function renderModified(){
  const value=formatHubDate(state.modified);
  const pricesEl=document.getElementById('modified-prices');
  const plansEl=document.getElementById('modified-plans');
  if(pricesEl)pricesEl.textContent=value;
  if(plansEl)plansEl.textContent=value;
}
function makeInput(value,attrs,classes){
  const input=document.createElement('input');
  input.value=value??'';
  input.className=classes;
  Object.entries(attrs).forEach(([k,v])=>input.setAttribute(k,v));
  return input;
}
function renderPrices(){
  const body=document.getElementById('prices-body');
  body.textContent='';
  state.prices.forEach((item)=>{
    const tr=document.createElement('tr');
    const nameCell=document.createElement('td');
    const name=document.createElement('div');name.className='item-name';
    const emoji=document.createElement('span');emoji.className='item-emoji';emoji.textContent=item.emoji;
    const label=document.createElement('span');label.textContent=item.name;
    name.append(emoji,label);nameCell.append(name);
    const minorCell=document.createElement('td');minorCell.className='price-cell';
    const minor=document.createElement('span');minor.className='price-value';minor.textContent=item.minorista;
    minor.setAttribute('aria-label',`Precio minorista de ${item.name}`);
    minorCell.append(minor);
    const majorCell=document.createElement('td');majorCell.className='price-cell';
    const major=document.createElement('span');major.className='price-value';major.textContent=item.mayorista;
    major.setAttribute('aria-label',`Precio mayorista de ${item.name}`);
    majorCell.append(major);
    tr.append(nameCell,minorCell,majorCell);body.append(tr);
  });
}
function renderPlans(){
  const location=document.getElementById('location-select').value;
  const list=document.getElementById('plans-list');
  list.textContent='';
  const plans=state.plans[location];
  plans.forEach((plan,index)=>{
    const row=document.createElement('div');row.className='plan-row';
    const name=document.createElement('div');name.className='plan-name';name.textContent=plan.name;
    const wrap=document.createElement('label');wrap.className='count-wrap';wrap.textContent='Cantidad';
    const count=makeInput(plan.count,{'aria-label':`Cantidad de ${plan.name}`,'type':'number','min':'0','step':'1','placeholder':'0','data-index':String(index)},'count-input');
    count.addEventListener('input',()=>{state.plans[location][index].count=count.value;updateModified();});
    wrap.append(count);row.append(name,wrap);list.append(row);
  });
  document.getElementById('location-count').textContent=`${plans.length} tipos de planos`;
}
function clearCurrentPlans(){
  const location=document.getElementById('location-select').value;
  state.plans[location].forEach(plan=>{plan.count='';});
  renderPlans();
  updateModified();
  flashStatus('status-plans','✓ Lista de planos vaciada.');
}

function priceText(){
  const rows=state.prices.map(p=>`${p.emoji} **${p.name}** | ${p.minorista||'—'} | ${p.mayorista||'—'}`);
  return `💰 **LISTA DE PRECIOS**\n\n🛒 **Minorista** · 📦 **Mayorista**\n\n${rows.join('\n')}\n\n🕒 **Última modificación:** ${formatHubDate(state.modified)} · GMT+0`;
}
function getPlanResponsible(){
  if(currentUser)return {name:currentUser.displayName||currentUser.username||'Miembro',rank:currentUser.rank||'SIN RANGO'};
  return {name:'No inició sesión',rank:'Sin rango'};
}
function planText(location){
  const label=location==='mesa'?'LA MESA':'CYPRESS';
  const responsible=getPlanResponsible();
  const rows=state.plans[location].map(p=>`**(${Math.max(0,Number.parseInt(p.count,10)||0)})** ${p.name}`);
  return `# RECUENTO DE PLANOS\n\n👤 **Responsable:** ${responsible.name}\n🏷️ **Rango:** ${responsible.rank}\n\n📦 **ALMACÉN — ${label}**\n${rows.join('\n')}\n\n🕒 **Última modificación:** ${formatHubDate(state.modified)} · GMT+0`;
}
function bothPlansText(){return `${planText('mesa')}\n\n${planText('cypress')}`;}

function discordApiConfigured(){
  return /^https:\/\//i.test(DISCORD_API_BASE) && !DISCORD_API_BASE.includes('TU-DOMINIO');
}
function formatDiscordUpdate(iso){
  if(!iso)return 'Todavía sin sincronizar.';
  const value=new Intl.DateTimeFormat('es-AR',{timeZone:'UTC',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(new Date(iso));
  return `Actualizado ${value} · UTC`;
}
function setDiscordConnection(stateName,message){
  const dot=document.getElementById('members-connection-dot');
  dot.className='connection-dot'+(stateName==='ok'?' ok':stateName==='error'?' error':'');
  document.getElementById('members-connection-text').textContent=message;
}
function presenceInfo(status){
  const map={online:['En línea','online'],idle:['Ausente','idle'],dnd:['No molestar','dnd'],offline:['Desconectado','offline']};
  return map[status]||map.offline;
}
function initials(value){
  const parts=String(value||'?').trim().split(/\s+/).filter(Boolean);
  return (parts.length>1?parts[0][0]+parts[1][0]:parts[0]?.slice(0,2)||'?').toUpperCase();
}
const RANK_ORDER=['LÍDER','MANO DERECHA','SECRETARIO','TESORERO','DIRECTOR','SUBDIRECTOR','MIEMBRO','JUNIOR','ASPIRANTE','LIMBO','SIN RANGO'];
function visibleMembers(){
  return document.getElementById('only-online').checked
    ? discordMembers.filter(isConnectedMember)
    : discordMembers;
}
function groupMembers(list){
  const groups=new Map();
  list.forEach(member=>{const rank=member.rank||'SIN RANGO';if(!groups.has(rank))groups.set(rank,[]);groups.get(rank).push(member);});
  const orderedRanks=[...RANK_ORDER.filter(r=>groups.has(r)),...Array.from(groups.keys()).filter(r=>!RANK_ORDER.includes(r)).sort((a,b)=>a.localeCompare(b,'es'))];
  return {groups,orderedRanks};
}
function membersText(){
  const shown=visibleMembers();
  if(!shown.length)return '';
  const connected=discordMembers.filter(isConnectedMember).length;
  const icons={online:'🟢',idle:'🌙',dnd:'⛔',offline:'⚫'};
  const esc=value=>String(value).replace(/([\\*_~`|])/g,'\\$1');
  const {groups,orderedRanks}=groupMembers(shown);
  const sections=orderedRanks.map(rank=>`## ${rank} (${groups.get(rank).length})\n${groups.get(rank).map(m=>`${icons[m.status]||icons.offline} ${esc(m.displayName||m.globalName||'Miembro de Discord')}`).join('\n')}`);
  const filter=document.getElementById('only-online').checked?' · _solo conectados_':'';
  return `# 👥 MIEMBROS — BLOOD MOON\n**Integrantes:** ${discordMembers.length} · **En línea:** ${connected}${filter}\n\n${sections.join('\n\n')}\n\n🕒 **Sincronizado:** ${formatDiscordUpdate(discordLastUpdated).replace('Actualizado ','')}`;
}
function renderDiscordMembers(){
  const list=document.getElementById('members-list');
  list.textContent='';
  const connected=discordMembers.filter(isConnectedMember).length;
  document.getElementById('members-online-count').textContent=`${connected} EN LÍNEA`;
  document.getElementById('members-total-count').textContent=String(discordMembers.length);
  document.getElementById('members-online-number').textContent=String(connected);
  document.getElementById('members-updated').textContent=formatDiscordUpdate(discordLastUpdated);
  const shown=visibleMembers();
  if(!shown.length){
    const empty=document.createElement('div');empty.className='members-empty';
    const title=document.createElement('strong');title.textContent=!discordApiReady?'Discord no disponible':discordMembers.length?'Todos desconectados':'No hay miembros para mostrar';
    const detail=document.createElement('span');detail.textContent=!discordApiReady?'Comprobá que Railway esté activo y que el bot pueda leer los miembros.':discordMembers.length?'Desactivá el filtro para ver a los desconectados.':'No se encontraron miembros con el rol Blood Moon o sus rangos.';
    empty.append(title,detail);list.append(empty);return;
  }
  const {groups,orderedRanks}=groupMembers(shown);
  orderedRanks.forEach(rankName=>{
    const group=document.createElement('section');group.className='rank-group';
    const heading=document.createElement('div');heading.className='rank-group-title';
    const title=document.createElement('span');title.textContent=rankName;
    const count=document.createElement('span');count.textContent=String(groups.get(rankName).length);
    heading.append(title,count);group.append(heading);
    groups.get(rankName).forEach(member=>{
      const card=document.createElement('article');card.className='member-card';
      const avatar=member.avatarUrl?document.createElement('img'):document.createElement('div');
      if(avatar.tagName==='IMG'){
        avatar.className='member-avatar';avatar.alt=`Foto de ${member.displayName||member.globalName||'miembro'}`;avatar.loading='lazy';avatar.src=member.avatarUrl;
        avatar.addEventListener('error',()=>{const fallback=document.createElement('div');fallback.className='member-avatar-fallback';fallback.textContent=initials(member.displayName||member.globalName||'miembro');avatar.replaceWith(fallback);},{once:true});
      }else{avatar.className='member-avatar-fallback';avatar.textContent=initials(member.displayName||member.globalName||'miembro');}
      const info=document.createElement('div');info.className='member-info';
      const display=document.createElement('div');display.className='member-display';display.textContent=member.displayName||member.globalName||'Miembro de Discord';
      const bottom=document.createElement('div');bottom.className='member-bottom';
      const [presenceLabel,presenceClass]=presenceInfo(member.status);
      const presence=document.createElement('span');presence.className=`member-presence ${presenceClass}`;
      const dot=document.createElement('span');dot.className='presence-dot';
      const label=document.createElement('span');label.textContent=presenceLabel;
      presence.append(dot,label);bottom.append(presence);info.append(display,bottom);card.append(avatar,info);group.append(card);
    });
    list.append(group);
  });
}

function showMembersLocked(message='Iniciá sesión con Discord. Solo quienes pertenezcan al servidor y tengan el rol Blood Moon pueden ver los miembros.'){
  discordMembers=[];discordApiReady=false;discordLastUpdated=null;
  setDiscordConnection('',authToken?'Verificando acceso':'Iniciá sesión');
  document.getElementById('members-total-count').textContent='—';
  document.getElementById('members-online-number').textContent='—';
  document.getElementById('members-online-count').textContent='—';
  document.getElementById('members-updated').textContent='Acceso restringido';
  const list=document.getElementById('members-list');list.textContent='';
  const empty=document.createElement('div');empty.className='members-empty';
  const title=document.createElement('strong');title.textContent='Lista de miembros protegida';
  const detail=document.createElement('span');detail.textContent=message;
  empty.append(title,detail);list.append(empty);
}
async function refreshDiscordMembers(){
  if(discordFetchInProgress)return;
  if(!authToken||!currentUser){showMembersLocked();return;}
  if(!discordApiConfigured()){
    setDiscordConnection('','Falta configurar Railway');
    document.getElementById('members-list').innerHTML='<div class="members-empty"><strong>Conexión pendiente</strong>En el código de index.html, reemplazá DISCORD_API_BASE por el dominio público de Railway.</div>';
    return;
  }
  discordFetchInProgress=true;
  const refresh=document.getElementById('refresh-members');refresh.disabled=true;refresh.textContent='Cargando…';
  setDiscordConnection('','Conectando con Discord…');
  try{
    const base=DISCORD_API_BASE.replace(/\/+$/,'');
    const response=await fetch(`${base}/api/members`,{method:'GET',cache:'no-store',headers:{'Accept':'application/json','Authorization':`Bearer ${authToken}`}});
    if(!response.ok){
      const errorPayload=await response.json().catch(()=>({}));
      if(response.status===401||response.status===403){
        authToken='';currentUser=null;sessionStorage.removeItem('bloodmoon_discord_token');renderCurrentUser();
        clearPrivatePanelData(errorPayload.error||'Tu cuenta debe pertenecer al servidor y tener el rol Blood Moon.');
        return;
      }
      if(response.status===404)throw new Error('La ruta /api/members no existe en Railway. Actualizá el servicio y redeployá.');
      throw new Error(errorPayload.error||`API respondió ${response.status}`);
    }
    const payload=await response.json();
    if(!payload.ready)throw new Error(payload.error||'El bot todavía no está conectado.');
    discordMembers=Array.isArray(payload.members)?payload.members:[];
    discordApiReady=true;discordLastUpdated=payload.updatedAt||new Date().toISOString();
    setDiscordConnection('ok','Discord conectado');
    renderDiscordMembers();
  }catch(error){
    discordApiReady=false;
    setDiscordConnection('error','No se pudo conectar');
    const list=document.getElementById('members-list');list.textContent='';
    const empty=document.createElement('div');empty.className='members-empty';
    const title=document.createElement('strong');title.textContent='No se pudieron cargar los miembros';
    const detail=document.createElement('span');detail.textContent=`${error.message}. Revisá que Railway tenga desplegada la versión del bot con /api/members, CORS y que el bot esté en línea.`;
    empty.append(title,detail);list.append(empty);
    console.warn('Discord API:',error);
  }finally{
    discordFetchInProgress=false;refresh.disabled=false;refresh.textContent='↻ Actualizar';
  }
}

function renderCurrentUser(){
  const name=document.getElementById('current-user-name');
  const rank=document.getElementById('current-user-rank');
  const button=document.getElementById('discord-login');
  const wrap=document.getElementById('current-user');
  const old=wrap.querySelector('img,.current-user-avatar');if(old)old.remove();
  if(currentUser){
    name.textContent=currentUser.displayName||currentUser.username||'Usuario Discord';
    rank.textContent=currentUser.rank||'SIN RANGO';
    if(currentUser.avatarUrl){const img=document.createElement('img');img.src=currentUser.avatarUrl;img.alt='';wrap.insertBefore(img,wrap.firstChild);}
    button.textContent='Cerrar sesión';button.dataset.action='logout';
  }else{
    name.textContent='No has iniciado sesión';rank.textContent='Discord';
    button.textContent='Ingresar con Discord';button.dataset.action='login';
  }
}
function clearPrivatePanelData(message='Iniciá sesión con Discord y verificá que tu cuenta pertenezca al servidor con el rol Blood Moon.'){
  discordMembers=[];discordApiReady=false;discordLastUpdated=null;
  galleryImages=[];galleryCursor=null;galleryHasMore=false;galleryLoading=false;galleryLoaded=false;
  closeGalleryImage();
  renderDiscordGallery();
  showMembersLocked(message);
  gallerySetConnectionState('Acceso restringido');
  gallerySetStatus('');
  gallerySetEmpty('Galería protegida',message);
}
async function loadCurrentUser(){
  if(!authToken){currentUser=null;renderCurrentUser();clearPrivatePanelData();return;}
  try{
    const response=await fetch(`${DISCORD_API_BASE.replace(/\/+$/,'')}/api/me`,{headers:{'Authorization':`Bearer ${authToken}`,'Accept':'application/json'},cache:'no-store'});
    const payload=await response.json().catch(()=>({}));
    if(!response.ok)throw new Error(payload.error||'Tu sesión no es válida o no tenés acceso.');
    currentUser=payload.user||null;
    if(!currentUser)throw new Error('No se encontró el usuario');
  }catch(error){authToken='';sessionStorage.removeItem('bloodmoon_discord_token');currentUser=null;renderCurrentUser();clearPrivatePanelData(error.message);return;}
  renderCurrentUser();
}
function handleAuthRedirect(){
  const hash=new URLSearchParams(window.location.hash.slice(1));
  const token=hash.get('discord_token');
  if(token){authToken=token;sessionStorage.setItem('bloodmoon_discord_token',token);history.replaceState(null,'',window.location.pathname+window.location.search);}
  if(hash.get('auth_error'))history.replaceState(null,'',window.location.pathname+window.location.search);
}
function startDiscordLogin(){window.location.href=`${DISCORD_API_BASE.replace(/\/+$/,'')}/auth/discord`;}
function logoutDiscord(){authToken='';currentUser=null;sessionStorage.removeItem('bloodmoon_discord_token');renderCurrentUser();clearPrivatePanelData();}
async function copyText(text,statusId,successMessage){
  const status=document.getElementById(statusId);status.classList.remove('error');
  try{
    if(navigator.clipboard && window.isSecureContext){
      await navigator.clipboard.writeText(text);
    }else{
      fallbackCopy(text);
    }
    status.textContent=successMessage;status.classList.add('show');
    window.clearTimeout(status._timer);status._timer=window.setTimeout(()=>status.classList.remove('show'),2800);
  }catch(err){
    try{fallbackCopy(text);status.textContent=successMessage;status.classList.add('show');}
    catch(e){status.textContent='No se pudo copiar automáticamente. Seleccioná y copiá el texto manualmente.';status.classList.add('show');}
  }
}
function fallbackCopy(text){
  const area=document.createElement('textarea');area.value=text;area.setAttribute('readonly','');
  area.style.position='fixed';area.style.opacity='0';area.style.pointerEvents='none';
  document.body.append(area);area.select();area.setSelectionRange(0,area.value.length);
  const ok=document.execCommand('copy');area.remove();if(!ok)throw new Error('No se pudo copiar');
}
function flashStatus(id,message,isError){
  const st=document.getElementById(id);
  st.textContent=message;st.classList.toggle('error',Boolean(isError));st.classList.add('show');
  window.clearTimeout(st._timer);st._timer=window.setTimeout(()=>st.classList.remove('show'),4500);
}
async function sendToDiscord(text,statusId,okMessage,button){
  if(!text)return flashStatus(statusId,'No hay nada para enviar.',true);
  if(!currentUser||!authToken)return flashStatus(statusId,'Iniciá sesión con Discord para enviar a Discord.',true);
  button.disabled=true;
  try{
    const response=await fetch(`${DISCORD_API_BASE.replace(/\/+$/,'')}/api/webhook`,{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${authToken}`},body:JSON.stringify({content:text})});
    const data=await response.json().catch(()=>({}));
    if(!response.ok)throw new Error(data.error||`El servidor respondió ${response.status}`);
    flashStatus(statusId,okMessage);
  }catch(error){flashStatus(statusId,error instanceof TypeError?'No se pudo conectar con el servidor.':error.message,true);}
  finally{button.disabled=false;}
}


/* ===== Galería de imágenes desde Discord ===== */
const GALLERY_PAGE_SIZE=60;
const GALLERY_ZOOM_MIN=0.5;
const GALLERY_ZOOM_MAX=4;
const GALLERY_ZOOM_STEP=0.25;
let galleryImages=[];
let galleryCursor=null;
let galleryHasMore=false;
let galleryLoading=false;
let galleryLoaded=false;
let galleryCurrentIndex=0;
let galleryZoom=1;
function gallerySetConnectionState(message){
  const state=document.getElementById('gallery-connection-state');
  if(state)state.textContent=message;
}
function gallerySetStatus(message,isError=false){
  const status=document.getElementById('gallery-status');
  status.textContent=message||'';
  status.classList.toggle('error',Boolean(isError));
}
function gallerySetEmpty(title,message){
  document.getElementById('gallery-empty-title').textContent=title;
  document.getElementById('gallery-empty-message').textContent=message;
  document.getElementById('gallery-empty').hidden=galleryImages.length>0;
}
function galleryTimestampLabel(iso){
  if(!iso)return 'Fecha no disponible';
  const date=new Date(iso);
  if(Number.isNaN(date.getTime()))return 'Fecha no disponible';
  return new Intl.DateTimeFormat('es-AR',{timeZone:'UTC',weekday:'long',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(date);
}
function renderDiscordGallery(){
  const grid=document.getElementById('gallery-grid');
  const empty=document.getElementById('gallery-empty');
  const count=document.getElementById('gallery-count');
  const more=document.getElementById('gallery-load-more');
  count.textContent=galleryImages.length===1?'1 imagen':`${galleryImages.length} imágenes`;
  grid.innerHTML=galleryImages.map((item,index)=>{
    const label=galleryTimestampLabel(item.createdAt);
    return `<button class="gallery-item" type="button" data-gallery-index="${index}" aria-label="Abrir imagen subida ${gmEscape(label)}"><img src="${gmEscape(item.url)}" alt="Captura compartida en Discord" loading="lazy" referrerpolicy="no-referrer"><span class="gallery-item-caption">${gmEscape(label)}</span></button>`;
  }).join('');
  grid.hidden=galleryImages.length===0;
  empty.hidden=galleryImages.length!==0;
  more.hidden=!galleryHasMore;
  more.disabled=galleryLoading;
  more.textContent=galleryLoading?'Cargando…':'Cargar más imágenes';
  if(galleryImages.length){
    grid.querySelectorAll('[data-gallery-index]').forEach(button=>button.addEventListener('click',()=>openGalleryImage(Number(button.dataset.galleryIndex))));
  }
}
function setGalleryZoom(value){
  galleryZoom=Math.min(GALLERY_ZOOM_MAX,Math.max(GALLERY_ZOOM_MIN,value));
  const image=document.getElementById('gallery-lightbox-image');
  image.style.transform=`scale(${galleryZoom})`;
  document.getElementById('gallery-zoom-level').textContent=`${Math.round(galleryZoom*100)}%`;
  document.getElementById('gallery-zoom-out').disabled=galleryZoom<=GALLERY_ZOOM_MIN;
  document.getElementById('gallery-zoom-in').disabled=galleryZoom>=GALLERY_ZOOM_MAX;
}
function updateGalleryLightboxPosition(){
  const count=galleryImages.length;
  document.getElementById('gallery-lightbox-position').textContent=count?`${galleryCurrentIndex+1} / ${count}`:'';
}
function openGalleryImage(index){
  if(!galleryImages.length)return;
  galleryCurrentIndex=((index%galleryImages.length)+galleryImages.length)%galleryImages.length;
  const item=galleryImages[galleryCurrentIndex];
  const modal=document.getElementById('gallery-lightbox');
  const img=document.getElementById('gallery-lightbox-image');
  img.src=item.url;img.alt='Captura compartida en Discord';
  document.getElementById('gallery-lightbox-caption').textContent=galleryTimestampLabel(item.createdAt);
  modal.hidden=false;modal.setAttribute('aria-hidden','false');
  setGalleryZoom(1);
  updateGalleryLightboxPosition();
}
function moveGalleryImage(direction){
  if(!galleryImages.length)return;
  openGalleryImage(galleryCurrentIndex+direction);
}
function closeGalleryImage(){
  const modal=document.getElementById('gallery-lightbox');
  if(!modal)return;
  modal.hidden=true;modal.setAttribute('aria-hidden','true');
  const img=document.getElementById('gallery-lightbox-image');
  img.removeAttribute('src');img.style.transform='scale(1)';
  galleryZoom=1;
}
async function loadDiscordGallery(reset=false){
  if(galleryLoading)return;
  if(!authToken||!currentUser){
    galleryImages=[];galleryCursor=null;galleryHasMore=false;galleryLoaded=false;
    gallerySetConnectionState('Iniciá sesión');
    gallerySetEmpty('Iniciá sesión con Discord','Solo pueden ver esta galería las cuentas que pertenezcan al servidor y tengan el rol Blood Moon.');
    gallerySetStatus('');renderDiscordGallery();return;
  }
  if(reset){galleryImages=[];galleryCursor=null;galleryHasMore=false;galleryLoaded=false;}
  galleryLoading=true;
  gallerySetConnectionState('Conectando…');
  const refresh=document.getElementById('gallery-refresh');
  refresh.disabled=true;refresh.textContent='Cargando…';
  document.getElementById('gallery-load-more').disabled=true;
  gallerySetStatus('Consultando las imágenes compartidas en Discord…');
  if(!galleryImages.length)gallerySetEmpty('Cargando galería','Buscando imágenes en el canal configurado.');
  try{
    const base=DISCORD_API_BASE.replace(/\/+$/,'');
    const query=new URLSearchParams({limit:String(GALLERY_PAGE_SIZE)});
    if(galleryCursor)query.set('before',galleryCursor);
    const response=await fetch(`${base}/api/images?${query.toString()}`,{method:'GET',cache:'no-store',headers:{'Accept':'application/json','Authorization':`Bearer ${authToken}`}});
    const payload=await response.json().catch(()=>({}));
    if(!response.ok){
      if(response.status===401||response.status===403){
        authToken='';currentUser=null;sessionStorage.removeItem('bloodmoon_discord_token');renderCurrentUser();
        clearPrivatePanelData(payload.error||'Tu cuenta debe pertenecer al servidor y tener el rol Blood Moon.');
        return;
      }
      if(response.status===404)throw new Error('No existe /api/images en Railway. Subí el server.js actualizado y volvé a desplegar.');
      throw new Error(payload.error||`La API respondió ${response.status}.`);
    }
    const incoming=Array.isArray(payload.images)?payload.images:[];
    const seen=new Set(galleryImages.map(item=>item.id));
    incoming.forEach(item=>{if(item?.id&&item.url&&!seen.has(item.id)){galleryImages.push(item);seen.add(item.id);}});
    galleryCursor=payload.nextBefore||null;
    galleryHasMore=Boolean(payload.hasMore&&galleryCursor);
    galleryLoaded=true;
    gallerySetConnectionState('Conectada');
    if(payload.channelName)document.getElementById('gallery-channel-name').textContent=payload.channelName;
    gallerySetStatus(galleryImages.length?`Actualizado ${new Date(payload.updatedAt||Date.now()).toLocaleTimeString('es-AR',{hour:'2-digit',minute:'2-digit'})}`:'');
    if(!galleryImages.length)gallerySetEmpty('No hay imágenes para mostrar','No se encontraron imágenes en los mensajes consultados del canal. Revisá los permisos del bot y el historial del canal.');
    renderDiscordGallery();
  }catch(error){
    gallerySetConnectionState('Error de conexión');
    gallerySetStatus(error.message,true);
    if(!galleryImages.length)gallerySetEmpty('No se pudo cargar la galería',error.message);
    renderDiscordGallery();
    console.warn('Discord gallery:',error);
  }finally{
    galleryLoading=false;refresh.disabled=false;refresh.textContent='↻ Actualizar';renderDiscordGallery();
  }
}
function setExpandedMode(enabled){
  document.body.classList.toggle('expanded-mode',Boolean(enabled));
  const button=document.getElementById('expanded-mode-toggle');
  button.setAttribute('aria-pressed',String(Boolean(enabled)));
  button.textContent=enabled?'⛶ Modo normal':'⛶ Modo ampliado';
  try{localStorage.setItem('gtahub_expanded_mode',enabled?'1':'0');}catch(error){}
}

function setTab(tab){
  const validTabs=['prices','plans','activities','images','orders'];
  const activeTab=validTabs.includes(tab)?tab:'prices';
  document.getElementById('prices-panel').hidden=activeTab!=='prices';
  document.getElementById('plans-panel').hidden=activeTab!=='plans';
  document.getElementById('activities-panel').hidden=activeTab!=='activities';
  document.getElementById('images-panel').hidden=activeTab!=='images';
  document.getElementById('orders-panel').hidden=activeTab!=='orders';

  document.querySelectorAll('[data-tab]').forEach(btn=>{
    const isCurrent=btn.dataset.tab===activeTab;
    btn.classList.toggle('active',isCurrent);
    btn.setAttribute('aria-selected',String(isCurrent));
  });
}

document.querySelectorAll('[data-tab]').forEach(btn=>btn.addEventListener('click',()=>{setTab(btn.dataset.tab);if(btn.dataset.tab==='images'&&!galleryLoaded)loadDiscordGallery(true);}));
document.getElementById('expanded-mode-toggle').addEventListener('click',()=>setExpandedMode(!document.body.classList.contains('expanded-mode')));
document.getElementById('gallery-refresh').addEventListener('click',()=>loadDiscordGallery(true));
document.getElementById('gallery-load-more').addEventListener('click',()=>loadDiscordGallery(false));
document.getElementById('gallery-lightbox-close').addEventListener('click',closeGalleryImage);
document.getElementById('gallery-prev').addEventListener('click',()=>moveGalleryImage(-1));
document.getElementById('gallery-next').addEventListener('click',()=>moveGalleryImage(1));
document.getElementById('gallery-zoom-in').addEventListener('click',()=>setGalleryZoom(galleryZoom+GALLERY_ZOOM_STEP));
document.getElementById('gallery-zoom-out').addEventListener('click',()=>setGalleryZoom(galleryZoom-GALLERY_ZOOM_STEP));
document.getElementById('gallery-zoom-reset').addEventListener('click',()=>setGalleryZoom(1));
document.getElementById('gallery-lightbox').addEventListener('click',event=>{if(event.target.id==='gallery-lightbox')closeGalleryImage();});
document.getElementById('gallery-lightbox-stage').addEventListener('wheel',event=>{
  if(document.getElementById('gallery-lightbox').hidden)return;
  event.preventDefault();setGalleryZoom(galleryZoom+(event.deltaY<0?GALLERY_ZOOM_STEP:-GALLERY_ZOOM_STEP));
},{passive:false});
document.getElementById('location-select').addEventListener('change',renderPlans);
document.getElementById('clear-plans').addEventListener('click',clearCurrentPlans);
document.getElementById('activity-search').addEventListener('input',renderGroupMissionBoard);
document.getElementById('activity-filter').addEventListener('change',renderGroupMissionBoard);
document.getElementById('gm-filter-day').addEventListener('change',renderGroupMissionBoard);
document.getElementById('reset-activities').addEventListener('click',()=>{
  document.getElementById('activity-search').value='';
  document.getElementById('activity-filter').value='all';
  document.getElementById('gm-filter-day').value='all';
  gmSetView('grid');
  renderGroupMissionBoard();
});
document.getElementById('gm-view-grid').addEventListener('click',()=>gmSetView('grid'));
document.getElementById('gm-view-table').addEventListener('click',()=>gmSetView('table'));
document.getElementById('gm-modal-backdrop').addEventListener('click',e=>{
  if(e.target.id==='gm-modal-backdrop')gmCloseModal();
});
document.addEventListener('keydown',e=>{
  const lightbox=document.getElementById('gallery-lightbox');
  if(lightbox&&!lightbox.hidden){
    if(e.key==='Escape'){closeGalleryImage();e.preventDefault();return;}
    if(e.key==='ArrowLeft'){moveGalleryImage(-1);e.preventDefault();return;}
    if(e.key==='ArrowRight'){moveGalleryImage(1);e.preventDefault();return;}
    if(e.key==='+'||e.key==='='){setGalleryZoom(galleryZoom+GALLERY_ZOOM_STEP);e.preventDefault();return;}
    if(e.key==='-'){setGalleryZoom(galleryZoom-GALLERY_ZOOM_STEP);e.preventDefault();return;}
    if(e.key==='0'){setGalleryZoom(1);e.preventDefault();return;}
  }
  if(e.key==='Escape')gmCloseModal();
});

document.getElementById('refresh-members').addEventListener('click',refreshDiscordMembers);
document.getElementById('discord-login').addEventListener('click',()=>{if(document.getElementById('discord-login').dataset.action==='logout')logoutDiscord();else startDiscordLogin();});
document.getElementById('copy-prices').addEventListener('click',()=>copyText(priceText(),'status-prices','✓ Lista de precios copiada. Ya podés pegarla en Discord.'));
document.getElementById('copy-plans').addEventListener('click',()=>{if(!currentUser){const st=document.getElementById('status-plans');st.textContent='Iniciá sesión con Discord para copiar el recuento con tu nombre.';st.classList.add('show');return;}const loc=document.getElementById('location-select').value;copyText(planText(loc),'status-plans','✓ Recuento del almacén copiado. Ya podés pegarlo en Discord.');});
document.getElementById('copy-both-plans').addEventListener('click',()=>{if(!currentUser){const st=document.getElementById('status-plans');st.textContent='Iniciá sesión con Discord para copiar el recuento con tu nombre.';st.classList.add('show');return;}copyText(bothPlansText(),'status-plans','✓ Recuento de ambos almacenes copiado.');});
document.getElementById('copy-activities').addEventListener('click',()=>{
  const text = activitiesText();
  if(!text) return flashStatus('status-activities','No hay actividades para copiar.',true);
  copyText(text,'status-activities','✓ Actividades de grupo copiadas.');
});
const onClick=(id,fn)=>document.getElementById(id).addEventListener('click',fn);
const currentLocation=()=>document.getElementById('location-select').value;
onClick('send-prices',e=>sendToDiscord(priceText(),'status-prices','✓ Lista de precios enviada a Discord.',e.currentTarget));
onClick('send-plans',e=>sendToDiscord(planText(currentLocation()),'status-plans','✓ Recuento del almacén enviado a Discord.',e.currentTarget));
onClick('send-both-plans',e=>sendToDiscord(bothPlansText(),'status-plans','✓ Recuento de ambos almacenes enviado a Discord.',e.currentTarget));
onClick('send-activities',e=>sendToDiscord(activitiesText(),'status-activities','✓ Actividades de grupo enviadas a Discord.',e.currentTarget));
onClick('copy-members',()=>{const text=membersText();if(text)copyText(text,'status-members','✓ Lista de miembros copiada.');else flashStatus('status-members','No hay miembros para copiar.',true);});
onClick('send-members',e=>sendToDiscord(membersText(),'status-members','✓ Lista de miembros enviada a Discord.',e.currentTarget));
document.getElementById('only-online').addEventListener('change',renderDiscordMembers);

/* ===== Calendario GTAHub: únicamente actividades de GRUPO ===== */
const GROUP_FACTION_DB = {
  "roba un vehiculo|grupo": {
    "img": "https://cdn.gtahub.gg/mission-robv.jpg",
    "pts": 6,
    "req": "Ninguno",
    "desc": "Deberás ir en búsqueda de un vehículo para robarlo y luego entregarlo a un contacto de venta rápida.",
    "loot": [
      "$2,000",
      "Cargador ampliado",
      "Cargador de tambor",
      "Empuñadura",
      "Kit de pintura",
      "Linterna táctica",
      "Mira compacta",
      "Silenciador"
    ]
  },
  "mision de trafico ilegal|grupo": {
    "img": "https://cdn.gtahub.gg/mission-meta.png",
    "pts": 2,
    "req": "Ninguno",
    "desc": "Deberás ir en búsqueda de la carga, encontrarla lo más rápido para tomarla, llevarla a salvo hasta su punto de entrega y luego reclamar la recompensa que lleve dentro.",
    "loot": [
      "Balas de Pistola",
      "Cargador ampliado",
      "Cargador de tambor",
      "Empuñadura",
      "Fósforo",
      "Gas butano",
      "Kit de pintura",
      "Linterna táctica",
      "Mira compacta",
      "Peróxido de hidrógeno",
      "Pistola de combate",
      "Pseudoefedrina",
      "Silenciador",
      "Yodo"
    ]
  },
  "robo a negocio|grupo": {
    "img": "https://cdn.gtahub.gg/missions/robbusiness.png",
    "pts": 7,
    "req": "Tablet + Martillo + Plano arquitectónico",
    "desc": "Dirígete a un negocio al cual puedes ingresar para robar, lo que encuentres de valor en su interior puedes venderlo y obtener ganancias.",
    "loot": [
      "Caja con ropa",
      "Caja de Redwood",
      "Caja de Sinsimito",
      "Caja de auriculares",
      "Caja de champagne",
      "Caja de laptop",
      "Caja de televisión",
      "Caja de teléfono",
      "Cargador ampliado",
      "Cargador de tambor",
      "Empuñadura",
      "Kit de pintura",
      "Linterna táctica",
      "Maletín con joyería",
      "Mira compacta",
      "Mostrador de anillos",
      "Mostrador de brazaletes",
      "Pendrive",
      "Silenciador"
    ]
  },
  "lancha encallada|grupo": {
    "img": "https://cdn.gtahub.gg/missions/searchboat.png",
    "pts": 5,
    "req": "Ninguno",
    "desc": "Deberás ir en búsqueda de unos botes, estos han encallado, pero puedes tener suerte y encontrar una gran recompensa en uno de estos.",
    "loot": [
      "Acetona",
      "Balas de Pistola",
      "Bismuto",
      "Bolsa de Éxtasis",
      "Cargador ampliado",
      "Cargador de tambor",
      "Disolvente industrial",
      "Empuñadura",
      "Jeringa de Heroína",
      "Kit de pintura",
      "Linterna táctica",
      "Mira compacta",
      "Pistola vintage",
      "Silenciador"
    ]
  },
  "elaboracion de metanfetamina (dia 1)|grupo": {
    "img": "https://cdn.gtahub.gg/missions/methcarestage1.png",
    "pts": 31,
    "req": "Guardar bien la fotografía obtenida (Sin esta NO podrás reclamar tu recompensa)",
    "desc": "En el primer día, tendrás que documentar tu llegada al establecimiento y tomar los químicos que dejaremos dentro de un gran tambo para prepararlos para la siguiente etapa.",
    "loot": [
      "Foto meta Día #1",
      "Cargador ampliado",
      "Cargador de tambor",
      "Empuñadura",
      "Kit de pintura",
      "Linterna táctica",
      "Mira compacta",
      "Silenciador"
    ]
  },
  "elaboracion de metanfetamina (dia 2)|grupo": {
    "img": "https://cdn.gtahub.gg/missions/methcarestage2.png",
    "pts": 32,
    "req": "Guardar bien la fotografía obtenida (Sin esta NO podrás reclamar tu recompensa)",
    "desc": "En el segundo día, tendrás que documentar tu llegada al establecimiento y dejar la mezcla de químicos en bandejas que se guardarán dentro de los refrigeradores.",
    "loot": [
      "Foto meta Día #2",
      "Cargador ampliado",
      "Cargador de tambor",
      "Empuñadura",
      "Kit de pintura",
      "Linterna táctica",
      "Mira compacta",
      "Silenciador"
    ]
  },
  "elaboracion de metanfetamina (dia 3)|grupo": {
    "img": "https://cdn.gtahub.gg/missions/methcarestage3.png",
    "pts": 31,
    "req": "Un martillo (Guardar bien la fotografía obtenida)",
    "desc": "En el tercer día, tendrás que documentar tu llegada al establecimiento y tomar las bandejas de los refrigeradores para moler el producto y dejarlo listo para su distribución.",
    "loot": [
      "Foto meta Día #3",
      "Cargador ampliado",
      "Cargador de tambor",
      "Empuñadura",
      "Kit de pintura",
      "Linterna táctica",
      "Mira compacta",
      "Silenciador"
    ]
  },
  "dia de la recompensa|grupo": {
    "img": "https://cdn.gtahub.gg/missions/methcarereward.png",
    "pts": 100,
    "req": "Llevar las tres fotografías de los días anteriores (Día 1, 2 y 3)",
    "desc": "En este último día, presentarás las fotos que tomaste de tu progreso en las tres etapas anteriores para recibir tu gran recompensa.",
    "loot": [
      "$16,000",
      "Bolsa de Meta rebajada",
      "Cargador ampliado",
      "Cargador de tambor",
      "Empuñadura",
      "Kit de pintura",
      "Linterna táctica",
      "Mira compacta",
      "Silenciador"
    ]
  },
  "dia de recompensa|grupo": {
    "img": "https://cdn.gtahub.gg/missions/methcarereward.png",
    "pts": 100,
    "req": "Llevar las tres fotografías de los días anteriores (Día 1, 2 y 3)",
    "desc": "En este último día, presentarás las fotos que tomaste de tu progreso en las tres etapas anteriores para recibir tu gran recompensa.",
    "loot": [
      "$16,000",
      "Bolsa de Meta rebajada",
      "Cargador ampliado",
      "Cargador de tambor",
      "Empuñadura",
      "Kit de pintura",
      "Linterna táctica",
      "Mira compacta",
      "Silenciador"
    ]
  },
  "reparto aereo|grupo": {
    "img": "https://cdn.gtahub.gg/missions/searchdropbox.png",
    "pts": 7,
    "req": "Un taladro",
    "desc": "Deberás ir en búsqueda de unos importantes productos que han sido lanzados directos de unos aviones hacia la tierra, sé rápido y encuentra el paquete correcto.",
    "loot": [
      "Acetona",
      "Balas de Pistola",
      "Bismuto",
      "Cargador ampliado",
      "Cargador de tambor",
      "Empuñadura",
      "Kit de pintura",
      "Linterna táctica",
      "Mira compacta",
      "Pistola vintage",
      "Silenciador",
      "Tolueno"
    ]
  },
  "busqueda de contenedores|grupo": {
    "img": "https://cdn.gtahub.gg/missions/searchcontainer.png",
    "pts": 10,
    "req": "Un taladro",
    "desc": "Deberás ir en búsqueda de mercancía camuflada entre contenedores para no levantar sospechas, hazte con su contenido lo antes posible.",
    "loot": [
      "Balas de Pistola",
      "Bolsa de Extasis",
      "Cargador ampliado",
      "Cargador de tambor",
      "Disolvente industrial",
      "Empuñadura",
      "Jeringa de Heroina",
      "Kit de pintura",
      "Linterna táctica",
      "Mira compacta",
      "Silenciador",
      "Tolueno"
    ]
  }
};
const GROUP_CSV_SOURCE = `Roba un vehiculo;15-17,17-19,19-21;mar,mie;grupo
Mision de trafico ilegal;9-12,17-20,22-23;lun,jue,sab;grupo
Robo a negocio;0-11,12-23;lun,mie,vie,dom;grupo
Lancha encallada;2-4,16-18,18-20,20-22;lun,mar,vie,dom;grupo
Elaboracion de metanfetamina (dia 1);7-23;lun;grupo
Elaboracion de metanfetamina (dia 2);7-23;mie;grupo
Elaboracion de metanfetamina (dia 3);7-23;vie;grupo
Dia de la recompensa;7-23;dom;grupo
Reparto aereo;9-12,17-20,22-23;mar,vie;grupo
Busqueda de contenedores;2-4,18-20,20-22,22-23;mar,mie,vie,sab;grupo`;
const GM_DAY_KEYS = ['lun','mar','mie','jue','vie','sab','dom'];
const GM_DAY_NAMES = {lun:'Lunes',mar:'Martes',mie:'Miércoles',jue:'Jueves',vie:'Viernes',sab:'Sábado',dom:'Domingo'};
let gmTimeMode = localStorage.getItem('gtahub_time_mode') || 'local';
let gmView = 'grid';
let gmMissions = [];

function gmNormalize(value){
  return String(value||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
}
function gmEscape(value){
  return String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
function gmCleanName(value){
  return String(value||'').trim().replace(/^mision/i,'Misión').replace(/quimicos/i,'químicos').replace(/organos/i,'órganos').replace(/vehiculos/i,'vehículos').replace(/almacen/i,'almacén').replace(/acuatica/i,'acuática');
}
function gmGetMeta(name){
  const key=`${gmNormalize(name)}|grupo`;
  if(GROUP_FACTION_DB[key])return GROUP_FACTION_DB[key];
  for(const entryKey in GROUP_FACTION_DB){
    const [keyName,keyFaction]=entryKey.split('|');
    const target=gmNormalize(name);
    if(keyFaction==='grupo'&&(keyName.includes(target)||target.includes(keyName)))return GROUP_FACTION_DB[entryKey];
  }
  return {img:'https://cdn.gtahub.gg/ui/maletin.png',pts:5,req:'Requisitos de grupo',desc:'Actividad oficial de grupo.',loot:['Recompensas y puntos diarios']};
}
function gmParseSource(){
  return GROUP_CSV_SOURCE.trim().split(/\r?\n/).map(line=>{
    const parts=line.split(';');
    if(parts.length<4||parts[3].trim().toLowerCase()!=='grupo')return null;
    const [name,timesRaw,daysRaw]=parts;
    return {
      name:gmCleanName(name),
      times:timesRaw.split(',').map(slot=>{const [start,end]=slot.split('-').map(Number);return {start,end};}),
      days:daysRaw.split(',').map(day=>day.trim().toLowerCase()),
      group:'grupo',
      meta:gmGetMeta(name)
    };
  }).filter(Boolean);
}
function gmOffsetMinutes(){return -new Date().getTimezoneOffset();}
function gmOffsetString(){
  const offset=gmOffsetMinutes();const sign=offset>=0?'+':'-';const abs=Math.abs(offset);
  const hours=Math.floor(abs/60);const mins=abs%60;
  return mins===0?`GMT${sign}${hours}`:`GMT${sign}${hours}:${String(mins).padStart(2,'0')}`;
}
function gmSchedule(mission){
  if(gmTimeMode==='utc'){
    const timesDisplay=mission.times.map(slot=>{
      const label=`${String(slot.start).padStart(2,'0')}-${String(slot.end).padStart(2,'0')}hs`;
      return {label,fullLabel:label,originalSlot:slot};
    });
    const daysStr=mission.days.includes('todos')?'Todos los días':mission.days.map(day=>GM_DAY_NAMES[day]||day).join(', ');
    return {timesDisplay,daysStr,dayKeysList:mission.days};
  }
  const offset=gmOffsetMinutes();
  const shiftedDays=new Set();
  const timesDisplay=mission.times.map(slot=>{
    const startTotal=slot.start*60+offset;const endTotal=slot.end*60+offset;
    const startLocal=((startTotal%1440)+1440)%1440;const endLocal=((endTotal%1440)+1440)%1440;
    const sh=Math.floor(startLocal/60),sm=startLocal%60,eh=Math.floor(endLocal/60),em=endLocal%60;
    const dayShift=Math.floor(startTotal/1440);
    const label=sm===0&&em===0?`${String(sh).padStart(2,'0')}-${String(eh).padStart(2,'0')}hs`:`${String(sh).padStart(2,'0')}:${String(sm).padStart(2,'0')}-${String(eh).padStart(2,'0')}:${String(em).padStart(2,'0')}hs`;
    if(!mission.days.includes('todos'))mission.days.forEach(day=>{
      const originalIndex=GM_DAY_KEYS.indexOf(day);
      if(originalIndex!==-1)shiftedDays.add(GM_DAY_KEYS[((originalIndex+dayShift)%7+7)%7]);
    });
    return {label,fullLabel:label,originalSlot:slot};
  });
  if(mission.days.includes('todos'))return {timesDisplay,daysStr:'Todos los días',dayKeysList:['todos']};
  const dayKeysList=GM_DAY_KEYS.filter(day=>shiftedDays.has(day));
  return {timesDisplay,daysStr:dayKeysList.map(day=>GM_DAY_NAMES[day]).join(', '),dayKeysList};
}
function gmAvailability(mission){
  const now=new Date();
  const utcHour=now.getUTCHours(),utcMinute=now.getUTCMinutes();
  const utcDay=GM_DAY_KEYS[(now.getUTCDay()+6)%7];
  const localDay=GM_DAY_KEYS[(now.getDay()+6)%7];
  const schedule=gmSchedule(mission);
  const utcDayMatch=mission.days.includes('todos')||mission.days.includes(utcDay);
  let isActiveNow=false,activeSlot=null,nextTimeStr='';
  if(utcDayMatch){
    for(const slot of mission.times){
      if(utcHour>=slot.start&&utcHour<slot.end){
        isActiveNow=true;activeSlot=slot;
        const minutesLeft=(slot.end-utcHour)*60-utcMinute;
        const hoursLeft=Math.floor(minutesLeft/60),minsLeft=minutesLeft%60;
        nextTimeStr=`Cierra en ${hoursLeft>0?hoursLeft+'h ':''}${minsLeft}m`;
        break;
      }
    }
  }
  const isTodayMatch=gmTimeMode==='local'?(schedule.dayKeysList.includes('todos')||schedule.dayKeysList.includes(localDay)):utcDayMatch;
  if(!isActiveNow){
    if(utcDayMatch){
      const upcoming=mission.times.filter(slot=>slot.start>utcHour).sort((a,b)=>a.start-b.start)[0];
      if(upcoming){const mins=(upcoming.start-utcHour)*60-utcMinute;const hrs=Math.floor(mins/60),rest=mins%60;nextTimeStr=`Abre en ${hrs>0?hrs+'h ':''}${rest}m`;}
      else nextTimeStr=isTodayMatch?'Finalizó por hoy':`Disponible: ${schedule.daysStr}`;
    }else nextTimeStr=isTodayMatch?'Abre hoy':`Disponible: ${schedule.daysStr}`;
  }
  return {isActiveNow,activeSlot,isTodayMatch,nextTimeStr,schedule};
}
function gmUpdateClock(){
  const now=new Date();const time=gmTimeMode==='utc'?now.toISOString().slice(11,19)+' UTC':new Intl.DateTimeFormat('es-AR',{hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(now);
  const day=gmTimeMode==='utc'?GM_DAY_NAMES[GM_DAY_KEYS[(now.getUTCDay()+6)%7]]:new Intl.DateTimeFormat('es-AR',{weekday:'long'}).format(now);
  const timeEl=document.getElementById('gm-clock-time'),dayEl=document.getElementById('gm-clock-day');
  if(timeEl)timeEl.textContent=time;if(dayEl)dayEl.textContent=`HOY: ${day} · ${gmTimeMode==='utc'?'UTC':gmOffsetString()}`;
  const badge=document.getElementById('tzOffsetBadge');if(badge)badge.textContent=gmOffsetString();
  document.getElementById('btnTzLocal')?.classList.toggle('active',gmTimeMode==='local');
  document.getElementById('btnTzUTC')?.classList.toggle('active',gmTimeMode==='utc');
}
function gmSetTimeMode(mode){
  gmTimeMode=mode==='utc'?'utc':'local';
  try{localStorage.setItem('gtahub_time_mode',gmTimeMode);}catch(error){}
  gmUpdateClock();renderGroupMissionBoard();
}
function gmSetView(view){
  gmView=view==='table'?'table':'grid';
  document.getElementById('gm-view-grid').classList.toggle('active',gmView==='grid');
  document.getElementById('gm-view-table').classList.toggle('active',gmView==='table');
  document.getElementById('groupMissionsGrid').hidden=gmView!=='grid';
  document.getElementById('groupMissionsTable').hidden=gmView!=='table';
}
function gmStatusInfo(mission,availability){
  if(availability.isActiveNow)return {className:'active',label:'● DISPONIBLE AHORA'};
  if(availability.isTodayMatch)return {className:'today',label:`◷ ${availability.nextTimeStr}`};
  return {className:'',label:`◷ ${availability.nextTimeStr}`};
}
function gmMatches(mission,availability){
  const query=gmNormalize(document.getElementById('activity-search').value);
  const stateFilter=document.getElementById('activity-filter').value;
  const dayFilter=document.getElementById('gm-filter-day').value;
  if(stateFilter==='active'&&!availability.isActiveNow)return false;
  if(stateFilter==='today'&&!availability.isTodayMatch)return false;
  if(dayFilter!=='all'&&!availability.schedule.dayKeysList.includes('todos')&&!availability.schedule.dayKeysList.includes(dayFilter))return false;
  if(query){
    const haystack=[mission.name,mission.meta.req,mission.meta.desc,...(mission.meta.loot||[])].map(gmNormalize).join(' ');
    if(!haystack.includes(query))return false;
  }
  return true;
}
function gmTimesHtml(mission,availability,full=false){
  return availability.schedule.timesDisplay.map(time=>{
    const current=availability.isActiveNow&&availability.activeSlot===time.originalSlot;
    return `<span class="gm-time-pill ${current?'current':''}">${gmEscape(full?time.fullLabel:time.label)}</span>`;
  }).join('');
}
function gmRenderCard(mission,availability,index){
  const status=gmStatusInfo(mission,availability);
  return `<article class="gm-card" data-gm-index="${index}" tabindex="0" role="button" aria-label="Ver detalles de ${gmEscape(mission.name)}">
    <div class="gm-banner"><img src="${gmEscape(mission.meta.img)}" alt="${gmEscape(mission.name)}" loading="lazy" onerror="this.onerror=null;this.src='https://cdn.gtahub.gg/ui/maletin.png'"><span class="gm-status ${status.className}">${gmEscape(status.label)}</span><div class="gm-banner-name">${gmEscape(mission.name)}</div></div>
    <div class="gm-card-body">
      <div class="gm-card-topline"><span class="gm-points">★ +${Number(mission.meta.pts)||0} Pts</span><span class="gm-details-hint">ⓘ Detalles</span></div>
      <div class="gm-schedule">
        <div class="gm-schedule-row"><span class="gm-schedule-label">Horarios</span><div class="gm-schedule-values">${gmTimesHtml(mission,availability)}</div></div>
        <div class="gm-schedule-row"><span class="gm-schedule-label">Días</span><span class="gm-days">${gmEscape(availability.schedule.daysStr)}</span></div>
      </div>
    </div>
  </article>`;
}
function gmRenderTableRow(mission,availability,index){
  const status=gmStatusInfo(mission,availability);
  return `<tr class="${availability.isActiveNow?'gm-row-active':''}" data-gm-index="${index}" tabindex="0">
    <td><img class="gm-table-img" src="${gmEscape(mission.meta.img)}" alt="${gmEscape(mission.name)}" loading="lazy" onerror="this.onerror=null;this.src='https://cdn.gtahub.gg/ui/maletin.png'"></td>
    <td><span class="gm-table-name">${gmEscape(mission.name)}</span></td>
    <td><span class="gm-table-status ${status.className}">${gmEscape(status.label)}</span></td>
    <td>${gmTimesHtml(mission,availability)}</td><td>${gmEscape(availability.schedule.daysStr)}</td>
    <td>${gmEscape(mission.meta.req)}</td><td><span class="gm-table-points">+${Number(mission.meta.pts)||0} Pts</span></td>
  </tr>`;
}
function gmBindDetails(container){
  container.querySelectorAll('[data-gm-index]').forEach(element=>{
    const open=()=>gmOpenModal(Number(element.dataset.gmIndex));
    element.addEventListener('click',open);
    element.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();open();}});
  });
}
function renderGroupMissionBoard(){
  if(!gmMissions.length)gmMissions=gmParseSource();
  gmUpdateClock();
  const grid=document.getElementById('groupMissionsGrid');
  const table=document.getElementById('groupMissionsTable');
  const tbody=document.getElementById('groupMissionsTableBody');
  const empty=document.getElementById('groupMissionsEmpty');
  if(!grid||!table||!tbody||!empty)return;
  const computed=gmMissions.map(mission=>({mission,availability:gmAvailability(mission)}));
  document.getElementById('group-board-count').textContent=`${gmMissions.length} actividades de grupo`;
  const filtered=computed.filter(item=>gmMatches(item.mission,item.availability));
  grid.innerHTML=filtered.map(item=>gmRenderCard(item.mission,item.availability,gmMissions.indexOf(item.mission))).join('');
  tbody.innerHTML=filtered.map(item=>gmRenderTableRow(item.mission,item.availability,gmMissions.indexOf(item.mission))).join('');
  empty.hidden=filtered.length!==0;
  grid.hidden=gmView!=='grid'||filtered.length===0;
  table.hidden=gmView!=='table'||filtered.length===0;
  gmBindDetails(grid);gmBindDetails(tbody);
}
function gmOpenModal(index){
  const mission=gmMissions[index];if(!mission)return;
  const availability=gmAvailability(mission);
  const loot=(mission.meta.loot||[]).map(item=>`<span class="gm-loot-item">✦ ${gmEscape(item)}</span>`).join('');
  const status=gmStatusInfo(mission,availability);
  const content=document.getElementById('gm-modal-content');
  content.innerHTML=`<button type="button" class="gm-modal-close" aria-label="Cerrar">×</button>
    <img class="gm-modal-image" src="${gmEscape(mission.meta.img)}" alt="${gmEscape(mission.name)}" onerror="this.onerror=null;this.src='https://cdn.gtahub.gg/ui/maletin.png'">
    <div class="gm-card-topline"><span class="gm-points">★ +${Number(mission.meta.pts)||0} Puntos diarios</span><span class="gm-status ${status.className}" style="position:static">${gmEscape(status.label)}</span></div>
    <h2 class="gm-modal-title" id="gm-modal-title">${gmEscape(mission.name)}</h2>
    <p class="gm-modal-desc">${gmEscape(mission.meta.desc)}</p>
    <div class="gm-modal-section"><h4>⚠ Requisitos obligatorios</h4><div class="gm-modal-req">${gmEscape(mission.meta.req)}</div></div>
    <div class="gm-modal-section"><h4>Recompensas posibles (${(mission.meta.loot||[]).length} ítems)</h4><div class="gm-loot-grid">${loot||'<span class="gm-loot-item">No especificado</span>'}</div></div>
    <div class="gm-modal-section"><h4>Calendario de actividad</h4><div class="gm-modal-schedule">
      <div class="gm-schedule-row"><span class="gm-schedule-label">Puntos</span><span class="gm-days">+${Number(mission.meta.pts)||0} Pts</span></div>
      <div class="gm-schedule-row"><span class="gm-schedule-label">Horarios</span><div class="gm-schedule-values">${gmTimesHtml(mission,availability,true)}</div></div>
      <div class="gm-schedule-row"><span class="gm-schedule-label">Días</span><span class="gm-days">${gmEscape(availability.schedule.daysStr)}</span></div>
      <div class="gm-schedule-row"><span class="gm-schedule-label">Zona</span><span class="gm-days">${gmTimeMode==='local'?`Horario local (${gmOffsetString()})`:'Horario del servidor (UTC)'}</span></div>
    </div></div>
    <div class="gm-source-note">Información tomada del calendario de actividades.csv y de la ficha de esta actividad en index.html. Esta vista solo incluye actividades de grupo.</div>`;
  const backdrop=document.getElementById('gm-modal-backdrop');
  backdrop.classList.add('open');backdrop.setAttribute('aria-hidden','false');
  content.querySelector('.gm-modal-close').addEventListener('click',gmCloseModal);
}
function gmCloseModal(){
  const backdrop=document.getElementById('gm-modal-backdrop');
  if(backdrop){backdrop.classList.remove('open');backdrop.setAttribute('aria-hidden','true');}
}
function activitiesText(){
  return gmMissions.map(mission=>{
    const availability=gmAvailability(mission);
    const times=availability.schedule.timesDisplay.map(item=>item.label).join(', ');
    const active=availability.isActiveNow?'🟢 DISPONIBLE AHORA':availability.nextTimeStr;
    return `• ${mission.name} — ${active}\n  Horarios (${gmTimeMode==='local'?gmOffsetString():'UTC'}): ${times}\n  Días: ${availability.schedule.daysStr}\n  Requisitos: ${mission.meta.req}\n  Puntos: +${mission.meta.pts}`;
  }).join('\n\n');
}


/* ===== Pestaña PEDIDOS (compartido por Webhook de Discord + etiqueta REALIZADO) ===== */
(()=>{
'use strict';
const TAGS={
  no_urgente:{label:'No urgente',color:'#43d17b'},
  moderada:{label:'Urgencia moderada',color:'#f5be58'},
  urgente:{label:'Urgente',color:'#ff4d5e'},
  realizado:{label:'REALIZADO',color:'#60a5fa'}
};
const KEYS=Object.keys(TAGS);
const WEIGHT={urgente:0,moderada:1,no_urgente:2,realizado:3};
const MANAGER_ROLE_IDS=['1582598018534740029','1582597932983517347'];
let orders=[],editingId=null,filter='all',lastAccess=null,loadingOrders=false,busyIds=new Set();
let view=localStorage.getItem('gtahub_orders_view')==='gallery'?'gallery':'list';
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=v=>String(v||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const fmt=iso=>{const d=new Date(iso);return Number.isNaN(d.getTime())?'—':new Intl.DateTimeFormat('es-AR',{timeZone:'UTC',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(d)+' UTC';};
const empty=(t,m)=>`<div class="gm-empty"><strong>${esc(t)}</strong>${esc(m)}</div>`;
const loggedIn=()=>Boolean(authToken&&currentUser);
const canManage=()=>loggedIn()&&[currentUser.rankRoleId,...(currentUser.roleIds||currentUser.roles||[])].filter(Boolean).map(String).some(id=>MANAGER_ROLE_IDS.includes(id));
const apiBase=()=>DISCORD_API_BASE.replace(/\/+$/,'');

function ensureTagPicker(){
  const picker=document.querySelector('#order-form .order-tag-picker');
  if(!picker)return;
  picker.innerHTML=KEYS.map(k=>`<label class="order-tag-option" style="--tag:${TAGS[k].color}"><input type="radio" name="order-tag" value="${k}"><span>${esc(TAGS[k].label)}</span></label>`).join('');
}

function card(o){
  const t=TAGS[o.tag]||TAGS.no_urgente;
  const isDone=o.tag==='realizado';
  const isBusy=busyIds.has(o.id);
  const edited=o.updatedAt&&o.updatedAt!==o.createdAt?` · Editado por ${esc(o.updatedBy?.name||'—')} (${fmt(o.updatedAt)})`:'';
  const doneBtn=canManage()?`<button class="order-icon-btn done-btn${isDone?' is-active':''}" type="button" data-toggle-done="${esc(o.id)}" ${isBusy?'disabled':''} aria-label="${isDone?'Marcar como no urgente':'Marcar como realizado'}" title="${isDone?'Reabrir (No urgente)':'Marcar como REALIZADO'}">${isDone?'↺':'✓ REALIZADO'}</button>`:'';
  const copyBtn=`<button class="order-icon-btn" type="button" data-copy-order="${esc(o.id)}" aria-label="Copiar pedido" title="Copiar pedido">⧉</button>`;
  const manageBtns=canManage()?`<button class="order-icon-btn" type="button" data-edit="${esc(o.id)}" ${isBusy?'disabled':''} aria-label="Editar pedido" title="Editar">✎</button><button class="order-icon-btn danger" type="button" data-delete="${esc(o.id)}" ${isBusy?'disabled':''} aria-label="Borrar pedido" title="Borrar">🗑</button>`:'';
  return `<article class="order-card${isDone?' is-done':''}" style="--tag:${t.color}"><span class="order-tag" title="${esc(t.label)}">${esc(t.label)}</span><div class="order-actions">${doneBtn}${copyBtn}${manageBtns}</div><div class="order-body"><h3 class="order-title">${esc(o.title)}</h3>${o.description?`<p class="order-desc">${esc(o.description)}</p>`:''}<div class="order-meta">Creado por ${esc(o.createdBy?.name||'—')} · ${fmt(o.createdAt)}${edited}</div></div></article>`;
}

function render(){
  ensureTagPicker();
  const manage=canManage();
  const pendingCount=orders.filter(o=>o.tag!=='realizado').length;
  const counts={all:orders.length,pending:pendingCount};KEYS.forEach(k=>{counts[k]=orders.filter(o=>o.tag===k).length;});
  const chip=(key,label,color)=>`<button type="button" class="orders-chip${filter===key?' active':''}" data-filter="${key}" style="--chip:${color}" aria-pressed="${filter===key}"><i></i>${esc(label)} <em>${counts[key]}</em></button>`;
  $('orders-filters').innerHTML=chip('all','Todos','#d6dbe5')+chip('pending','Pendientes','#ff9aa2')+KEYS.map(k=>chip(k,TAGS[k].label,TAGS[k].color)).join('');
  $('orders-view-list').classList.toggle('active',view==='list');
  $('orders-view-gallery').classList.toggle('active',view==='gallery');
  $('orders-new').hidden=!manage;
  $('orders-role-tag').textContent=manage?'✎ Podés crear y editar':loggedIn()?'🔒 Solo lectura':'Iniciá sesión';
  const hint=document.querySelector('#orders-panel .gallery-status');
  if(hint)hint.textContent='Pedidos compartidos por Discord · Tip: usá ✓ REALIZADO para completar rápido o Ctrl+Enter para guardar.';
  const wrap=$('orders-wrap');wrap.className=`orders-wrap is-${view}`;
  if(!loggedIn()){
    wrap.innerHTML=empty('Iniciá sesión con Discord','Iniciá sesión con tu cuenta de Blood Moon para ver los pedidos compartidos.');
    return;
  }
  if(loadingOrders&&!orders.length){
    wrap.innerHTML=empty('Cargando pedidos…','Consultando los pedidos guardados en Discord.');
    return;
  }
  const q=norm($('orders-search').value);
  const shown=orders.filter(o=>(filter==='all'||(filter==='pending'&&o.tag!=='realizado')||o.tag===filter)&&(!q||norm(`${o.title} ${o.description} ${o.createdBy?.name||''}`).includes(q)))
    .sort((a,b)=>(WEIGHT[a.tag]-WEIGHT[b.tag])||String(b.createdAt).localeCompare(String(a.createdAt)));
  wrap.innerHTML=shown.length?shown.map(card).join(''):orders.length?empty('Sin resultados','Probá con otra etiqueta o búsqueda.'):empty('Todavía no hay pedidos',manage?'Creá el primero con el botón ＋ Nuevo pedido.':'No hay pedidos publicados todavía.');
}

async function fetchOrders(silent=false){
  if(!loggedIn()){orders=[];render();return;}
  loadingOrders=true;
  if(!silent)render();
  try{
    const res=await fetch(`${apiBase()}/api/orders`,{
      method:'GET',
      cache:'no-store',
      headers:{'Accept':'application/json','Authorization':`Bearer ${authToken}`}
    });
    const data=await res.json().catch(()=>({}));
    if(!res.ok)throw new Error(data.error||`Error ${res.status}`);
    orders=Array.isArray(data.orders)?data.orders:[];
    render();
  }catch(err){
    render();
    if(!silent)flashStatus('status-orders',err.message||'No se pudieron cargar los pedidos.',true);
  }finally{
    loadingOrders=false;
  }
}

function formStatus(message,isError){const st=$('order-form-status');st.textContent=message||'';st.classList.toggle('error',Boolean(isError));st.classList.toggle('show',Boolean(message));}
function openForm(order){
  ensureTagPicker();
  editingId=order?order.id:null;
  $('order-form-title').textContent=order?'Editar pedido':'Nuevo pedido';
  $('order-title').value=order?order.title:'';$('order-desc').value=order?order.description:'';
  document.querySelectorAll('input[name="order-tag"]').forEach(r=>{r.checked=r.value===(order?order.tag:'no_urgente');});
  formStatus('');
  const b=$('order-modal-backdrop');b.classList.add('open');b.setAttribute('aria-hidden','false');$('order-title').focus();
}
function closeForm(){const b=$('order-modal-backdrop');b.classList.remove('open');b.setAttribute('aria-hidden','true');editingId=null;}

async function patchOrder(id,payload){
  const res=await fetch(`${apiBase()}/api/orders/${encodeURIComponent(id)}`,{
    method:'PATCH',
    headers:{'Content-Type':'application/json','Authorization':`Bearer ${authToken}`},
    body:JSON.stringify(payload)
  });
  const data=await res.json().catch(()=>({}));
  if(!res.ok)throw new Error(data.error||`Error ${res.status}`);
  return data.order;
}

async function save(event){
  event.preventDefault();
  if(!canManage())return formStatus('No tenés permiso para guardar pedidos.',true);
  const title=$('order-title').value.trim().slice(0,80),description=$('order-desc').value.trim().slice(0,1000),tag=document.querySelector('input[name="order-tag"]:checked')?.value;
  if(!title)return formStatus('Escribí un título.',true);
  if(!tag)return formStatus('Elegí una etiqueta.',true);
  const editing=editingId;
  const url=editing?`${apiBase()}/api/orders/${encodeURIComponent(editing)}`:`${apiBase()}/api/orders`;
  const method=editing?'PATCH':'POST';
  try{
    const res=await fetch(url,{
      method,
      headers:{'Content-Type':'application/json','Authorization':`Bearer ${authToken}`},
      body:JSON.stringify({title,description,tag})
    });
    const data=await res.json().catch(()=>({}));
    if(!res.ok)throw new Error(data.error||`Error ${res.status}`);
    if(data.order){
      orders=editing
        ?orders.map(o=>o.id===editing?data.order:o)
        :[data.order,...orders];
    }
    closeForm();
    render();
    flashStatus('status-orders',editing?'✓ Pedido actualizado en Discord.':'✓ Pedido enviado a Discord.');
  }catch(err){
    formStatus(err.message||'No se pudo guardar el pedido.',true);
  }
}

async function toggleDone(id){
  const order=orders.find(o=>o.id===id);
  if(!order||!canManage()||busyIds.has(id))return;
  const nextTag=order.tag==='realizado'?'no_urgente':'realizado';
  busyIds.add(id);
  render();
  try{
    const updated=await patchOrder(id,{tag:nextTag});
    if(updated)orders=orders.map(o=>o.id===id?updated:o);
    flashStatus('status-orders',nextTag==='realizado'?`✓ "${order.title}" marcado como REALIZADO.`:`✓ "${order.title}" vuelto a No urgente.`);
  }catch(err){
    flashStatus('status-orders',err.message||'No se pudo cambiar la etiqueta.',true);
  }finally{
    busyIds.delete(id);
    render();
  }
}

function copySingleOrder(id){
  const o=orders.find(item=>item.id===id);
  if(!o)return;
  const label=TAGS[o.tag]?.label||o.tag;
  const txt=`📋 **${o.title}** · \`${label}\`${o.description?`\n${o.description}`:''}`;
  copyText(txt,'status-orders','✓ Pedido copiado al portapapeles.');
}

async function remove(id){
  const order=orders.find(o=>o.id===id);
  if(!order||!canManage()||busyIds.has(id))return;
  if(!window.confirm(`¿Borrar el pedido “${order.title}”? Esta acción borrará el mensaje de Discord.`))return;
  busyIds.add(id);
  render();
  try{
    const res=await fetch(`${apiBase()}/api/orders/${encodeURIComponent(id)}`,{
      method:'DELETE',
      headers:{'Authorization':`Bearer ${authToken}`}
    });
    const data=await res.json().catch(()=>({}));
    if(!res.ok)throw new Error(data.error||`Error ${res.status}`);
    orders=orders.filter(o=>o.id!==id);
    flashStatus('status-orders','✓ Pedido borrado de Discord.');
  }catch(err){
    flashStatus('status-orders',err.message||'No se pudo borrar el pedido.',true);
  }finally{
    busyIds.delete(id);
    render();
  }
}

{
  ensureTagPicker();
  $('orders-filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(b){filter=b.dataset.filter;render();}});
  $('orders-wrap').addEventListener('click',e=>{
    const doneBtn=e.target.closest('[data-toggle-done]');
    const copyBtn=e.target.closest('[data-copy-order]');
    const editBtn=e.target.closest('[data-edit]');
    const delBtn=e.target.closest('[data-delete]');
    if(doneBtn)toggleDone(doneBtn.dataset.toggleDone);
    else if(copyBtn)copySingleOrder(copyBtn.dataset.copyOrder);
    else if(editBtn&&canManage())openForm(orders.find(o=>o.id===editBtn.dataset.edit));
    else if(delBtn)remove(delBtn.dataset.delete);
  });
  $('orders-search').addEventListener('input',render);
  $('orders-view-list').addEventListener('click',()=>{view='list';localStorage.setItem('gtahub_orders_view',view);render();});
  $('orders-view-gallery').addEventListener('click',()=>{view='gallery';localStorage.setItem('gtahub_orders_view',view);render();});
  $('orders-new').addEventListener('click',()=>{if(canManage())openForm(null);});
  $('order-form').addEventListener('submit',save);
  $('order-form').addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter')$('order-form').requestSubmit();});
  $('order-form-close').addEventListener('click',closeForm);
  $('order-cancel').addEventListener('click',closeForm);
  $('order-modal-backdrop').addEventListener('click',e=>{if(e.target.id==='order-modal-backdrop')closeForm();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('order-modal-backdrop').classList.contains('open'))closeForm();});
  setInterval(()=>{
    const access=`${loggedIn()}|${canManage()}`;
    if(access!==lastAccess){
      lastAccess=access;
      render();
      if(loggedIn())fetchOrders(true);
    }
  },1500);
  setInterval(()=>{if(loggedIn()&&!document.getElementById('orders-panel').hidden)fetchOrders(true);},20000);
  render();
}
})();

renderHubClock();
setExpandedMode(localStorage.getItem('gtahub_expanded_mode')==='1');
window.setInterval(renderHubClock,15000);
handleAuthRedirect();
loadCurrentUser().then(()=>{
  refreshDiscordMembers();
  if(!document.getElementById('images-panel').hidden)loadDiscordGallery(true);
});
loadState();
renderPrices();
renderPlans();
gmMissions=gmParseSource();
renderGroupMissionBoard();
window.setInterval(()=>{gmUpdateClock();renderGroupMissionBoard();},30000);
window.setInterval(gmUpdateClock,1000);
renderModified();
window.setInterval(refreshDiscordMembers,DISCORD_REFRESH_MS);
</script>
</body>
</html>
