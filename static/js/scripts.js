const content_dir = 'contents/'
const config_file = 'config.yml'
const section_names = ['home', 'awards', 'research', 'opensource', 'publications'];

let loadWarned = false;
function showLoadError(targetId, error) {
    console.error('[homepage] content load failed:', error);
    if (loadWarned) return;
    loadWarned = true;
    const el = document.getElementById(targetId);
    if (el) {
        el.innerHTML = '<div class="load-error"><b>内容未能加载。</b>本页通过 <code>fetch()</code> 读取 <code>contents/*.md</code>，'
            + '直接以 <code>file://</code> 打开会被浏览器拦截。请用 GitHub Pages / 本地静态服务器访问 <code>index.html</code>，'
            + '或打开同目录下的 <code>preview.html</code> 查看已内联的静态预览版。</div>';
    }
}

window.addEventListener('DOMContentLoaded', event => {

    // Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav && window.bootstrap) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            offset: 74,
        });
    }

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (navbarToggler && window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    // Yaml config -> elements with matching id
    fetch(content_dir + config_file)
        .then(response => {
            if (!response.ok) throw new Error('config.yml ' + response.status);
            return response.text();
        })
        .then(text => {
            const yml = jsyaml.load(text);
            Object.keys(yml).forEach(key => {
                const el = document.getElementById(key);
                if (el) {
                    el.innerHTML = yml[key];
                } else {
                    console.log('[homepage] unknown config id: ' + key);
                }
            });
        })
        .catch(error => {
            console.error('[homepage] config load failed:', error);
            document.title = '梁子羿 | Zeeliang · Southeast University';
            const brand = document.getElementById('page-top-title');
            if (brand) brand.textContent = '梁子羿 · Zeeliang';
        });

    // Markdown sections
    marked.use({ mangle: false, headerIds: false })
    section_names.forEach((name) => {
        fetch(content_dir + name + '.md')
            .then(response => {
                if (!response.ok) throw new Error(name + '.md ' + response.status);
                return response.text();
            })
            .then(markdown => {
                const html = marked.parse(markdown);
                const target = document.getElementById(name + '-md');
                if (target) target.innerHTML = html;
                // MathJax is optional: this site currently has no math.
                if (window.MathJax && typeof MathJax.typeset === 'function') {
                    try { MathJax.typeset(); } catch (e) { console.warn('[homepage] MathJax typeset skipped:', e); }
                }
            })
            .catch(error => showLoadError(name + '-md', error));
    });

});
