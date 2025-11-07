import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Check, Rocket, Shield, Cpu, GraduationCap, Building2, Stethoscope, Wrench, Code2, LineChart, Mail, MapPin, Bug } from "lucide-react";

function MotionDiv(p) {
  const isObj = !!p && typeof p === "object";
  const children = isObj && Object.prototype.hasOwnProperty.call(p, "children") ? p.children : null;
  const className = isObj && typeof p.className === "string" ? p.className : "";
  const cls = ("" + (className || "")).trim();
  return <div className={cls}>{children}</div>;
}

function Logo(p) {
  const isObj = !!p && typeof p === "object";
  const className = isObj && typeof p.className === "string" ? p.className : "h-9 w-auto";
  const onErr = (e) => {
    try {
      if (!e || !e.currentTarget) return;
      e.currentTarget.style.display = "none";
      const fallback = document.createElement("div");
      fallback.textContent = "Baxterford IT";
      fallback.className = `${className} inline-flex items-center font-semibold text-slate-900`;
      e.currentTarget.insertAdjacentElement("afterend", fallback);
    } catch (_) { /* noop */ }
  };
  return <img src="/logo.png" alt="Baxterford IT logo" className={className} onError={onErr} />;
}

function useLogoDiagnostics() {
  const [ok, setOk] = useState(null);
  useEffect(() => {
    try {
      const img = new Image();
      img.onload = () => setOk(true);
      img.onerror = () => setOk(false);
      img.src = "/logo.png";
    } catch (_) { setOk(false); }
  }, []);
  return ok;
}

function AboutSection() {
  return (
    <section id="om-mig" className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-4xl font-bold mb-6 text-[var(--brand)]">Om mig</h1>
      <p className="text-slate-700 leading-relaxed mb-4">
        Jag heter <strong>Andreas Pallüth</strong> och driver Baxterford IT. Jag har över 25 års erfarenhet av
        utveckling, systemdrift, datasäkerhet och avancerad teknisk problemlösning. Jag har arbetat i roller som
        utvecklare, systemarkitekt, teknisk projektledare och rådgivare.
      </p>
      <p className="text-slate-700 leading-relaxed mb-4">
        Jag har samarbetat med större etablerade företag som <strong>Clas Ohlson</strong> och <strong>OnOff</strong>, samt
        drivit omfattande IT‑system för skolor. Jag har utvecklat säkerhetsprogramvara (bl.a. NetIris och Kompass),
        byggt utbildningsspel, skapat spel som säljs på Steam och tagit fram professionella musikpluggar
        (VST/AU) som kräver djup kunskap inom signalhantering och realtidskod.
      </p>
      <p className="text-slate-700 leading-relaxed mb-4">
        Utöver min tekniska bakgrund har jag även studerat ekonomi och juridik, och har yrkeserfarenhet inom både
        ekonomirelaterade uppdrag och översättningsarbete. Detta gör att jag kan kombinera teknik med
        affärsnytta, regelefterlevnad och tydlig kommunikation.
      </p>
      <p className="text-slate-700 leading-relaxed">
        Jag arbetar även enligt principerna i etablerade standarder som ISO 27001 (informationssäkerhet), ISO 9001 (kvalitet) och ISO 31000 (riskhantering) – även utan formell certifiering – vilket ger strukturerade och spårbara arbetssätt.
      </p>
      <p className="text-slate-700 leading-relaxed">
        Vid större projekt samarbetar jag med ett nätverk av utvecklare och specialister, vilket gör att vi kan
        leverera lösningar i valfri skala – från mindre insatser till kompletta system.
      </p>
    </section>
  );
}

