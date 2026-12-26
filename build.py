"""Ελέγχει τα src/*.md και φτιάχνει τα data/*.js.  Χρήση: python build.py [πρόθεμα id, π.χ. m]"""
import re, json, sys, pathlib
sys.stdout.reconfigure(encoding='utf-8')
R = pathlib.Path(__file__).parent; only = sys.argv[1:] 
errs, warns = [], []
OKCMD = set('''bullet otimes odot ell hbar log ln qquad max min frac sqrt int lim sum cdot times div pm mp le ge ne approx equiv sim propto in notin subset subseteq cup cap emptyset mathbb infty to rightarrow leftarrow Rightarrow Leftrightarrow rightleftharpoons uparrow downarrow perp parallel angle circ degree partial nabla forall exists dots cdots quad left right vec overrightarrow bar hat dot overline text mathrm begin end ce vert
alpha beta gamma delta epsilon varepsilon zeta eta theta vartheta iota kappa lambda mu nu xi omicron pi rho varrho sigma varsigma tau upsilon phi varphi chi psi omega Alpha Beta Gamma Delta Epsilon Zeta Eta Theta Iota Kappa Lambda Mu Nu Xi Omicron Pi Rho Sigma Tau Upsilon Phi Chi Psi Omega'''.split())

def curriculum():
    subs, cur = [], None
    for ln in (R/'curriculum.txt').read_text('utf-8').splitlines():
        ln = ln.strip()
        if not ln or ln[0] == '#': continue
        m = re.match(r'\[(\w+)\] (.+)', ln)
        if m: cur = dict(id=m[1], name=m[2], lessons=[]); subs.append(cur); continue
        p = [x.strip() for x in ln.split(' | ')]
        cur['lessons'].append(dict(id=p[0], unit=p[1], title=p[2], par=p[3]))
    return subs

def tex(id, s):
    s = s.replace('\\$', '')
    if s.count('$$') % 2: errs.append(f'{id}: μονό $$ στο: {s[:70]!r}')
    parts = re.findall(r'\$\$(.+?)\$\$|\$([^$]+?)\$', s, re.S)
    if s.replace('$$', '').count('$') % 2: errs.append(f'{id}: μονό $ στο: {s[:90]!r}')
    for a, b in parts:
        t = a or b
        if len(re.findall(r'(?<!\\)\{', t)) != len(re.findall(r'(?<!\\)\}', t)): errs.append(f'{id}: άγκιστρα στο ${t}$')
        for c in re.findall(r'\\([A-Za-z]+)', re.sub(r'\\begin\{\w+\}|\\end\{\w+\}', '', t)):
            if c not in OKCMD: errs.append(f'{id}: άγνωστη εντολή \\{c} στο ${t[:60]}$')
        if t.count('\\left') != t.count('\\right') - t.count('\\rightarrow') - t.count('\\rightleftharpoons') + t.count('\\leftarrow'):
            errs.append(f'{id}: \\left/\\right στο ${t[:70]}$')
    if '\ufffd' in s: errs.append(f'{id}: χαλασμένος χαρακτήρας')

def quiz(id, lines, i):
    q = dict(q=lines[i][3:].strip(), a=[], e=''); i += 1; ok = 0; last = 'q'
    while i < len(lines):
        l = lines[i]
        if l.startswith('+ '): q['a'].insert(0, l[2:].strip()); ok += 1; last = 'a'
        elif l.startswith('- ') and last in 'aq': q['a'].append(l[2:].strip()); last = 'a'
        elif l.startswith('= '): q['e'] = l[2:].strip(); i += 1; break
        elif last == 'q' and l.strip() and not l.startswith(('??', '@', '###')): q['q'] += '\n' + l
        else: break
        i += 1
    if ok != 1: errs.append(f'{id}: {ok} σωστές στην ερώτηση {q["q"][:60]!r}')
    if len(q['a']) < 2: errs.append(f'{id}: λίγες επιλογές {q["q"][:60]!r}')
    if len(set(q['a'])) != len(q['a']): errs.append(f'{id}: ίδιες επιλογές {q["q"][:60]!r}')
    if not q['e']: errs.append(f'{id}: χωρίς εξήγηση {q["q"][:60]!r}')
    return q, i

def items(id, txt, exam=False):
    out, cur, f = [], None, None
    for l in txt.splitlines():
        if exam and l.startswith('# '): cur = dict(h=l[2:].strip(), t=''); out.append(cur); f = 't'; continue
        m = re.match(r'\* \[([^\]]+)\] ?(.*)', l)
        if m: cur = dict(l=m[1], q=m[2], h='', s=''); out.append(cur); f = 'q'; continue
        if cur is None:
            if l.strip(): errs.append(f'{id}: κείμενο έξω από άσκηση {l[:50]!r}')
            continue
        if 'q' in cur and l.startswith('~ ') and f in 'q': f = 'h'; cur['h'] = l[2:]; continue
        if 'q' in cur and re.match(r'= ?', l) and f in 'qh' and l.startswith('='): f = 's'; cur['s'] = l[1:].strip(); continue
        cur[f] += '\n' + l
    for c in out:
        for k in c: c[k] = c[k].strip()
        if 'q' in c and (not c['s'] or not c['q']): errs.append(f'{id}: άσκηση χωρίς λύση {c["q"][:50]!r}')
    return out

