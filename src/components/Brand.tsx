export default function Brand({footer = false}: {footer?: boolean}) {
  return <a className={`brand ${footer ? 'brand-footer' : ''}`} href="#home" aria-label="Haven Construction, Inc. home"><svg className="brand-mark" width="43" height="43" viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M3 23 24 6l21 17M10 19v23h28V19M18 42V28h12v14M29 10V6h7v10" stroke="currentColor" strokeWidth="1.7"/><path d="M3 46h42" stroke="currentColor" strokeWidth="1.3"/></svg><span><span className="brand-name">HAVEN</span><span className="brand-sub">CONSTRUCTION, INC.</span></span></a>
}