export default function Page() {
  const [sent, setSent] = useState(false);
  const [animHidden, setAnimHidden] = useState(false);
  const logoOk = useLogoDiagnostics();
  const [routeHash, setRouteHash] = useState(typeof window !== 'undefined' ? window.location.hash : '');
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onHash = () => setRouteHash(window.location.hash || '');
    window.addEventListener('hashchange', onHash);
    onHash();
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const atAbout = routeHash === '#om-mig';

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-white text-slate-900">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo className="h-9 w-auto" />
            <div className="leading-tight">
              <div className="text-lg font-semibold">Baxterford IT</div>
              <div className="text-xs text-slate-500">Uppsala • Sverige</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {['tjanster','branscher','projekt','process','kontakt'].map((id) => (
              <a key={id} href={`#${id}`} className="text-slate-600 hover:text-[var(--brand)]">{id === 'tjanster' ? 'Tjänster' : id === 'branscher' ? 'Branscher' : id === 'projekt' ? 'Projekt' : id === 'process' ? 'Arbetssätt' : 'Kontakt'}</a>
            ))}
            <a href="#om-mig" className="text-slate-600 hover:text-[var(--brand)]">Om mig</a>
          </nav>
          <div className="hidden md:block">
            <Button asChild className="rounded-2xl bg-[var(--brand)] hover:bg-[var(--brand-hover)]">
              <a href="#kontakt">Boka ett möte</a>
            </Button>
          </div>
        </div>
      </header>

      {!atAbout && (
        <section className="mx-auto max-w-7xl px-4 pt-16 pb-8 grid md:grid-cols-2 gap-10 items-center">
          <MotionDiv className={(animHidden ? 'motion-hidden ' : '')}>
            <Logo className="h-10 w-auto mb-4" />
            <Badge className="mb-3 rounded-full bg-[var(--hover-soft)] text-[var(--brand)] border border-[var(--brand)]/10">Extern IT‑strateg & systempartner</Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Vi bygger <span className="text-[var(--brand)]">hållbara IT‑lösningar</span> för
              projekt, systemutveckling, forskning & skolor
            </h1>
            <p className="text-base md:text-lg text-slate-600 max-w-xl">
              Baxterford IT hjälper organisationer att planera, utveckla och drifta moderna system.
              Från arkitektur och säkerhet till integrationer, moln, automationsflöden och mätbar effekt.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button size="lg" className="rounded-2xl bg-[var(--brand)] hover:bg-[var(--brand-hover)]" asChild>
                <a href="#kontakt"><Rocket className="mr-2 h-4 w-4"/>Starta ett projekt</a>
              </Button>
              <Button size="lg" variant="secondary" className="rounded-2xl border-[var(--brand)] text-[var(--brand)] hover:bg-[var(--hover-soft)]" asChild>
                <a href="#tjanster"><Wrench className="mr-2 h-4 w-4"/>Utforska tjänster</a>
              </Button>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 text-xs text-slate-500">
              {['ISO‑styrt arbetssätt','Moln (Azure/365)','Säkerhet & regelefterlevnad','Systemintegration','DevOps & CI/CD','Data & analys','Support & utbildning'].map(tag => (
                <Badge key={tag} variant="outline" className="rounded-full border-[var(--brand)]/30 text-slate-600">{tag}</Badge>
              ))}
            </div>
          </MotionDiv>
          <MotionDiv className={(animHidden ? 'motion-hidden ' : '')}>
            <Card className="rounded-2xl shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[var(--brand)]"><Shield className="h-5 w-5"/> Resultat vi ofta levererar</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {title:'Snabbare leveranser',desc:'CI/CD, versionshantering och test gör att ni släpper oftare med bättre kvalitet.'},
                  {title:'Stark säkerhet',desc:'Principer som least privilege, kryptering, loggning och incidentprocesser.'},
                  {title:'Lägre kostnader',desc:'Molnoptimering, konfiguration-as-code och automatisering minskar drift.'},
                  {title:'Nöjda användare',desc:'Tydliga processer, bra dokumentation och utbildning på plats & fjärr.'},
                ].map((i)=> (
                  <div key={i.title} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 text-[var(--brand)]"/>
                    <div>
                      <div className="font-medium">{i.title}</div>
                      <div className="text-sm text-slate-600">{i.desc}</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </MotionDiv>
        </section>
      )}

      {!atAbout && (
        <section id="tjanster" className="mx-auto max-w-7xl px-4 py-12">
          <h2 className="text-3xl font-bold tracking-tight mb-6 text-[var(--brand)]">Tjänster</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {icon: <Code2 className="h-5 w-5 text-[var(--brand)]"/>, title:'System & utveckling', points:['Webbappar, API:er, integrationer','Arkitektur & kodgranskning','DevOps, CI/CD och IaC']},
              {icon: <Shield className="h-5 w-5 text-[var(--brand)]"/>, title:'Säkerhet & efterlevnad', points:['Riskanalys & policies','Arbete enligt ISO‑principer (27001/9001/31000)','Identitet & åtkomst (MFA/SSO)','Backup, loggning & incidenthantering']},
              {icon: <Cpu className="h-5 w-5 text-[var(--brand)]"/>, title:'Infrastruktur & drift', points:['Microsoft 365 & Azure','Nätverk, klienter & MDM','Migreringar & plattformsbyte']},
              {icon: <LineChart className="h-5 w-5 text-[var(--brand)]"/>, title:'Data & analys', points:['Datamodell & ETL','Dashboarding & uppföljning','Script & automationsflöden']},
              {icon: <Wrench className="h-5 w-5 text-[var(--brand)]"/>, title:'Support & utbildning', points:['1‑linje till expertstöd','Workshops & rutiner','Dokumentation & checklistor']},
              {icon: <Rocket className="h-5 w-5 text-[var(--brand)]"/>, title:'Rådgivning & projektledning', points:['Teknisk strategi','Upphandling & leverantörsstyrning','Proof‑of‑Concept']},
            ].map((s) => (
              <Card key={s.title} className="rounded-2xl">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">{s.icon}{s.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="space-y-2 text-sm text-slate-700">
                    {s.points.map(p => (
                      <li key={p} className="flex gap-2"><Check className="mt-1 h-4 w-4 flex-none text-[var(--brand)]"/>{p}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {!atAbout && (
        <section id="branscher" className="mx-auto max-w-7xl px-4 py-12">
          <h2 className="text-3xl font-bold tracking-tight mb-6 text-[var(--brand)]">Vi arbetar med</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {icon:<Building2 className="h-5 w-5 text-[var(--brand)]"/>, title:'Företag & projektorganisationer', desc:'Från startup till etablerad aktör – vi skalar processer, kod och infrastruktur.'},
              {icon:<Code2 className="h-5 w-5 text-[var(--brand)]"/>, title:'Systemhus & konsulter', desc:'White‑label utveckling, arkitektur och senior förstärkning i team.'},
              {icon:<GraduationCap className="h-5 w-5 text-[var(--brand)]"/>, title:'Skolor & utbildning', desc:'Enkla, säkra miljöer för elever & personal, MDM och rättigheter.'},
              {icon:<Stethoscope className="h-5 w-5 text-[var(--brand)]"/>, title:'Kliniker & vårdföretag', desc:'Säker drift, regelefterlevnad (GDPR, patientdata) och stabila flöden.'},
              {icon:<Cpu className="h-5 w-5 text-[var(--brand)]"/>, title:'Forskning & utveckling', desc:'Datainsamling, analys, automationsflöden och reproducerbarhet.'},
              {icon:<Shield className="h-5 w-5 text-[var(--brand)]"/>, title:'Offentlig sektor & föreningar', desc:'Kostnadseffektiv IT med tydlig dokumentation och uppföljning.'},
            ].map((b) => (
              <Card key={b.title} className="rounded-2xl">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-base">{b.icon}{b.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-700">{b.desc}</CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {!atAbout && (
        <section id="projekt" className="mx-auto max-w-7xl px-4 py-12">
          <h2 className="text-3xl font-bold tracking-tight mb-6 text-[var(--brand)]">Urval av projekt</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {title:'Migration till molnbaserad plattform', tags:['Azure','M365','MDM'], text:'Planering och genomförande av migrering från föråldrad servermiljö till modern molnarkitektur med SSO och Zero‑Trust‑principer.'},
              {title:'Utveckling av integrations-API', tags:['TypeScript','Node','PostgreSQL'], text:'API som kopplar ihop elevsystem med ekonomi och rapportering – robust loggning och dokumentation.'},
              {title:'Automatiserad datainsamling', tags:['Python','ETL','Dashboards'], text:'Schemalagd insamling och berikning av forskningsdata med spårbarhet och visualisering.'},
            ].map((c) => (
              <Card key={c.title} className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-base">{c.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex gap-2 flex-wrap">
                    {c.tags.map(t => <Badge key={t} variant="outline" className="rounded-full text-xs border-[var(--brand)]/30">{t}</Badge>)}
                  </div>
                  <p className="text-sm text-slate-700">{c.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {!atAbout && (
        <section id="process" className="mx-auto max-w-7xl px-4 py-12">
          <h2 className="text-3xl font-bold tracking-tight mb-6 text-[var(--brand)]">Så här jobbar vi</h2>
          <ol className="grid md:grid-cols-4 gap-6">
            {[ 
              {n:'01', title:'Förstå målet', text:'Workshop för att ringa in behov, risker och effektmål.'},
              {n:'02', title:'Design & plan', text:'Arkitektur, backlog, mätpunkter och roadmap.'},
              {n:'03', title:'Bygg & leverera', text:'Iterativ utveckling med CI/CD, demo varje sprint.'},
              {n:'04', title:'Drift & förbättra', text:'Övervakning, support och kontinuerliga förbättringar.'},
            ].map(step => (
              <li key={step.n} className="rounded-2xl border p-5 bg-white hover:bg-[var(--hover-soft)] transition-colors">
                <div className="text-xs text-slate-500 mb-1">{step.n}</div>
                <div className="font-semibold mb-1">{step.title}</div>
                <div className="text-sm text-slate-700">{step.text}</div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {!atAbout && (
        <section className="mx-auto max-w-7xl px-4 py-12">
          <Card className="rounded-2xl bg-[var(--brand)] text-white">
            <CardContent className="py-8 px-6 md:px-10 grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-semibold mb-2">Behöver du fart i ett projekt?</h3>
                <p className="text-white/80">Berätta kort vad du vill uppnå – vi återkopplar med ett konkret förslag och en tydlig plan.</p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  {['Fastpris‑PoC','Flexibel timbank','Retainer (SLA)','Sekretess & dataskydd'].map(t => (
                    <Badge key={t} variant="secondary" className="rounded-full bg-white/10 text-white border-white/20">{t}</Badge>
                  ))}
                </div>
              </div>
              <form onSubmit={(e)=>{e.preventDefault(); setSent(true);}} className="space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Input placeholder="Namn" required className="bg-white text-slate-900"/>
                  <Input type="email" placeholder="E‑post" required className="bg-white text-slate-900"/>
                </div>
                <Input placeholder="Organisation (valfritt)" className="bg-white text-slate-900"/>
                <Textarea placeholder="Kort om projekt/utmaning" className="bg-white text-slate-900 min-h-[110px]"/>
                <Button className="rounded-2xl w-full md:w-auto bg-white text-[var(--brand)] hover:bg-[var(--hover-soft)]"><Mail className="mr-2 h-4 w-4"/>Skicka intresse</Button>
                {sent && <div className="text-sm text-emerald-200">Tack! Ditt meddelande är registrerat (demo).</div>}
              </form>
            </CardContent>
          </Card>
        </section>
      )}

      <Separator className="my-8"/>

      <footer id="kontakt" className="mx-auto max-w-7xl px-4 py-10 grid md:grid-cols-3 gap-6 text-sm">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Logo className="h-9 w-auto" />
            <div className="font-semibold">Baxterford IT</div>
          </div>
          <p className="text-slate-600">Extern IT‑strateg och systempartner. Vi hjälper er att bygga, drifta och utveckla hållbara system.</p>
        </div>
        <div>
          <div className="font-semibold mb-2">Kontakt</div>
          <ul className="space-y-1 text-slate-700">
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[var(--brand)]"/>Uppsala, Sverige</li>
            <li>E‑post: <a className="underline text-[var(--brand)] hover:text-[var(--brand-hover)]" href="mailto:info@baxterford.se">info@baxterford.se</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2">Snabblänkar</div>
          <ul className="space-y-1 text-slate-700">
            <li><a href="#tjanster" className="hover:text-[var(--brand)]">Tjänster</a></li>
            <li><a href="#branscher" className="hover:text-[var(--brand)]">Branscher</a></li>
            <li><a href="#projekt" className="hover:text-[var(--brand)]">Projekt</a></li>
            <li><a href="#process" className="hover:text-[var(--brand)]">Arbetssätt</a></li>
            <li><a href="#om-mig" className="hover:text-[var(--brand)]">Om mig</a></li>
          </ul>
        </div>
        <div className="col-span-full text-xs text-slate-500 mt-4">© {new Date().getFullYear()} Baxterford IT — Alla rättigheter förbehållna.</div>
      </footer>

      {atAbout && <AboutSection />}

      {/* Debug utilities — open ?debug=1 to see */}
      {typeof window !== 'undefined' && new URLSearchParams(window.location.search).get("debug")==="1" && (
        <section className="mx-auto max-w-7xl px-4 pb-10 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Bug className="h-5 w-5"/> Diagnostik</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-700 space-y-3">
              <div><strong>Logo path</strong>: Ladda <code>/logo.png</code> {logoOk === null ? '…' : logoOk ? '✅ Lyckades' : '❌ Misslyckades'}</div>
              <div className="flex items-center gap-3">
                <Button size="sm" onClick={() => setAnimHidden(v => !v)} className="bg-[var(--brand)] hover:bg-[var(--brand-hover)]">Testa animation</Button>
                <span>{animHidden ? '🔁 motion-hidden aktiv (element döljs/flyttas 8px)' : '✅ motion-hidden av (element synliga)'}</span>
              </div>
              <div className="flex items-center gap-3">
                <Button size="sm" onClick={() => { try { window.location.hash = '#om-mig'; } catch(_){} }} className="bg-[var(--brand)] hover:bg-[var(--brand-hover)]">Visa Om mig</Button>
                <Button size="sm" onClick={() => { try { window.location.hash = ''; } catch(_){} }} className="bg-[var(--brand)] hover:bg-[var(--brand-hover)]">Visa startsida</Button>
              </div>
            </CardContent>
          </Card>
        </section>
      )}
    </div>
  );
}
