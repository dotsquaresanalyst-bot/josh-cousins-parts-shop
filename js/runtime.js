// Small template runtime on top of Preact.
// Renders the <template id="page"> markup with the values from Component.renderVals() (js/home.js).
//   {{ name }}                          a value; in attributes it can also be a function (onClick, ref)
//   <sc-for list="{{ xs }}" as="x">     repeats its content
//   <sc-if value="{{ ok }}">            shows its content when the value is true
(() => {
  const { h, Fragment, Component, render } = preact;
  const HOLE = /\{\{\s*([\w.]+)\s*\}\}/;
  const get = (path, scope) => (path === 'true' ? true : path === 'false' ? false : path.split('.').reduce((v, k) => (v == null ? v : v[k]), scope));
  const attr = (value, scope) => {
    const whole = value.match(/^\s*\{\{\s*([\w.]+)\s*\}\}\s*$/);
    return whole ? get(whole[1], scope) : value.replace(new RegExp(HOLE, 'g'), (_, p) => get(p, scope) ?? '');
  };
  const EVENTS = { onclick: 'onClick', onfocus: 'onFocusIn', onmouseenter: 'onMouseEnter', onsubmit: 'onSubmit', onanimationend: 'onAnimationEnd' };

  function build(node, scope) {
    if (node.nodeType === 3) {
      if (!HOLE.test(node.data)) return node.data;
      return node.data.split(/(\{\{[^}]*\}\})/).map((part) => (HOLE.test(part) ? h('span', null, get(part.match(HOLE)[1], scope)) : part));
    }
    if (node.nodeType !== 1) return null;
    const tag = node.localName, kids = (s) => Array.from(node.childNodes, (c) => build(c, s));
    if (tag === 'sc-if') return attr(node.getAttribute('value'), scope) ? h(Fragment, null, ...kids(scope)) : null;
    if (tag === 'sc-for') {
      const as = node.getAttribute('as');
      return h(Fragment, null, ...(attr(node.getAttribute('list'), scope) || []).map((item) => h(Fragment, null, ...kids({ ...scope, [as]: item }))));
    }
    const props = {};
    for (const { name, value } of node.attributes) {
      const text = tag === 'textarea' || (tag === 'input' && node.type !== 'checkbox');
      const key = name === 'onchange' ? (text ? 'onInput' : 'onChange') : EVENTS[name] || name;
      props[key] = attr(value, scope);
    }
    return h(tag, props, ...kids(scope));
  }

  window.PageComponent = class extends Component {
    render() { const scope = this.renderVals(); return Array.from(document.getElementById('page').content.childNodes, (n) => build(n, scope)); }
  };
  window.mountPage = (Page) => render(h(Page), document.getElementById('app'));
})();
