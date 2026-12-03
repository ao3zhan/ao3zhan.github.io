const ao3MenuToggle = document.querySelector('.ao3_menu-toggle');
const ao3MainMenu = document.querySelector('#ao3_main_menu');
const ao3MenuIcon = ao3MenuToggle ? ao3MenuToggle.querySelector('.ao3_icon') : null;

const ao3CloseMobileMenu = () => {
  if (!ao3MenuToggle || !ao3MainMenu || !ao3MenuIcon) return;

  ao3MenuToggle.setAttribute('aria-expanded', 'false');
  ao3MenuToggle.setAttribute('aria-label', '展开导航菜单');
  ao3MainMenu.classList.remove('ao3_is-open');
  ao3MenuIcon.classList.remove('ao3_icon-close');
  ao3MenuIcon.classList.add('ao3_icon-menu');
};

if (ao3MenuToggle && ao3MainMenu && ao3MenuIcon) {
  ao3MenuToggle.addEventListener('click', () => {
    const ao3Open = ao3MenuToggle.getAttribute('aria-expanded') === 'true';

    ao3MenuToggle.setAttribute('aria-expanded', String(!ao3Open));
    ao3MenuToggle.setAttribute('aria-label', ao3Open ? '展开导航菜单' : '关闭导航菜单');
    ao3MainMenu.classList.toggle('ao3_is-open', !ao3Open);
    ao3MenuIcon.classList.toggle('ao3_icon-menu', ao3Open);
    ao3MenuIcon.classList.toggle('ao3_icon-close', !ao3Open);
  });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const ao3TargetId = link.getAttribute('href');
    const ao3Target = ao3TargetId ? document.querySelector(ao3TargetId) : null;

    if (!ao3Target) return;

    event.preventDefault();
    ao3Target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    ao3CloseMobileMenu();
  });
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 700) ao3CloseMobileMenu();
});

(function () {
  const ao3BackTop = document.querySelector('.ao3_to-top');

  if (ao3BackTop) {
    const ao3ToggleBackTop = () => {
      ao3BackTop.classList.toggle('ao3_is-show', window.scrollY > 420);
    };

    window.addEventListener('scroll', ao3ToggleBackTop, { passive: true });
    ao3ToggleBackTop();
    ao3BackTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();

(function () {
  const ao3Form = document.querySelector('[data-ao3-form]');
  if (!ao3Form) return;

  const ao3MessageBox = ao3Form.querySelector('[data-ao3-message]');
  const ao3Submit = ao3Form.querySelector('button[type="submit"]');

  ao3Form.addEventListener('submit', (event) => {
    event.preventDefault();
    const ao3Type = ao3Form.querySelector('input[name="type"]:checked');
    const ao3Content = (ao3Form.querySelector('[name="content"]') || {}).value || '';
    const ao3Contact = (ao3Form.querySelector('[name="contact"]') || {}).value || '';
    let ao3Message = '';

    if (!ao3Type) ao3Message = '请选择反馈类型';
    else if (!ao3Content.trim()) ao3Message = '请填写问题描述';
    else if (!ao3Contact.trim()) ao3Message = '请填写联系方式';

    ao3MessageBox.hidden = false;
    ao3MessageBox.className = 'ao3_form_message ' + (ao3Message ? 'ao3_error' : 'ao3_success');
    ao3MessageBox.textContent = ao3Message || '提交成功，我们会尽快核实处理。';
    if (ao3Message) return;

    ao3Submit.disabled = true;
    ao3Submit.textContent = '已提交';
    window.setTimeout(() => {
      ao3Form.reset();
      ao3Submit.disabled = false;
      ao3Submit.textContent = '提交反馈';
    }, 1200);
  });
})();