def parse(id, raw, exam):
    raw = raw.replace('\r', '').lstrip('\ufeff')
    tex_src = re.sub(r'<svg.*?</svg>', '', raw, flags=re.S)
    for para in re.split(r'\n\s*\n|\n(?=[@*?+\-=~!#])', tex_src): tex(id, para)
    if raw.count('<svg') != raw.count('</svg>'): errs.append(f'{id}: ανοιχτό svg')
    if re.search(r'<(script|img|iframe|style)|\son\w+=', raw): errs.append(f'{id}: απαγορευμένη html')
    L = dict(goal='', steps=[], ex=[], quiz=[], hw=[], cards=[])
    for sec in re.split(r'^@', raw, flags=re.M)[1:]:
        head, _, body = sec.partition('\n'); name, _, title = head.strip().partition(' '); body = body.strip('\n')
        if name == 'goal': L['goal'] = body.strip()
        elif name == 'theory':
            for st in re.split(r'^### ', body, flags=re.M):
                if not st.strip(): continue
                t, _, b = st.partition('\n'); ls = b.split('\n'); blocks, buf, i = [], [], 0
                while i < len(ls):
                    if ls[i].startswith('?? '):
                        if '\n'.join(buf).strip(): blocks.append('\n'.join(buf).strip('\n'))
                        buf = []; q, i = quiz(id, ls, i); blocks.append(q)
                    else: buf.append(ls[i]); i += 1
                if '\n'.join(buf).strip(): blocks.append('\n'.join(buf).strip('\n'))
                L['steps'].append(dict(t=t.strip(), b=blocks))
        elif name == 'example':
            p = [x.strip('\n') for x in re.split(r'^---\s*$', body, flags=re.M)]
            if len(p) < 3: errs.append(f'{id}: παράδειγμα «{title}» με λίγα βήματα')
            L['ex'].append(dict(t=title.strip(), q=p[0], s=p[1:]))
        elif name == 'quiz':
            ls = body.split('\n'); i = 0
            while i < len(ls):
                if ls[i].startswith('?? '): q, i = quiz(id, ls, i); L['quiz'].append(q)
                else:
                    if ls[i].strip(): errs.append(f'{id}: ξεκρέμαστη γραμμή στο quiz {ls[i][:50]!r}')
                    i += 1
        elif name == 'hw': L['hw'] = items(id, body)
        elif name == 'exam': L['exam'] = items(id, body, True)
        elif name == 'cards':
            for l in body.split('\n'):
                if not l.strip(): continue
                p = l.split('||')
                if len(p) != 2: errs.append(f'{id}: κάρτα {l[:50]!r}')
                else: L['cards'].append([x.strip() for x in p])
        else: errs.append(f'{id}: άγνωστη ενότητα @{name}')
    if not L['goal']: errs.append(f'{id}: λείπει @goal')
    if exam:
        tot = 0
        for it in L.get('exam', []):
            if 'l' in it:
                m = re.match(r'.+:(\d+)$', it['l'])
                if m: tot += int(m[1])
                else: errs.append(f'{id}: μονάδες στο [{it["l"]}]')
        if tot != 100: errs.append(f'{id}: άθροισμα μονάδων {tot}')
    else:
        chk = sum(isinstance(b, dict) for s in L['steps'] for b in s['b'])
        for n, v, a, b in [('βήματα', len(L['steps']), 4, 10), ('έλεγχοι θεωρίας', chk, 2, 12), ('παραδείγματα', len(L['ex']), 2, 5), ('κουίζ', len(L['quiz']), 5, 12), ('ασκήσεις', len(L['hw']), 4, 9), ('κάρτες', len(L['cards']), 5, 20)]:
            if not a <= v <= b: errs.append(f'{id}: {n} = {v} (θέλει {a}–{b})')
        if not any(h.get('l') == '3' for h in L['hw']): errs.append(f'{id}: καμία άσκηση [3]')
        for h in L['hw']:
            if h['l'] not in '123': errs.append(f'{id}: επίπεδο [{h["l"]}]')
        q = L['quiz']
        if q and sum(len(x['a'][0]) > 1.25*max(map(len, x['a'][1:])) and len(x['a'][0]) > 25 for x in q) > len(q)*.6: warns.append(f'{id}: η σωστή είναι σχεδόν πάντα η μακρύτερη')
    return L

subs = curriculum(); (R/'data').mkdir(exist_ok=True); miss = []; done = 0
for s in subs:
    out = {}
    for l in s['lessons']:
        if only and not any(l['id'].startswith(o) for o in only): continue
        p = R/'src'/f"{l['id']}.md"
        if not p.exists(): miss.append(l['id']); continue
        out[l['id']] = parse(l['id'], p.read_text('utf-8'), l['unit'] == 'Διαγωνίσματα'); done += 1
    if not only: (R/'data'/f"{s['id']}.js").write_text(f"LES({json.dumps(out, ensure_ascii=False, separators=(',', ':'))});\n", 'utf-8')
if not only: (R/'data'/'index.js').write_text('const CUR=' + json.dumps(subs, ensure_ascii=False, separators=(',', ':')) + ';const L={};function LES(o){Object.assign(L,o)}\n', 'utf-8')
print(f'{done} μαθήματα, λείπουν {len(miss)}: {" ".join(miss)}')
for w in warns: print('ΠΡΟΣΟΧΗ', w)
for e in errs: print('ΛΑΘΟΣ', e)
print('ΟΚ' if not errs else f'{len(errs)} λάθη')
sys.exit(bool(errs))
