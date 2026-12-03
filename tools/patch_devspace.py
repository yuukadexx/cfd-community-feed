#!/usr/bin/env python3
"""Usage: python patch_devspace.py index.html  ->  writes index.fixed.html"""
import sys

CSS = """
/* ===== Layout precision patch ===== */
html{color-scheme:dark}
html,body{width:100%;min-height:100%;overflow-x:hidden}
body{margin:0}
#app{min-height:100vh;display:flex;flex-direction:column}
#app>main{flex:1;width:100%}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
button,a{-webkit-tap-highlight-color:transparent}
button{font-family:inherit}

/* stable button geometry and alignment */
.btn{
  min-height:38px;
  box-sizing:border-box;
  align-items:center;
  vertical-align:middle
}
.btn-sm{min-height:32px}
.btn-lg{min-height:44px}
.btn-icon{width:38px;min-width:38px;height:38px;padding:8px}
.btn svg{flex:0 0 auto}
a.card,a.card-elevated,button.card,button.card-elevated{
  box-sizing:border-box
}
.card-actions,.hero-actions,.modal-actions{
  display:flex;
  align-items:center;
  gap:10px;
  flex-wrap:wrap
}
.card-actions{justify-content:flex-end}
.hero-actions{justify-content:flex-start}
.modal-actions{justify-content:flex-end}

/* navigation, headings and form controls stay aligned at every width */
.public-nav,.navbar,.ws-topbar{box-sizing:border-box}
.public-nav,.navbar{width:100%}
.hero-section{box-sizing:border-box}
.hero-title,.hero-desc{max-width:100%}
.form-input,.form-select,.form-textarea{box-sizing:border-box}
.dropdown-menu{box-sizing:border-box}
.dropdown-item{min-height:38px}

/* utilities used in the markup but never defined */
.mb-5{margin-bottom:20px}.mt-10{margin-top:40px}
.pt-3{padding-top:12px}.pt-4{padding-top:16px}.pt-6{padding-top:24px}
.py-3{padding-block:12px}.p-2{padding:8px}.p-3{padding:12px}.px-2{padding-inline:8px}
.rounded{border-radius:var(--r-sm)}
.text-left{text-align:left}.text-center{text-align:center}.italic{font-style:italic}
.uppercase{text-transform:uppercase;letter-spacing:.07em}

/* <a>/<button> used as cards must behave as blocks (unless .flex) */
a.card:not(.flex),a.card-elevated:not(.flex),
button.card:not(.flex),button.card-elevated:not(.flex){display:block}
button.card,button.card-elevated{width:100%;text-align:left}
a.card-elevated:hover{border-color:var(--border-hover)}

/* specificity/order conflicts: .btn and .dropdown-item override utilities */
.btn.justify-between{justify-content:space-between}
.btn.text-left{justify-content:flex-start;text-align:left}
.btn.text-accent{color:var(--accent)}
.btn.text-danger,.dropdown-item.text-danger{color:var(--danger)}
.ws-nav-item{width:100%;text-align:left}

/* labels outside .form-group need spacing */
.form-label{display:block;margin-bottom:6px}
.form-group>.form-label{margin-bottom:0}

.ws-topbar h1{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

/* header showed nav AND hamburger between 769-1024px */
@media (max-width:1024px){.desktop-only{display:none!important}}

@media (max-width:768px){
  .container{padding:0 16px}
  [style*="grid-column"]{grid-column:auto!important}
  .hero-section{padding:56px 0 48px}
  .modal-box{padding:18px}
  .btn-lg{padding:11px 18px}
}
"""

REPLACEMENTS = [
    # --- copy ---
    ("<title>DevSpace — A Space Where Developers Connect, Create, and Grow.</title>",
     "<title>DevSpace — Where Developers Connect, Create, and Grow</title>"),
    ("Frontend Prototype — Demonstration data persists in localStorage. No real backend, payments, or external emails are sent.",
     "Prototype only. Demo data is stored in your browser (localStorage). No backend, payments, or emails are involved."),
    ("<span>Developer Community & Digital Development Platform</span>",
     "<span>Developer community and product studio</span>"),
    ("Eight Core Engineering & Design Specialties", "Eight Engineering and Design Disciplines"),
    ("Engineered for technical depth, peer craft, and real collaboration.",
     "Built for technical depth, peer craft, and real collaboration."),
    ("Meet Community Specialists", "Meet Our Specialists"),
    ("Turn Your Ideas Into Digital Products", "Turn Your Ideas into Digital Products"),
    ("Explore using instant demo member accounts or register with invitation code DEVSPACE-2026.",
     "Explore with an instant demo account, or register with the invitation code DEVSPACE-2026."),
    # --- consistent discipline labels (filter chips now match the home cards) ---
    ("const specFilters = ['All', 'Frontend', 'Backend', 'Fullstack', 'Mobile', 'UI/UX', 'AI Engineer', 'Cybersecurity', 'DevOps'];",
     "const specFilters = ['All', 'Frontend', 'Backend', 'Fullstack', 'Mobile', 'UI/UX', 'AI/ML', 'Cybersecurity', 'DevOps & Cloud'];"),
    ("State.devSpecFilter = spec === 'AI/ML' ? 'AI Engineer' : spec === 'DevOps & Cloud' ? 'DevOps' : spec;",
     "State.devSpecFilter = spec;"),
    # --- status badge was always green, even for In Progress / Review ---
    ("""<span class="badge badge-success">${escapeHTML(p.status)}</span>""",
     """<span class="badge ${p.status === 'Completed' ? 'badge-success' : p.status === 'In Progress' ? 'badge-accent' : 'badge-warning'}">${escapeHTML(p.status)}</span>"""),
    # --- scroll to top on page change ---
    ("window.addEventListener('hashchange', renderApp);",
     "window.addEventListener('hashchange', () => { renderApp(); window.scrollTo(0, 0); });"),
]

def main():
    src = sys.argv[1] if len(sys.argv) > 1 else "index.html"
    html = open(src, encoding="utf-8").read()
    for old, new in REPLACEMENTS:
        if old not in html:
            print("NOT FOUND:", old[:70])
            continue
        html = html.replace(old, new)
    assert "</style>" in html
    html = html.replace("</style>", CSS + "  </style>", 1)
    out = src.replace(".html", ".fixed.html")
    open(out, "w", encoding="utf-8").write(html)
    print("Written:", out)

if __name__ == "__main__":
    main()
