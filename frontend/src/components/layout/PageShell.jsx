import '../../styles/layout.css';

/**
 * Global page shell: full-height flex column + the two accessible
 * landmarks every route needs (a skip link, a `<main>` boundary).
 *
 * Not wired into App.jsx or Legal.jsx this module — both already
 * render valid `<header>`/`<main>`/`<footer>` landmarks directly,
 * so adopting this is a zero-risk, visually-identical swap left for
 * whichever module next touches those files, rather than bundled
 * into a "foundation" module's diff. Demonstrated in the showroom.
 *
 * Usage once adopted:
 *   <PageShell header={<Header/>} footer={<Footer/>} mainId="top">
 *     ...sections...
 *   </PageShell>
 */
export default function PageShell({ header, footer, mainId, className = '', children }) {
  return (
    <div className={`pos-shell ${className}`}>
      <a className="pos-skip-link" href={mainId ? `#${mainId}` : '#main'}>
        Skip to content
      </a>
      {header}
      <main id={mainId || 'main'} className="pos-shell-main">
        {children}
      </main>
      {footer}
    </div>
  );
}
